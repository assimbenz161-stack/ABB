import type { ExtractYUvFxConfig } from '../types/game';

export interface CutoutOptions {
  cutBlack: boolean;
  cutWhite: boolean;
  /** 0 - 100 color distance tolerance from pure black/white backdrop. */
  tolerance: number;
  /** 0 - 100 alpha feathering on the perimeter between cutout backdrop and sprite artwork. */
  feather: number;
  /** Remove tiny isolated border/caption speckles left near frame edges after flood-cut. */
  cleanupSpeckles?: boolean;
}

export const DEFAULT_EXTRACT_Y_UV_FX: ExtractYUvFxConfig = {
  uvWaveIntensity: 0.35,
  rimBloom: 0.45,
  motionSmear: 0.3,
  chromaticEdge: 0.2,
  spillSuppression: 0.55,
};

export const DEFAULT_CUTOUT_OPTIONS: CutoutOptions = {
  cutBlack: true,
  cutWhite: true,
  tolerance: 36,
  feather: 35,
  cleanupSpeckles: true,
};

/**
 * Flood-fills contiguous dark/black and/or light/white backdrop regions connected
 * to the frame perimeter and cuts them cleanly to alpha = 0 without eroding interior artwork.
 */
export function cutoutRgbaBackground(
  source: Uint8ClampedArray,
  width: number,
  height: number,
  options: CutoutOptions = DEFAULT_CUTOUT_OPTIONS
): Uint8ClampedArray {
  const out = new Uint8ClampedArray(source);
  const total = width * height;
  if (total <= 0 || (!options.cutBlack && !options.cutWhite)) {
    return out;
  }

  const tol = Math.max(0, Math.min(100, options.tolerance));
  const darkLumaCutoff = 16 + tol * 0.85;
  const darkSatCutoff = 11 + tol * 0.16;
  const whiteMinCutoff = 242 - tol * 0.85;
  const whiteSatCutoff = 24 + tol * 0.45;

  const isBackgroundPixel = (pixelIdx: number): boolean => {
    const o = pixelIdx * 4;
    const a = out[o + 3];
    if (a < 20) return true;
    const r = out[o];
    const g = out[o + 1];
    const b = out[o + 2];
    const maxC = Math.max(r, g, b);
    const minC = Math.min(r, g, b);
    const sat = maxC - minC;
    const luma = 0.2126 * r + 0.7152 * g + 0.0722 * b;

    if (options.cutBlack && luma <= darkLumaCutoff && sat <= darkSatCutoff) {
      return true;
    }
    if (options.cutWhite && minC >= whiteMinCutoff && sat <= whiteSatCutoff) {
      return true;
    }
    return false;
  };

  const bgMask = new Uint8Array(total);
  const visited = new Uint8Array(total);
  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;

  const enqueue = (idx: number) => {
    if (visited[idx]) return;
    visited[idx] = 1;
    if (isBackgroundPixel(idx)) {
      bgMask[idx] = 1;
      queue[tail++] = idx;
    }
  };

  for (let x = 0; x < width; x++) {
    enqueue(x);
    if (height > 1) enqueue((height - 1) * width + x);
  }
  for (let y = 1; y < height - 1; y++) {
    enqueue(y * width);
    if (width > 1) enqueue(y * width + (width - 1));
  }

  while (head < tail) {
    const idx = queue[head++];
    const x = idx % width;
    const y = (idx - x) / width;

    if (x > 0) enqueue(idx - 1);
    if (x + 1 < width) enqueue(idx + 1);
    if (y > 0) enqueue(idx - width);
    if (y + 1 < height) enqueue(idx + width);
  }

  for (let i = 0; i < total; i++) {
    if (bgMask[i]) {
      out[i * 4 + 3] = 0;
    }
  }

  // Soft fringe feathering for semi-dark/white boundary anti-aliased pixels touching removed background
  const featherRatio = Math.max(0, Math.min(100, options.feather)) / 100;
  if (featherRatio > 0.05) {
    for (let y = 1; y < height - 1; y++) {
      for (let x = 1; x < width - 1; x++) {
        const idx = y * width + x;
        if (bgMask[idx]) continue;
        const touchingBg =
          bgMask[idx - 1] ||
          bgMask[idx + 1] ||
          bgMask[idx - width] ||
          bgMask[idx + width];
        if (!touchingBg) continue;

        const o = idx * 4;
        const r = out[o];
        const g = out[o + 1];
        const b = out[o + 2];
        const minC = Math.min(r, g, b);
        const maxC = Math.max(r, g, b);
        const sat = maxC - minC;
        const luma = 0.2126 * r + 0.7152 * g + 0.0722 * b;

        let edgeFade = 1;
        if (options.cutBlack && sat <= darkSatCutoff + 10 && luma <= darkLumaCutoff + 22) {
          edgeFade = Math.min(edgeFade, 1 - 0.55 * featherRatio);
        }
        if (options.cutWhite && sat <= whiteSatCutoff + 16 && minC >= whiteMinCutoff - 26) {
          edgeFade = Math.min(edgeFade, 1 - 0.55 * featherRatio);
        }
        if (edgeFade < 1) {
          out[o + 3] = Math.round(out[o + 3] * edgeFade);
        }
      }
    }
  }

  // Optional speckle & disconnected edge-plaque/caption cleanup (removes stray border lines & plaques without touching glowing weapons)
  if (options.cleanupSpeckles && total >= 64) {
    const seen = new Uint8Array(total);
    const compQueue = new Int32Array(total);
    const compPixels: number[] = [];
    const marginX = Math.max(2, Math.round(width * 0.07));
    const marginY = Math.max(2, Math.round(height * 0.13));
    const plaqueBandY = Math.max(3, Math.round(height * 0.22));

    for (let start = 0; start < total; start++) {
      if (seen[start] || out[start * 4 + 3] < 24) continue;
      seen[start] = 1;
      let cHead = 0;
      let cTail = 0;
      compQueue[cTail++] = start;
      compPixels.length = 0;
      let minX = width;
      let maxX = -1;
      let minY = height;
      let maxY = -1;
      let satSum = 0;

      while (cHead < cTail) {
        const idx = compQueue[cHead++];
        compPixels.push(idx);
        const x = idx % width;
        const y = (idx - x) / width;
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
        const o = idx * 4;
        satSum += Math.max(out[o], out[o + 1], out[o + 2]) - Math.min(out[o], out[o + 1], out[o + 2]);

        if (x > 0 && !seen[idx - 1] && out[(idx - 1) * 4 + 3] >= 24) {
          seen[idx - 1] = 1;
          compQueue[cTail++] = idx - 1;
        }
        if (x + 1 < width && !seen[idx + 1] && out[(idx + 1) * 4 + 3] >= 24) {
          seen[idx + 1] = 1;
          compQueue[cTail++] = idx + 1;
        }
        if (y > 0 && !seen[idx - width] && out[(idx - width) * 4 + 3] >= 24) {
          seen[idx - width] = 1;
          compQueue[cTail++] = idx - width;
        }
        if (y + 1 < height && !seen[idx + width] && out[(idx + width) * 4 + 3] >= 24) {
          seen[idx + width] = 1;
          compQueue[cTail++] = idx + width;
        }
      }

      const avgSat = satSum / Math.max(1, compPixels.length);
      const compW = maxX - minX + 1;
      const compH = maxY - minY + 1;
      const fillRatio = compPixels.length / Math.max(1, compW * compH);
      const nearSideEdge = maxX < marginX || minX >= width - marginX;
      const insideTopBand = maxY < marginY;
      const insideBottomBand = minY >= height - marginY;
      const isThinBorderStrip =
        avgSat < 70 &&
        ((compW <= 8 && compH > height * 0.16) || (compH <= 8 && compW > width * 0.16));
      const isHollowPanelBox =
        avgSat < 70 &&
        fillRatio < 0.16 &&
        (compW > width * 0.4 || compH > height * 0.4);
      const isTinyDust = compPixels.length <= 28 && avgSat < 50;
      const isWideTopPlaque =
        maxY < plaqueBandY &&
        compW > compH * 2.1 &&
        compH <= height * 0.14 &&
        avgSat < 88 &&
        compPixels.length <= 4800;
      const isEdgeTextOrPlaque =
        (insideTopBand || insideBottomBand || nearSideEdge) &&
        avgSat < 65 &&
        (compPixels.length <= 4200 || isThinBorderStrip);

      if (
        isTinyDust ||
        isThinBorderStrip ||
        isHollowPanelBox ||
        isWideTopPlaque ||
        isEdgeTextOrPlaque
      ) {
        for (let k = 0; k < compPixels.length; k++) {
          out[compPixels[k] * 4 + 3] = 0;
        }
      }
    }
  }

  return out;
}

export interface RgbaBounds {
  x: number;
  y: number;
  width: number;
  height: number;
}

/**
 * Computes a unified opaque-pixel bounding box across all RGBA frames so empty outer
 * margins can be cropped uniformly without causing frame-to-frame jitter.
 */
export function computeUnifiedRgbaBounds(
  frames: Uint8ClampedArray[],
  width: number,
  height: number,
  paddingPx = 4,
  alphaThreshold = 20
): RgbaBounds {
  if (frames.length === 0 || width <= 0 || height <= 0) {
    return { x: 0, y: 0, width: Math.max(1, width), height: Math.max(1, height) };
  }
  let minX = width;
  let minY = height;
  let maxX = -1;
  let maxY = -1;

  for (const frame of frames) {
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        if (frame[(y * width + x) * 4 + 3] >= alphaThreshold) {
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }
  }

  if (maxX < minX || maxY < minY) {
    return { x: 0, y: 0, width, height };
  }

  const x0 = Math.max(0, minX - paddingPx);
  const y0 = Math.max(0, minY - paddingPx);
  const x1 = Math.min(width, maxX + 1 + paddingPx);
  const y1 = Math.min(height, maxY + 1 + paddingPx);
  return {
    x: x0,
    y: y0,
    width: Math.max(16, x1 - x0),
    height: Math.max(16, y1 - y0),
  };
}

export function cropRgbaBuffer(
  source: Uint8ClampedArray,
  srcW: number,
  crop: RgbaBounds
): Uint8ClampedArray {
  const out = new Uint8ClampedArray(crop.width * crop.height * 4);
  for (let y = 0; y < crop.height; y++) {
    const sy = crop.y + y;
    const srcStart = (sy * srcW + crop.x) * 4;
    const dstStart = y * crop.width * 4;
    out.set(source.subarray(srcStart, srcStart + crop.width * 4), dstStart);
  }
  return out;
}

/**
 * Computes coarse block-matching 2D motion vectors (dx, dy) between two RGBA frames on an 8x8 block grid.
 * Uses luminance + alpha SAD matching with zero-motion preference so backgrounds stay rock-solid.
 */
function estimateBlockMotionField(
  a: Uint8ClampedArray,
  b: Uint8ClampedArray,
  width: number,
  height: number,
  blockSize = 8,
  searchRadius = 5
): { vx: Float32Array; vy: Float32Array; bw: number; bh: number; blockSize: number } {
  const bw = Math.max(1, Math.ceil(width / blockSize));
  const bh = Math.max(1, Math.ceil(height / blockSize));
  const vx = new Float32Array(bw * bh);
  const vy = new Float32Array(bw * bh);

  const luma = (buf: Uint8ClampedArray, px: number, py: number) => {
    const cx = px < 0 ? 0 : px >= width ? width - 1 : px;
    const cy = py < 0 ? 0 : py >= height ? height - 1 : py;
    const i = (cy * width + cx) * 4;
    return buf[i] * 0.3 + buf[i + 1] * 0.59 + buf[i + 2] * 0.11;
  };

  for (let by = 0; by < bh; by++) {
    const y0 = by * blockSize;
    for (let bx = 0; bx < bw; bx++) {
      const x0 = bx * blockSize;
      // Skip transparent or flat static blocks quickly
      let alphaSum = 0;
      let zeroSad = 0;
      for (let dy = 0; dy < blockSize && y0 + dy < height; dy += 2) {
        for (let dx = 0; dx < blockSize && x0 + dx < width; dx += 2) {
          const i = ((y0 + dy) * width + (x0 + dx)) * 4;
          alphaSum += a[i + 3] + b[i + 3];
          zeroSad += Math.abs(luma(a, x0 + dx, y0 + dy) - luma(b, x0 + dx, y0 + dy));
          zeroSad += Math.abs(a[i + 3] - b[i + 3]) * 0.5;
        }
      }
      if (alphaSum < 64 || zeroSad < 45) continue;

      let bestDx = 0;
      let bestDy = 0;
      let bestCost = zeroSad;

      for (let sy = -searchRadius; sy <= searchRadius; sy += 2) {
        for (let sx = -searchRadius; sx <= searchRadius; sx += 2) {
          if (sx === 0 && sy === 0) continue;
          let cost = (Math.abs(sx) + Math.abs(sy)) * 3.5; // slight zero-motion regularization
          for (let dy = 0; dy < blockSize && y0 + dy < height; dy += 2) {
            for (let dx = 0; dx < blockSize && x0 + dx < width; dx += 2) {
              const px = x0 + dx;
              const py = y0 + dy;
              const qx = px + sx;
              const qy = py + sy;
              const cx = qx < 0 ? 0 : qx >= width ? width - 1 : qx;
              const cy = qy < 0 ? 0 : qy >= height ? height - 1 : qy;
              const bi = (cy * width + cx) * 4;
              const ai = (py * width + px) * 4;
              cost += Math.abs(luma(a, px, py) - luma(b, qx, qy)) + Math.abs(a[ai + 3] - b[bi + 3]) * 0.5;
              if (cost >= bestCost) break;
            }
            if (cost >= bestCost) break;
          }
          if (cost < bestCost * 0.94) {
            bestCost = cost;
            bestDx = sx;
            bestDy = sy;
          }
        }
      }

      const bIdx = by * bw + bx;
      vx[bIdx] = bestDx;
      vy[bIdx] = bestDy;
    }
  }

  // Smooth the block vector field with a 3x3 average so limbs deform cleanly
  const svx = new Float32Array(bw * bh);
  const svy = new Float32Array(bw * bh);
  for (let by = 0; by < bh; by++) {
    for (let bx = 0; bx < bw; bx++) {
      let sx = 0;
      let sy = 0;
      let cnt = 0;
      for (let oy = -1; oy <= 1; oy++) {
        const ny = by + oy;
        if (ny < 0 || ny >= bh) continue;
        for (let ox = -1; ox <= 1; ox++) {
          const nx = bx + ox;
          if (nx < 0 || nx >= bw) continue;
          const k = ny * bw + nx;
          sx += vx[k];
          sy += vy[k];
          cnt++;
        }
      }
      const dst = by * bw + bx;
      svx[dst] = sx / Math.max(1, cnt);
      svy[dst] = sy / Math.max(1, cnt);
    }
  }

  return { vx: svx, vy: svy, bw, bh, blockSize };
}

function sampleBilinearRgba(
  buf: Uint8ClampedArray,
  width: number,
  height: number,
  fx: number,
  fy: number,
  out: [number, number, number, number]
): void {
  const cx = fx < 0 ? 0 : fx > width - 1 ? width - 1 : fx;
  const cy = fy < 0 ? 0 : fy > height - 1 ? height - 1 : fy;
  const x0 = Math.floor(cx);
  const y0 = Math.floor(cy);
  const x1 = x0 + 1 < width ? x0 + 1 : x0;
  const y1 = y0 + 1 < height ? y0 + 1 : y0;
  const wx = cx - x0;
  const wy = cy - y0;

  const i00 = (y0 * width + x0) * 4;
  const i10 = (y0 * width + x1) * 4;
  const i01 = (y1 * width + x0) * 4;
  const i11 = (y1 * width + x1) * 4;

  const w00 = (1 - wx) * (1 - wy);
  const w10 = wx * (1 - wy);
  const w01 = (1 - wx) * wy;
  const w11 = wx * wy;

  out[0] = buf[i00] * w00 + buf[i10] * w10 + buf[i01] * w01 + buf[i11] * w11;
  out[1] = buf[i00 + 1] * w00 + buf[i10 + 1] * w10 + buf[i01 + 1] * w01 + buf[i11 + 1] * w11;
  out[2] = buf[i00 + 2] * w00 + buf[i10 + 2] * w10 + buf[i01 + 2] * w01 + buf[i11 + 2] * w11;
  out[3] = buf[i00 + 3] * w00 + buf[i10 + 3] * w10 + buf[i01 + 3] * w01 + buf[i11 + 3] * w11;
}

/**
 * Generates intermediate motion-compensated frames using optical-flow block advection + premultiplied alpha blending.
 * Scales 6- or 12-frame sheets smoothly up to 24–60+ frames without ghosting.
 */
export function interpolateRgbaFrames(
  frames: Uint8ClampedArray[],
  smoothness: number,
  loop = true,
  options?: { width?: number; height?: number; targetTotalFrames?: number }
): Uint8ClampedArray[] {
  if (frames.length <= 1) return frames;
  const clampedSmooth = Math.max(0, Math.min(100, smoothness));
  const requestedTweens =
    options?.targetTotalFrames && options.targetTotalFrames > frames.length
      ? Math.max(1, Math.min(7, Math.ceil(options.targetTotalFrames / frames.length) - 1))
      : clampedSmooth <= 15
        ? 0
        : clampedSmooth >= 95
          ? 3
          : clampedSmooth >= 70
            ? 2
            : 1;
  if (requestedTweens <= 0) return frames;

  const width = options?.width ?? 0;
  const height = options?.height ?? 0;
  const canOpticalWarp = width >= 16 && height >= 16 && frames[0].length === width * height * 4;
  const useSmoothstep = clampedSmooth >= 50;
  const result: Uint8ClampedArray[] = [];
  const pairCount = loop ? frames.length : frames.length - 1;
  const sA: [number, number, number, number] = [0, 0, 0, 0];
  const sB: [number, number, number, number] = [0, 0, 0, 0];

  for (let i = 0; i < frames.length; i++) {
    const a = frames[i];
    result.push(a);
    if (i >= pairCount) continue;

    const b = frames[(i + 1) % frames.length];
    const flow = canOpticalWarp ? estimateBlockMotionField(a, b, width, height) : null;

    for (let step = 1; step <= requestedTweens; step++) {
      const linearT = step / (requestedTweens + 1);
      const t = useSmoothstep ? linearT * linearT * (3 - 2 * linearT) : linearT;
      const blend = new Uint8ClampedArray(a.length);

      if (flow) {
        const { vx, vy, bw, bh, blockSize } = flow;
        for (let y = 0; y < height; y++) {
          const by = Math.min(bh - 1, Math.floor(y / blockSize));
          for (let x = 0; x < width; x++) {
            const bx = Math.min(bw - 1, Math.floor(x / blockSize));
            const bIdx = by * bw + bx;
            const mvx = vx[bIdx];
            const mvy = vy[bIdx];
            // Advect A backward along motion by t and B forward by (1 - t)
            sampleBilinearRgba(a, width, height, x - mvx * t, y - mvy * t, sA);
            sampleBilinearRgba(b, width, height, x + mvx * (1 - t), y + mvy * (1 - t), sB);

            const alpha1 = sA[3] / 255;
            const alpha2 = sB[3] / 255;
            const outA = alpha1 * (1 - t) + alpha2 * t;
            const p = (y * width + x) * 4;
            if (outA <= 0.005) {
              blend[p] = 0;
              blend[p + 1] = 0;
              blend[p + 2] = 0;
              blend[p + 3] = 0;
              continue;
            }
            const pr = sA[0] * alpha1 * (1 - t) + sB[0] * alpha2 * t;
            const pg = sA[1] * alpha1 * (1 - t) + sB[1] * alpha2 * t;
            const pb = sA[2] * alpha1 * (1 - t) + sB[2] * alpha2 * t;
            blend[p] = Math.min(255, Math.round(pr / outA));
            blend[p + 1] = Math.min(255, Math.round(pg / outA));
            blend[p + 2] = Math.min(255, Math.round(pb / outA));
            blend[p + 3] = Math.min(255, Math.round(outA * 255));
          }
        }
      } else {
        for (let p = 0; p < a.length; p += 4) {
          const alpha1 = a[p + 3] / 255;
          const alpha2 = b[p + 3] / 255;
          const outA = alpha1 * (1 - t) + alpha2 * t;
          if (outA <= 0.005) {
            blend[p] = 0;
            blend[p + 1] = 0;
            blend[p + 2] = 0;
            blend[p + 3] = 0;
            continue;
          }
          const pr = a[p] * alpha1 * (1 - t) + b[p] * alpha2 * t;
          const pg = a[p + 1] * alpha1 * (1 - t) + b[p + 1] * alpha2 * t;
          const pb = a[p + 2] * alpha1 * (1 - t) + b[p + 2] * alpha2 * t;
          blend[p] = Math.min(255, Math.round(pr / outA));
          blend[p + 1] = Math.min(255, Math.round(pg / outA));
          blend[p + 2] = Math.min(255, Math.round(pb / outA));
          blend[p + 3] = Math.min(255, Math.round(outA * 255));
        }
      }
      result.push(blend);
    }
  }

  return result;
}

/**
 * Upscales keyframe count (e.g. 6 or 12 frames -> 24, 36, 48, or 60 fluid frames) using optical-flow motion synthesis
 * and returns ready-to-edit SlicedSheetFrame objects with PNG previews.
 */
export function synthesizeOpticalFlowFrames(options: {
  frames: SlicedSheetFrame[];
  targetTotalFrames: number;
  loop?: boolean;
}): SlicedSheetFrame[] {
  const { frames, targetTotalFrames, loop = true } = options;
  if (frames.length <= 1 || targetTotalFrames <= frames.length) return frames;

  const width = frames[0].width;
  const height = frames[0].height;
  const synthesized = interpolateRgbaFrames(
    frames.map((f) => f.rgba),
    96,
    loop,
    { width, height, targetTotalFrames }
  );

  // Sample or return exact targetTotalFrames count when possible
  const canvas = typeof document !== 'undefined' ? document.createElement('canvas') : null;
  const ctx = canvas ? canvas.getContext('2d') : null;
  if (canvas) {
    canvas.width = width;
    canvas.height = height;
  }

  return synthesized.map((rgba, idx) => {
    let previewDataUrl = '';
    if (canvas && ctx) {
      const imgData = ctx.createImageData(width, height);
      imgData.data.set(rgba);
      ctx.putImageData(imgData, 0, 0);
      previewDataUrl = canvas.toDataURL('image/png');
    }
    return {
      index: idx,
      width,
      height,
      rgba,
      previewDataUrl,
    };
  });
}

const TRANSPARENT_INDEX = 255;

function quantizeFrameToPalette(rgba: Uint8ClampedArray): {
  palette: Uint8Array;
  indexed: Uint8Array;
} {
  const pixelCount = rgba.length >> 2;
  const indexed = new Uint8Array(pixelCount);

  // Build 15-bit RGB (5-5-5) histogram for opaque pixels
  const counts = new Int32Array(32768);
  const sumR = new Int32Array(32768);
  const sumG = new Int32Array(32768);
  const sumB = new Int32Array(32768);

  for (let i = 0; i < pixelCount; i++) {
    const o = i * 4;
    if (rgba[o + 3] < 96) continue;
    const r = rgba[o];
    const g = rgba[o + 1];
    const b = rgba[o + 2];
    const bucket = ((r >> 3) << 10) | ((g >> 3) << 5) | (b >> 3);
    counts[bucket]++;
    sumR[bucket] += r;
    sumG[bucket] += g;
    sumB[bucket] += b;
  }

  const activeBuckets: { bucket: number; count: number; r: number; g: number; b: number }[] = [];
  for (let b = 0; b < 32768; b++) {
    const c = counts[b];
    if (c > 0) {
      activeBuckets.push({
        bucket: b,
        count: c,
        r: Math.round(sumR[b] / c),
        g: Math.round(sumG[b] / c),
        b: Math.round(sumB[b] / c),
      });
    }
  }

  // Sort by frequency and sample top + diverse color buckets up to 255 entries
  activeBuckets.sort((a, b) => b.count - a.count);

  const palette = new Uint8Array(256 * 3);
  const bucketToIdx = new Int16Array(32768);
  bucketToIdx.fill(-1);

  const palR = new Uint8Array(255);
  const palG = new Uint8Array(255);
  const palB = new Uint8Array(255);
  let usedColors = 0;

  // Pick diverse representative colors first, then top frequencies
  for (let pass = 0; pass < 2 && usedColors < 255; pass++) {
    const minDistSq = pass === 0 ? 180 : 0;
    for (let i = 0; i < activeBuckets.length && usedColors < 255; i++) {
      const item = activeBuckets[i];
      if (bucketToIdx[item.bucket] >= 0) continue;

      if (minDistSq > 0) {
        let tooClose = false;
        for (let k = 0; k < usedColors; k++) {
          const dr = item.r - palR[k];
          const dg = item.g - palG[k];
          const db = item.b - palB[k];
          if (dr * dr + dg * dg + db * db < minDistSq) {
            tooClose = true;
            break;
          }
        }
        if (tooClose) continue;
      }

      const idx = usedColors++;
      palR[idx] = item.r;
      palG[idx] = item.g;
      palB[idx] = item.b;
      palette[idx * 3] = item.r;
      palette[idx * 3 + 1] = item.g;
      palette[idx * 3 + 2] = item.b;
      bucketToIdx[item.bucket] = idx;
    }
  }

  if (usedColors === 0) {
    usedColors = 1;
  }

  for (let i = 0; i < pixelCount; i++) {
    const o = i * 4;
    if (rgba[o + 3] < 96) {
      indexed[i] = TRANSPARENT_INDEX;
      continue;
    }
    const r = rgba[o];
    const g = rgba[o + 1];
    const b = rgba[o + 2];
    const bucket = ((r >> 3) << 10) | ((g >> 3) << 5) | (b >> 3);
    let mapped = bucketToIdx[bucket];
    if (mapped < 0) {
      let bestIdx = 0;
      let bestDist = Infinity;
      for (let k = 0; k < usedColors; k++) {
        const dr = r - palR[k];
        const dg = g - palG[k];
        const db = b - palB[k];
        const d = dr * dr + dg * dg + db * db;
        if (d < bestDist) {
          bestDist = d;
          bestIdx = k;
        }
      }
      mapped = bestIdx;
      bucketToIdx[bucket] = mapped;
    }
    indexed[i] = mapped;
  }

  return { palette, indexed };
}

function lzwEncodeGif(indexed: Uint8Array, minCodeSize = 8): number[] {
  const clearCode = 1 << minCodeSize;
  const eoiCode = clearCode + 1;
  const bytesOut: number[] = [];
  let bitBuf = 0;
  let bitCount = 0;

  let blockBuf: number[] = [];
  const flushBlock = () => {
    if (blockBuf.length > 0) {
      bytesOut.push(blockBuf.length);
      for (let i = 0; i < blockBuf.length; i++) {
        bytesOut.push(blockBuf[i]);
      }
      blockBuf = [];
    }
  };

  const emitCode = (code: number, size: number) => {
    bitBuf |= code << bitCount;
    bitCount += size;
    while (bitCount >= 8) {
      blockBuf.push(bitBuf & 0xff);
      if (blockBuf.length === 255) flushBlock();
      bitBuf >>= 8;
      bitCount -= 8;
    }
  };

  let codeSize = minCodeSize + 1;
  let nextCode = eoiCode + 1;
  let dict = new Map<number, number>();

  const resetDict = () => {
    dict = new Map<number, number>();
    codeSize = minCodeSize + 1;
    nextCode = eoiCode + 1;
  };

  emitCode(clearCode, codeSize);
  if (indexed.length === 0) {
    emitCode(eoiCode, codeSize);
  } else {
    let prefix = indexed[0];
    for (let i = 1; i < indexed.length; i++) {
      const k = indexed[i];
      const key = (prefix << 8) | k;
      const existing = dict.get(key);
      if (existing !== undefined) {
        prefix = existing;
      } else {
        emitCode(prefix, codeSize);
        if (nextCode < 4096) {
          dict.set(key, nextCode++);
          if (nextCode > 1 << codeSize && codeSize < 12) {
            codeSize++;
          }
        } else {
          emitCode(clearCode, codeSize);
          resetDict();
        }
        prefix = k;
      }
    }
    emitCode(prefix, codeSize);
    emitCode(eoiCode, codeSize);
  }

  if (bitCount > 0) {
    blockBuf.push(bitBuf & 0xff);
  }
  flushBlock();
  bytesOut.push(0x00); // Block terminator
  return bytesOut;
}

/**
 * Pure TypeScript GIF89a animated encoder with per-frame transparency (disposal mode 2)
 * and infinite loop support.
 */
export function encodeRgbaFramesToGif(options: {
  width: number;
  height: number;
  frames: Uint8ClampedArray[];
  /** Centiseconds per frame (1 cs = 10ms, minimum 2 cs). */
  delayCs: number;
  loop?: boolean;
}): Uint8Array {
  const { width, height, frames, loop = true } = options;
  const delay = Math.max(2, Math.min(65535, Math.round(options.delayCs)));
  const out: number[] = [];

  const pushStr = (s: string) => {
    for (let i = 0; i < s.length; i++) out.push(s.charCodeAt(i));
  };
  const pushU16 = (v: number) => {
    out.push(v & 0xff, (v >> 8) & 0xff);
  };

  // GIF89a Header
  pushStr('GIF89a');

  // Logical Screen Descriptor (no global color table; per-frame local tables used for crisp color)
  pushU16(width);
  pushU16(height);
  out.push(0x70); // Global CT = 0, Color Res = 7 (8-bit)
  out.push(TRANSPARENT_INDEX);
  out.push(0x00); // Aspect ratio

  // NETSCAPE2.0 Looping Application Extension
  if (loop && frames.length > 1) {
    out.push(0x21, 0xff, 0x0b);
    pushStr('NETSCAPE2.0');
    out.push(0x03, 0x01);
    pushU16(0); // Loop forever
    out.push(0x00);
  }

  for (const frame of frames) {
    const { palette, indexed } = quantizeFrameToPalette(frame);

    // Graphic Control Extension: disposal = 2 (restore to background), transparent flag = 1
    out.push(0x21, 0xf9, 0x04);
    out.push(0x09); // (2 << 2) | 1
    pushU16(delay);
    out.push(TRANSPARENT_INDEX);
    out.push(0x00);

    // Image Descriptor with Local Color Table (256 entries)
    out.push(0x2c);
    pushU16(0);
    pushU16(0);
    pushU16(width);
    pushU16(height);
    out.push(0x87); // Local Color Table flag=1, size = 7 -> 2^(7+1) = 256 colors

    // Local Color Table
    for (let i = 0; i < palette.length; i++) {
      out.push(palette[i]);
    }

    // LZW Image Data
    const minCodeSize = 8;
    out.push(minCodeSize);
    const lzwBytes = lzwEncodeGif(indexed, minCodeSize);
    for (let i = 0; i < lzwBytes.length; i++) {
      out.push(lzwBytes[i]);
    }
  }

  // GIF Trailer
  out.push(0x3b);
  return new Uint8Array(out);
}

export function gifBytesToDataUrl(bytes: Uint8Array): string {
  const chunkSize = 0x8000;
  let binary = '';
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const sub = bytes.subarray(i, i + chunkSize);
    binary += String.fromCharCode(...sub);
  }
  return `data:image/gif;base64,${btoa(binary)}`;
}

export interface SlicedSheetFrame {
  index: number;
  width: number;
  height: number;
  rgba: Uint8ClampedArray;
  previewDataUrl: string;
}

export interface SheetSliceParams {
  cols: number;
  rows: number;
  maxFrameDim?: number;
  /** Whole-sheet inset percentages (strips outer title banners before grid slicing). */
  sheetTopPct?: number;
  sheetBottomPct?: number;
  sheetLeftPct?: number;
  sheetRightPct?: number;
  /** Per-cell trim percentages (strips per-panel headers/captions/borders). */
  topTrimPct?: number;
  bottomTrimPct?: number;
  sideTrimPct?: number;
  leftTrimPct?: number;
  rightTrimPct?: number;
  /** Crop uniform empty transparent outer margins across all frames without shifting alignment. */
  autoCropBounds?: boolean;
  cutout: CutoutOptions;
}

/**
 * Slices a loaded HTMLImageElement into grid cells, strips optional sheet headers & cell plaques/captions,
 * cuts out black/white background to transparency, optionally tightens the unified alpha bounds,
 * and returns crisp PNG preview URLs + RGBA buffers.
 */
export function sliceImageToTransparentFrames(
  img: HTMLImageElement,
  params: SheetSliceParams
): SlicedSheetFrame[] {
  const cols = Math.max(1, Math.min(12, Math.round(params.cols)));
  const rows = Math.max(1, Math.min(12, Math.round(params.rows)));
  const maxDim = params.maxFrameDim ?? 260;

  const sheetTop = Math.max(0, Math.min(35, params.sheetTopPct ?? 0)) / 100;
  const sheetBottom = Math.max(0, Math.min(35, params.sheetBottomPct ?? 0)) / 100;
  const sheetLeft = Math.max(0, Math.min(35, params.sheetLeftPct ?? 0)) / 100;
  const sheetRight = Math.max(0, Math.min(35, params.sheetRightPct ?? 0)) / 100;

  const topTrim = Math.max(0, Math.min(40, params.topTrimPct ?? 0)) / 100;
  const bottomTrim = Math.max(0, Math.min(40, params.bottomTrimPct ?? 0)) / 100;
  const sideTrim = Math.max(0, Math.min(35, params.sideTrimPct ?? 0)) / 100;
  const leftTrim = Math.max(0, Math.min(35, params.leftTrimPct ?? params.sideTrimPct ?? 0)) / 100;
  const rightTrim = Math.max(0, Math.min(35, params.rightTrimPct ?? params.sideTrimPct ?? 0)) / 100;

  const naturalW = img.naturalWidth || img.width;
  const naturalH = img.naturalHeight || img.height;
  const gridLeft = naturalW * sheetLeft;
  const gridTop = naturalH * sheetTop;
  const gridW = Math.max(16, naturalW * Math.max(0.2, 1 - sheetLeft - sheetRight));
  const gridH = Math.max(16, naturalH * Math.max(0.2, 1 - sheetTop - sheetBottom));

  const cellW = gridW / cols;
  const cellH = gridH / rows;

  const srcCropW = Math.max(8, Math.round(cellW * Math.max(0.2, 1 - leftTrim - rightTrim)));
  const srcCropH = Math.max(8, Math.round(cellH * Math.max(0.2, 1 - topTrim - bottomTrim)));
  const scale = Math.min(1, maxDim / Math.max(srcCropW, srcCropH));
  const outW = Math.max(16, Math.round(srcCropW * scale));
  const outH = Math.max(16, Math.round(srcCropH * scale));
  void sideTrim;

  const workCanvas = document.createElement('canvas');
  workCanvas.width = outW;
  workCanvas.height = outH;
  const ctx = workCanvas.getContext('2d');
  if (!ctx) return [];

  const rawFrames: { index: number; width: number; height: number; rgba: Uint8ClampedArray }[] = [];
  let idx = 0;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const sx = gridLeft + c * cellW + cellW * leftTrim;
      const sy = gridTop + r * cellH + cellH * topTrim;

      ctx.clearRect(0, 0, outW, outH);
      ctx.drawImage(img, sx, sy, srcCropW, srcCropH, 0, 0, outW, outH);
      const imgData = ctx.getImageData(0, 0, outW, outH);
      const cutRgba = cutoutRgbaBackground(imgData.data, outW, outH, params.cutout);

      rawFrames.push({
        index: idx++,
        width: outW,
        height: outH,
        rgba: cutRgba,
      });
    }
  }

  if (params.autoCropBounds && rawFrames.length > 0) {
    const bounds = computeUnifiedRgbaBounds(
      rawFrames.map((f) => f.rgba),
      outW,
      outH,
      4,
      20
    );
    if (bounds.width < outW || bounds.height < outH) {
      const cropCanvas = document.createElement('canvas');
      cropCanvas.width = bounds.width;
      cropCanvas.height = bounds.height;
      const cropCtx = cropCanvas.getContext('2d');
      if (cropCtx) {
        return rawFrames.map((f) => {
          const cropped = cropRgbaBuffer(f.rgba, outW, bounds);
          const imgData = cropCtx.createImageData(bounds.width, bounds.height);
          imgData.data.set(cropped);
          cropCtx.putImageData(imgData, 0, 0);
          return {
            index: f.index,
            width: bounds.width,
            height: bounds.height,
            rgba: cropped,
            previewDataUrl: cropCanvas.toDataURL('image/png'),
          };
        });
      }
    }
  }

  return rawFrames.map((f) => {
    const imgData = ctx.createImageData(f.width, f.height);
    imgData.data.set(f.rgba);
    ctx.putImageData(imgData, 0, 0);
    return {
      ...f,
      previewDataUrl: workCanvas.toDataURL('image/png'),
    };
  });
}

/**
 * Computes an optimal 2D atlas grid (cols x rows) so Infinity Extract Y sequences
 * of any frame count remain safely under browser/GPU texture dimension ceilings.
 */
export function computeAtlasGrid(
  frameCount: number,
  frameWidth: number,
  frameHeight: number,
  maxTextureDim = 4096
): { cols: number; rows: number; width: number; height: number } {
  const safeCount = Math.max(1, Math.round(frameCount));
  const fw = Math.max(1, Math.round(frameWidth));
  const fh = Math.max(1, Math.round(frameHeight));
  const maxColsFit = Math.max(1, Math.floor(maxTextureDim / fw));

  // Keep short sequences (<= 8 frames) as single-row strips if they fit cleanly.
  if (safeCount <= 8 && safeCount * fw <= maxTextureDim) {
    return { cols: safeCount, rows: 1, width: safeCount * fw, height: fh };
  }

  const idealCols = Math.ceil(Math.sqrt((safeCount * fh) / fw));
  const cols = Math.max(1, Math.min(safeCount, maxColsFit, Math.max(2, idealCols)));
  const rows = Math.max(1, Math.ceil(safeCount / cols));
  return {
    cols,
    rows,
    width: cols * fw,
    height: rows * fh,
  };
}

/**
 * Packs any number of RGBA frames into a 2D (cols x rows) transparent PNG/WebP atlas data URL.
 */
export function framesToAtlasDataUrl(
  frames: { width: number; height: number; rgba: Uint8ClampedArray }[],
  requestedCols?: number,
  requestedRows?: number,
  mimeType: 'image/png' | 'image/webp' = 'image/webp',
  quality = 0.92
): {
  dataUrl: string;
  cols: number;
  rows: number;
  width: number;
  height: number;
  frameCount: number;
} {
  if (frames.length === 0 || typeof document === 'undefined') {
    return { dataUrl: '', cols: 1, rows: 1, width: 0, height: 0, frameCount: 0 };
  }
  const fw = frames[0].width;
  const fh = frames[0].height;
  const autoGrid = computeAtlasGrid(frames.length, fw, fh);
  const cols = requestedCols && requestedCols >= 1 ? Math.round(requestedCols) : autoGrid.cols;
  const rows =
    requestedRows && requestedRows >= 1
      ? Math.round(requestedRows)
      : Math.max(1, Math.ceil(frames.length / cols));

  const atlas = document.createElement('canvas');
  atlas.width = cols * fw;
  atlas.height = rows * fh;
  const ctx = atlas.getContext('2d');
  if (!ctx) {
    return { dataUrl: '', cols, rows, width: atlas.width, height: atlas.height, frameCount: frames.length };
  }

  frames.forEach((frame, i) => {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const imgData = ctx.createImageData(frame.width, frame.height);
    imgData.data.set(frame.rgba);
    ctx.putImageData(imgData, col * fw, row * fh);
  });

  return {
    dataUrl: atlas.toDataURL(mimeType, quality),
    cols,
    rows,
    width: atlas.width,
    height: atlas.height,
    frameCount: frames.length,
  };
}

/**
 * Packs RGBA frames horizontally into a single transparent PNG or WebP sprite strip data URL
 * for ultra-smooth variable-speed rAF cross-fade playback on cards in battle.
 */
export function framesToHorizontalStripDataUrl(
  frames: { width: number; height: number; rgba: Uint8ClampedArray }[],
  mimeType: 'image/png' | 'image/webp' = 'image/webp',
  quality = 0.92
): string {
  if (frames.length === 0) return '';
  const fw = frames[0].width;
  const fh = frames[0].height;
  const strip = document.createElement('canvas');
  strip.width = fw * frames.length;
  strip.height = fh;
  const ctx = strip.getContext('2d');
  if (!ctx) return '';

  frames.forEach((frame, i) => {
    const imgData = ctx.createImageData(frame.width, frame.height);
    imgData.data.set(frame.rgba);
    ctx.putImageData(imgData, i * fw, 0);
  });

  return strip.toDataURL(mimeType, quality);
}

/**
 * Applies UV cinema post-processing to an RGBA frame:
 * - Spill suppression / de-fringing on semi-transparent borders
 * - Rim-light edge luminance boost
 * - Subtle UV heat-wave displacement for dark-fantasy kinetic energy
 */
export function applyExtractYCinemaPass(
  rgba: Uint8ClampedArray,
  width: number,
  height: number,
  uvFx: Partial<ExtractYUvFxConfig>,
  phase = 0
): Uint8ClampedArray {
  const spill = Math.max(0, Math.min(1, uvFx.spillSuppression ?? 0));
  const rim = Math.max(0, Math.min(1, uvFx.rimBloom ?? 0));
  const wave = Math.max(0, Math.min(1, uvFx.uvWaveIntensity ?? 0));
  const chroma = Math.max(0, Math.min(1, uvFx.chromaticEdge ?? 0));

  if (spill <= 0.01 && rim <= 0.01 && wave <= 0.01 && chroma <= 0.01) {
    return rgba;
  }

  const out = new Uint8ClampedArray(rgba.length);
  const twoPi = Math.PI * 2;
  const maxShiftX = wave * 3.5;

  for (let y = 0; y < height; y++) {
    const ny = y / Math.max(1, height - 1);
    const waveShift =
      wave > 0.01 ? Math.sin(ny * twoPi * 2.2 + phase * twoPi) * maxShiftX : 0;

    for (let x = 0; x < width; x++) {
      const srcX = Math.max(0, Math.min(width - 1, Math.round(x + waveShift)));
      const srcIdx = (y * width + srcX) * 4;
      const dstIdx = (y * width + x) * 4;

      let r = rgba[srcIdx];
      let g = rgba[srcIdx + 1];
      let b = rgba[srcIdx + 2];
      const a = rgba[srcIdx + 3];

      if (a > 0) {
        if (chroma > 0.02 && a < 245) {
          const rx = Math.max(0, Math.min(width - 1, srcX + Math.round(chroma * 2)));
          const bx = Math.max(0, Math.min(width - 1, srcX - Math.round(chroma * 2)));
          r = rgba[(y * width + rx) * 4];
          b = rgba[(y * width + bx) * 4 + 2];
        }

        // Spill suppression removes dark border contamination at semi-transparent edges
        if (spill > 0.01 && a < 235) {
          const edgeRatio = 1 - a / 255;
          const lift = 1 + spill * 0.42 * edgeRatio;
          r = Math.min(255, Math.round(r * lift));
          g = Math.min(255, Math.round(g * lift));
          b = Math.min(255, Math.round(b * lift));
        }

        // Rim-light highlight around outer silhouette edges
        if (rim > 0.01 && a >= 24 && a <= 230) {
          const rimBoost = rim * 38 * (1 - Math.abs(a - 128) / 128);
          r = Math.min(255, Math.round(r + rimBoost * 1.05));
          g = Math.min(255, Math.round(g + rimBoost * 0.85));
          b = Math.min(255, Math.round(b + rimBoost * 0.55));
        }
      }

      out[dstIdx] = r;
      out[dstIdx + 1] = g;
      out[dstIdx + 2] = b;
      out[dstIdx + 3] = a;
    }
  }

  return out;
}

function decodeBase64ToBytes(b64: string): Uint8Array {
  const binary = atob(b64);
  const out = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    out[i] = binary.charCodeAt(i);
  }
  return out;
}

/**
 * Extracts raw VP8 / VP8L / ALPH bitstream sub-chunks from a single-frame WebP RIFF container.
 */
export function extractWebpFrameSubchunks(singleFrameWebp: Uint8Array): {
  chunks: Uint8Array[];
  hasAlpha: boolean;
} {
  if (
    singleFrameWebp.length < 12 ||
    String.fromCharCode(...singleFrameWebp.subarray(0, 4)) !== 'RIFF' ||
    String.fromCharCode(...singleFrameWebp.subarray(8, 12)) !== 'WEBP'
  ) {
    return { chunks: [], hasAlpha: false };
  }

  const chunks: Uint8Array[] = [];
  let hasAlpha = false;
  let offset = 12;

  while (offset + 8 <= singleFrameWebp.length) {
    const fourcc = String.fromCharCode(...singleFrameWebp.subarray(offset, offset + 4));
    const size =
      singleFrameWebp[offset + 4] |
      (singleFrameWebp[offset + 5] << 8) |
      (singleFrameWebp[offset + 6] << 16) |
      (singleFrameWebp[offset + 7] << 24);
    const paddedSize = size + (size & 1);
    const end = Math.min(singleFrameWebp.length, offset + 8 + paddedSize);

    if (fourcc === 'ALPH' || fourcc === 'VP8 ' || fourcc === 'VP8L') {
      if (fourcc === 'ALPH' || fourcc === 'VP8L') {
        hasAlpha = true;
      }
      chunks.push(singleFrameWebp.subarray(offset, end));
    }

    offset += 8 + paddedSize;
    if (paddedSize <= 0) break;
  }

  return { chunks, hasAlpha };
}

/**
 * Pure-TypeScript Animated WebP (RIFF / VP8X / ANIM / ANMF) muxer.
 * Wraps browser-encoded single-frame WebP payloads into a looping transparent Animated WebP.
 */
export function muxSingleWebpFramesToAnimatedWebp(options: {
  width: number;
  height: number;
  frameWebpPayloads: Uint8Array[];
  frameDurationMs: number;
  loopCount?: number;
}): Uint8Array | null {
  const { width, height, frameWebpPayloads, frameDurationMs, loopCount = 0 } = options;
  if (width <= 0 || height <= 0 || frameWebpPayloads.length === 0) return null;

  const duration = Math.max(16, Math.min(0xffffff, Math.round(frameDurationMs)));
  let overallAlpha = false;
  const anmfChunks: Uint8Array[] = [];

  for (const rawWebp of frameWebpPayloads) {
    const { chunks, hasAlpha } = extractWebpFrameSubchunks(rawWebp);
    if (chunks.length === 0) return null;
    if (hasAlpha) overallAlpha = true;

    let subBytesLen = 0;
    for (const c of chunks) subBytesLen += c.length;

    const payloadLen = 16 + subBytesLen;
    const paddedPayloadLen = payloadLen + (payloadLen & 1);
    const chunk = new Uint8Array(8 + paddedPayloadLen);

    // 'ANMF' header
    chunk[0] = 0x41; // A
    chunk[1] = 0x4e; // N
    chunk[2] = 0x4d; // M
    chunk[3] = 0x46; // F
    chunk[4] = payloadLen & 0xff;
    chunk[5] = (payloadLen >> 8) & 0xff;
    chunk[6] = (payloadLen >> 16) & 0xff;
    chunk[7] = (payloadLen >> 24) & 0xff;

    // Frame X = 0, Frame Y = 0 (bytes 8..13 are 0)
    const wm1 = width - 1;
    const hm1 = height - 1;
    chunk[14] = wm1 & 0xff;
    chunk[15] = (wm1 >> 8) & 0xff;
    chunk[16] = (wm1 >> 16) & 0xff;
    chunk[17] = hm1 & 0xff;
    chunk[18] = (hm1 >> 8) & 0xff;
    chunk[19] = (hm1 >> 16) & 0xff;
    chunk[20] = duration & 0xff;
    chunk[21] = (duration >> 8) & 0xff;
    chunk[22] = (duration >> 16) & 0xff;
    // Flags: bit 0 = disposal (1 = dispose to background), bit 1 = blending (1 = do not blend) -> 0x03
    chunk[23] = 0x03;

    let cursor = 24;
    for (const sub of chunks) {
      chunk.set(sub, cursor);
      cursor += sub.length;
    }

    anmfChunks.push(chunk);
  }

  // VP8X chunk (8 header + 10 payload = 18 bytes)
  const vp8x = new Uint8Array(18);
  vp8x.set([0x56, 0x50, 0x38, 0x58, 10, 0, 0, 0], 0); // 'VP8X', len 10
  vp8x[8] = 0x02 | (overallAlpha ? 0x10 : 0x00); // Animation flag + Alpha flag
  const cw = width - 1;
  const ch = height - 1;
  vp8x[12] = cw & 0xff;
  vp8x[13] = (cw >> 8) & 0xff;
  vp8x[14] = (cw >> 16) & 0xff;
  vp8x[15] = ch & 0xff;
  vp8x[16] = (ch >> 8) & 0xff;
  vp8x[17] = (ch >> 16) & 0xff;

  // ANIM chunk (8 header + 6 payload = 14 bytes)
  const anim = new Uint8Array(14);
  anim.set([0x41, 0x4e, 0x49, 0x4d, 6, 0, 0, 0], 0); // 'ANIM', len 6
  // BGRA background = 0,0,0,0 (bytes 8..11)
  anim[12] = loopCount & 0xff;
  anim[13] = (loopCount >> 8) & 0xff;

  let totalAnmfBytes = 0;
  for (const a of anmfChunks) totalAnmfBytes += a.length;

  const riffPayloadSize = 4 + vp8x.length + anim.length + totalAnmfBytes; // 'WEBP' + chunks
  const out = new Uint8Array(8 + riffPayloadSize);
  out.set([0x52, 0x49, 0x46, 0x46], 0); // 'RIFF'
  out[4] = riffPayloadSize & 0xff;
  out[5] = (riffPayloadSize >> 8) & 0xff;
  out[6] = (riffPayloadSize >> 16) & 0xff;
  out[7] = (riffPayloadSize >> 24) & 0xff;
  out.set([0x57, 0x45, 0x42, 0x50], 8); // 'WEBP'
  out.set(vp8x, 12);
  out.set(anim, 12 + vp8x.length);

  let pos = 12 + vp8x.length + anim.length;
  for (const a of anmfChunks) {
    out.set(a, pos);
    pos += a.length;
  }

  return out;
}

/**
 * Encodes RGBA animation frames into a true-color transparent Animated WebP binary
 * using the browser's native WebP canvas encoder per frame + RIFF ANMF muxing.
 */
export function encodeRgbaFramesToAnimatedWebp(options: {
  width: number;
  height: number;
  frames: Uint8ClampedArray[];
  frameDurationMs: number;
  quality?: number;
  loop?: boolean;
}): Uint8Array | null {
  if (typeof document === 'undefined') return null;
  const { width, height, frames, frameDurationMs, quality = 0.92, loop = true } = options;
  if (frames.length === 0 || width <= 0 || height <= 0) return null;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const payloads: Uint8Array[] = [];
  for (const rgba of frames) {
    const imgData = ctx.createImageData(width, height);
    imgData.data.set(rgba);
    ctx.putImageData(imgData, 0, 0);
    const dataUrl = canvas.toDataURL('image/webp', quality);
    if (!dataUrl.startsWith('data:image/webp;base64,')) {
      return null;
    }
    const b64 = dataUrl.slice('data:image/webp;base64,'.length);
    payloads.push(decodeBase64ToBytes(b64));
  }

  return muxSingleWebpFramesToAnimatedWebp({
    width,
    height,
    frameWebpPayloads: payloads,
    frameDurationMs,
    loopCount: loop ? 0 : 1,
  });
}

export function webpBytesToDataUrl(bytes: Uint8Array): string {
  const chunkSize = 0x8000;
  let binary = '';
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const sub = bytes.subarray(i, i + chunkSize);
    binary += String.fromCharCode(...sub);
  }
  return `data:image/webp;base64,${btoa(binary)}`;
}

export interface ExtractYWebpPackage {
  animatedWebpUrl: string;
  webpStripUrl: string;
  cols: number;
  rows: number;
  animatedWebpBytes: Uint8Array | null;
  frameCount: number;
  tweenedCount: number;
  width: number;
  height: number;
}

/**
 * Encodes sliced RGBA Extract Y frames directly into a true-color transparent Animated WebP
 * plus a compact horizontal/2D multi-row WebP RGBA atlas for 60fps canvas compositing.
 */
export function encodeExtractYWebpPackage(options: {
  frames: { width: number; height: number; rgba: Uint8ClampedArray }[];
  smoothness?: number;
  frameDurationMs?: number;
  quality?: number;
  loop?: boolean;
  uvFx?: Partial<ExtractYUvFxConfig>;
}): ExtractYWebpPackage | null {
  const {
    frames,
    smoothness = 75,
    frameDurationMs = 150,
    quality = 0.92,
    loop = true,
    uvFx,
  } = options;
  if (frames.length === 0) return null;

  const width = frames[0].width;
  const height = frames[0].height;
  const processedFrames = uvFx
    ? frames.map((f, idx) => ({
        ...f,
        rgba: applyExtractYCinemaPass(f.rgba, f.width, f.height, uvFx, idx / Math.max(1, frames.length)),
      }))
    : frames;
  const rawBuffers = processedFrames.map((f) => f.rgba);
  const smoothBuffers = interpolateRgbaFrames(rawBuffers, smoothness, loop, { width, height });
  const tweenMultiplier = Math.max(1, smoothBuffers.length / Math.max(1, rawBuffers.length));
  const scaledFrameMs = Math.max(24, Math.round(frameDurationMs / tweenMultiplier));

  const webpBytes = encodeRgbaFramesToAnimatedWebp({
    width,
    height,
    frames: smoothBuffers,
    frameDurationMs: scaledFrameMs,
    quality,
    loop,
  });

  const atlas = framesToAtlasDataUrl(processedFrames, undefined, undefined, 'image/webp', quality);
  const webpStripUrl = atlas.dataUrl;
  const animatedWebpUrl = webpBytes ? webpBytesToDataUrl(webpBytes) : webpStripUrl;

  return {
    animatedWebpUrl,
    webpStripUrl,
    cols: atlas.cols,
    rows: atlas.rows,
    animatedWebpBytes: webpBytes,
    frameCount: frames.length,
    tweenedCount: smoothBuffers.length,
    width,
    height,
  };
}

/**
 * Samples frames from an uploaded or bundled video (.webm / .mp4 / .mov) into RGBA frames
 * with optional Extract Y background cutout so videos join the same Infinity timeline.
 */
export async function extractFramesFromVideoFile(
  fileOrUrl: File | string,
  options?: {
    maxFrames?: number;
    maxFrameDim?: number;
    fps?: number;
    cutout?: CutoutOptions;
  }
): Promise<SlicedSheetFrame[]> {
  if (typeof document === 'undefined') return [];
  const maxFrames = Math.max(2, Math.min(120, options?.maxFrames ?? 60));
  const maxDim = Math.max(64, Math.min(720, options?.maxFrameDim ?? 440));
  const cutoutOpts = options?.cutout;

  const isFile = typeof fileOrUrl !== 'string';
  const objectUrl = isFile ? URL.createObjectURL(fileOrUrl) : fileOrUrl;

  const video = document.createElement('video');
  video.muted = true;
  video.playsInline = true;
  video.crossOrigin = 'anonymous';
  video.preload = 'auto';
  video.src = objectUrl;

  try {
    await new Promise<void>((resolve, reject) => {
      const onLoaded = () => {
        cleanup();
        resolve();
      };
      const onErr = () => {
        cleanup();
        reject(new Error('Failed to decode video metadata.'));
      };
      const cleanup = () => {
        video.removeEventListener('loadeddata', onLoaded);
        video.removeEventListener('error', onErr);
      };
      video.addEventListener('loadeddata', onLoaded);
      video.addEventListener('error', onErr);
    });

    const duration = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 2.0;
    const vw = video.videoWidth || 440;
    const vh = video.videoHeight || 440;
    const scale = Math.min(1, maxDim / Math.max(vw, vh));
    const outW = Math.max(16, Math.round(vw * scale));
    const outH = Math.max(16, Math.round(vh * scale));

    const targetFps = Math.max(4, Math.min(60, options?.fps ?? 24));
    const sampleCount = Math.max(2, Math.min(maxFrames, Math.round(duration * targetFps)));

    const canvas = document.createElement('canvas');
    canvas.width = outW;
    canvas.height = outH;
    const ctx = canvas.getContext('2d');
    if (!ctx) return [];

    const extracted: SlicedSheetFrame[] = [];
    for (let i = 0; i < sampleCount; i++) {
      const t = sampleCount === 1 ? 0 : (i / Math.max(1, sampleCount - 1)) * Math.max(0.02, duration - 0.02);
      await new Promise<void>((resolve) => {
        const onSeeked = () => {
          video.removeEventListener('seeked', onSeeked);
          resolve();
        };
        video.addEventListener('seeked', onSeeked);
        video.currentTime = t;
      });
      ctx.clearRect(0, 0, outW, outH);
      ctx.drawImage(video, 0, 0, outW, outH);
      const raw = ctx.getImageData(0, 0, outW, outH).data;
      const processed = cutoutOpts ? cutoutRgbaBackground(raw, outW, outH, cutoutOpts) : new Uint8ClampedArray(raw);
      const imgData = ctx.createImageData(outW, outH);
      imgData.data.set(processed);
      ctx.putImageData(imgData, 0, 0);
      extracted.push({
        index: i,
        width: outW,
        height: outH,
        rgba: processed,
        previewDataUrl: canvas.toDataURL('image/png'),
      });
    }
    return extracted;
  } finally {
    if (isFile) {
      URL.revokeObjectURL(objectUrl);
    }
  }
}

export interface VideoExportResult {
  blob: Blob;
  url: string;
  mimeType: string;
  extension: 'webm' | 'mp4';
}

/**
 * Records smoothstep-interpolated RGBA frames to either WebM (with VP9/VP8 alpha support)
 * or MP4 (when MediaRecorder supports MP4 muxing in the browser, otherwise falls back cleanly to WebM).
 */
export async function encodeRgbaFramesToVideoBlob(options: {
  width: number;
  height: number;
  frames: { width: number; height: number; rgba: Uint8ClampedArray }[];
  frameDurationMs: number;
  format: 'webm' | 'mp4';
  smoothness?: number;
  loops?: number;
  uvFx?: Partial<ExtractYUvFxConfig>;
}): Promise<VideoExportResult | null> {
  if (typeof document === 'undefined' || typeof MediaRecorder === 'undefined') return null;
  const {
    width,
    height,
    frames,
    frameDurationMs,
    format,
    smoothness = 75,
    loops = 2,
    uvFx,
  } = options;
  if (frames.length === 0 || width <= 0 || height <= 0) return null;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  if (typeof canvas.captureStream !== 'function') return null;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const candidateTypes =
    format === 'mp4'
      ? ['video/mp4;codecs=avc1.42E01E', 'video/mp4', 'video/webm;codecs=vp9', 'video/webm']
      : ['video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm'];
  const mimeType = candidateTypes.find((t) => MediaRecorder.isTypeSupported(t)) ?? 'video/webm';
  const extension: 'webm' | 'mp4' = mimeType.includes('mp4') ? 'mp4' : 'webm';

  const processed = uvFx
    ? frames.map((f, idx) => applyExtractYCinemaPass(f.rgba, width, height, uvFx, idx / Math.max(1, frames.length)))
    : frames.map((f) => f.rgba);
  const targetVideoFrames = Math.max(24, frames.length * (smoothness >= 75 ? 3 : 2));
  const smooth = interpolateRgbaFrames(processed, smoothness, true, {
    width,
    height,
    targetTotalFrames: targetVideoFrames,
  });

  const totalLoopMs = Math.max(420, frames.length * frameDurationMs);
  const perFrameMs = Math.max(16, Math.round(totalLoopMs / Math.max(1, smooth.length)));

  const stream = canvas.captureStream(60);
  const recorder = new MediaRecorder(stream, {
    mimeType,
    videoBitsPerSecond: 6_000_000,
  });
  const chunks: BlobPart[] = [];
  recorder.ondataavailable = (ev) => {
    if (ev.data && ev.data.size > 0) chunks.push(ev.data);
  };

  return new Promise<VideoExportResult>((resolve) => {
    recorder.onstop = () => {
      const blob = new Blob(chunks, { type: mimeType });
      resolve({
        blob,
        url: URL.createObjectURL(blob),
        mimeType,
        extension,
      });
    };

    recorder.start();
    let step = 0;
    const totalSteps = smooth.length * Math.max(1, loops);
    const timer = window.setInterval(() => {
      if (step >= totalSteps) {
        window.clearInterval(timer);
        if (recorder.state !== 'inactive') recorder.stop();
        return;
      }
      const frameRgba = smooth[step % smooth.length];
      ctx.clearRect(0, 0, width, height);
      const imgData = ctx.createImageData(width, height);
      imgData.data.set(frameRgba);
      ctx.putImageData(imgData, 0, 0);
      step++;
    }, perFrameMs);
  });
}

export function buildAtlasManifestJson(options: {
  name: string;
  frameCount: number;
  cols: number;
  rows: number;
  frameWidth: number;
  frameHeight: number;
  durationMs: number;
  uvFx?: Partial<ExtractYUvFxConfig>;
}): string {
  return JSON.stringify(
    {
      name: options.name,
      engine: 'abyssal-extract-y-infinity',
      frameCount: options.frameCount,
      cols: options.cols,
      rows: options.rows,
      frameWidth: options.frameWidth,
      frameHeight: options.frameHeight,
      durationMs: options.durationMs,
      uvFx: options.uvFx ?? DEFAULT_EXTRACT_Y_UV_FX,
    },
    null,
    2
  );
}



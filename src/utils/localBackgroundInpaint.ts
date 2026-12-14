export type CharacterMaskCoverage = 'tight' | 'balanced' | 'wide';

export interface NormalizedPoint {
  /** 0..1000 normalized X coordinate */
  x: number;
  /** 0..1000 normalized Y coordinate */
  y: number;
}

export interface DetectedMaskRegion {
  points: NormalizedPoint[];
}

export interface LocalEraseResult {
  imageDataUrl: string;
  mask: Uint8Array;
  width: number;
  height: number;
}

interface CoverageParams {
  colorThresh: number;
  edgeThresh: number;
  dilateRadius: number;
  fallbackWidthRatio: number;
}

const COVERAGE_CONFIG: Record<CharacterMaskCoverage, CoverageParams> = {
  tight: {
    colorThresh: 34,
    edgeThresh: 40,
    dilateRadius: 3,
    fallbackWidthRatio: 0.44,
  },
  balanced: {
    colorThresh: 25,
    edgeThresh: 28,
    dilateRadius: 5,
    fallbackWidthRatio: 0.56,
  },
  wide: {
    colorThresh: 18,
    edgeThresh: 21,
    dilateRadius: 8,
    fallbackWidthRatio: 0.68,
  },
};

function pointInPolygon(px: number, py: number, poly: NormalizedPoint[]): boolean {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i].x;
    const yi = poly[i].y;
    const xj = poly[j].x;
    const yj = poly[j].y;
    const intersect =
      yi > py !== yj > py && px < ((xj - xi) * (py - yi)) / (yj - yi + 1e-6) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

/** Dilate a binary (0 | 255) mask by a circular radius in pixels. */
export function dilateBinaryMask(
  mask: Uint8Array,
  width: number,
  height: number,
  radius: number
): Uint8Array {
  if (radius <= 0) return new Uint8Array(mask);
  const out = new Uint8Array(mask);
  const r2 = radius * radius;
  const offsets: Array<[number, number]> = [];
  for (let dy = -radius; dy <= radius; dy++) {
    for (let dx = -radius; dx <= radius; dx++) {
      if (dx * dx + dy * dy <= r2) offsets.push([dx, dy]);
    }
  }
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (mask[y * width + x] === 0) continue;
      for (let k = 0; k < offsets.length; k++) {
        const nx = x + offsets[k][0];
        const ny = y + offsets[k][1];
        if (nx >= 0 && nx < width && ny >= 0 && ny < height) {
          out[ny * width + nx] = 255;
        }
      }
    }
  }
  return out;
}

/** Morphological close (dilate then erode) to seal small armor/torso holes. */
function closeBinaryMask(
  mask: Uint8Array,
  width: number,
  height: number,
  radius: number
): Uint8Array {
  const dilated = dilateBinaryMask(mask, width, height, radius);
  const eroded = new Uint8Array(dilated.length);
  const r2 = radius * radius;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (dilated[y * width + x] === 0) continue;
      let allSet = true;
      for (let dy = -radius; dy <= radius && allSet; dy++) {
        const ny = y + dy;
        if (ny < 0 || ny >= height) {
          allSet = false;
          break;
        }
        for (let dx = -radius; dx <= radius; dx++) {
          if (dx * dx + dy * dy > r2) continue;
          const nx = x + dx;
          if (nx < 0 || nx >= width || dilated[ny * width + nx] === 0) {
            allSet = false;
            break;
          }
        }
      }
      if (allSet) eroded[y * width + x] = 255;
    }
  }
  return eroded;
}

/**
 * Keep connected foreground components that touch the central portrait region
 * and meet a minimum area threshold so stray wall/sky speckles stay untouched.
 */
function keepMainSubjectComponents(
  mask: Uint8Array,
  width: number,
  height: number,
  minAreaRatio = 0.01
): Uint8Array {
  const visited = new Uint8Array(mask.length);
  const out = new Uint8Array(mask.length);
  const queue = new Int32Array(mask.length);
  const minArea = Math.max(16, Math.round(width * height * minAreaRatio));

  for (let i = 0; i < mask.length; i++) {
    if (mask[i] === 0 || visited[i]) continue;
    let head = 0;
    let tail = 0;
    queue[tail++] = i;
    visited[i] = 1;
    let touchesCenterBand = false;

    while (head < tail) {
      const idx = queue[head++];
      const x = idx % width;
      const y = (idx / width) | 0;
      if (x >= width * 0.16 && x <= width * 0.84 && y >= height * 0.12 && y <= height * 0.92) {
        touchesCenterBand = true;
      }
      if (x > 0 && mask[idx - 1] && !visited[idx - 1]) {
        visited[idx - 1] = 1;
        queue[tail++] = idx - 1;
      }
      if (x + 1 < width && mask[idx + 1] && !visited[idx + 1]) {
        visited[idx + 1] = 1;
        queue[tail++] = idx + 1;
      }
      if (y > 0 && mask[idx - width] && !visited[idx - width]) {
        visited[idx - width] = 1;
        queue[tail++] = idx - width;
      }
      if (y + 1 < height && mask[idx + width] && !visited[idx + width]) {
        visited[idx + width] = 1;
        queue[tail++] = idx + width;
      }
    }

    if (touchesCenterBand && tail >= minArea) {
      for (let k = 0; k < tail; k++) {
        out[queue[k]] = 255;
      }
    }
  }
  return out;
}

interface BackgroundReferenceBands {
  leftBg: Float32Array;
  rightBg: Float32Array;
  topBg: Float32Array;
  bottomBg: Float32Array;
  marginSaturation: number;
}

function sampleBackgroundBands(
  rgba: Uint8ClampedArray,
  width: number,
  height: number
): BackgroundReferenceBands {
  const marginCols = Math.max(3, Math.floor(width * 0.09));
  const marginRows = Math.max(3, Math.floor(height * 0.07));
  const leftBg = new Float32Array(height * 3);
  const rightBg = new Float32Array(height * 3);
  const topBg = new Float32Array(width * 3);
  const bottomBg = new Float32Array(width * 3);

  let satSum = 0;
  let satCount = 0;

  for (let y = 0; y < height; y++) {
    let lr = 0;
    let lg = 0;
    let lb = 0;
    let rr = 0;
    let rg = 0;
    let rb = 0;
    for (let dx = 0; dx < marginCols; dx++) {
      const li = (y * width + dx) * 4;
      const lR = rgba[li];
      const lG = rgba[li + 1];
      const lB = rgba[li + 2];
      lr += lR;
      lg += lG;
      lb += lB;

      const ri = (y * width + (width - 1 - dx)) * 4;
      const rR = rgba[ri];
      const rG = rgba[ri + 1];
      const rB = rgba[ri + 2];
      rr += rR;
      rg += rG;
      rb += rB;

      satSum += Math.max(lR, lG, lB) - Math.min(lR, lG, lB);
      satSum += Math.max(rR, rG, rB) - Math.min(rR, rG, rB);
      satCount += 2;
    }
    leftBg[y * 3] = lr / marginCols;
    leftBg[y * 3 + 1] = lg / marginCols;
    leftBg[y * 3 + 2] = lb / marginCols;
    rightBg[y * 3] = rr / marginCols;
    rightBg[y * 3 + 1] = rg / marginCols;
    rightBg[y * 3 + 2] = rb / marginCols;
  }

  for (let x = 0; x < width; x++) {
    let tr = 0;
    let tg = 0;
    let tb = 0;
    let br = 0;
    let bg = 0;
    let bb = 0;
    for (let dy = 0; dy < marginRows; dy++) {
      const ti = (dy * width + x) * 4;
      tr += rgba[ti];
      tg += rgba[ti + 1];
      tb += rgba[ti + 2];

      const bi = ((height - 1 - dy) * width + x) * 4;
      br += rgba[bi];
      bg += rgba[bi + 1];
      bb += rgba[bi + 2];
    }
    topBg[x * 3] = tr / marginRows;
    topBg[x * 3 + 1] = tg / marginRows;
    topBg[x * 3 + 2] = tb / marginRows;
    bottomBg[x * 3] = br / marginRows;
    bottomBg[x * 3 + 1] = bg / marginRows;
    bottomBg[x * 3 + 2] = bb / marginRows;
  }

  return {
    leftBg,
    rightBg,
    topBg,
    bottomBg,
    marginSaturation: satCount > 0 ? satSum / satCount : 20,
  };
}

function computePixelBgDistance(
  r: number,
  g: number,
  b: number,
  x: number,
  y: number,
  width: number,
  height: number,
  bands: BackgroundReferenceBands
): number {
  let lr = 0;
  let lg = 0;
  let lb = 0;
  let rr = 0;
  let rg = 0;
  let rb = 0;
  let cnt = 0;
  for (let dy = -2; dy <= 2; dy++) {
    const ry = Math.min(height - 1, Math.max(0, y + dy));
    lr += bands.leftBg[ry * 3];
    lg += bands.leftBg[ry * 3 + 1];
    lb += bands.leftBg[ry * 3 + 2];
    rr += bands.rightBg[ry * 3];
    rg += bands.rightBg[ry * 3 + 1];
    rb += bands.rightBg[ry * 3 + 2];
    cnt++;
  }
  const dLeft = Math.hypot(r - lr / cnt, g - lg / cnt, b - lb / cnt);
  const dRight = Math.hypot(r - rr / cnt, g - rg / cnt, b - rb / cnt);
  let minD = Math.min(dLeft, dRight);

  // Upper region can match sky/vault ceiling; lower region can match stone floor strip.
  if (y < height * 0.34) {
    const dTop = Math.hypot(
      r - bands.topBg[x * 3],
      g - bands.topBg[x * 3 + 1],
      b - bands.topBg[x * 3 + 2]
    );
    minD = Math.min(minD, dTop);
  } else if (y > height * 0.72) {
    const dBot = Math.hypot(
      r - bands.bottomBg[x * 3],
      g - bands.bottomBg[x * 3 + 1],
      b - bands.bottomBg[x * 3 + 2]
    );
    minD = Math.min(minD, dBot * 1.05);
  }
  return minD;
}

/**
 * Build a binary removal mask (`255` = character/foreground to erase, `0` = background)
 * either from AI Vision normalized polygons or via multi-band background modeling +
 * hysteresis region growing (catches extended weapons, armor, capes, and foreground glow).
 */
export function buildCharacterRemovalMask(
  rgba: Uint8ClampedArray,
  width: number,
  height: number,
  options?: {
    regions?: DetectedMaskRegion[];
    coverage?: CharacterMaskCoverage;
  }
): Uint8Array {
  const coverage = options?.coverage ?? 'balanced';
  const cfg = COVERAGE_CONFIG[coverage];
  const mask = new Uint8Array(width * height);

  const validRegions = (options?.regions ?? []).filter((r) => r.points && r.points.length >= 3);

  if (validRegions.length > 0) {
    for (let y = 0; y < height; y++) {
      const ny = (y / Math.max(1, height - 1)) * 1000;
      for (let x = 0; x < width; x++) {
        const nx = (x / Math.max(1, width - 1)) * 1000;
        for (let r = 0; r < validRegions.length; r++) {
          if (pointInPolygon(nx, ny, validRegions[r].points)) {
            mask[y * width + x] = 255;
            break;
          }
        }
      }
    }
    const radius = Math.max(2, Math.round((cfg.dilateRadius * Math.max(width, height)) / 320));
    return dilateBinaryMask(mask, width, height, radius);
  }

  const bands = sampleBackgroundBands(rgba, width, height);
  const bgDistMap = new Float32Array(width * height);
  const xPad = Math.max(4, Math.floor(width * 0.07));
  const yTop = Math.max(3, Math.floor(height * 0.06));
  const yBot = Math.min(height - 2, Math.floor(height * 0.97));

  const hysteresisLow = new Uint8Array(width * height);

  for (let y = yTop; y < yBot; y++) {
    const yn = (y / height - 0.54) / 0.45;
    for (let x = xPad; x < width - xPad; x++) {
      const xn = (x / width - 0.5) / (cfg.fallbackWidthRatio * 0.52);
      const radial2 = xn * xn + yn * yn * 0.86;
      if (radial2 > 1.32) continue;

      const idx = y * width + x;
      const p4 = idx * 4;
      const r = rgba[p4];
      const g = rgba[p4 + 1];
      const b = rgba[p4 + 2];

      const bgDist = computePixelBgDistance(r, g, b, x, y, width, height, bands);
      bgDistMap[idx] = bgDist;

      // Local gradient energy
      const iRight = (y * width + Math.min(width - 1, x + 1)) * 4;
      const iDown = (Math.min(height - 1, y + 1) * width + x) * 4;
      const gx =
        Math.abs(rgba[iRight] - r) +
        Math.abs(rgba[iRight + 1] - g) +
        Math.abs(rgba[iRight + 2] - b);
      const gy =
        Math.abs(rgba[iDown] - r) +
        Math.abs(rgba[iDown + 1] - g) +
        Math.abs(rgba[iDown + 2] - b);
      const edge = (gx + gy) / 3;

      const sat = Math.max(r, g, b) - Math.min(r, g, b);
      const satBoost = sat > bands.marginSaturation + 34 && radial2 < 1.05 ? 6 : 0;

      const centerBoost = radial2 < 0.72 ? 0.74 : 1.0;
      const effectiveThresh = Math.max(10, cfg.colorThresh * centerBoost - satBoost);
      if (bgDist > effectiveThresh || (edge > cfg.edgeThresh && radial2 < 0.92)) {
        mask[idx] = 255;
      }
      if (bgDist > effectiveThresh * 0.62 || (edge > cfg.edgeThresh * 0.72 && radial2 < 1.05)) {
        hysteresisLow[idx] = 1;
      }
    }
  }

  // Hysteresis region-grow from confident seeds into connected weapon/cloak/armor pixels.
  const queue = new Int32Array(width * height);
  let head = 0;
  let tail = 0;
  for (let i = 0; i < mask.length; i++) {
    if (mask[i] === 255) {
      queue[tail++] = i;
    }
  }
  while (head < tail) {
    const idx = queue[head++];
    const x = idx % width;
    const y = (idx / width) | 0;
    for (let dy = -1; dy <= 1; dy++) {
      const ny = y + dy;
      if (ny < yTop || ny >= yBot) continue;
      for (let dx = -1; dx <= 1; dx++) {
        if (dx === 0 && dy === 0) continue;
        const nx = x + dx;
        if (nx < xPad || nx >= width - xPad) continue;
        const nIdx = ny * width + nx;
        if (mask[nIdx] === 0 && hysteresisLow[nIdx] === 1) {
          mask[nIdx] = 255;
          queue[tail++] = nIdx;
        }
      }
    }
  }

  // Seal holes inside torso/armor, remove isolated background noise, and expand border smoothly.
  const closeR = Math.max(2, Math.round((3 * Math.max(width, height)) / 320));
  const closed = closeBinaryMask(mask, width, height, closeR);
  let main = keepMainSubjectComponents(closed, width, height);

  // Guarantee fallback central silhouette if image has very uniform low-contrast foreground.
  let count = 0;
  for (let i = 0; i < main.length; i++) if (main[i]) count++;
  if (count < width * height * 0.04) {
    main = new Uint8Array(width * height);
    for (let y = yTop; y < yBot; y++) {
      const yn = (y / height - 0.54) / 0.4;
      for (let x = xPad; x < width - xPad; x++) {
        const xn = (x / width - 0.5) / (cfg.fallbackWidthRatio * 0.45);
        if (xn * xn + yn * yn <= 1.0) {
          main[y * width + x] = 255;
        }
      }
    }
  }

  const dilateR = Math.max(2, Math.round((cfg.dilateRadius * Math.max(width, height)) / 320));
  return dilateBinaryMask(main, width, height, dilateR);
}

/**
 * Build a non-repeating additive cleanup mask for the "ADD MORE" action.
 * Unlike running the initial erase again, this targets leftover fragments,
 * weapon ends, halo seams, and progressively expands outward from any prior
 * erase footprint without repeating the exact same selection.
 */
export function buildAddMoreCharacterMask(
  rgba: Uint8ClampedArray,
  width: number,
  height: number,
  options?: {
    previousMask?: Uint8Array | null;
    passNumber?: number;
    coverage?: CharacterMaskCoverage;
  }
): {
  targetMask: Uint8Array;
  cumulativeMask: Uint8Array;
  addedPixels: number;
} {
  const coverage = options?.coverage ?? 'balanced';
  const cfg = COVERAGE_CONFIG[coverage];
  const passNumber = Math.max(1, options?.passNumber ?? 1);
  const bands = sampleBackgroundBands(rgba, width, height);

  const prevMask =
    options?.previousMask && options.previousMask.length === width * height
      ? options.previousMask
      : null;

  const targetMask = new Uint8Array(width * height);
  const xPad = Math.max(3, Math.floor(width * 0.06));
  const yTop = Math.max(3, Math.floor(height * 0.05));
  const yBot = Math.min(height - 2, Math.floor(height * 0.98));

  // Progressively tighter sensitivity per pass so remaining smudges/glows get caught.
  const tightFactor = Math.max(0.36, 0.72 - (passNumber - 1) * 0.08);
  const residualThresh = Math.max(10, cfg.colorThresh * tightFactor);
  const widthExpand = Math.min(0.84, cfg.fallbackWidthRatio + 0.06 * passNumber);

  // 1) Scan for residual foreground fragments / glow / sharp non-background silhouettes.
  for (let y = yTop; y < yBot; y++) {
    const yn = (y / height - 0.54) / 0.46;
    for (let x = xPad; x < width - xPad; x++) {
      const xn = (x / width - 0.5) / (widthExpand * 0.52);
      const radial2 = xn * xn + yn * yn * 0.85;
      if (radial2 > 1.38) continue;

      const idx = y * width + x;
      const p4 = idx * 4;
      const r = rgba[p4];
      const g = rgba[p4 + 1];
      const b = rgba[p4 + 2];

      const bgDist = computePixelBgDistance(r, g, b, x, y, width, height, bands);
      const sat = Math.max(r, g, b) - Math.min(r, g, b);
      const satOutlier = sat > bands.marginSaturation + 24;

      if (bgDist > residualThresh || (satOutlier && bgDist > residualThresh * 0.7 && radial2 < 1.15)) {
        targetMask[idx] = 255;
      }
    }
  }

  // 2) Add a non-repeating outward expansion ring from the prior footprint (if available).
  if (prevMask) {
    const ringRadius = Math.max(3, Math.round(((4 + Math.min(8, passNumber * 2)) * Math.max(width, height)) / 340));
    const expanded = dilateBinaryMask(prevMask, width, height, ringRadius);
    for (let y = yTop; y < yBot; y++) {
      for (let x = xPad; x < width - xPad; x++) {
        const idx = y * width + x;
        if (expanded[idx] === 255 && prevMask[idx] === 0) {
          targetMask[idx] = 255;
        }
      }
    }
  }

  // Keep connected anomalies near center (allowing smaller fragments than initial pass).
  let cleaned = keepMainSubjectComponents(
    dilateBinaryMask(targetMask, width, height, Math.max(1, Math.round(Math.max(width, height) / 180))),
    width,
    height,
    0.004
  );

  // Guarantee a meaningful non-repeating expansion sweep if residual detection was sparse.
  let count = 0;
  for (let i = 0; i < cleaned.length; i++) if (cleaned[i]) count++;

  if (count < width * height * 0.015) {
    if (prevMask) {
      const fallbackRing = dilateBinaryMask(
        prevMask,
        width,
        height,
        Math.max(4, Math.round(((5 + passNumber * 2) * Math.max(width, height)) / 320))
      );
      for (let y = yTop; y < yBot; y++) {
        for (let x = xPad; x < width - xPad; x++) {
          const idx = y * width + x;
          if (fallbackRing[idx] === 255 && prevMask[idx] === 0) {
            cleaned[idx] = 255;
          }
        }
      }
      // Also sweep an alternating central-lower / central-upper zone so repeated clicks keep refining.
      const bandShiftY = passNumber % 2 === 1 ? 0.6 : 0.44;
      for (let y = yTop; y < yBot; y++) {
        const yn = (y / height - bandShiftY) / 0.34;
        for (let x = xPad; x < width - xPad; x++) {
          const xn = (x / width - 0.5) / (widthExpand * 0.36);
          if (xn * xn + yn * yn <= 1.0) {
            cleaned[y * width + x] = 255;
          }
        }
      }
    } else {
      cleaned = buildCharacterRemovalMask(rgba, width, height, {
        coverage: coverage === 'tight' ? 'balanced' : 'wide',
      });
    }
  }

  const finalTarget = dilateBinaryMask(
    cleaned,
    width,
    height,
    Math.max(2, Math.round((3 * Math.max(width, height)) / 340))
  );

  const cumulativeMask = new Uint8Array(width * height);
  let addedPixels = 0;
  for (let i = 0; i < cumulativeMask.length; i++) {
    if (finalTarget[i] === 255 || (prevMask && prevMask[i] === 255)) {
      cumulativeMask[i] = 255;
    }
    if (finalTarget[i] === 255) {
      addedPixels++;
    }
  }

  return {
    targetMask: finalTarget,
    cumulativeMask,
    addedPixels,
  };
}

/**
 * Criminisi-inspired structure-guided exemplar / patch-based background reconstruction.
 * Preserves stone textures, pillars, arch lines, mist, and floor perspective from
 * clean unmasked background pixels with feathered patch stamping (zero blurry smudge).
 */
export async function inpaintBackgroundPatches(
  rgba: Uint8ClampedArray,
  width: number,
  height: number,
  mask: Uint8Array,
  onProgress?: (fraction: number) => void,
  sourceExcludeMask?: Uint8Array
): Promise<Uint8ClampedArray> {
  const out = new Uint8ClampedArray(rgba);
  const known = new Uint8Array(width * height);
  const exclude = sourceExcludeMask && sourceExcludeMask.length === mask.length ? sourceExcludeMask : mask;

  let unknownTotal = 0;
  for (let i = 0; i < mask.length; i++) {
    if (mask[i] === 0) {
      known[i] = 1;
    } else {
      unknownTotal++;
    }
  }
  if (unknownTotal === 0) {
    onProgress?.(1);
    return out;
  }

  const patchHalf = 4; // 9x9 matching patch
  const copyHalf = 2; // 5x5 inner stamp per step

  // Collect verified clean background patch centers strictly outside the exclusion mask.
  const sourceCenters: Array<{ x: number; y: number }> = [];
  const step = Math.max(2, Math.floor(Math.min(width, height) / 76));
  for (let y = patchHalf; y < height - patchHalf; y += step) {
    for (let x = patchHalf; x < width - patchHalf; x += step) {
      let clean = true;
      for (let dy = -patchHalf; dy <= patchHalf && clean; dy++) {
        const row = (y + dy) * width;
        for (let dx = -patchHalf; dx <= patchHalf; dx++) {
          if (exclude[row + x + dx] !== 0) {
            clean = false;
            break;
          }
        }
      }
      if (clean) sourceCenters.push({ x, y });
    }
  }

  // Fallback if exclusion mask covered most of the interior: collect border patches.
  if (sourceCenters.length === 0) {
    for (let y = patchHalf; y < height - patchHalf; y += 3) {
      for (let x = patchHalf; x < width - patchHalf; x += 3) {
        if (mask[y * width + x] === 0) {
          sourceCenters.push({ x, y });
        }
      }
    }
  }
  if (sourceCenters.length === 0) {
    for (let y = patchHalf; y < height - patchHalf; y += 4) {
      sourceCenters.push({ x: patchHalf, y });
      sourceCenters.push({ x: width - 1 - patchHalf, y });
    }
  }

  let remaining = unknownTotal;
  const maxIterations = Math.max(500, unknownTotal);
  let iter = 0;

  while (remaining > 0 && iter < maxIterations) {
    iter++;

    // Structure-guided boundary priority: neighbor support + local edge gradient strength.
    let bestX = -1;
    let bestY = -1;
    let bestPriority = -1;

    for (let y = 1; y < height - 1; y++) {
      const row = y * width;
      for (let x = 1; x < width - 1; x++) {
        const idx = row + x;
        if (known[idx] !== 0) continue;
        const support =
          known[idx - 1] +
          known[idx + 1] +
          known[idx - width] +
          known[idx + width] +
          known[idx - width - 1] +
          known[idx - width + 1] +
          known[idx + width - 1] +
          known[idx + width + 1];
        if (support === 0) continue;

        let edgeBoost = 0;
        if (known[idx - 1] && known[idx + 1]) {
          const l4 = (idx - 1) * 4;
          const r4 = (idx + 1) * 4;
          edgeBoost +=
            Math.abs(out[r4] - out[l4]) +
            Math.abs(out[r4 + 1] - out[l4 + 1]) +
            Math.abs(out[r4 + 2] - out[l4 + 2]);
        }
        if (known[idx - width] && known[idx + width]) {
          const u4 = (idx - width) * 4;
          const d4 = (idx + width) * 4;
          edgeBoost +=
            Math.abs(out[d4] - out[u4]) +
            Math.abs(out[d4 + 1] - out[u4 + 1]) +
            Math.abs(out[d4 + 2] - out[u4 + 2]);
        }

        const priority = support * 16 + Math.min(36, edgeBoost * 0.14);
        if (priority > bestPriority) {
          bestPriority = priority;
          bestX = x;
          bestY = y;
        }
      }
    }

    // Check outer 1px border if interior peel finished.
    if (bestX === -1) {
      for (let y = 0; y < height && bestX === -1; y++) {
        for (let x = 0; x < width; x++) {
          if (known[y * width + x] === 0) {
            bestX = x;
            bestY = y;
            break;
          }
        }
      }
      if (bestX === -1) break;
    }

    // Compute known target patch mean for gradient-tolerant texture matching.
    let targetMeanR = 0;
    let targetMeanG = 0;
    let targetMeanB = 0;
    let targetCount = 0;
    for (let dy = -patchHalf; dy <= patchHalf; dy += 2) {
      const ty = bestY + dy;
      if (ty < 0 || ty >= height) continue;
      for (let dx = -patchHalf; dx <= patchHalf; dx += 2) {
        const tx = bestX + dx;
        if (tx < 0 || tx >= width) continue;
        const tIdx = ty * width + tx;
        if (known[tIdx] === 0) continue;
        const t4 = tIdx * 4;
        targetMeanR += out[t4];
        targetMeanG += out[t4 + 1];
        targetMeanB += out[t4 + 2];
        targetCount++;
      }
    }
    if (targetCount > 0) {
      targetMeanR /= targetCount;
      targetMeanG /= targetCount;
      targetMeanB /= targetCount;
    }

    let chosenSx = sourceCenters[0].x;
    let chosenSy = sourceCenters[0].y;
    let bestScore = Infinity;
    const mirrorX = width - 1 - bestX;

    for (let s = 0; s < sourceCenters.length; s++) {
      const sx = sourceCenters[s].x;
      const sy = sourceCenters[s].y;

      const dyBand = Math.abs(sy - bestY);
      if (dyBand > height * 0.3 && sourceCenters.length > 24) continue;

      let ssd = 0;
      let count = 0;
      let srcMeanR = 0;
      let srcMeanG = 0;
      let srcMeanB = 0;

      for (let dy = -patchHalf; dy <= patchHalf; dy += 2) {
        const ty = bestY + dy;
        if (ty < 0 || ty >= height) continue;
        const tRow = ty * width;
        const sRow = (sy + dy) * width;
        for (let dx = -patchHalf; dx <= patchHalf; dx += 2) {
          const tx = bestX + dx;
          if (tx < 0 || tx >= width) continue;
          const tIdx = tRow + tx;
          if (known[tIdx] === 0) continue;
          const t4 = tIdx * 4;
          const s4 = (sRow + (sx + dx)) * 4;
          const dr = out[t4] - rgba[s4];
          const dg = out[t4 + 1] - rgba[s4 + 1];
          const db = out[t4 + 2] - rgba[s4 + 2];
          ssd += dr * dr + dg * dg + db * db;
          srcMeanR += rgba[s4];
          srcMeanG += rgba[s4 + 1];
          srcMeanB += rgba[s4 + 2];
          count++;
        }
      }

      const avgErr = count > 0 ? ssd / count : 0;
      let meanDiff = 0;
      if (count > 0) {
        const mr = targetMeanR - srcMeanR / count;
        const mg = targetMeanG - srcMeanG / count;
        const mb = targetMeanB - srcMeanB / count;
        meanDiff = mr * mr + mg * mg + mb * mb;
      }

      // Slight preference for nearby vertical band + symmetric architectural pillars.
      const dxDirect = Math.abs(sx - bestX);
      const dxMirror = Math.abs(sx - mirrorX);
      const spatialPenalty = dyBand * 3.4 + Math.min(dxDirect * 0.35, dxMirror * 0.42 + 6);
      const score = avgErr * 0.85 + meanDiff * 0.15 + spatialPenalty;
      if (score < bestScore) {
        bestScore = score;
        chosenSx = sx;
        chosenSy = sy;
      }
    }

    // Copy 5x5 patch for unknown pixels around (bestX, bestY).
    for (let dy = -copyHalf; dy <= copyHalf; dy++) {
      const ty = bestY + dy;
      const sy = chosenSy + dy;
      if (ty < 0 || ty >= height || sy < 0 || sy >= height) continue;
      for (let dx = -copyHalf; dx <= copyHalf; dx++) {
        const tx = bestX + dx;
        const sx = chosenSx + dx;
        if (tx < 0 || tx >= width || sx < 0 || sx >= width) continue;
        const tIdx = ty * width + tx;
        if (known[tIdx] !== 0) continue;
        const t4 = tIdx * 4;
        const s4 = (sy * width + sx) * 4;
        out[t4] = rgba[s4];
        out[t4 + 1] = rgba[s4 + 1];
        out[t4 + 2] = rgba[s4 + 2];
        out[t4 + 3] = 255;
        known[tIdx] = 1;
        remaining--;
      }
    }

    if (iter % 18 === 0) {
      onProgress?.(Math.min(0.95, 1 - remaining / unknownTotal));
      if (typeof window !== 'undefined' && typeof requestAnimationFrame === 'function') {
        await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
      }
    }
  }

  // Gentle 1-pass micro-seam blend on filled pixels (85% crisp texture + 15% neighborhood).
  const smoothed = new Uint8ClampedArray(out);
  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const idx = y * width + x;
      if (mask[idx] === 0) continue;
      let r = 0;
      let g = 0;
      let b = 0;
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          const n4 = ((y + dy) * width + (x + dx)) * 4;
          r += out[n4];
          g += out[n4 + 1];
          b += out[n4 + 2];
        }
      }
      const p4 = idx * 4;
      smoothed[p4] = Math.round(out[p4] * 0.82 + (r / 9) * 0.18);
      smoothed[p4 + 1] = Math.round(out[p4 + 1] * 0.82 + (g / 9) * 0.18);
      smoothed[p4 + 2] = Math.round(out[p4 + 2] * 0.82 + (b / 9) * 0.18);
    }
  }

  onProgress?.(1);
  return smoothed;
}

async function compositeInpaintedPortrait(
  img: HTMLImageElement,
  workW: number,
  workH: number,
  inpaintedPixels: Uint8ClampedArray,
  blendMask: Uint8Array
): Promise<string> {
  const fullW = img.naturalWidth || img.width || 512;
  const fullH = img.naturalHeight || img.height || 682;

  const workCanvas = document.createElement('canvas');
  workCanvas.width = workW;
  workCanvas.height = workH;
  const workCtx = workCanvas.getContext('2d');
  if (!workCtx) {
    throw new Error('2D canvas unavailable for background reconstruction.');
  }
  workCtx.putImageData(new ImageData(new Uint8ClampedArray(inpaintedPixels), workW, workH), 0, 0);

  // Soft-feathered alpha mask so untouched outer frame/walls remain full native resolution.
  const maskCanvas = document.createElement('canvas');
  maskCanvas.width = workW;
  maskCanvas.height = workH;
  const maskCtx = maskCanvas.getContext('2d');
  if (!maskCtx) {
    throw new Error('2D canvas unavailable for mask feathering.');
  }
  const maskRgba = new Uint8ClampedArray(workW * workH * 4);
  for (let i = 0; i < blendMask.length; i++) {
    const v = blendMask[i];
    maskRgba[i * 4] = 255;
    maskRgba[i * 4 + 1] = 255;
    maskRgba[i * 4 + 2] = 255;
    maskRgba[i * 4 + 3] = v;
  }
  maskCtx.putImageData(new ImageData(maskRgba, workW, workH), 0, 0);

  const fgLayer = document.createElement('canvas');
  fgLayer.width = fullW;
  fgLayer.height = fullH;
  const fgCtx = fgLayer.getContext('2d');
  if (!fgCtx) {
    throw new Error('2D canvas unavailable for layer compositing.');
  }
  fgCtx.save();
  if ('filter' in fgCtx) {
    fgCtx.filter = 'blur(4px)';
  }
  fgCtx.drawImage(maskCanvas, 0, 0, fullW, fullH);
  fgCtx.restore();
  fgCtx.globalCompositeOperation = 'source-in';
  fgCtx.drawImage(workCanvas, 0, 0, fullW, fullH);

  const finalCanvas = document.createElement('canvas');
  finalCanvas.width = fullW;
  finalCanvas.height = fullH;
  const finalCtx = finalCanvas.getContext('2d');
  if (!finalCtx) {
    throw new Error('2D canvas unavailable for final output.');
  }
  finalCtx.drawImage(img, 0, 0, fullW, fullH);
  finalCtx.drawImage(fgLayer, 0, 0, fullW, fullH);

  return finalCanvas.toDataURL('image/png');
}

async function loadPortraitForWork(
  portraitDataUrl: string,
  workMax = 340
): Promise<{
  img: HTMLImageElement;
  workW: number;
  workH: number;
  rgba: Uint8ClampedArray;
}> {
  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const el = new Image();
    el.onload = () => resolve(el);
    el.onerror = () =>
      reject(new Error('Failed to load portrait image for background reconstruction.'));
    el.src = portraitDataUrl;
  });

  const fullW = img.naturalWidth || img.width || 512;
  const fullH = img.naturalHeight || img.height || 682;

  const workScale = Math.min(1, workMax / Math.max(fullW, fullH));
  const workW = Math.max(48, Math.round(fullW * workScale));
  const workH = Math.max(48, Math.round(fullH * workScale));

  const workCanvas = document.createElement('canvas');
  workCanvas.width = workW;
  workCanvas.height = workH;
  const workCtx = workCanvas.getContext('2d');
  if (!workCtx) {
    throw new Error('2D canvas unavailable for background reconstruction.');
  }
  workCtx.drawImage(img, 0, 0, workW, workH);
  const workImgData = workCtx.getImageData(0, 0, workW, workH);

  return {
    img,
    workW,
    workH,
    rgba: workImgData.data,
  };
}

/**
 * Detailed browser canvas pipeline returning both the cleaned portrait PNG data URL
 * and the binary work mask so subsequent "Add More" passes expand without repeating.
 */
export async function removeCharacterLocallyDetailed(
  portraitDataUrl: string,
  options?: {
    regions?: DetectedMaskRegion[];
    coverage?: CharacterMaskCoverage;
    onProgress?: (fraction: number) => void;
  }
): Promise<LocalEraseResult> {
  const { img, workW, workH, rgba } = await loadPortraitForWork(portraitDataUrl, 340);

  const mask = buildCharacterRemovalMask(rgba, workW, workH, {
    regions: options?.regions,
    coverage: options?.coverage,
  });

  const inpaintedPixels = await inpaintBackgroundPatches(
    rgba,
    workW,
    workH,
    mask,
    options?.onProgress
  );

  const imageDataUrl = await compositeInpaintedPortrait(img, workW, workH, inpaintedPixels, mask);
  return {
    imageDataUrl,
    mask,
    width: workW,
    height: workH,
  };
}

/**
 * Browser canvas pipeline returning the cleaned portrait data URL.
 */
export async function removeCharacterLocallyFromDataUrl(
  portraitDataUrl: string,
  options?: {
    regions?: DetectedMaskRegion[];
    coverage?: CharacterMaskCoverage;
    onProgress?: (fraction: number) => void;
  }
): Promise<string> {
  const result = await removeCharacterLocallyDetailed(portraitDataUrl, options);
  return result.imageDataUrl;
}

/**
 * Non-repeating additive cleanup pass ("ADD MORE"): detects leftover character
 * fragments/halos, expands cleanly beyond any previous erase mask, and samples
 * background patches strictly outside the cumulative erased footprint.
 */
export async function addMoreEraseLocallyFromDataUrl(
  currentLocationDataUrl: string,
  options?: {
    previousMask?: Uint8Array | null;
    passNumber?: number;
    coverage?: CharacterMaskCoverage;
    onProgress?: (fraction: number) => void;
  }
): Promise<LocalEraseResult> {
  const { img, workW, workH, rgba } = await loadPortraitForWork(currentLocationDataUrl, 340);

  const alignedPrevMask =
    options?.previousMask && options.previousMask.length === workW * workH
      ? options.previousMask
      : null;

  const { targetMask, cumulativeMask } = buildAddMoreCharacterMask(rgba, workW, workH, {
    previousMask: alignedPrevMask,
    passNumber: options?.passNumber ?? 1,
    coverage: options?.coverage,
  });

  const inpaintedPixels = await inpaintBackgroundPatches(
    rgba,
    workW,
    workH,
    targetMask,
    options?.onProgress,
    cumulativeMask
  );

  const imageDataUrl = await compositeInpaintedPortrait(
    img,
    workW,
    workH,
    inpaintedPixels,
    targetMask
  );
  return {
    imageDataUrl,
    mask: cumulativeMask,
    width: workW,
    height: workH,
  };
}

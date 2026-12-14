import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_CUTOUT_OPTIONS,
  applyExtractYCinemaPass,
  computeAtlasGrid,
  computeUnifiedRgbaBounds,
  cropRgbaBuffer,
  cutoutRgbaBackground,
  encodeRgbaFramesToGif,
  gifBytesToDataUrl,
  interpolateRgbaFrames,
} from './spriteSheetToGif';

test('DEFAULT_CUTOUT_OPTIONS exposes sensible defaults', () => {
  assert.equal(DEFAULT_CUTOUT_OPTIONS.cutBlack, true);
  assert.equal(DEFAULT_CUTOUT_OPTIONS.cutWhite, true);
  assert.ok(DEFAULT_CUTOUT_OPTIONS.tolerance >= 10 && DEFAULT_CUTOUT_OPTIONS.tolerance <= 80);
  assert.ok(DEFAULT_CUTOUT_OPTIONS.feather >= 0 && DEFAULT_CUTOUT_OPTIONS.feather <= 100);
});

test('cutoutRgbaBackground edge-floods and clears black background corners while keeping interior intact', () => {
  const width = 10;
  const height = 10;
  // Create an image: black (0,0,0,255) with a white ring (255,255,255,255) enclosing a black interior
  const buffer = new Uint8ClampedArray(width * height * 4);

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * 4;
      // Border ring of bright gold/white armor at x=2..7, y=2..7
      const isBorder = (x === 2 || x === 7 || y === 2 || y === 7) && x >= 2 && x <= 7 && y >= 2 && y <= 7;
      if (isBorder) {
        buffer[idx] = 255;
        buffer[idx + 1] = 215;
        buffer[idx + 2] = 0;
        buffer[idx + 3] = 255;
      } else {
        // Black cavern/background
        buffer[idx] = 10;
        buffer[idx + 1] = 10;
        buffer[idx + 2] = 10;
        buffer[idx + 3] = 255;
      }
    }
  }

  const cleaned = cutoutRgbaBackground(buffer, width, height, {
    cutBlack: true,
    cutWhite: false,
    tolerance: 30,
    feather: 0,
  });

  // Top-left corner (0,0) was on the edge -> must have been cut to alpha 0
  const cornerIdx = 0;
  assert.equal(cleaned[cornerIdx + 3], 0, 'Outer corner alpha should be 0');

  // Enclosed interior at (4,4) was shielded by the bright ring -> interior dark pixels MUST be preserved!
  const interiorIdx = (4 * width + 4) * 4;
  assert.equal(cleaned[interiorIdx + 3], 255, 'Enclosed interior alpha should remain 255');
  assert.equal(cleaned[interiorIdx], 10);

  // Border ring at (2,2) should also remain fully solid
  const borderIdx = (2 * width + 2) * 4;
  assert.equal(cleaned[borderIdx + 3], 255, 'Border ring alpha should remain 255');
  assert.equal(cleaned[borderIdx], 255);
});

test('cutoutRgbaBackground removes white haze when cutWhite is enabled', () => {
  const width = 6;
  const height = 6;
  const buffer = new Uint8ClampedArray(width * height * 4);

  // Fill with near-white wash (245, 245, 245, 255) except center (100, 50, 20)
  for (let i = 0; i < width * height; i++) {
    const idx = i * 4;
    buffer[idx] = 245;
    buffer[idx + 1] = 245;
    buffer[idx + 2] = 245;
    buffer[idx + 3] = 255;
  }
  // Center pixel
  const centerIdx = (3 * width + 3) * 4;
  buffer[centerIdx] = 180;
  buffer[centerIdx + 1] = 90;
  buffer[centerIdx + 2] = 40;
  buffer[centerIdx + 3] = 255;

  const cleaned = cutoutRgbaBackground(buffer, width, height, {
    cutBlack: false,
    cutWhite: true,
    tolerance: 30,
    feather: 0,
  });

  // Corner was white wash -> must be 0
  assert.equal(cleaned[3], 0, 'Corner white wash should be removed');
});

test('cutoutRgbaBackground cleanupSpeckles removes tiny edge speckles while preserving central glowing artwork', () => {
  const width = 32;
  const height = 32;
  const buffer = new Uint8ClampedArray(width * height * 4);
  // Black background
  for (let i = 0; i < width * height; i++) {
    const o = i * 4;
    buffer[o] = 5;
    buffer[o + 1] = 5;
    buffer[o + 2] = 5;
    buffer[o + 3] = 255;
  }
  // Tiny corner speckle (2x2 neutral gray at (1,1))
  for (let y = 1; y <= 2; y++) {
    for (let x = 1; x <= 2; x++) {
      const o = (y * width + x) * 4;
      buffer[o] = 130;
      buffer[o + 1] = 130;
      buffer[o + 2] = 130;
      buffer[o + 3] = 255;
    }
  }
  // Central saturated sprite (8x8 bright crimson/orange at center x=12..19, y=12..19)
  for (let y = 12; y <= 19; y++) {
    for (let x = 12; x <= 19; x++) {
      const o = (y * width + x) * 4;
      buffer[o] = 245;
      buffer[o + 1] = 90;
      buffer[o + 2] = 20;
      buffer[o + 3] = 255;
    }
  }

  const cleaned = cutoutRgbaBackground(buffer, width, height, {
    cutBlack: true,
    cutWhite: false,
    tolerance: 15,
    feather: 0,
    cleanupSpeckles: true,
  });

  assert.equal(cleaned[(1 * width + 1) * 4 + 3], 0, 'Corner speckle must be removed');
  assert.equal(cleaned[(15 * width + 15) * 4 + 3], 255, 'Central sprite must remain intact');
});

test('computeUnifiedRgbaBounds and cropRgbaBuffer crop shared empty margins across frames uniformly', () => {
  const width = 40;
  const height = 40;
  const f1 = new Uint8ClampedArray(width * height * 4);
  const f2 = new Uint8ClampedArray(width * height * 4);

  // Frame 1 pixel at (10, 12)
  const p1 = (12 * width + 10) * 4;
  f1[p1] = 255; f1[p1 + 1] = 120; f1[p1 + 2] = 40; f1[p1 + 3] = 255;

  // Frame 2 pixel at (28, 30)
  const p2 = (30 * width + 28) * 4;
  f2[p2] = 255; f2[p2 + 1] = 180; f2[p2 + 2] = 60; f2[p2 + 3] = 255;

  const bounds = computeUnifiedRgbaBounds([f1, f2], width, height, 2, 20);
  assert.equal(bounds.x, 8);
  assert.equal(bounds.y, 10);
  assert.equal(bounds.width, 23);
  assert.equal(bounds.height, 23);

  const c1 = cropRgbaBuffer(f1, width, bounds);
  const c2 = cropRgbaBuffer(f2, width, bounds);
  assert.equal(c1.length, bounds.width * bounds.height * 4);
  assert.equal(c2.length, bounds.width * bounds.height * 4);
  // (10 - 8, 12 - 10) = (2, 2)
  assert.equal(c1[(2 * bounds.width + 2) * 4 + 3], 255);
  // (28 - 8, 30 - 10) = (20, 20)
  assert.equal(c2[(20 * bounds.width + 20) * 4 + 3], 255);
});

test('interpolateRgbaFrames expands frame count when smoothness >= 40 and applies smoothstep curve >= 50', () => {
  const width = 4;
  const height = 4;
  const f1 = new Uint8ClampedArray(width * height * 4).fill(0);
  const f2 = new Uint8ClampedArray(width * height * 4).fill(100);
  const f3 = new Uint8ClampedArray(width * height * 4).fill(200);

  // Smoothness 0 -> exactly same 3 frames
  const flat = interpolateRgbaFrames([f1, f2, f3], 0, false);
  assert.equal(flat.length, 3);

  // Smoothness 50 with loop=false -> inserts 1 tween frame between (f1,f2) and (f2,f3) -> 3 + 2 = 5 frames
  const medium = interpolateRgbaFrames([f1, f2, f3], 50, false);
  assert.equal(medium.length, 5);

  // Smoothness 85 with loop=false -> inserts 2 tween frames between each pair -> 3 + 4 = 7 frames
  const high = interpolateRgbaFrames([f1, f2, f3], 85, false);
  assert.equal(high.length, 7);
  // Smoothstep at linearT = 1/3 -> 3*(1/9) - 2*(1/27) = 7/27 (~0.259) < 1/3 (0.333)
  assert.ok(high[1][3] < Math.round((1 / 3) * 100), 'Smoothstep should ease-in first tween alpha');

  // Smoothness 50 with loop=true -> inserts 1 tween between all 3 pairs -> 3 + 3 = 6 frames
  const looping = interpolateRgbaFrames([f1, f2, f3], 50, true);
  assert.equal(looping.length, 6);
});

test('encodeRgbaFramesToGif produces valid GIF89a binary bytes with transparent loop block', () => {
  const width = 4;
  const height = 4;
  // Frame 1: transparent with 1 red pixel
  const f1 = new Uint8ClampedArray(width * height * 4);
  f1[0] = 255; f1[1] = 0; f1[2] = 0; f1[3] = 255;

  // Frame 2: transparent with 1 blue pixel
  const f2 = new Uint8ClampedArray(width * height * 4);
  f2[4] = 0; f2[5] = 0; f2[6] = 255; f2[7] = 255;

  const gifBytes = encodeRgbaFramesToGif({
    width,
    height,
    frames: [f1, f2],
    delayCs: 10,
    loop: true,
  });
  assert.ok(gifBytes.byteLength > 50, 'GIF should have content');

  // Verify GIF89a header
  const header = String.fromCharCode(...gifBytes.slice(0, 6));
  assert.equal(header, 'GIF89a', 'Must start with GIF89a header');

  // Verify dimensions in Logical Screen Descriptor (little-endian uint16)
  const screenWidth = gifBytes[6] | (gifBytes[7] << 8);
  const screenHeight = gifBytes[8] | (gifBytes[9] << 8);
  assert.equal(screenWidth, width);
  assert.equal(screenHeight, height);

  // Verify GIF trailer byte 0x3b at the end
  assert.equal(gifBytes[gifBytes.length - 1], 0x3b, 'Must terminate with GIF trailer 0x3b');

  // Verify data URL conversion
  const dataUrl = gifBytesToDataUrl(gifBytes);
  assert.ok(dataUrl.startsWith('data:image/gif;base64,R0lGODlh'));
});

test('computeAtlasGrid packs short strips into 1 row and large Infinity sequences into 2D grids within maxTextureDim', () => {
  const strip6 = computeAtlasGrid(6, 320, 440, 4096);
  assert.equal(strip6.cols, 6);
  assert.equal(strip6.rows, 1);
  assert.equal(strip6.width, 1920);
  assert.equal(strip6.height, 440);

  const grid12 = computeAtlasGrid(12, 320, 440, 4096);
  assert.ok(grid12.cols >= 3 && grid12.rows >= 2);
  assert.ok(grid12.cols * grid12.rows >= 12);
  assert.ok(grid12.width <= 4096 && grid12.height <= 4096);

  const grid64 = computeAtlasGrid(64, 320, 440, 4096);
  assert.ok(grid64.rows >= 6);
  assert.ok(grid64.cols * grid64.rows >= 64);
  assert.ok(grid64.width <= 4096);
});

test('applyExtractYCinemaPass enhances rim edges and preserves fully transparent pixels', () => {
  const width = 6;
  const height = 6;
  const rgba = new Uint8ClampedArray(width * height * 4);
  // Semi-transparent rim pixel at (2, 2)
  const rimIdx = (2 * width + 2) * 4;
  rgba[rimIdx] = 100;
  rgba[rimIdx + 1] = 80;
  rgba[rimIdx + 2] = 60;
  rgba[rimIdx + 3] = 128;

  const processed = applyExtractYCinemaPass(
    rgba,
    width,
    height,
    { spillSuppression: 0.8, rimBloom: 0.9, uvWaveIntensity: 0, chromaticEdge: 0 },
    0
  );
  // Transparent corner stays alpha 0
  assert.equal(processed[3], 0);
  // Semi-transparent rim gets boosted cleanly without overflow
  assert.ok(processed[rimIdx] > rgba[rimIdx]);
  assert.ok(processed[rimIdx] <= 255);
  assert.equal(processed[rimIdx + 3], 128);
});


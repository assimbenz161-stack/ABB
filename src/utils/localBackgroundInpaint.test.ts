import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  buildAddMoreCharacterMask,
  buildCharacterRemovalMask,
  dilateBinaryMask,
  inpaintBackgroundPatches,
} from './localBackgroundInpaint.ts';

test('buildCharacterRemovalMask uses normalized polygon regions when provided', () => {
  const w = 40;
  const h = 40;
  const rgba = new Uint8ClampedArray(w * h * 4);
  const mask = buildCharacterRemovalMask(rgba, w, h, {
    coverage: 'tight',
    regions: [
      {
        points: [
          { x: 350, y: 250 },
          { x: 650, y: 250 },
          { x: 650, y: 750 },
          { x: 350, y: 750 },
        ],
      },
    ],
  });

  // Corner background remains unmasked (0) while center subject is masked (255).
  assert.equal(mask[0], 0);
  assert.equal(mask[20 * w + 20], 255);
});

test('buildCharacterRemovalMask detects distinct central foreground vs uniform walls', () => {
  const w = 48;
  const h = 48;
  const rgba = new Uint8ClampedArray(w * h * 4);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      // Dark stone background (35, 42, 44)
      rgba[i] = 35;
      rgba[i + 1] = 42;
      rgba[i + 2] = 44;
      rgba[i + 3] = 255;
      // Bright armored hero in center
      if (x >= 16 && x <= 32 && y >= 10 && y <= 38) {
        rgba[i] = 210;
        rgba[i + 1] = 180;
        rgba[i + 2] = 90;
      }
    }
  }

  const mask = buildCharacterRemovalMask(rgba, w, h, { coverage: 'balanced' });
  assert.equal(mask[2 * w + 2], 0, 'outer corner should remain preserved');
  assert.equal(mask[24 * w + 24], 255, 'center character pixel should be masked');
});

test('inpaintBackgroundPatches fills masked character hole from surrounding background texture', async () => {
  const w = 48;
  const h = 48;
  const rgba = new Uint8ClampedArray(w * h * 4);
  const mask = new Uint8Array(w * h);

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      // Uniform teal-stone background everywhere outside mask
      rgba[i] = 38;
      rgba[i + 1] = 50;
      rgba[i + 2] = 52;
      rgba[i + 3] = 255;

      // Red square character inside center
      if (x >= 16 && x <= 31 && y >= 14 && y <= 33) {
        rgba[i] = 240;
        rgba[i + 1] = 20;
        rgba[i + 2] = 20;
        mask[y * w + x] = 255;
      }
    }
  }

  let progressCalls = 0;
  const result = await inpaintBackgroundPatches(rgba, w, h, mask, () => {
    progressCalls++;
  });

  assert.ok(progressCalls >= 1);
  // Center pixel should now match the stone background rather than bright red character.
  const centerIdx = (24 * w + 24) * 4;
  assert.ok(result[centerIdx] < 80, `expected red channel < 80, got ${result[centerIdx]}`);
  assert.ok(
    Math.abs(result[centerIdx + 1] - 50) < 15,
    `expected green channel near 50, got ${result[centerIdx + 1]}`
  );
});

test('dilateBinaryMask expands mask radius cleanly', () => {
  const mask = new Uint8Array(9 * 9);
  mask[4 * 9 + 4] = 255;
  const dilated = dilateBinaryMask(mask, 9, 9, 1);
  assert.equal(dilated[4 * 9 + 5], 255);
  assert.equal(dilated[3 * 9 + 4], 255);
  assert.equal(dilated[0], 0);
});

test('buildAddMoreCharacterMask expands non-repeatingly beyond prior footprint and catches remnants', () => {
  const w = 64;
  const h = 64;
  const rgba = new Uint8ClampedArray(w * h * 4);
  const prevMask = new Uint8Array(w * h);

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      rgba[i] = 32;
      rgba[i + 1] = 38;
      rgba[i + 2] = 42;
      rgba[i + 3] = 255;
      if (x >= 24 && x <= 39 && y >= 20 && y <= 44) {
        prevMask[y * w + x] = 255;
      }
      // Leftover weapon/cape fragment just outside previous mask
      if (x >= 18 && x <= 23 && y >= 28 && y <= 38) {
        rgba[i] = 220;
        rgba[i + 1] = 170;
        rgba[i + 2] = 70;
      }
    }
  }

  const pass1 = buildAddMoreCharacterMask(rgba, w, h, {
    previousMask: prevMask,
    passNumber: 1,
    coverage: 'balanced',
  });
  // Leftover fragment pixel should be targeted by Add More
  assert.equal(pass1.targetMask[32 * w + 20], 255);
  // Cumulative mask must strictly expand beyond previous mask
  let prevCount = 0;
  let cum1Count = 0;
  for (let k = 0; k < prevMask.length; k++) {
    if (prevMask[k]) prevCount++;
    if (pass1.cumulativeMask[k]) cum1Count++;
  }
  assert.ok(cum1Count > prevCount, `expected expansion (${cum1Count} > ${prevCount})`);

  const pass2 = buildAddMoreCharacterMask(rgba, w, h, {
    previousMask: pass1.cumulativeMask,
    passNumber: 2,
    coverage: 'balanced',
  });
  let cum2Count = 0;
  for (let k = 0; k < pass2.cumulativeMask.length; k++) {
    if (pass2.cumulativeMask[k]) cum2Count++;
  }
  assert.ok(cum2Count > cum1Count, `expected pass 2 to expand further (${cum2Count} > ${cum1Count})`);
});

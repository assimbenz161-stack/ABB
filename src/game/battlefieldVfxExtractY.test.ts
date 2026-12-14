import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  EXTRACT_Y_CATEGORIES,
  EXTRACT_Y_PRESET_SHEET_URL,
  EXTRACT_Y_TEXTURE_URLS,
  battlefieldVfxCategoryMeta,
  clampVfxIntensity,
  clampVfxSpeed,
  defaultBattlefieldVfxConfig,
  disableAllBattlefieldVfx,
  hasAnyBattlefieldVfxEnabled,
  sanitizeBattlefieldVfx,
} from './battlefieldVfxExtractY';

test('Extract Y defines all 6 Battlefield VFX Showcase panels', () => {
  assert.equal(EXTRACT_Y_CATEGORIES.length, 6);
  assert.equal(EXTRACT_Y_PRESET_SHEET_URL, '/assets/aistudio/image_bf724064.png');
  assert.deepEqual(
    EXTRACT_Y_CATEGORIES.map((c) => c.id),
    [
      'summoning-effect',
      'ability-trigger-effect',
      'death-effect',
      'touched-by-effect',
      'scroll-wheel-interaction',
      'effect-impact',
    ]
  );

  for (const cat of EXTRACT_Y_CATEGORIES) {
    assert.ok(cat.presets.length >= 3, `${cat.id} should have at least 3 presets`);
    assert.ok(cat.extractedComponents.length >= 3, `${cat.id} should list extracted components`);
  }
});

test('defaultBattlefieldVfxConfig initializes all 6 Extract Y categories enabled at 100% / 1.0x', () => {
  const cfg = defaultBattlefieldVfxConfig();
  for (const cat of EXTRACT_Y_CATEGORIES) {
    assert.equal(cfg[cat.id].categoryId, cat.id);
    assert.equal(cfg[cat.id].enabled, true);
    assert.equal(cfg[cat.id].presetId, cat.presets[0].id);
    assert.equal(cfg[cat.id].intensity, 100);
    assert.equal(cfg[cat.id].speed, 1.0);
  }
  assert.equal(hasAnyBattlefieldVfxEnabled(cfg), true);

  const disabled = disableAllBattlefieldVfx();
  assert.equal(hasAnyBattlefieldVfxEnabled(disabled), false);
  for (const cat of EXTRACT_Y_CATEGORIES) {
    assert.equal(disabled[cat.id].enabled, false);
  }
});

test('sanitizeBattlefieldVfx clamps intensity, speed, and rejects invalid hex colors or presets', () => {
  const sanitized = sanitizeBattlefieldVfx({
    'summoning-effect': {
      enabled: false,
      presetId: 'abyssal-rift',
      primaryColor: '#a855f7',
      secondaryColor: 'not-a-color',
      intensity: 999,
      speed: 0.1,
    },
    'effect-impact': {
      presetId: 'unknown-preset',
      intensity: 12,
      speed: 9,
    },
  });

  assert.equal(sanitized['summoning-effect'].enabled, false);
  assert.equal(sanitized['summoning-effect'].presetId, 'abyssal-rift');
  assert.equal(sanitized['summoning-effect'].primaryColor, '#a855f7');
  assert.equal(sanitized['summoning-effect'].secondaryColor, '#e9d5ff');
  assert.equal(sanitized['summoning-effect'].intensity, 150);
  assert.equal(sanitized['summoning-effect'].speed, 0.5);

  assert.equal(sanitized['effect-impact'].presetId, 'plasma-slash');
  assert.equal(sanitized['effect-impact'].intensity, 50);
  assert.equal(sanitized['effect-impact'].speed, 2.0);
});

test('clampVfxIntensity, clampVfxSpeed, and battlefieldVfxCategoryMeta handle edge cases', () => {
  assert.equal(clampVfxIntensity(Number.NaN), 100);
  assert.equal(clampVfxSpeed(Number.NaN), 1);
  assert.equal(battlefieldVfxCategoryMeta('death-effect').panelNumber, 3);
  assert.equal(battlefieldVfxCategoryMeta('scroll-wheel-interaction').panelNumber, 5);
});

test('Extract Y HD 3D texture manifest resolves to existing WebP assets in public/', () => {
  const entries = Object.entries(EXTRACT_Y_TEXTURE_URLS);
  assert.equal(entries.length, 12);
  for (const [key, publicUrl] of entries) {
    assert.ok(publicUrl.startsWith('/assets/vfx/extract_y/'), `${key} should live under /assets/vfx/extract_y/`);
    assert.ok(publicUrl.endsWith('.webp'), `${key} should use .webp format`);
    const diskPath = path.join(process.cwd(), 'public', publicUrl.replace(/^\//, ''));
    assert.ok(fs.existsSync(diskPath), `Missing Extract Y texture file for ${key}: ${diskPath}`);
    const stat = fs.statSync(diskPath);
    assert.ok(stat.size > 1000, `Extract Y texture file ${key} appears empty (${stat.size} bytes)`);
  }
});

test('CardScrollWheel exposes 5 distinct wheel shapes for studio customization', async () => {
  const { WHEEL_SHAPE_OPTIONS, wheelShapeClipPath } = await import('../components/CardScrollWheel');
  assert.equal(WHEEL_SHAPE_OPTIONS.length, 5);
  assert.deepEqual(
    WHEEL_SHAPE_OPTIONS.map((o) => o.id),
    ['octagon', 'hexagon', 'circle', 'diamond', 'shield']
  );
  assert.equal(wheelShapeClipPath('diamond'), WHEEL_SHAPE_OPTIONS.find((o) => o.id === 'diamond')?.clipPath);
});

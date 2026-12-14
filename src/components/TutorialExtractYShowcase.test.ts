import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  EXTRACT_Y_CATEGORIES,
  EXTRACT_Y_TEXTURE_URLS,
} from '../game/battlefieldVfxExtractY';
import {
  BUILTIN_EXTRACT_Y_PRESETS,
  FROSTVEIL_SUMMON_GIF_URL,
  FROSTVEIL_SUMMON_RGBA_SHEET_URL,
  FROSTVEIL_SUMMON_SHEET_URL,
  FROSTVEIL_SUMMON_STAGES,
  MALAKOR_SUMMON_GIF_URL,
  MALAKOR_SUMMON_RGBA_SHEET_URL,
  MALAKOR_SUMMON_SHEET_URL,
  MALAKOR_SUMMON_STAGES,
  SUMMON_EXTRACT_Y_PRESETS,
  TERRABANE_ABILITY_DRAW_GIF_URL,
  TERRABANE_ABILITY_DRAW_RGBA_SHEET_URL,
  TERRABANE_ABILITY_DRAW_SHEET_URL,
  TERRABANE_ABILITY_DRAW_STAGES,
  TERRABANE_ATTACK_GIF_URL,
  TERRABANE_ATTACK_RGBA_SHEET_URL,
  TERRABANE_ATTACK_SHEET_URL,
  TERRABANE_ATTACK_STAGES,
  TERRABANE_INFINITY_12_GIF_URL,
  TERRABANE_INFINITY_12_RGBA_SHEET_URL,
  TERRABANE_INFINITY_12_WEBM_URL,
  TERRABANE_SUMMON_GIF_URL,
  TERRABANE_SUMMON_RGBA_SHEET_URL,
  TERRABANE_SUMMON_SHEET_URL,
  TERRABANE_SUMMON_STAGES,
  VOLTREAVER_SUMMON_GIF_URL,
  VOLTREAVER_SUMMON_RGBA_SHEET_URL,
  VOLTREAVER_SUMMON_SHEET_URL,
  VOLTREAVER_SUMMON_STAGES,
} from '../game/attackSequences';

test('Extract Y tutorial data exposes all 6 HD 3D Battlefield VFX categories', () => {
  assert.equal(EXTRACT_Y_CATEGORIES.length, 6);
  const ids = EXTRACT_Y_CATEGORIES.map((c) => c.id);
  assert.deepEqual(ids, [
    'summoning-effect',
    'ability-trigger-effect',
    'death-effect',
    'touched-by-effect',
    'scroll-wheel-interaction',
    'effect-impact',
  ]);

  EXTRACT_Y_CATEGORIES.forEach((cat, idx) => {
    assert.equal(cat.panelNumber, idx + 1);
    assert.ok(cat.title.length > 0);
    assert.ok(cat.badgeLabel.length > 0);
    assert.ok(cat.extractedComponents.length >= 2, `Panel ${cat.panelNumber} should list extracted components`);
    assert.ok(cat.presets.length >= 2, `Panel ${cat.panelNumber} should provide preset color schemes`);
  });
});

test('Extract Y textures resolve to real valid PNG assets on disk in public/', () => {
  const keys = Object.keys(EXTRACT_Y_TEXTURE_URLS) as (keyof typeof EXTRACT_Y_TEXTURE_URLS)[];
  assert.equal(keys.length, 12);

  keys.forEach((key) => {
    const url = EXTRACT_Y_TEXTURE_URLS[key];
    const absPath = path.join(process.cwd(), 'public', url);
    assert.ok(fs.existsSync(absPath), `Texture ${key} missing at ${absPath}`);
    const stat = fs.statSync(absPath);
    assert.ok(stat.size > 500, `Texture ${key} should be a non-empty image file`);
  });
});

test('Extract Y attack, 4 LVL 1 summons, Infinity 12-frame strike, and ability sequence assets exist', () => {
  assert.equal(TERRABANE_ATTACK_STAGES.length, 6);
  assert.equal(TERRABANE_SUMMON_STAGES.length, 6);
  assert.equal(MALAKOR_SUMMON_STAGES.length, 6);
  assert.equal(FROSTVEIL_SUMMON_STAGES.length, 6);
  assert.equal(VOLTREAVER_SUMMON_STAGES.length, 6);
  assert.equal(TERRABANE_ABILITY_DRAW_STAGES.length, 6);
  assert.equal(SUMMON_EXTRACT_Y_PRESETS.length, 4);
  assert.equal(BUILTIN_EXTRACT_Y_PRESETS.length, 6);

  for (const url of [
    TERRABANE_ATTACK_GIF_URL,
    TERRABANE_ATTACK_RGBA_SHEET_URL,
    TERRABANE_ATTACK_SHEET_URL,
    TERRABANE_INFINITY_12_GIF_URL,
    TERRABANE_INFINITY_12_RGBA_SHEET_URL,
    TERRABANE_INFINITY_12_WEBM_URL,
    TERRABANE_SUMMON_GIF_URL,
    TERRABANE_SUMMON_RGBA_SHEET_URL,
    TERRABANE_SUMMON_SHEET_URL,
    MALAKOR_SUMMON_GIF_URL,
    MALAKOR_SUMMON_RGBA_SHEET_URL,
    MALAKOR_SUMMON_SHEET_URL,
    FROSTVEIL_SUMMON_GIF_URL,
    FROSTVEIL_SUMMON_RGBA_SHEET_URL,
    FROSTVEIL_SUMMON_SHEET_URL,
    VOLTREAVER_SUMMON_GIF_URL,
    VOLTREAVER_SUMMON_RGBA_SHEET_URL,
    VOLTREAVER_SUMMON_SHEET_URL,
    TERRABANE_ABILITY_DRAW_GIF_URL,
    TERRABANE_ABILITY_DRAW_RGBA_SHEET_URL,
    TERRABANE_ABILITY_DRAW_SHEET_URL,
  ]) {
    const disk = path.join(process.cwd(), 'public', url);
    assert.ok(fs.existsSync(disk), `Missing Extract Y asset at ${disk}`);
  }
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_ADVANCED_GRAPHICS,
  DEFAULT_ARENA_EXPLORE,
  DEFAULT_OPTIONS_SECTIONS_OPEN,
  DEFAULT_SETTINGS,
  GRAPHICS_QUALITY_PRESETS,
  sanitizeAdvancedGraphics,
  sanitizeArenaExplore,
  sanitizeSettings,
} from './cardLogic';
import { computeEffectiveDpr, getShadowMapResolution } from '../graphics/rendererFactory';
import {
  createDefaultCardRigProfile,
  evaluateRigTrack,
  RIG_TRACK_IDS,
} from '../graphics/creatureRig3D';
import { SEED_CARDS } from '../data/seedCards';
import {
  resolveCardAbilityPlayback,
  resolveCardAttackPlayback,
  resolveCardSummonPlayback,
  resolveMovieEditorPresetForSequence,
} from './attackSequences';

test('DEFAULT_ADVANCED_GRAPHICS and DEFAULT_OPTIONS_SECTIONS_OPEN include 2026-12-14 backup defaults', () => {
  assert.equal(DEFAULT_OPTIONS_SECTIONS_OPEN['advanced-graphics'], false);
  assert.equal(DEFAULT_OPTIONS_SECTIONS_OPEN['store-all-data'], true);
  assert.ok(DEFAULT_SETTINGS.advancedGraphics);
  assert.deepEqual(DEFAULT_SETTINGS.advancedGraphics, DEFAULT_ADVANCED_GRAPHICS);
  assert.equal(DEFAULT_ADVANCED_GRAPHICS.preset, 'max');
  assert.equal(DEFAULT_ADVANCED_GRAPHICS.rendererBackend, 'auto');
  assert.equal(DEFAULT_ADVANCED_GRAPHICS.targetFps, 0);
  assert.equal(DEFAULT_ADVANCED_GRAPHICS.card3dMeshes, false);
  assert.equal(DEFAULT_ADVANCED_GRAPHICS.hdrBloom, false);
  assert.equal(DEFAULT_ADVANCED_GRAPHICS.foilIridescence, true);
  assert.equal(DEFAULT_ADVANCED_GRAPHICS.dissolveShaders, true);
  assert.equal(DEFAULT_ADVANCED_GRAPHICS.edgeGlowShaders, true);
  assert.equal(DEFAULT_ADVANCED_GRAPHICS.handArc3d, true);
  assert.equal(DEFAULT_ADVANCED_GRAPHICS.gpuParticles, true);
  assert.equal(DEFAULT_ADVANCED_GRAPHICS.ktx2Compression, true);
  assert.ok(DEFAULT_ADVANCED_GRAPHICS.bloomThreshold >= 0.84);
  assert.ok(DEFAULT_ADVANCED_GRAPHICS.bloomStrength <= 0.65);
  assert.ok(DEFAULT_ADVANCED_GRAPHICS.toneMappingExposure <= 1.1);
  assert.equal(DEFAULT_ARENA_EXPLORE.gameplay3dEnabled, true);
});

test('GRAPHICS_QUALITY_PRESETS covers low through max with max unlocking uncapped FPS and full fidelity', () => {
  const maxPreset = GRAPHICS_QUALITY_PRESETS.max;
  assert.equal(maxPreset.preset, 'max');
  assert.equal(maxPreset.targetFps, 0);
  assert.equal(maxPreset.shadowQuality, 'ultra');
  assert.equal(maxPreset.hdrBloom, true);
  assert.equal(maxPreset.antialias, true);
  assert.equal(maxPreset.maxPixelRatio, 3);
  assert.equal(maxPreset.particleDensity, 2.0);
  assert.equal(maxPreset.card3dMeshes, false);
  assert.equal(maxPreset.foilIridescence, true);
  assert.equal(maxPreset.dissolveShaders, true);
  assert.equal(maxPreset.edgeGlowShaders, true);
  assert.equal(maxPreset.handArc3d, true);
  assert.equal(maxPreset.gpuParticles, true);

  const lowPreset = GRAPHICS_QUALITY_PRESETS.low;
  assert.equal(lowPreset.preset, 'low');
  assert.equal(lowPreset.shadowQuality, 'off');
  assert.equal(lowPreset.hdrBloom, false);
});

test('sanitizeAdvancedGraphics and sanitizeSettings clamp invalid numbers and preserve valid choices', () => {
  const clamped = sanitizeAdvancedGraphics({
    preset: 'max',
    rendererBackend: 'webgpu',
    targetFps: 144,
    maxPixelRatio: 9,
    shadowQuality: 'ultra',
    bloomStrength: 4,
    bloomThreshold: -1,
    toneMappingExposure: 99,
    cardParallaxDepth: -5,
    foilIntensity: 8,
    particleDensity: 0.05,
    cameraMicroShake: 5,
    card3dMeshes: false,
  });

  assert.equal(clamped.preset, 'max');
  assert.equal(clamped.rendererBackend, 'webgpu');
  assert.equal(clamped.targetFps, 144);
  assert.equal(clamped.maxPixelRatio, 3);
  assert.equal(clamped.shadowQuality, 'ultra');
  assert.equal(clamped.bloomStrength, 2.5);
  assert.equal(clamped.bloomThreshold, 0.3);
  assert.equal(clamped.toneMappingExposure, 1.8);
  assert.equal(clamped.cardParallaxDepth, 0);
  assert.equal(clamped.foilIntensity, 2);
  assert.equal(clamped.particleDensity, 0.25);
  assert.equal(clamped.cameraMicroShake, 2);
  assert.equal(clamped.card3dMeshes, false);

  const invalidFallback = sanitizeAdvancedGraphics({
    preset: 'banana',
    rendererBackend: 'directx12',
    targetFps: 999,
    shadowQuality: 'extreme',
  });
  assert.equal(invalidFallback.preset, DEFAULT_ADVANCED_GRAPHICS.preset);
  assert.equal(invalidFallback.rendererBackend, DEFAULT_ADVANCED_GRAPHICS.rendererBackend);
  assert.equal(invalidFallback.targetFps, DEFAULT_ADVANCED_GRAPHICS.targetFps);
  assert.equal(invalidFallback.shadowQuality, DEFAULT_ADVANCED_GRAPHICS.shadowQuality);

  const settings = sanitizeSettings({
    advancedGraphics: {
      preset: 'ultra',
      targetFps: 0,
      rendererBackend: 'webgl2',
    },
  });
  assert.equal(settings.advancedGraphics?.preset, 'ultra');
  assert.equal(settings.advancedGraphics?.targetFps, 0);
  assert.equal(settings.advancedGraphics?.rendererBackend, 'webgl2');
});

test('renderer helpers cap DPR and shadow resolution safely on software WebGL', () => {
  assert.equal(getShadowMapResolution('off', false), 0);
  assert.equal(getShadowMapResolution('ultra', false), 2048);
  assert.equal(getShadowMapResolution('ultra', true), 1024);
  assert.equal(computeEffectiveDpr(2.5, true), 1);
  assert.equal(computeEffectiveDpr(2.5, false), 1); // node env has no window
});

test('resolveMovieEditorPresetForSequence maps Action card channels to Movie workstation seeds', () => {
  const terrabane = SEED_CARDS.find((c) => c.id === 'card-terrabane-lvl1');
  assert.ok(terrabane);
  const abilitySeed = resolveMovieEditorPresetForSequence(terrabane, 'ability');
  assert.equal(abilitySeed.channel, 'ability');
  assert.equal(abilitySeed.sequenceId, 'terrabane-ability-draw');
  assert.ok(abilitySeed.sheetUrl && abilitySeed.sheetUrl.includes('terrabane_ability_draw'));

  const attackSeed = resolveMovieEditorPresetForSequence(terrabane, 'attack', 'terrabane-hammer-strike');
  assert.equal(attackSeed.channel, 'attack');
  assert.equal(attackSeed.sequenceId, 'terrabane-hammer-strike');
  assert.ok(attackSeed.sheetUrl && attackSeed.sheetUrl.includes('image_158a0444'));
});

test('resolveMovieEditorPresetForSequence and playback resolvers honor custom Movie framing, media, and horizontal strip fallback', () => {
  const hero = SEED_CARDS.find((c) => c.id === 'card-terrabane-lvl1')!;
  const customStripCard = {
    ...hero,
    attackSequence: 'custom-movie-gif' as const,
    customAttackStripUrl: 'data:image/png;base64,CUSTOM_ATTACK_STRIP',
    customAttackFrameCount: 8,
    customAttackBoxWidthPct: 210,
    customAttackBoxHeightPct: 175,
    customAttackCenterLeftPct: 53,
    customAttackCenterTopPct: 47,
    customAttackReplacesCard: false,
    summonSequence: 'terrabane-summon-rise' as const,
    customSummonBoxWidthPct: 240,
    customSummonCenterLeftPct: 61,
    customSummonReplacesCard: false,
    abilitySequence: 'terrabane-ability-draw' as const,
    customAbilityBoxHeightPct: 132,
    customAbilityCenterTopPct: 44,
    customAbilityReplacesCard: false,
  };

  // Custom strip-only sequence falls back sheetUrl to stripUrl and builds horizontal strip cols=8, rows=1
  const customAttackSeed = resolveMovieEditorPresetForSequence(customStripCard, 'attack', 'custom-movie-gif');
  assert.equal(customAttackSeed.sheetUrl, 'data:image/png;base64,CUSTOM_ATTACK_STRIP');
  assert.equal(customAttackSeed.stripUrl, 'data:image/png;base64,CUSTOM_ATTACK_STRIP');
  assert.equal(customAttackSeed.slicerParams.cols, 8);
  assert.equal(customAttackSeed.slicerParams.rows, 1);
  assert.equal(customAttackSeed.boxWidthPct, 210);
  assert.equal(customAttackSeed.boxHeightPct, 175);
  assert.equal(customAttackSeed.centerLeftPct, 53);
  assert.equal(customAttackSeed.centerTopPct, 47);
  assert.equal(customAttackSeed.replacesCard, false);

  // Playback resolvers honor custom framing/replacesStaticCard overrides on built-in and custom sequences
  const attackPlayback = resolveCardAttackPlayback(customStripCard);
  assert.equal(attackPlayback.boxWidthPct, 210);
  assert.equal(attackPlayback.boxHeightPct, 175);
  assert.equal(attackPlayback.centerLeftPct, '53%');
  assert.equal(attackPlayback.centerTopPct, '47%');
  assert.equal(attackPlayback.replacesStaticCard, false);

  const summonPlayback = resolveCardSummonPlayback(customStripCard);
  assert.equal(summonPlayback.boxWidthPct, 240);
  assert.equal(summonPlayback.centerLeftPct, '61%');
  assert.equal(summonPlayback.replacesStaticCard, false);

  const abilityPlayback = resolveCardAbilityPlayback(customStripCard);
  assert.equal(abilityPlayback.boxHeightPct, 132);
  assert.equal(abilityPlayback.centerTopPct, '44%');
  assert.equal(abilityPlayback.replacesStaticCard, false);
});

test('sanitizeArenaExplore preserves gameplay3dEnabled and creatureRig3D evaluates all 4 animation tracks cleanly', () => {
  assert.equal(sanitizeArenaExplore(undefined).gameplay3dEnabled, true);
  assert.equal(sanitizeArenaExplore({ gameplay3dEnabled: false }).gameplay3dEnabled, false);

  const profile = createDefaultCardRigProfile('card-malakor-lvl1');
  assert.deepEqual(Object.keys(profile.tracks), [...RIG_TRACK_IDS]);

  const attackTrack = profile.tracks.Attack_Spell;
  const poseStart = evaluateRigTrack(attackTrack, 0);
  const poseImpact = evaluateRigTrack(attackTrack, 0.76);
  assert.ok((poseImpact.weaponThrust ?? 0) > (poseStart.weaponThrust ?? 0));
  assert.ok((poseImpact.auraPulse ?? 0) > (poseStart.auraPulse ?? 0));
});


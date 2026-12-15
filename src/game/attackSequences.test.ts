import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  BUILTIN_EXTRACT_Y_PRESETS,
  CARD_ATTACK_SEQUENCE_OPTIONS,
  CARD_SUMMON_SEQUENCE_OPTIONS,
  DEFAULT_CARD_SUMMON_SMOOTHNESS,
  EXTRACT_Y_PRESETS_STORAGE_KEY,
  MALAKOR_ATTACK_EXAMPLES,
  MALAKOR_ATTACK_GIF_URL,
  MALAKOR_ATTACK_RGBA_SHEET_URL,
  MALAKOR_ATTACK_SHEET_URL,
  MALAKOR_ATTACK_STAGES,
  MALAKOR_SUMMON_GIF_URL,
  MALAKOR_SUMMON_RGBA_SHEET_URL,
  MALAKOR_SUMMON_SHEET_URL,
  MALAKOR_SUMMON_STAGES,
  SUMMON_EXTRACT_Y_PRESETS,
  TERRABANE_ATTACK_GIF_URL,
  TERRABANE_ATTACK_RGBA_SHEET_URL,
  TERRABANE_ATTACK_SHEET_URL,
  TERRABANE_ATTACK_STAGES,
  TERRABANE_SUMMON_GIF_URL,
  TERRABANE_SUMMON_RGBA_SHEET_URL,
  TERRABANE_SUMMON_SHEET_URL,
  TERRABANE_INFINITY_12_GIF_URL,
  TERRABANE_INFINITY_12_ID,
  TERRABANE_INFINITY_12_RAW_SHEETS,
  TERRABANE_INFINITY_12_RGBA_SHEET_URL,
  TERRABANE_INFINITY_12_WEBM_URL,
  TERRABANE_LVL2_ATTACK_SEQUENCE_IDS,
  TERRABANE_LVL2_BASALT_CLEAVE_ID,
  TERRABANE_LVL2_MONOLITH_QUAKE_ID,
  TERRABANE_XXV_BREAKOUT_GIF_URL,
  TERRABANE_XXV_BREAKOUT_ID,
  TERRABANE_XXV_BREAKOUT_RGBA_SHEET_URL,
  TERRABANE_XXV_BREAKOUT_SHEET_URL,
  TERRABANE_SUMMON_STAGES,
  FROSTVEIL_SUMMON_GIF_URL,
  FROSTVEIL_SUMMON_RGBA_SHEET_URL,
  FROSTVEIL_SUMMON_SHEET_URL,
  FROSTVEIL_SUMMON_STAGES,
  VOLTREAVER_SUMMON_GIF_URL,
  VOLTREAVER_SUMMON_RGBA_SHEET_URL,
  VOLTREAVER_SUMMON_SHEET_URL,
  VOLTREAVER_SUMMON_STAGES,
  abilitySequenceIdsForCard,
  attackSequenceIdsForCard,
  attackSequenceOptionsForCard,
  buildMalakorDefaultExtractYCard,
  buildTerrabaneDefaultExtractYCard,
  summonSequenceIdsForCard,
  cardAttackSequenceSpec,
  cardSummonSequenceSpec,
  clampAttackSmoothness,
  clampAttackSpeed,
  isTerrabaneLvl2AttackId,
  defaultAttackSequenceForCard,
  defaultSummonSequenceForCard,
  deleteExtractYPreset,
  loadExtractYPresets,
  resolveCardAttackPlayback,
  resolveCardAttackSequenceId,
  ABILITY_EXTRACT_Y_PRESETS,
  CARD_ABILITY_SEQUENCE_OPTIONS,
  DEFAULT_CARD_ABILITY_SMOOTHNESS,
  TERRABANE_ABILITY_DRAW_GIF_URL,
  TERRABANE_ABILITY_DRAW_RGBA_SHEET_URL,
  TERRABANE_ABILITY_DRAW_SHEET_URL,
  TERRABANE_ABILITY_DRAW_STAGES,
  cardAbilitySequenceSpec,
  defaultAbilitySequenceForCard,
  resolveCardAbilityPlayback,
  resolveCardAbilitySequenceId,
  resolveCardSummonPlayback,
  resolveCardSummonSequenceId,
  saveExtractYPreset,
} from './attackSequences';
import {
  interpolateRgbaFrames,
  synthesizeOpticalFlowFrames,
  type SlicedSheetFrame,
} from './spriteSheetToGif';
import { SEED_CARDS } from '../data/seedCards';

test('Terrabane attack WebP loop, RGBA strip, and 6-frame sheet assets exist in public assets', () => {
  assert.equal(TERRABANE_ATTACK_GIF_URL, '/assets/aistudio/terrabane_hammer_strike_clean.webp');
  assert.equal(TERRABANE_ATTACK_RGBA_SHEET_URL, '/assets/aistudio/terrabane_hammer_strike_rgba_sheet.webp');
  assert.equal(TERRABANE_ATTACK_SHEET_URL, '/assets/aistudio/image_158a0444.png');

  const gifPath = path.join(process.cwd(), 'public', TERRABANE_ATTACK_GIF_URL);
  const rgbaSheetPath = path.join(process.cwd(), 'public', TERRABANE_ATTACK_RGBA_SHEET_URL);
  const sheetPath = path.join(process.cwd(), 'public', TERRABANE_ATTACK_SHEET_URL);
  assert.ok(fs.existsSync(gifPath), `Missing clean WebP file at ${gifPath}`);
  assert.ok(fs.existsSync(rgbaSheetPath), `Missing RGBA WebP sheet file at ${rgbaSheetPath}`);
  assert.ok(fs.existsSync(sheetPath), `Missing sheet PNG at ${sheetPath}`);
});

test('Malakor v1 attack WebP loop, RGBA strip, sheet assets, and all 3 Movie examples exist in public assets', () => {
  assert.equal(MALAKOR_ATTACK_GIF_URL, '/assets/aistudio/malakor_twin_maul_clean.webp');
  assert.equal(MALAKOR_ATTACK_RGBA_SHEET_URL, '/assets/aistudio/malakor_twin_maul_rgba_sheet.webp');
  assert.equal(MALAKOR_ATTACK_SHEET_URL, '/assets/aistudio/malakor_twin_maul_sheet.jpg');
  assert.equal(MALAKOR_ATTACK_EXAMPLES.length, 3);

  for (const example of MALAKOR_ATTACK_EXAMPLES) {
    assert.equal(example.stageTitles.length, 6);
    const gifPath = path.join(process.cwd(), 'public', example.gifUrl);
    const rgbaPath = path.join(process.cwd(), 'public', example.rgbaStripUrl);
    const sheetPath = path.join(process.cwd(), 'public', example.sheetUrl);
    assert.ok(fs.existsSync(gifPath), `Missing Malakor example GIF at ${gifPath}`);
    assert.ok(fs.existsSync(rgbaPath), `Missing Malakor example RGBA strip at ${rgbaPath}`);
    assert.ok(fs.existsSync(sheetPath), `Missing Malakor example sheet at ${sheetPath}`);
  }
});

test('TERRABANE_ATTACK_STAGES and MALAKOR_ATTACK_STAGES expose 6 labeled frames with valid coords', () => {
  assert.equal(TERRABANE_ATTACK_STAGES.length, 6);
  const expectedTitles = [
    'INITIAL STANCE',
    'HAMMER RAISE',
    'POWERFUL SWING',
    'HEAVY STRIKE',
    'STONE SHOCKWAVE',
    'RECOVERY STANCE',
  ];
  TERRABANE_ATTACK_STAGES.forEach((stage, index) => {
    assert.equal(stage.stageNumber, index + 1);
    assert.equal(stage.frameLabel, `FRAME ${index + 1}`);
    assert.equal(stage.stageTitle, expectedTitles[index]);
    assert.ok(stage.bgSize.length > 0);
    assert.ok(stage.bgPosition.length > 0);
    assert.ok(stage.rgbaStripPosition.length > 0);
  });

  assert.equal(MALAKOR_ATTACK_STAGES.length, 6);
  MALAKOR_ATTACK_STAGES.forEach((stage, index) => {
    assert.equal(stage.stageNumber, index + 1);
    assert.equal(stage.frameLabel, `FRAME ${index + 1}`);
    assert.ok(stage.stageTitle.length > 0);
    assert.ok(stage.bgSize.length > 0);
    assert.ok(stage.bgPosition.length > 0);
    assert.ok(stage.rgbaStripPosition.length > 0);
  });
});

test('resolveCardAttackSequenceId enables Terrabane Lv1 and Malakor v1 by default and respects overrides', () => {
  const terrabane1 = SEED_CARDS.find((c) => c.id === 'card-terrabane-lvl1')!;
  assert.ok(terrabane1, 'SEED_CARDS should include card-terrabane-lvl1');
  assert.equal(terrabane1.attackSequence, 'terrabane-hammer-strike');
  assert.equal(defaultAttackSequenceForCard(terrabane1), 'terrabane-hammer-strike');
  assert.equal(resolveCardAttackSequenceId(terrabane1), 'terrabane-hammer-strike');

  for (let lvl = 2; lvl <= 6; lvl++) {
    const terrabane = SEED_CARDS.find((c) => c.id === `card-terrabane-lvl${lvl}`)!;
    assert.ok(terrabane, `SEED_CARDS should include card-terrabane-lvl${lvl}`);
    assert.equal(terrabane.attackSequence, undefined);
    assert.equal(defaultAttackSequenceForCard(terrabane), TERRABANE_LVL2_MONOLITH_QUAKE_ID);
    assert.equal(resolveCardAttackSequenceId(terrabane), TERRABANE_LVL2_MONOLITH_QUAKE_ID);
  }

  // Malakor LVL 1 (v1) defaults to malakor-caldera-strike while LVL 2+ stays 'none'
  const malakor1 = SEED_CARDS.find((c) => c.id === 'card-malakor-lvl1')!;
  assert.ok(malakor1, 'SEED_CARDS should include card-malakor-lvl1');
  assert.equal(malakor1.attackSequence, 'malakor-caldera-strike');
  assert.equal(defaultAttackSequenceForCard(malakor1), 'malakor-caldera-strike');
  assert.equal(resolveCardAttackSequenceId(malakor1), 'malakor-caldera-strike');
  assert.equal(resolveCardAttackSequenceId({ id: 'card-malakor-lvl1' }), 'malakor-caldera-strike');
  assert.equal(resolveCardAttackSequenceId({ id: 'custom-m', artKey: 'malakor-lvl1' }), 'malakor-caldera-strike');
  assert.equal(resolveCardAttackSequenceId({ id: 'card-malakor-lvl2' }), 'none');

  // Legacy saved Terrabane without attackSequence property or custom Terrabane still defaults to the hammer strike
  assert.equal(resolveCardAttackSequenceId({ id: 'card-terrabane-lvl1' }), 'terrabane-hammer-strike');
  assert.equal(resolveCardAttackSequenceId({ id: 'card-terrabane-lvl4' }), TERRABANE_LVL2_MONOLITH_QUAKE_ID);
  assert.equal(resolveCardAttackSequenceId({ id: 'custom-1', artKey: 'terrabane-lvl2' }), TERRABANE_LVL2_MONOLITH_QUAKE_ID);

  // Explicit 'none' disables it
  assert.equal(
    resolveCardAttackSequenceId({ id: 'card-terrabane-lvl1', attackSequence: 'none' }),
    'none'
  );
  assert.equal(
    resolveCardAttackSequenceId({ id: 'card-malakor-lvl1', attackSequence: 'none' }),
    'none'
  );

  // Other cards default to 'none' unless assigned
  assert.equal(resolveCardAttackSequenceId({ id: 'card-frost-wraith' }), 'none');
  assert.equal(
    resolveCardAttackSequenceId({
      id: 'card-frost-wraith',
      attackSequence: 'terrabane-hammer-strike',
    }),
    'terrabane-hammer-strike'
  );
  assert.equal(
    resolveCardAttackSequenceId({
      id: 'custom-anim',
      attackSequence: 'custom-movie-gif',
    }),
    'custom-movie-gif'
  );
});

test('per-character sequence option helpers scope strike arts to the chosen character', () => {
  const terrabane1 = SEED_CARDS.find((c) => c.id === 'card-terrabane-lvl1')!;
  const terrabane2 = SEED_CARDS.find((c) => c.id === 'card-terrabane-lvl2')!;
  const malakor1 = SEED_CARDS.find((c) => c.id === 'card-malakor-lvl1')!;

  // Terrabane LVL 1 sees Hammer + 12-Frame Infinity Strike + Sheet XXV Breakout (never Malakor caldera), LVL 2 sees Quake+Cleave.
  assert.deepEqual(attackSequenceIdsForCard(terrabane1), [
    'none',
    'terrabane-hammer-strike',
    TERRABANE_INFINITY_12_ID,
    TERRABANE_XXV_BREAKOUT_ID,
  ]);
  assert.deepEqual(attackSequenceIdsForCard(terrabane2), [
    'none',
    TERRABANE_LVL2_MONOLITH_QUAKE_ID,
    TERRABANE_LVL2_BASALT_CLEAVE_ID,
  ]);
  assert.deepEqual(attackSequenceIdsForCard(malakor1), ['none', 'malakor-caldera-strike']);
  assert.ok(!attackSequenceOptionsForCard(terrabane1).some((o) => o.id === 'malakor-caldera-strike'));
  assert.ok(!attackSequenceOptionsForCard(malakor1).some((o) => o.id === 'terrabane-hammer-strike'));

  // Generic cards get none/custom only; an already-equipped cross sequence stays visible.
  assert.deepEqual(attackSequenceIdsForCard({ id: 'card-frost-wraith' }), ['none']);
  assert.deepEqual(
    attackSequenceIdsForCard({ id: 'card-frost-wraith', attackSequence: 'terrabane-hammer-strike' }),
    ['none', 'terrabane-hammer-strike']
  );

  // Summon/ability channels are likewise character-scoped.
  assert.deepEqual(summonSequenceIdsForCard(terrabane1), ['none', 'terrabane-summon-rise']);
  assert.deepEqual(summonSequenceIdsForCard(malakor1), ['none', 'malakor-summon-erupt']);
  assert.deepEqual(summonSequenceIdsForCard({ id: 'card-frost-wraith' }), ['none']);
  assert.deepEqual(abilitySequenceIdsForCard(terrabane2), ['none', 'terrabane-ability-draw']);
  assert.deepEqual(abilitySequenceIdsForCard(malakor1), ['none']);
});

test('Terrabane LVL 1 Sheet XXV breakout strike is added (not replacing Hammer) with frame-preserved playback and best-WebP assets', () => {
  const spec = cardAttackSequenceSpec(TERRABANE_XXV_BREAKOUT_ID);
  assert.equal(spec.id, TERRABANE_XXV_BREAKOUT_ID);
  assert.equal(spec.gifUrl, TERRABANE_XXV_BREAKOUT_GIF_URL);
  assert.equal(spec.rgbaStripUrl, TERRABANE_XXV_BREAKOUT_RGBA_SHEET_URL);
  assert.equal(spec.sheetUrl, TERRABANE_XXV_BREAKOUT_SHEET_URL);
  assert.equal(spec.stages.length, 6);
  assert.ok(spec.durationMs >= 1400);

  for (const url of [spec.gifUrl!, spec.rgbaStripUrl!, spec.sheetUrl!]) {
    const disk = path.join(process.cwd(), 'public', url);
    assert.ok(fs.existsSync(disk), `Missing XXV breakout asset at ${disk}`);
    assert.ok(fs.statSync(disk).size > 10000, `XXV breakout asset ${url} should be non-empty`);
  }

  const lvl1 = SEED_CARDS.find((c) => c.id === 'card-terrabane-lvl1')!;
  // Default stays Hammer Strike (add, not replace).
  assert.equal(lvl1.attackSequence, 'terrabane-hammer-strike');
  assert.equal(resolveCardAttackSequenceId(lvl1), 'terrabane-hammer-strike');
  // Explicitly equipped breakout is respected and never replaces the static card frame.
  const breakoutCard = { ...lvl1, attackSequence: TERRABANE_XXV_BREAKOUT_ID };
  assert.equal(resolveCardAttackSequenceId(breakoutCard), TERRABANE_XXV_BREAKOUT_ID);
  const playback = resolveCardAttackPlayback(breakoutCard);
  assert.equal(playback.sequenceId, TERRABANE_XXV_BREAKOUT_ID);
  assert.equal(playback.replacesStaticCard, false);
  assert.equal(playback.frameCount, 6);
  assert.equal(playback.stripUrl, TERRABANE_XXV_BREAKOUT_RGBA_SHEET_URL);
  assert.equal(playback.gifUrl, TERRABANE_XXV_BREAKOUT_GIF_URL);
});

test('clampAttackSpeed and clampAttackSmoothness clamp values within safe bounds', () => {
  assert.equal(clampAttackSpeed(undefined), 1.0);
  assert.equal(clampAttackSpeed(0.1), 0.25);
  assert.equal(clampAttackSpeed(5.0), 3.0);
  assert.equal(clampAttackSpeed(1.75), 1.75);

  assert.equal(clampAttackSmoothness(undefined), 70);
  assert.equal(clampAttackSmoothness(-20), 0);
  assert.equal(clampAttackSmoothness(150), 100);
  assert.equal(clampAttackSmoothness(50), 50);
});

test('resolveCardAttackPlayback computes durations, Extract Y replacement, and custom framing for sequences and lunge', () => {
  const terrabane = SEED_CARDS.find((c) => c.id === 'card-terrabane-lvl1')!;
  const standardPlayback = resolveCardAttackPlayback(terrabane);
  assert.equal(standardPlayback.sequenceId, 'terrabane-hammer-strike');
  assert.equal(standardPlayback.durationMs, 2280);
  assert.equal(standardPlayback.replacesStaticCard, false);

  const malakor1 = SEED_CARDS.find((c) => c.id === 'card-malakor-lvl1')!;
  const malakorPlayback = resolveCardAttackPlayback(malakor1);
  assert.equal(malakorPlayback.sequenceId, 'malakor-caldera-strike');
  assert.equal(malakorPlayback.durationMs, 2240);
  assert.equal(malakorPlayback.replacesStaticCard, false);
  assert.equal(malakorPlayback.boxWidthPct, 218);
  assert.equal(malakorPlayback.boxHeightPct, 139);
  assert.equal(malakorPlayback.gifUrl, MALAKOR_ATTACK_GIF_URL);
  assert.equal(malakorPlayback.stripUrl, MALAKOR_ATTACK_RGBA_SHEET_URL);

  // Scaled speed at 2.0x -> half duration (1140ms)
  const fastPlayback = resolveCardAttackPlayback({
    ...terrabane,
    attackSpeed: 2.0,
    attackSmoothness: 80,
  });
  assert.equal(fastPlayback.durationMs, 1140);
  assert.equal(fastPlayback.smoothness, 80);

  // Standard lunge card without sequence
  const lungePlayback = resolveCardAttackPlayback({
    id: 'generic-orc',
    attackSpeed: 1.5,
    attackSmoothness: 60,
  });
  assert.equal(lungePlayback.sequenceId, 'none');
  assert.equal(lungePlayback.lungeDurationMs, Math.round(360 / 1.5));
  assert.ok(lungePlayback.lungeEasing.length > 0);

  // Custom Movie GIF sequence with Extract Y card-replacement & box alignment
  const moviePlayback = resolveCardAttackPlayback({
    id: 'custom-hero',
    attackSequence: 'custom-movie-gif',
    customAttackGifUrl: 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7',
    customAttackReplacesCard: true,
    customAttackBoxWidthPct: 205,
    customAttackBoxHeightPct: 129,
    customAttackCenterLeftPct: 52.7,
    customAttackCenterTopPct: 35.8,
    attackSpeed: 1.0,
  });
  assert.equal(moviePlayback.sequenceId, 'custom-movie-gif');
  assert.equal(moviePlayback.gifUrl, 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7');
  assert.equal(moviePlayback.replacesStaticCard, true);
  assert.equal(moviePlayback.boxWidthPct, 205);
  assert.equal(moviePlayback.boxHeightPct, 129);
  assert.equal(moviePlayback.centerLeftPct, '52.7%');
  assert.equal(moviePlayback.centerTopPct, '35.8%');
});

test('cardAttackSequenceSpec returns complete spec with clean GIF and RGBA strip', () => {
  assert.ok(CARD_ATTACK_SEQUENCE_OPTIONS.length >= 4);
  const spec = cardAttackSequenceSpec('terrabane-hammer-strike');
  assert.equal(spec.id, 'terrabane-hammer-strike');
  assert.equal(spec.durationMs, 2280);
  assert.equal(spec.gifUrl, TERRABANE_ATTACK_GIF_URL);
  assert.equal(spec.sheetUrl, TERRABANE_ATTACK_SHEET_URL);
  assert.equal(spec.rgbaStripUrl, TERRABANE_ATTACK_RGBA_SHEET_URL);
  assert.equal(spec.stages.length, 6);

  const malakorSpec = cardAttackSequenceSpec('malakor-caldera-strike');
  assert.equal(malakorSpec.id, 'malakor-caldera-strike');
  assert.equal(malakorSpec.durationMs, 2240);
  assert.equal(malakorSpec.gifUrl, MALAKOR_ATTACK_GIF_URL);
  assert.equal(malakorSpec.sheetUrl, MALAKOR_ATTACK_SHEET_URL);
  assert.equal(malakorSpec.rgbaStripUrl, MALAKOR_ATTACK_RGBA_SHEET_URL);
  assert.equal(malakorSpec.stages.length, 6);

  const fallback = cardAttackSequenceSpec(undefined);
  assert.equal(fallback.id, 'none');
  assert.equal(fallback.gifUrl, null);
});

test('Terrabane LVL 2 exposes exactly two selectable Extract Y attacks (Quake default, Cleave alternate) preserving the static card', () => {
  assert.deepEqual(TERRABANE_LVL2_ATTACK_SEQUENCE_IDS, [
    TERRABANE_LVL2_MONOLITH_QUAKE_ID,
    TERRABANE_LVL2_BASALT_CLEAVE_ID,
  ]);
  assert.ok(isTerrabaneLvl2AttackId(TERRABANE_LVL2_MONOLITH_QUAKE_ID));
  assert.ok(isTerrabaneLvl2AttackId(TERRABANE_LVL2_BASALT_CLEAVE_ID));
  assert.ok(!isTerrabaneLvl2AttackId('terrabane-hammer-strike'));
  assert.ok(!isTerrabaneLvl2AttackId(undefined));

  // Both new attacks are real selectable options (forge/tutorial surface), composites with no strip stages.
  for (const id of TERRABANE_LVL2_ATTACK_SEQUENCE_IDS) {
    const spec = cardAttackSequenceSpec(id);
    assert.equal(spec.id, id);
    assert.equal(spec.stages.length, 0);
    assert.ok(spec.label.length > 0);
    assert.ok(spec.subtitle.includes('Extract Y'));
    assert.ok(spec.durationMs >= 800);
    assert.ok(spec.rgbaStripUrl, `${id} needs a primary Extract Y texture`);
    const texturePath = path.join(process.cwd(), 'public', spec.rgbaStripUrl!);
    assert.ok(fs.existsSync(texturePath), `Missing LVL2 attack texture at ${texturePath}`);
  }
  assert.equal(cardAttackSequenceSpec(TERRABANE_LVL2_MONOLITH_QUAKE_ID).durationMs, 1680);
  assert.equal(cardAttackSequenceSpec(TERRABANE_LVL2_BASALT_CLEAVE_ID).durationMs, 1840);

  // Legacy Fury Strike id is no longer a selectable option but still resolves (spec + card) to Attack A.
  assert.ok(!CARD_ATTACK_SEQUENCE_OPTIONS.some((o) => o.id === 'terrabane-lvl2-fury-strike'));
  assert.equal(
    cardAttackSequenceSpec('terrabane-lvl2-fury-strike').id,
    TERRABANE_LVL2_MONOLITH_QUAKE_ID
  );
  assert.equal(
    resolveCardAttackSequenceId({ id: 'card-terrabane-lvl2', attackSequence: 'terrabane-lvl2-fury-strike' }),
    TERRABANE_LVL2_MONOLITH_QUAKE_ID
  );
  // LVL 1 hammer assigned to LVL 2 upgrades to Attack A; explicit Attack B on LVL 2 is respected.
  assert.equal(
    resolveCardAttackSequenceId({ id: 'card-terrabane-lvl2', attackSequence: 'terrabane-hammer-strike' }),
    TERRABANE_LVL2_MONOLITH_QUAKE_ID
  );
  assert.equal(
    resolveCardAttackSequenceId({ id: 'card-terrabane-lvl2', attackSequence: TERRABANE_LVL2_BASALT_CLEAVE_ID }),
    TERRABANE_LVL2_BASALT_CLEAVE_ID
  );

  // Build Extract Y default LVL 2 uses Attack A and playback preserves the Granite Sentinel static card.
  const lvl2Seed = SEED_CARDS.find((c) => c.id === 'card-terrabane-lvl2')!;
  assert.equal(lvl2Seed.attackSequence, undefined);
  const lvl2 = buildTerrabaneDefaultExtractYCard(lvl2Seed);
  assert.equal(lvl2.attackSequence, TERRABANE_LVL2_MONOLITH_QUAKE_ID);
  const playbackA = resolveCardAttackPlayback(lvl2);
  assert.equal(playbackA.sequenceId, TERRABANE_LVL2_MONOLITH_QUAKE_ID);
  assert.equal(playbackA.durationMs, 1680);
  assert.equal(playbackA.replacesStaticCard, false);
  assert.equal(playbackA.frameCount, 1);
  const playbackB = resolveCardAttackPlayback({ ...lvl2, attackSequence: TERRABANE_LVL2_BASALT_CLEAVE_ID });
  assert.equal(playbackB.sequenceId, TERRABANE_LVL2_BASALT_CLEAVE_ID);
  assert.equal(playbackB.durationMs, 1840);
  assert.equal(playbackB.replacesStaticCard, false);
});

test('All 4 LVL 1 hero HD Extract Y summon assets exist on disk and expose 6 stages', () => {
  assert.equal(SUMMON_EXTRACT_Y_PRESETS.length, 4);
  assert.equal(TERRABANE_SUMMON_STAGES.length, 6);
  assert.equal(MALAKOR_SUMMON_STAGES.length, 6);
  assert.equal(FROSTVEIL_SUMMON_STAGES.length, 6);
  assert.equal(VOLTREAVER_SUMMON_STAGES.length, 6);
  assert.ok(CARD_SUMMON_SEQUENCE_OPTIONS.length >= 6);

  const assetUrls = [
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
  ];
  for (const url of assetUrls) {
    const absPath = path.join(process.cwd(), 'public', url);
    assert.ok(fs.existsSync(absPath), `Missing HD summon asset at ${absPath}`);
    assert.ok(fs.statSync(absPath).size > 1000, `Summon asset ${url} should not be empty`);
  }
});

test('resolveCardSummonSequenceId and resolveCardSummonPlayback support Terrabane, Malakor v1, and custom Movie summons', () => {
  const terrabane1 = SEED_CARDS.find((c) => c.id === 'card-terrabane-lvl1')!;
  assert.equal(terrabane1.summonSequence, 'terrabane-summon-rise');
  assert.equal(defaultSummonSequenceForCard(terrabane1), 'terrabane-summon-rise');
  assert.equal(resolveCardSummonSequenceId(terrabane1), 'terrabane-summon-rise');

  for (let lvl = 2; lvl <= 6; lvl++) {
    const terrabane = SEED_CARDS.find((c) => c.id === `card-terrabane-lvl${lvl}`)!;
    assert.equal(terrabane.summonSequence, undefined);
    assert.equal(defaultSummonSequenceForCard(terrabane), 'terrabane-summon-rise');
    assert.equal(resolveCardSummonSequenceId(terrabane), 'terrabane-summon-rise');
  }

  const malakor1 = SEED_CARDS.find((c) => c.id === 'card-malakor-lvl1')!;
  assert.equal(malakor1.summonSequence, 'malakor-summon-erupt');
  assert.equal(malakor1.summonSmoothness, DEFAULT_CARD_SUMMON_SMOOTHNESS);
  assert.equal(defaultSummonSequenceForCard(malakor1), 'malakor-summon-erupt');
  assert.equal(resolveCardSummonSequenceId(malakor1), 'malakor-summon-erupt');
  assert.equal(resolveCardSummonSequenceId({ id: 'card-malakor-lvl2' }), 'none');

  const malakorSummonPlayback = resolveCardSummonPlayback(malakor1);
  assert.equal(malakorSummonPlayback.sequenceId, 'malakor-summon-erupt');
  assert.equal(malakorSummonPlayback.durationMs, 2400);
  assert.equal(malakorSummonPlayback.smoothness, DEFAULT_CARD_SUMMON_SMOOTHNESS);
  assert.equal(malakorSummonPlayback.replacesStaticCard, false);
  assert.equal(malakorSummonPlayback.boxWidthPct, 219);
  assert.equal(malakorSummonPlayback.boxHeightPct, 146);
  assert.equal(malakorSummonPlayback.stripUrl, MALAKOR_SUMMON_RGBA_SHEET_URL);

  const fastTerrabane = resolveCardSummonPlayback({
    id: 'card-terrabane-lvl1',
    summonSpeed: 2.0,
    summonSmoothness: 95,
  });
  assert.equal(fastTerrabane.sequenceId, 'terrabane-summon-rise');
  assert.equal(fastTerrabane.durationMs, 1200);
  assert.equal(fastTerrabane.smoothness, 95);

  const customSummon = resolveCardSummonPlayback({
    id: 'custom-summon-card',
    summonSequence: 'custom-movie-summon',
    customSummonStripUrl: 'data:image/png;base64,iVBORw0KGgo=',
    customSummonFrameCount: 6,
    customSummonBoxWidthPct: 215,
    customSummonBoxHeightPct: 144,
    customSummonCenterLeftPct: 56,
    customSummonCenterTopPct: 44,
    summonSpeed: 1.5,
  });
  assert.equal(customSummon.sequenceId, 'custom-movie-summon');
  assert.equal(customSummon.durationMs, 1160);
  assert.equal(customSummon.boxWidthPct, 215);
  assert.equal(customSummon.centerLeftPct, '56%');
  assert.equal(cardSummonSequenceSpec('malakor-summon-erupt').stages.length, 6);
});

test('buildMalakorDefaultExtractYCard and buildTerrabaneDefaultExtractYCard restore default Extract Y settings', () => {
  const malakor1 = SEED_CARDS.find((c) => c.id === 'card-malakor-lvl1')!;
  const modifiedMalakor = {
    ...malakor1,
    attackSequence: 'custom-movie-gif' as const,
    attackSpeed: 2.2,
    attackSmoothness: 25,
    customAttackGifUrl: 'data:image/gif;base64,ABC',
    summonSequence: 'none' as const,
    summonSpeed: 0.5,
    summonSmoothness: 10,
    customSummonStripUrl: 'data:image/png;base64,XYZ',
  };
  const resetMalakor = buildMalakorDefaultExtractYCard(modifiedMalakor);
  assert.equal(resetMalakor.attackSequence, 'malakor-caldera-strike');
  assert.equal(resetMalakor.attackSpeed, 1.0);
  assert.equal(resetMalakor.attackSmoothness, 75);
  assert.equal(resetMalakor.customAttackGifUrl, undefined);
  assert.equal(resetMalakor.summonSequence, 'malakor-summon-erupt');
  assert.equal(resetMalakor.summonSpeed, 1.0);
  assert.equal(resetMalakor.summonSmoothness, DEFAULT_CARD_SUMMON_SMOOTHNESS);
  assert.equal(resetMalakor.customSummonStripUrl, undefined);

  const terrabane1 = SEED_CARDS.find((c) => c.id === 'card-terrabane-lvl1')!;
  const resetTerrabane = buildTerrabaneDefaultExtractYCard({
    ...terrabane1,
    attackSequence: 'none',
    summonSequence: 'none',
    summonSpeed: 2.5,
  });
  assert.equal(resetTerrabane.attackSequence, 'terrabane-hammer-strike');
  assert.equal(resetTerrabane.summonSequence, 'terrabane-summon-rise');
  assert.equal(resetTerrabane.summonSpeed, 1.0);
  assert.equal(resetTerrabane.summonSmoothness, DEFAULT_CARD_SUMMON_SMOOTHNESS);
});

test('Extract Y preset storage supports built-in Malakor/Terrabane defaults plus save and delete', () => {
  const store = new Map<string, string>();
  const prevWindow = (globalThis as { window?: unknown }).window;
  (globalThis as { window?: unknown }).window = {
    localStorage: {
      getItem: (key: string) => store.get(key) ?? null,
      setItem: (key: string, value: string) => {
        store.set(key, value);
      },
    },
  };

  try {
    const initial = loadExtractYPresets();
    assert.equal(initial.length, BUILTIN_EXTRACT_Y_PRESETS.length);
    assert.ok(initial.some((p) => p.id === 'builtin-malakor-default'));
    assert.ok(initial.some((p) => p.id === 'builtin-terrabane-default'));

    const afterSave = saveExtractYPreset({
      name: 'Malakor Ultra Caldera',
      characterKey: 'malakor',
      mode: 'summon',
      vfxCategory: 'summoning-effect',
      vfxIntensity: 1.35,
      vfxSpeed: 1.15,
      vfxColorPreset: 'magma',
      attackSequence: 'malakor-caldera-strike',
      attackSpeed: 1.25,
      attackSmoothness: 85,
      summonSequence: 'malakor-summon-erupt',
      summonSpeed: 1.1,
      summonSmoothness: 95,
    });
    const customPreset = afterSave.find((p) => p.name === 'Malakor Ultra Caldera');
    assert.ok(customPreset && !customPreset.isBuiltIn);
    assert.ok(store.has(EXTRACT_Y_PRESETS_STORAGE_KEY));

    // Built-in presets cannot be deleted, custom ones can
    const afterAttemptBuiltinDelete = deleteExtractYPreset('builtin-malakor-default');
    assert.equal(afterAttemptBuiltinDelete.length, afterSave.length);

    const afterDelete = deleteExtractYPreset(customPreset!.id);
    assert.equal(afterDelete.length, BUILTIN_EXTRACT_Y_PRESETS.length);
  } finally {
    (globalThis as { window?: unknown }).window = prevWindow;
  }
});

test('Terrabane Extract Y Draw 1 Card ability WebP assets, stages, and playback resolve correctly', () => {
  assert.equal(TERRABANE_ABILITY_DRAW_STAGES.length, 6);
  assert.equal(TERRABANE_ABILITY_DRAW_GIF_URL, '/assets/aistudio/terrabane_ability_draw_clean.webp');
  assert.equal(TERRABANE_ABILITY_DRAW_RGBA_SHEET_URL, '/assets/aistudio/terrabane_ability_draw_rgba_sheet.webp');

  const gifPath = path.join(process.cwd(), 'public', TERRABANE_ABILITY_DRAW_GIF_URL);
  const rgbaPath = path.join(process.cwd(), 'public', TERRABANE_ABILITY_DRAW_RGBA_SHEET_URL);
  assert.ok(fs.existsSync(gifPath), `Missing Terrabane ability WebP at ${gifPath}`);
  assert.ok(fs.existsSync(rgbaPath), `Missing Terrabane ability RGBA WebP strip at ${rgbaPath}`);

  // Terrabane Lv1-Lv6 default to terrabane-ability-draw
  for (let lvl = 1; lvl <= 6; lvl++) {
    const terrabane = SEED_CARDS.find((c) => c.id === `card-terrabane-lvl${lvl}`)!;
    assert.ok(terrabane);
    assert.equal(defaultAbilitySequenceForCard(terrabane), 'terrabane-ability-draw');
    assert.equal(resolveCardAbilitySequenceId(terrabane), 'terrabane-ability-draw');
  }

  // Non-Terrabane cards default to none
  assert.equal(resolveCardAbilitySequenceId({ id: 'card-malakor-lvl1' }), 'none');

  // Playback spec calculation
  const playback = resolveCardAbilityPlayback({
    id: 'card-terrabane-lvl1',
    abilitySequence: 'terrabane-ability-draw',
    abilitySpeed: 1.0,
    abilitySmoothness: DEFAULT_CARD_ABILITY_SMOOTHNESS,
  });
  assert.equal(playback.sequenceId, 'terrabane-ability-draw');
  assert.equal(playback.replacesStaticCard, false);
  assert.equal(playback.frameCount, 6);
  assert.ok(playback.durationMs >= 1000);
  assert.equal(playback.stripUrl, TERRABANE_ABILITY_DRAW_RGBA_SHEET_URL);

  // Ability spec lookup
  const spec = cardAbilitySequenceSpec('terrabane-ability-draw');
  assert.equal(spec.id, 'terrabane-ability-draw');
  assert.equal(spec.stages.length, 6);
});

test('Terrabane 12-Frame 3-Sheet Infinity Strike exposes 4x3 2D atlas, WebM, 12 stages, and disk assets', () => {
  const spec = cardAttackSequenceSpec(TERRABANE_INFINITY_12_ID);
  assert.equal(spec.id, TERRABANE_INFINITY_12_ID);
  assert.equal(spec.cols, 4);
  assert.equal(spec.rows, 3);
  assert.equal(spec.gifUrl, TERRABANE_INFINITY_12_GIF_URL);
  assert.equal(spec.rgbaStripUrl, TERRABANE_INFINITY_12_RGBA_SHEET_URL);
  assert.equal(spec.webmUrl, TERRABANE_INFINITY_12_WEBM_URL);
  assert.equal(spec.stages.length, 12);
  assert.equal(TERRABANE_INFINITY_12_RAW_SHEETS.length, 3);

  for (const url of [
    TERRABANE_INFINITY_12_GIF_URL,
    TERRABANE_INFINITY_12_RGBA_SHEET_URL,
    TERRABANE_INFINITY_12_WEBM_URL,
    ...TERRABANE_INFINITY_12_RAW_SHEETS.map((s) => s.url),
  ]) {
    const absPath = path.join(process.cwd(), 'public', url);
    assert.ok(fs.existsSync(absPath), `Missing Infinity asset at ${absPath}`);
    assert.ok(fs.statSync(absPath).size > 1000, `Infinity asset ${url} should be non-empty`);
  }

  const playback = resolveCardAttackPlayback({
    id: 'card-terrabane-lvl1',
    attackSequence: TERRABANE_INFINITY_12_ID,
  });
  assert.equal(playback.sequenceId, TERRABANE_INFINITY_12_ID);
  assert.equal(playback.frameCount, 12);
  assert.equal(playback.cols, 4);
  assert.equal(playback.rows, 3);
  assert.equal(playback.webmUrl, TERRABANE_INFINITY_12_WEBM_URL);
  assert.equal(playback.stripUrl, TERRABANE_INFINITY_12_RGBA_SHEET_URL);
});

test('Frostveil LVL 1 and Voltreaver LVL 1 default summon sequences and Infinity >32 frame custom 2D atlases resolve', () => {
  const frostveil1 = SEED_CARDS.find((c) => c.id === 'card-frostveil-lvl1')!;
  const voltreaver1 = SEED_CARDS.find((c) => c.id === 'card-voltreaver-lvl1')!;
  assert.ok(frostveil1);
  assert.ok(voltreaver1);
  assert.equal(defaultSummonSequenceForCard(frostveil1), 'frostveil-summon-rift');
  assert.equal(defaultSummonSequenceForCard(voltreaver1), 'voltreaver-summon-surge');
  assert.equal(resolveCardSummonSequenceId(frostveil1), 'frostveil-summon-rift');
  assert.equal(resolveCardSummonSequenceId(voltreaver1), 'voltreaver-summon-surge');
  assert.deepEqual(summonSequenceIdsForCard(frostveil1), ['none', 'frostveil-summon-rift']);
  assert.deepEqual(summonSequenceIdsForCard(voltreaver1), ['none', 'voltreaver-summon-surge']);

  const frostPlayback = resolveCardSummonPlayback(frostveil1);
  assert.equal(frostPlayback.sequenceId, 'frostveil-summon-rift');
  assert.equal(frostPlayback.stripUrl, FROSTVEIL_SUMMON_RGBA_SHEET_URL);
  assert.equal(frostPlayback.frameCount, 6);

  const voltPlayback = resolveCardSummonPlayback(voltreaver1);
  assert.equal(voltPlayback.sequenceId, 'voltreaver-summon-surge');
  assert.equal(voltPlayback.stripUrl, VOLTREAVER_SUMMON_RGBA_SHEET_URL);
  assert.equal(voltPlayback.frameCount, 6);

  // Custom >32 frame Infinity sequence preserves multi-row grid, WebM URL & UV FX
  const infinityCustom = resolveCardAttackPlayback({
    id: 'custom-infinity-hero',
    attackSequence: 'custom-movie-gif',
    customAttackStripUrl: 'data:image/webp;base64,ATLAS48',
    customAttackWebmUrl: 'blob:https://example.com/infinity.webm',
    customAttackFrameCount: 48,
    customAttackCols: 8,
    customAttackRows: 6,
    customAttackUvFx: {
      uvWaveIntensity: 0.45,
      rimBloom: 0.7,
      motionSmear: 0.35,
      chromaticEdge: 0.15,
      spillSuppression: 0.65,
    },
  });
  assert.equal(infinityCustom.frameCount, 48);
  assert.equal(infinityCustom.cols, 8);
  assert.equal(infinityCustom.rows, 6);
  assert.equal(infinityCustom.webmUrl, 'blob:https://example.com/infinity.webm');
  assert.equal(infinityCustom.uvFx?.rimBloom, 0.7);
});

test('interpolateRgbaFrames and synthesizeOpticalFlowFrames upscale 12 keyframes to 24 and 48 motion-advected frames', () => {
  const width = 24;
  const height = 24;
  const makeMovingFrame = (cx: number, cy: number): Uint8ClampedArray => {
    const rgba = new Uint8ClampedArray(width * height * 4);
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const dist = Math.hypot(x - cx, y - cy);
        if (dist <= 4.2) {
          const idx = (y * width + x) * 4;
          rgba[idx] = 240;
          rgba[idx + 1] = 175;
          rgba[idx + 2] = 65;
          rgba[idx + 3] = 255;
        }
      }
    }
    return rgba;
  };

  const sourceRaw: Uint8ClampedArray[] = Array.from({ length: 12 }, (_, i) =>
    makeMovingFrame(5 + i, 12)
  );
  const upscaled24 = interpolateRgbaFrames(sourceRaw, 92, true, {
    width,
    height,
    targetTotalFrames: 24,
  });
  assert.ok(upscaled24.length >= 24, `Expected >=24 interpolated frames, got ${upscaled24.length}`);
  for (const buf of upscaled24) {
    assert.equal(buf.length, width * height * 4);
  }
  // Intermediate frame 1 between x=5 and x=6 should contain opaque pixels near x=5..6, y=12
  const midAlpha = upscaled24[1][(12 * width + 6) * 4 + 3];
  assert.ok(midAlpha > 100, `Expected opaque advected character pixel at midpoint, got alpha=${midAlpha}`);

  const sheetFrames: SlicedSheetFrame[] = sourceRaw.map((rgba, index) => ({
    index,
    width,
    height,
    rgba,
    previewDataUrl: '',
  }));
  const synthesized48 = synthesizeOpticalFlowFrames({
    frames: sheetFrames,
    targetTotalFrames: 48,
    loop: true,
  });
  assert.ok(synthesized48.length >= 48, `Expected >=48 synthesized frames, got ${synthesized48.length}`);
  assert.equal(synthesized48[0].width, width);
  assert.equal(synthesized48[0].height, height);
  assert.equal(synthesized48[synthesized48.length - 1].index, synthesized48.length - 1);
});



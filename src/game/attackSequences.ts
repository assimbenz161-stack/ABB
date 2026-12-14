import type {
  CardAbilitySequenceId,
  CardAttackSequenceId,
  CardData,
  CardSummonSequenceId,
  ExtractYPreset,
  ExtractYUvFxConfig,
} from '../types/game';
import { DEFAULT_CUTOUT_OPTIONS, type SheetSliceParams } from './spriteSheetToGif';

export const TERRABANE_ATTACK_GIF_URL =
  '/assets/aistudio/terrabane_hammer_strike_clean.webp';

export const TERRABANE_ATTACK_RGBA_SHEET_URL =
  '/assets/aistudio/terrabane_hammer_strike_rgba_sheet.webp';

export const TERRABANE_ATTACK_SHEET_URL = '/assets/aistudio/image_158a0444.png';

/** 12-Frame 3-Sheet Terrabane Hammer Infinity Strike (4x3 2D atlas + WebP + WebM). */
export const TERRABANE_INFINITY_12_ID = 'terrabane-hammer-infinity-12' as const;
export const TERRABANE_INFINITY_12_GIF_URL = '/assets/aistudio/terrabane_infinity_12_clean.webp';
export const TERRABANE_INFINITY_12_RGBA_SHEET_URL =
  '/assets/aistudio/terrabane_infinity_12_rgba_sheet.webp';
export const TERRABANE_INFINITY_12_WEBM_URL = '/assets/aistudio/terrabane_infinity_12_clean.webm';
export const TERRABANE_INFINITY_12_RAW_SHEETS = [
  {
    label: 'Sheet 1 · Frames 1–4 (Stance & Lift)',
    url: '/assets/aistudio/ad6c37d8-d0f3-4867-8bc0-0db1580c8a43_fe67f9fe.webp',
    cols: 2,
    rows: 2,
  },
  {
    label: 'Sheet 2 · Frames 5–8 (Swing & Impact)',
    url: '/assets/aistudio/Gemini_Generated_Image_22owb822owb822ow_e43161a3.jpeg',
    cols: 2,
    rows: 2,
  },
  {
    label: 'Sheet 3 · Frames 9–12 (Shockwave & Recovery)',
    url: '/assets/aistudio/Gemini_Generated_Image_22owb822owb822ow__1__1b54eeef.jpeg',
    cols: 2,
    rows: 2,
  },
] as const;

/** Sheet XXV breakout strike (Terrabane LVL 1): frame-preserved character-exit animation. */
export const TERRABANE_XXV_BREAKOUT_ID = 'terrabane-lvl1-xxv-breakout-strike' as const;
export const TERRABANE_XXV_BREAKOUT_GIF_URL = '/assets/aistudio/terrabane_xxv_breakout_clean.webp';
export const TERRABANE_XXV_BREAKOUT_RGBA_SHEET_URL = '/assets/aistudio/terrabane_xxv_breakout_rgba_sheet.webp';
export const TERRABANE_XXV_BREAKOUT_SHEET_URL = '/assets/aistudio/terrabane_xxv_breakout_sheet.jpg';

export const MALAKOR_ATTACK_GIF_URL =
  '/assets/aistudio/malakor_twin_maul_clean.webp';

export const MALAKOR_ATTACK_RGBA_SHEET_URL =
  '/assets/aistudio/malakor_twin_maul_rgba_sheet.webp';

export const MALAKOR_ATTACK_SHEET_URL =
  '/assets/aistudio/malakor_twin_maul_sheet.jpg';

export const TERRABANE_SUMMON_GIF_URL =
  '/assets/aistudio/terrabane_summon_clean.webp';

export const TERRABANE_SUMMON_RGBA_SHEET_URL =
  '/assets/aistudio/terrabane_summon_rgba_sheet.webp';

export const TERRABANE_SUMMON_SHEET_URL =
  '/assets/aistudio/terrabane_summon_sheet.jpg';

export const MALAKOR_SUMMON_GIF_URL =
  '/assets/aistudio/malakor_summon_clean.webp';

export const MALAKOR_SUMMON_RGBA_SHEET_URL =
  '/assets/aistudio/malakor_summon_rgba_sheet.webp';

export const MALAKOR_SUMMON_SHEET_URL =
  '/assets/aistudio/malakor_summon_sheet.jpg';

export const FROSTVEIL_SUMMON_GIF_URL =
  '/assets/aistudio/frostveil_summon_clean.webp';

export const FROSTVEIL_SUMMON_RGBA_SHEET_URL =
  '/assets/aistudio/frostveil_summon_rgba_sheet.webp';

export const FROSTVEIL_SUMMON_SHEET_URL =
  '/assets/aistudio/frostveil_summon_sheet.jpg';

export const VOLTREAVER_SUMMON_GIF_URL =
  '/assets/aistudio/voltreaver_summon_clean.webp';

export const VOLTREAVER_SUMMON_RGBA_SHEET_URL =
  '/assets/aistudio/voltreaver_summon_rgba_sheet.webp';

export const VOLTREAVER_SUMMON_SHEET_URL =
  '/assets/aistudio/voltreaver_summon_sheet.jpg';

export const TERRABANE_ABILITY_DRAW_GIF_URL =
  '/assets/aistudio/terrabane_ability_draw_clean.webp';

export const TERRABANE_ABILITY_DRAW_RGBA_SHEET_URL =
  '/assets/aistudio/terrabane_ability_draw_rgba_sheet.webp';

export const TERRABANE_ABILITY_DRAW_SHEET_URL =
  '/assets/aistudio/terrabane_ability_draw_sheet.jpg';

/** Terrabane LVL 2 Extract Y attacks — pick exactly one to equip (forge/tutorial select surface). */
export const TERRABANE_LVL2_MONOLITH_QUAKE_ID = 'terrabane-lvl2-monolith-quake' as const;
export const TERRABANE_LVL2_BASALT_CLEAVE_ID = 'terrabane-lvl2-basalt-cleave' as const;
export const TERRABANE_LVL2_ATTACK_SEQUENCE_IDS: CardAttackSequenceId[] = [
  TERRABANE_LVL2_MONOLITH_QUAKE_ID,
  TERRABANE_LVL2_BASALT_CLEAVE_ID,
];

export function isTerrabaneLvl2AttackId(
  id: CardAttackSequenceId | undefined | null
): id is typeof TERRABANE_LVL2_MONOLITH_QUAKE_ID | typeof TERRABANE_LVL2_BASALT_CLEAVE_ID {
  return id === TERRABANE_LVL2_MONOLITH_QUAKE_ID || id === TERRABANE_LVL2_BASALT_CLEAVE_ID;
}

export const DEFAULT_CARD_ATTACK_SPEED = 1.0;
export const DEFAULT_CARD_ATTACK_SMOOTHNESS = 70;
export const DEFAULT_CARD_SUMMON_SMOOTHNESS = 88;
export const DEFAULT_CARD_ABILITY_SMOOTHNESS = 85;
export const MIN_CARD_ATTACK_SPEED = 0.25;
export const MAX_CARD_ATTACK_SPEED = 3.0;

export function clampAttackSpeed(value: number | undefined | null): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    return DEFAULT_CARD_ATTACK_SPEED;
  }
  return Math.round(Math.max(MIN_CARD_ATTACK_SPEED, Math.min(MAX_CARD_ATTACK_SPEED, value)) * 100) / 100;
}

export function clampAttackSmoothness(value: number | undefined | null): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    return DEFAULT_CARD_ATTACK_SMOOTHNESS;
  }
  return Math.round(Math.max(0, Math.min(100, value)));
}

export interface CardAttackStageMeta {
  stageNumber: number;
  frameLabel: string;
  stageTitle: string;
  description: string;
  /** CSS background-size to isolate this frame from the 6-panel sheet. */
  bgSize: string;
  /** CSS background-position to center this frame from the 6-panel sheet. */
  bgPosition: string;
  /** CSS background-position in the clean RGBA sprite atlas. */
  rgbaStripPosition: string;
}

export interface CardAttackSequenceMeta {
  id: CardAttackSequenceId;
  label: string;
  subtitle: string;
  gifUrl: string | null;
  rgbaStripUrl: string | null;
  sheetUrl: string | null;
  webmUrl?: string | null;
  cols?: number;
  rows?: number;
  durationMs: number;
  boxWidthPct: number;
  boxHeightPct: number;
  centerLeftPct: string;
  centerTopPct: string;
  stages: CardAttackStageMeta[];
}

export interface MalakorAttackExamplePreset {
  id: 'malakor-twin-maul' | 'malakor-hellfire-cleave' | 'malakor-forge-eruption';
  exampleNumber: 1 | 2 | 3;
  title: string;
  subtitle: string;
  badge: string;
  gifUrl: string;
  rgbaStripUrl: string;
  sheetUrl: string;
  boxWidthPct: number;
  boxHeightPct: number;
  centerLeftPct: number;
  centerTopPct: number;
  recommendedSpeed: number;
  recommendedSmoothness: number;
  slicerPreset: SheetSliceParams;
  stageTitles: [string, string, string, string, string, string];
}

export const MALAKOR_ATTACK_EXAMPLES: MalakorAttackExamplePreset[] = [
  {
    id: 'malakor-twin-maul',
    exampleNumber: 1,
    title: 'TWIN-MAUL CALDERA SLAM',
    subtitle: 'Malakor hoists twin blazing forge hammers high above the frame before shattering the card in a volcanic X-slam.',
    badge: 'DEFAULT STRIKE · PURE BLACK EXTRACT Y',
    gifUrl: '/assets/aistudio/malakor_twin_maul_clean.webp',
    rgbaStripUrl: '/assets/aistudio/malakor_twin_maul_rgba_sheet.webp',
    sheetUrl: '/assets/aistudio/malakor_twin_maul_sheet.jpg',
    boxWidthPct: 218,
    boxHeightPct: 139,
    centerLeftPct: 46.1,
    centerTopPct: 33.4,
    recommendedSpeed: 1.0,
    recommendedSmoothness: 75,
    slicerPreset: {
      cols: 2,
      rows: 3,
      sheetTopPct: 3,
      sheetBottomPct: 3,
      sheetLeftPct: 0,
      sheetRightPct: 0,
      topTrimPct: 0,
      bottomTrimPct: 0,
      sideTrimPct: 2,
      autoCropBounds: true,
      cutout: {
        cutBlack: true,
        cutWhite: false,
        tolerance: 6,
        feather: 30,
        cleanupSpeckles: true,
      },
    },
    stageTitles: [
      'FORGE GUARD',
      'TWIN MAUL HOIST',
      'BLAZING ARC SWEEP',
      'CRACKED CALDERA IMPACT',
      'VOLCANIC GROUND SHATTER',
      'EMBER RECOVERY',
    ],
  },
  {
    id: 'malakor-hellfire-cleave',
    exampleNumber: 2,
    title: 'HELLFIRE METEOR CLEAVE',
    subtitle: 'Malakor leaps clear out of the frame wielding a blazing meteor orb hammer, cleaving downward in a fiery vortex.',
    badge: 'LEAPING METEOR ARC',
    gifUrl: '/assets/aistudio/malakor_hellfire_cleave_clean.webp',
    rgbaStripUrl: '/assets/aistudio/malakor_hellfire_cleave_rgba_sheet.webp',
    sheetUrl: '/assets/aistudio/malakor_hellfire_cleave_sheet.jpg',
    boxWidthPct: 205,
    boxHeightPct: 129,
    centerLeftPct: 52.7,
    centerTopPct: 35.8,
    recommendedSpeed: 1.05,
    recommendedSmoothness: 75,
    slicerPreset: {
      cols: 2,
      rows: 3,
      sheetTopPct: 4,
      sheetBottomPct: 4,
      sheetLeftPct: 2,
      sheetRightPct: 2,
      topTrimPct: 2,
      bottomTrimPct: 8,
      sideTrimPct: 2,
      autoCropBounds: true,
      cutout: {
        cutBlack: true,
        cutWhite: false,
        tolerance: 8,
        feather: 30,
        cleanupSpeckles: true,
      },
    },
    stageTitles: [
      'CALDERA READY',
      'LEAPING METEOR COIL',
      'FIERY CRESCENT CLEAVE',
      'MAGMA IMPACT BURST',
      'HELLFIRE SLASH VORTEX',
      'EMBER SPARK RECOVERY',
    ],
  },
  {
    id: 'malakor-forge-eruption',
    exampleNumber: 3,
    title: 'ABYSSAL FORGE ERUPTION',
    subtitle: 'Molten fractures split the border as twin magma pillars erupt around the kneeling forge juggernaut.',
    badge: 'LAVA PILLAR ERUPTION',
    gifUrl: '/assets/aistudio/malakor_forge_eruption_clean.webp',
    rgbaStripUrl: '/assets/aistudio/malakor_forge_eruption_rgba_sheet.webp',
    sheetUrl: '/assets/aistudio/malakor_forge_eruption_sheet.jpg',
    boxWidthPct: 170,
    boxHeightPct: 114,
    centerLeftPct: 53.1,
    centerTopPct: 43.3,
    recommendedSpeed: 0.95,
    recommendedSmoothness: 80,
    slicerPreset: {
      cols: 2,
      rows: 3,
      sheetTopPct: 8,
      sheetBottomPct: 4,
      sheetLeftPct: 2,
      sheetRightPct: 2,
      topTrimPct: 9,
      bottomTrimPct: 9,
      sideTrimPct: 4,
      autoCropBounds: true,
      cutout: {
        cutBlack: true,
        cutWhite: false,
        tolerance: 10,
        feather: 30,
        cleanupSpeckles: true,
      },
    },
    stageTitles: [
      'FORGE STANCE',
      'BORDER FRACTURE',
      'MOLTEN SWING BURST',
      'ANVIL HEAVY STRIKE',
      'LAVA PILLAR ERUPTION',
      'COOLING GUARD',
    ],
  },
];

export const TERRABANE_ATTACK_STAGES: CardAttackStageMeta[] = [
  {
    stageNumber: 1,
    frameLabel: 'FRAME 1',
    stageTitle: 'INITIAL STANCE',
    description: 'Terrabane holds the basalt hammer across his guard inside the stone frame.',
    bgSize: '225% 397.24%',
    bgPosition: '6.67% 11.83%',
    rgbaStripPosition: '0% 0%',
  },
  {
    stageNumber: 2,
    frameLabel: 'FRAME 2',
    stageTitle: 'HAMMER RAISE',
    description: 'He hoists the hammer high overhead, breaking past the top-right card border.',
    bgSize: '225% 397.24%',
    bgPosition: '93.33% 11.83%',
    rgbaStripPosition: '20% 0%',
  },
  {
    stageNumber: 3,
    frameLabel: 'FRAME 3',
    stageTitle: 'POWERFUL SWING',
    description: 'A sweeping golden arc cuts forward as the maul accelerates out of the card.',
    bgSize: '225% 397.24%',
    bgPosition: '6.67% 52.44%',
    rgbaStripPosition: '40% 0%',
  },
  {
    stageNumber: 4,
    frameLabel: 'FRAME 4',
    stageTitle: 'HEAVY STRIKE',
    description: 'The hammer slams into the cavern floor, shattering the lower frame edge.',
    bgSize: '225% 397.24%',
    bgPosition: '93.33% 52.44%',
    rgbaStripPosition: '60% 0%',
  },
  {
    stageNumber: 5,
    frameLabel: 'FRAME 5',
    stageTitle: 'STONE SHOCKWAVE',
    description: 'Volcanic amber energy and jagged basalt shards erupt outward on impact.',
    bgSize: '225% 397.24%',
    bgPosition: '6.67% 93.04%',
    rgbaStripPosition: '80% 0%',
  },
  {
    stageNumber: 6,
    frameLabel: 'FRAME 6',
    stageTitle: 'RECOVERY STANCE',
    description: 'Dust settles as Terrabane returns cleanly to his resting battle guard.',
    bgSize: '225% 397.24%',
    bgPosition: '93.33% 93.04%',
    rgbaStripPosition: '100% 0%',
  },
];

export const MALAKOR_ATTACK_STAGES: CardAttackStageMeta[] = [
  {
    stageNumber: 1,
    frameLabel: 'FRAME 1',
    stageTitle: 'FORGE GUARD',
    description: 'Malakor holds both glowing magma hammers ready inside the crimson steel frame.',
    bgSize: '240% 340%',
    bgPosition: '12% 14%',
    rgbaStripPosition: '0% 0%',
  },
  {
    stageNumber: 2,
    frameLabel: 'FRAME 2',
    stageTitle: 'TWIN MAUL HOIST',
    description: 'Both blazing forge hammers lift high above the top card border trailed by embers.',
    bgSize: '240% 340%',
    bgPosition: '88% 12%',
    rgbaStripPosition: '20% 0%',
  },
  {
    stageNumber: 3,
    frameLabel: 'FRAME 3',
    stageTitle: 'BLAZING ARC SWEEP',
    description: 'Twin fiery trails whip wide past the frame edges as Malakor swings with full weight.',
    bgSize: '240% 340%',
    bgPosition: '12% 52%',
    rgbaStripPosition: '40% 0%',
  },
  {
    stageNumber: 4,
    frameLabel: 'FRAME 4',
    stageTitle: 'CRACKED CALDERA IMPACT',
    description: 'The blazing maul drives downward, splintering the bottom frame in molten rock.',
    bgSize: '240% 340%',
    bgPosition: '88% 52%',
    rgbaStripPosition: '60% 0%',
  },
  {
    stageNumber: 5,
    frameLabel: 'FRAME 5',
    stageTitle: 'VOLCANIC GROUND SHATTER',
    description: 'Molten magma fissures and jagged basalt fragments erupt wide on impact.',
    bgSize: '240% 340%',
    bgPosition: '12% 90%',
    rgbaStripPosition: '80% 0%',
  },
  {
    stageNumber: 6,
    frameLabel: 'FRAME 6',
    stageTitle: 'EMBER RECOVERY',
    description: 'Flames subside as Malakor settles back cleanly into his guard stance.',
    bgSize: '240% 340%',
    bgPosition: '88% 90%',
    rgbaStripPosition: '100% 0%',
  },
];

export const CARD_ATTACK_SEQUENCE_OPTIONS: CardAttackSequenceMeta[] = [
  {
    id: 'none',
    label: 'STANDARD LUNGE',
    subtitle: 'Uses the default card lunge & beam VFX only',
    gifUrl: null,
    rgbaStripUrl: null,
    sheetUrl: null,
    durationMs: 360,
    boxWidthPct: 100,
    boxHeightPct: 100,
    centerLeftPct: '50%',
    centerTopPct: '50%',
    stages: [],
  },
  {
    id: 'terrabane-hammer-strike',
    label: 'TERRABANE HAMMER STRIKE',
    subtitle: '6-Stage Transparent Card-Breaking Stone Shockwave (LVL 1)',
    gifUrl: TERRABANE_ATTACK_GIF_URL,
    rgbaStripUrl: TERRABANE_ATTACK_RGBA_SHEET_URL,
    sheetUrl: TERRABANE_ATTACK_SHEET_URL,
    cols: 6,
    rows: 1,
    durationMs: 1520,
    boxWidthPct: 231,
    boxHeightPct: 116,
    centerLeftPct: '50.1%',
    centerTopPct: '47.8%',
    stages: TERRABANE_ATTACK_STAGES,
  },
  {
    id: TERRABANE_INFINITY_12_ID,
    label: 'TERRABANE INFINITY 12-FRAME STRIKE',
    subtitle: '3-Sheet Chained 12-Stage Stone Shockwave (4×3 Atlas + WebP + WebM)',
    gifUrl: TERRABANE_INFINITY_12_GIF_URL,
    rgbaStripUrl: TERRABANE_INFINITY_12_RGBA_SHEET_URL,
    sheetUrl: TERRABANE_INFINITY_12_RAW_SHEETS[0].url,
    webmUrl: TERRABANE_INFINITY_12_WEBM_URL,
    cols: 4,
    rows: 3,
    durationMs: 2150,
    boxWidthPct: 155,
    boxHeightPct: 122,
    centerLeftPct: '50%',
    centerTopPct: '48.5%',
    stages: Array.from({ length: 12 }, (_, idx) => ({
      stageNumber: idx + 1,
      frameLabel: `FRAME ${idx + 1}`,
      stageTitle: [
        'INITIAL STANCE',
        'WIND-UP PREP',
        'HAMMER LIFT',
        'OVERHEAD RAISE',
        'POWERFUL SWING',
        'MID-SWING ARC',
        'HEAVY STRIKE',
        'STONE SHOCKWAVE',
        'SHOCKWAVE PEAK',
        'DUST SETTLE',
        'HAMMER RECOVERY',
        'RETURN STANCE',
      ][idx] ?? `STAGE ${idx + 1}`,
      description: `Infinity Sheet Stage ${idx + 1} of 12`,
      bgSize: '400% 300%',
      bgPosition: `${((idx % 4) / 3) * 100}% ${(Math.floor(idx / 4) / 2) * 100}%`,
      rgbaStripPosition: `${((idx % 4) / 3) * 100}% ${(Math.floor(idx / 4) / 2) * 100}%`,
    })),
  },
  {
    // LVL 1 Sheet XXV breakout (ADD, not replace): character cutouts over the live card —
    // the frame never changes, the character exits in 3D and returns. Pure-black sheet +
    // transparent-trick extraction, lossless RGBA strip (60fps canvas) + animated WebP.
    id: TERRABANE_XXV_BREAKOUT_ID,
    label: 'TERRABANE LVL 1 SHEET XXV BREAKOUT STRIKE',
    subtitle: 'Frame-Preserving 3D Breakout — Character Exits & Returns (Sheet XXV Best WebP)',
    gifUrl: TERRABANE_XXV_BREAKOUT_GIF_URL,
    rgbaStripUrl: TERRABANE_XXV_BREAKOUT_RGBA_SHEET_URL,
    sheetUrl: TERRABANE_XXV_BREAKOUT_SHEET_URL,
    cols: 6,
    rows: 1,
    durationMs: 1560,
    boxWidthPct: 215,
    boxHeightPct: 150,
    centerLeftPct: '50%',
    centerTopPct: '47%',
    stages: TERRABANE_ATTACK_STAGES,
  },
  {
    // LVL 2 Attack A (default): composite of Extract Y panels 1+6 — floor shockwave ring + plasma slash + sparks.
    id: 'terrabane-lvl2-monolith-quake',
    label: 'TERRABANE LVL 2 MONOLITH QUAKE SLAM',
    subtitle: 'Granite Sentinel War-Maul Quake & Amber Plasma Shockwave (Extract Y 1+6)',
    gifUrl: null,
    rgbaStripUrl: '/assets/vfx/extract_y/6_impact_plasma_slash.webp',
    sheetUrl: null,
    durationMs: 980,
    boxWidthPct: 210,
    boxHeightPct: 160,
    centerLeftPct: '50%',
    centerTopPct: '48%',
    stages: [],
  },
  {
    // LVL 2 Attack B: composite of Extract Y panels 1+2+6 — vortex pillar surge + lightning cleave + reverse sparks.
    id: 'terrabane-lvl2-basalt-cleave',
    label: 'TERRABANE LVL 2 BASALT CLEAVE SURGE',
    subtitle: 'Obsidian Lightning Cleave & Vortex Pillar Surge (Extract Y 1+2+6)',
    gifUrl: null,
    rgbaStripUrl: '/assets/vfx/extract_y/2_ability_lightning_burst.webp',
    sheetUrl: null,
    durationMs: 1150,
    boxWidthPct: 190,
    boxHeightPct: 170,
    centerLeftPct: '50%',
    centerTopPct: '48%',
    stages: [],
  },
  {
    id: 'malakor-caldera-strike',
    label: 'MALAKOR CALDERA STRIKE',
    subtitle: '6-Stage Extract Y Twin-Maul Volcanic Slam for Malakor v1',
    gifUrl: MALAKOR_ATTACK_GIF_URL,
    rgbaStripUrl: MALAKOR_ATTACK_RGBA_SHEET_URL,
    sheetUrl: MALAKOR_ATTACK_SHEET_URL,
    durationMs: 1480,
    boxWidthPct: 218,
    boxHeightPct: 139,
    centerLeftPct: '46.1%',
    centerTopPct: '33.4%',
    stages: MALAKOR_ATTACK_STAGES,
  },
  {
    id: 'custom-movie-gif',
    label: 'CUSTOM EXTRACT Y WEBP',
    subtitle: 'Custom sheet-to-WebP 60fps animation built in Movie Studio',
    gifUrl: null,
    rgbaStripUrl: null,
    sheetUrl: null,
    durationMs: 1400,
    boxWidthPct: 145,
    boxHeightPct: 145,
    centerLeftPct: '50%',
    centerTopPct: '50%',
    stages: [],
  },
];

export function defaultAttackSequenceForCard(
  card: (Pick<CardData, 'id'> & Partial<Pick<CardData, 'artKey' | 'name'>>) | null | undefined
): CardAttackSequenceId {
  if (!card) return 'none';
  if (
    card.id === 'card-terrabane-lvl2' ||
    card.artKey === 'terrabane-lvl2' ||
    card.name?.toUpperCase() === 'TERRABANE LVL 2'
  ) {
    return TERRABANE_LVL2_MONOLITH_QUAKE_ID;
  }
  if (
    card.id.startsWith('card-terrabane-') ||
    card.artKey?.startsWith('terrabane-') ||
    card.name?.toUpperCase().startsWith('TERRABANE')
  ) {
    if (card.id === 'card-terrabane-lvl1' || card.artKey === 'terrabane-lvl1') {
      return 'terrabane-hammer-strike';
    }
    return TERRABANE_LVL2_MONOLITH_QUAKE_ID;
  }
  if (
    card.id === 'card-malakor-lvl1' ||
    card.artKey === 'malakor-lvl1' ||
    card.name?.toUpperCase() === 'MALAKOR LVL 1'
  ) {
    return 'malakor-caldera-strike';
  }
  return 'none';
}

export function resolveCardAttackSequenceId(
  card:
    | (Pick<CardData, 'id'> &
        Partial<
          Pick<CardData, 'artKey' | 'name' | 'attackSequence' | 'customAttackGifUrl' | 'customAttackStripUrl'>
        >)
    | null
    | undefined
): CardAttackSequenceId {
  if (!card) return 'none';
  if (card.attackSequence === 'custom-movie-gif') {
    return 'custom-movie-gif';
  }
  if (
    card.attackSequence === 'none' ||
    card.attackSequence === 'terrabane-hammer-strike' ||
    card.attackSequence === TERRABANE_INFINITY_12_ID ||
    card.attackSequence === TERRABANE_XXV_BREAKOUT_ID ||
    card.attackSequence === TERRABANE_LVL2_MONOLITH_QUAKE_ID ||
    card.attackSequence === TERRABANE_LVL2_BASALT_CLEAVE_ID ||
    card.attackSequence === 'terrabane-lvl2-fury-strike' ||
    card.attackSequence === 'malakor-caldera-strike'
  ) {
    // Legacy LVL 2 Fury Strike saved on any card maps to Attack A (Monolith Quake).
    if (card.attackSequence === 'terrabane-lvl2-fury-strike') {
      return TERRABANE_LVL2_MONOLITH_QUAKE_ID;
    }
    // If an evolved LVL 2 card was assigned LVL 1 hammer-strike, upgrade to LVL 2 Attack A.
    // (Explicitly equipped Attack B on LVL 2 is respected as-is.)
    if (
      card.attackSequence === 'terrabane-hammer-strike' &&
      (card.id === 'card-terrabane-lvl2' || card.artKey === 'terrabane-lvl2' || card.name?.toUpperCase() === 'TERRABANE LVL 2')
    ) {
      return TERRABANE_LVL2_MONOLITH_QUAKE_ID;
    }
    return card.attackSequence;
  }
  if (card.customAttackGifUrl || card.customAttackStripUrl) {
    return 'custom-movie-gif';
  }
  return defaultAttackSequenceForCard(card);
}

type SequenceCardLike =
  | (Pick<CardData, 'id'> &
      Partial<
        Pick<
          CardData,
          | 'artKey'
          | 'name'
          | 'attackSequence'
          | 'summonSequence'
          | 'abilitySequence'
          | 'customAttackGifUrl'
          | 'customAttackStripUrl'
          | 'customSummonGifUrl'
          | 'customSummonStripUrl'
          | 'customAbilityGifUrl'
          | 'customAbilityStripUrl'
        >
      >)
  | null
  | undefined;

function sequenceCardLevel(card: NonNullable<SequenceCardLike>): number {
  const fromId = card.id.match(/lvl(\d+)/i)?.[1] ?? card.artKey?.match(/lvl(\d+)/i)?.[1];
  const fromName = card.name?.match(/LVL\s*(\d+)/i)?.[1];
  const parsed = Number(fromId ?? fromName ?? 1);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 1;
}

function sequenceCardIs(card: NonNullable<SequenceCardLike>, base: string): boolean {
  return Boolean(
    card.id.startsWith(`card-${base}-`) ||
      card.artKey?.startsWith(`${base}-`) ||
      card.name?.toUpperCase().startsWith(base.toUpperCase())
  );
}

/**
 * Per-character Extract Y sequences: a card offers its own character's strike arts
 * plus 'none', custom movie sequence, and whatever sequence is currently equipped.
 */
export function attackSequenceIdsForCard(card: SequenceCardLike): CardAttackSequenceId[] {
  if (!card) return ['none'];
  const ids: CardAttackSequenceId[] = ['none'];
  if (sequenceCardIs(card, 'terrabane')) {
    if (sequenceCardLevel(card) <= 1) {
      ids.push('terrabane-hammer-strike', TERRABANE_INFINITY_12_ID, TERRABANE_XXV_BREAKOUT_ID);
    } else {
      ids.push(TERRABANE_LVL2_MONOLITH_QUAKE_ID, TERRABANE_LVL2_BASALT_CLEAVE_ID);
    }
  }
  if (sequenceCardIs(card, 'malakor') && sequenceCardLevel(card) <= 1) {
    ids.push('malakor-caldera-strike');
  }
  if (
    (card.customAttackGifUrl || card.customAttackStripUrl || card.attackSequence === 'custom-movie-gif') &&
    !ids.includes('custom-movie-gif')
  ) {
    ids.push('custom-movie-gif');
  }
  if (card.attackSequence && !ids.includes(card.attackSequence)) {
    ids.push(card.attackSequence);
  }
  return ids;
}

export function summonSequenceIdsForCard(card: SequenceCardLike): CardSummonSequenceId[] {
  if (!card) return ['none'];
  const ids: CardSummonSequenceId[] = ['none'];
  if (sequenceCardIs(card, 'terrabane')) ids.push('terrabane-summon-rise');
  if (sequenceCardIs(card, 'malakor') && sequenceCardLevel(card) <= 1) ids.push('malakor-summon-erupt');
  if (sequenceCardIs(card, 'frostveil') && sequenceCardLevel(card) <= 1) ids.push('frostveil-summon-rift');
  if (sequenceCardIs(card, 'voltreaver') && sequenceCardLevel(card) <= 1) ids.push('voltreaver-summon-surge');
  if (
    (card.customSummonGifUrl || card.customSummonStripUrl || card.summonSequence === 'custom-movie-summon') &&
    !ids.includes('custom-movie-summon')
  ) {
    ids.push('custom-movie-summon');
  }
  if (card.summonSequence && !ids.includes(card.summonSequence)) ids.push(card.summonSequence);
  return ids;
}

export function abilitySequenceIdsForCard(card: SequenceCardLike): CardAbilitySequenceId[] {
  if (!card) return ['none'];
  const ids: CardAbilitySequenceId[] = ['none'];
  if (sequenceCardIs(card, 'terrabane')) ids.push('terrabane-ability-draw');
  if (
    (card.customAbilityGifUrl || card.customAbilityStripUrl || card.abilitySequence === 'custom-movie-ability') &&
    !ids.includes('custom-movie-ability')
  ) {
    ids.push('custom-movie-ability');
  }
  if (card.abilitySequence && !ids.includes(card.abilitySequence)) ids.push(card.abilitySequence);
  return ids;
}

export function attackSequenceOptionsForCard(card: SequenceCardLike): CardAttackSequenceMeta[] {
  const allowed = new Set<CardAttackSequenceId>(attackSequenceIdsForCard(card));
  return CARD_ATTACK_SEQUENCE_OPTIONS.filter((opt) => allowed.has(opt.id));
}

export function summonSequenceOptionsForCard(card: SequenceCardLike): CardSummonSequenceMeta[] {
  const allowed = new Set<CardSummonSequenceId>(summonSequenceIdsForCard(card));
  return CARD_SUMMON_SEQUENCE_OPTIONS.filter((opt) => allowed.has(opt.id));
}

export function abilitySequenceOptionsForCard(card: SequenceCardLike): CardAbilitySequenceMeta[] {
  const allowed = new Set<CardAbilitySequenceId>(abilitySequenceIdsForCard(card));
  return CARD_ABILITY_SEQUENCE_OPTIONS.filter((opt) => allowed.has(opt.id));
}

export function cardAttackSequenceSpec(
  sequenceId: CardAttackSequenceId | undefined
): CardAttackSequenceMeta {
  // Legacy Fury Strike id aliases to LVL 2 Attack A so saved cards/presets keep rendering.
  const aliasedId =
    sequenceId === 'terrabane-lvl2-fury-strike' ? TERRABANE_LVL2_MONOLITH_QUAKE_ID : sequenceId;
  return (
    CARD_ATTACK_SEQUENCE_OPTIONS.find((opt) => opt.id === aliasedId) ??
    CARD_ATTACK_SEQUENCE_OPTIONS[0]
  );
}

export interface CardAttackPlaybackSpec {
  sequenceId: CardAttackSequenceId;
  speed: number;
  smoothness: number;
  durationMs: number;
  lungeDurationMs: number;
  lungeEasing: string;
  stripUrl: string | null;
  frameCount: number;
  cols: number;
  rows: number;
  gifUrl: string | null;
  webmUrl: string | null;
  uvFx?: ExtractYUvFxConfig;
  replacesStaticCard: boolean;
  boxWidthPct: number;
  boxHeightPct: number;
  centerLeftPct: string;
  centerTopPct: string;
}

export function resolveCardAttackPlayback(
  card:
    | (Pick<CardData, 'id'> &
        Partial<
          Pick<
            CardData,
            | 'artKey'
            | 'name'
            | 'attackSequence'
            | 'attackSpeed'
            | 'attackSmoothness'
            | 'customAttackGifUrl'
            | 'customAttackStripUrl'
            | 'customAttackFrameCount'
            | 'customAttackCols'
            | 'customAttackRows'
            | 'customAttackWebmUrl'
            | 'customAttackUvFx'
            | 'customAttackReplacesCard'
            | 'customAttackBoxWidthPct'
            | 'customAttackBoxHeightPct'
            | 'customAttackCenterLeftPct'
            | 'customAttackCenterTopPct'
          >
        >)
    | null
    | undefined
): CardAttackPlaybackSpec {
  const sequenceId = resolveCardAttackSequenceId(card);
  const speed = clampAttackSpeed(card?.attackSpeed);
  const smoothness = clampAttackSmoothness(card?.attackSmoothness);

  // Smoothness adjusts CSS lunge easing from snappy linear-out (0%) to buttery ease-in-out (100%)
  const lungeEasing =
    smoothness >= 75
      ? 'cubic-bezier(0.22, 1, 0.36, 1)'
      : smoothness >= 35
        ? 'cubic-bezier(0.16, 1, 0.3, 1)'
        : 'steps(6, end)';

  const lungeDurationMs = Math.max(120, Math.round(360 / speed));

  const isEvolvedTier = Boolean(
    card?.id && (card.id.includes('lvl2') || card.id.includes('lvl3') || card.id.includes('lvl4') || card.id.includes('lvl5') || card.id.includes('lvl6'))
  ) || Boolean(card?.artKey && !card.artKey.endsWith('lvl1') && !card.artKey.endsWith('-1'));

  if (
    sequenceId === TERRABANE_LVL2_MONOLITH_QUAKE_ID ||
    sequenceId === TERRABANE_LVL2_BASALT_CLEAVE_ID ||
    sequenceId === 'terrabane-lvl2-fury-strike'
  ) {
    const seqSpec = cardAttackSequenceSpec(sequenceId);
    const durationMs = Math.max(400, Math.round(seqSpec.durationMs / speed));
    const fc = card?.customAttackStripUrl && card?.customAttackFrameCount ? Math.max(1, Math.min(512, Math.round(card.customAttackFrameCount))) : 1;
    return {
      sequenceId,
      speed,
      smoothness,
      durationMs,
      lungeDurationMs: durationMs,
      lungeEasing: smoothness >= 60 ? 'cubic-bezier(0.2, 0.9, 0.35, 1)' : 'cubic-bezier(0.16, 1, 0.3, 1)',
      stripUrl: card?.customAttackStripUrl ?? seqSpec.rgbaStripUrl,
      frameCount: fc,
      cols: card?.customAttackCols ?? fc,
      rows: card?.customAttackRows ?? 1,
      gifUrl: card?.customAttackGifUrl ?? null,
      webmUrl: card?.customAttackWebmUrl ?? null,
      uvFx: card?.customAttackUvFx,
      replacesStaticCard: typeof card?.customAttackReplacesCard === 'boolean' ? card.customAttackReplacesCard : false, // Critical: preserves Terrabane LVL 2 Granite Sentinel card!
      boxWidthPct: typeof card?.customAttackBoxWidthPct === 'number' ? Math.round(card.customAttackBoxWidthPct) : seqSpec.boxWidthPct,
      boxHeightPct: typeof card?.customAttackBoxHeightPct === 'number' ? Math.round(card.customAttackBoxHeightPct) : seqSpec.boxHeightPct,
      centerLeftPct: typeof card?.customAttackCenterLeftPct === 'number' ? `${card.customAttackCenterLeftPct}%` : seqSpec.centerLeftPct,
      centerTopPct: typeof card?.customAttackCenterTopPct === 'number' ? `${card.customAttackCenterTopPct}%` : seqSpec.centerTopPct,
    };
  }

  if (
    sequenceId === 'terrabane-hammer-strike' ||
    sequenceId === TERRABANE_INFINITY_12_ID ||
    sequenceId === TERRABANE_XXV_BREAKOUT_ID ||
    sequenceId === 'malakor-caldera-strike'
  ) {
    const seqSpec = cardAttackSequenceSpec(sequenceId);
    const durationMs = Math.max(420, Math.round(seqSpec.durationMs / speed));
    const hasCustomStrip = Boolean(card?.customAttackStripUrl);
    const frameCount = hasCustomStrip && typeof card?.customAttackFrameCount === 'number'
      ? Math.max(1, Math.min(512, Math.round(card.customAttackFrameCount)))
      : Math.max(1, seqSpec.stages.length || 6);
    return {
      sequenceId,
      speed,
      smoothness,
      durationMs,
      lungeDurationMs: durationMs,
      lungeEasing,
      stripUrl: card?.customAttackStripUrl ?? seqSpec.rgbaStripUrl,
      frameCount,
      cols: hasCustomStrip ? (card?.customAttackCols ?? frameCount) : (seqSpec.cols ?? frameCount),
      rows: hasCustomStrip ? (card?.customAttackRows ?? 1) : (seqSpec.rows ?? 1),
      gifUrl: card?.customAttackGifUrl ?? seqSpec.gifUrl,
      webmUrl: card?.customAttackWebmUrl ?? seqSpec.webmUrl ?? null,
      uvFx: card?.customAttackUvFx,
      // Strict Extract Y Card Preservation: card frame stays 1:1 unless explicitly replaced in Studio
      replacesStaticCard: Boolean(card?.customAttackReplacesCard),
      boxWidthPct: typeof card?.customAttackBoxWidthPct === 'number' ? Math.round(card.customAttackBoxWidthPct) : seqSpec.boxWidthPct,
      boxHeightPct: typeof card?.customAttackBoxHeightPct === 'number' ? Math.round(card.customAttackBoxHeightPct) : seqSpec.boxHeightPct,
      centerLeftPct: typeof card?.customAttackCenterLeftPct === 'number' ? `${card.customAttackCenterLeftPct}%` : seqSpec.centerLeftPct,
      centerTopPct: typeof card?.customAttackCenterTopPct === 'number' ? `${card.customAttackCenterTopPct}%` : seqSpec.centerTopPct,
    };
  }

  if (sequenceId === 'custom-movie-gif' && (card?.customAttackStripUrl || card?.customAttackGifUrl)) {
    const frameCount = Math.max(1, Math.min(512, Math.round(card?.customAttackFrameCount ?? 6)));
    const baseMs = Math.max(600, frameCount * 190);
    const durationMs = Math.max(360, Math.round(baseMs / speed));
    const cols = card?.customAttackCols ? Math.max(1, Math.round(card.customAttackCols)) : frameCount;
    const rows = card?.customAttackRows ? Math.max(1, Math.round(card.customAttackRows)) : Math.max(1, Math.ceil(frameCount / cols));
    return {
      sequenceId,
      speed,
      smoothness,
      durationMs,
      lungeDurationMs: durationMs,
      lungeEasing,
      stripUrl: card?.customAttackStripUrl ?? null,
      frameCount,
      cols,
      rows,
      gifUrl: card?.customAttackGifUrl ?? null,
      webmUrl: card?.customAttackWebmUrl ?? null,
      uvFx: card?.customAttackUvFx,
      replacesStaticCard: Boolean(card?.customAttackReplacesCard),
      boxWidthPct: Math.round(card?.customAttackBoxWidthPct ?? 145),
      boxHeightPct: Math.round(card?.customAttackBoxHeightPct ?? 145),
      centerLeftPct: `${card?.customAttackCenterLeftPct ?? 50}%`,
      centerTopPct: `${card?.customAttackCenterTopPct ?? 50}%`,
    };
  }

  return {
    sequenceId: 'none',
    speed,
    smoothness,
    durationMs: lungeDurationMs,
    lungeDurationMs,
    lungeEasing,
    stripUrl: null,
    frameCount: 0,
    cols: 1,
    rows: 1,
    gifUrl: null,
    webmUrl: null,
    replacesStaticCard: false,
    boxWidthPct: 100,
    boxHeightPct: 100,
    centerLeftPct: '50%',
    centerTopPct: '50%',
  };
}

// ================= EXTRACT Y SUMMONING-INTO-THE-FIELD SEQUENCES =================

export interface CardSummonSequenceMeta {
  id: CardSummonSequenceId;
  label: string;
  subtitle: string;
  gifUrl: string | null;
  rgbaStripUrl: string | null;
  sheetUrl: string | null;
  cols?: number;
  rows?: number;
  durationMs: number;
  boxWidthPct: number;
  boxHeightPct: number;
  centerLeftPct: string;
  centerTopPct: string;
  stages: CardAttackStageMeta[];
}

export interface ExtractYSummonExamplePreset {
  id:
    | 'terrabane-summon-rise'
    | 'malakor-summon-erupt'
    | 'frostveil-summon-rift'
    | 'voltreaver-summon-surge';
  characterKey: 'terrabane' | 'malakor' | 'frostveil' | 'voltreaver';
  title: string;
  subtitle: string;
  badge: string;
  gifUrl: string;
  rgbaStripUrl: string;
  sheetUrl: string;
  boxWidthPct: number;
  boxHeightPct: number;
  centerLeftPct: number;
  centerTopPct: number;
  recommendedSpeed: number;
  recommendedSmoothness: number;
  slicerPreset: SheetSliceParams;
  stageTitles: [string, string, string, string, string, string];
}

export const TERRABANE_SUMMON_STAGES: CardAttackStageMeta[] = [
  {
    stageNumber: 1,
    frameLabel: 'STAGE 1',
    stageTitle: 'RUNIC EARTH VORTEX',
    description: 'An amber runic vortex fissures open directly on the battlefield slot.',
    bgSize: '200% 300%',
    bgPosition: '0% 0%',
    rgbaStripPosition: '0% 0%',
  },
  {
    stageNumber: 2,
    frameLabel: 'STAGE 2',
    stageTitle: 'MONOLITH RUNE PILLAR',
    description: 'Golden runes and levitating basalt shards rise to outline the stone card frame.',
    bgSize: '200% 300%',
    bgPosition: '100% 0%',
    rgbaStripPosition: '20% 0%',
  },
  {
    stageNumber: 3,
    frameLabel: 'STAGE 3',
    stageTitle: 'AMBER DUST MATERIALIZATION',
    description: 'Terrabane and his mossy plate armor condense inside the swirling dust cyclone.',
    bgSize: '200% 300%',
    bgPosition: '0% 50%',
    rgbaStripPosition: '40% 0%',
  },
  {
    stageNumber: 4,
    frameLabel: 'STAGE 4',
    stageTitle: 'RUNIC RIBBON SURGE',
    description: 'Radiant runic ribbons and basalt splinters burst past the border as he arrives.',
    bgSize: '200% 300%',
    bgPosition: '100% 50%',
    rgbaStripPosition: '60% 0%',
  },
  {
    stageNumber: 5,
    frameLabel: 'STAGE 5',
    stageTitle: 'STONE SLAM SHOCKWAVE',
    description: 'A radial golden earth shockwave locks the full card cleanly onto the battlefield.',
    bgSize: '200% 300%',
    bgPosition: '0% 100%',
    rgbaStripPosition: '80% 0%',
  },
  {
    stageNumber: 6,
    frameLabel: 'STAGE 6',
    stageTitle: 'SETTLED BATTLE STANCE',
    description: 'Dust clears cleanly as Terrabane stands ready in crisp HD card alignment.',
    bgSize: '200% 300%',
    bgPosition: '100% 100%',
    rgbaStripPosition: '100% 0%',
  },
];

export const MALAKOR_SUMMON_STAGES: CardAttackStageMeta[] = [
  {
    stageNumber: 1,
    frameLabel: 'STAGE 1',
    stageTitle: 'CALDERA RIFT OPENING',
    description: 'A glowing volcanic magma vortex cracks open beneath the summoning slot.',
    bgSize: '200% 300%',
    bgPosition: '0% 0%',
    rgbaStripPosition: '0% 0%',
  },
  {
    stageNumber: 2,
    frameLabel: 'STAGE 2',
    stageTitle: 'HELLFIRE PILLAR FORGE',
    description: 'Blazing magma fire and obsidian chunks erupt upward to forge the crimson frame.',
    bgSize: '200% 300%',
    bgPosition: '100% 0%',
    rgbaStripPosition: '20% 0%',
  },
  {
    stageNumber: 3,
    frameLabel: 'STAGE 3',
    stageTitle: 'MAGMA RING CRYSTALLIZATION',
    description: 'Malakor LVL 1 emerges inside an orbiting ring of molten caldera fire.',
    bgSize: '200% 300%',
    bgPosition: '0% 50%',
    rgbaStripPosition: '40% 0%',
  },
  {
    stageNumber: 4,
    frameLabel: 'STAGE 4',
    stageTitle: 'TWIN-MAUL EMERGENCE',
    description: 'The iron-helmed juggernaut breaks out of the card border wielding twin hammers.',
    bgSize: '200% 300%',
    bgPosition: '100% 50%',
    rgbaStripPosition: '60% 0%',
  },
  {
    stageNumber: 5,
    frameLabel: 'STAGE 5',
    stageTitle: 'VOLCANIC LANDING BLAST',
    description: 'Twin mauls slam the battlefield floor, blasting molten rock shards outward.',
    bgSize: '200% 300%',
    bgPosition: '0% 100%',
    rgbaStripPosition: '80% 0%',
  },
  {
    stageNumber: 6,
    frameLabel: 'STAGE 6',
    stageTitle: 'FORGE GUARD LOCKED',
    description: 'Embers settle cleanly into the crisp static Malakor LVL 1 card frame.',
    bgSize: '200% 300%',
    bgPosition: '100% 100%',
    rgbaStripPosition: '100% 0%',
  },
];

export const FROSTVEIL_SUMMON_STAGES: CardAttackStageMeta[] = [
  {
    stageNumber: 1,
    frameLabel: 'STAGE 1',
    stageTitle: 'GLACIAL RIFT OPENING',
    description: 'An arcane ice-blue cryo ring fractures open directly over the stone slot.',
    bgSize: '200% 300%',
    bgPosition: '0% 0%',
    rgbaStripPosition: '0% 0%',
  },
  {
    stageNumber: 2,
    frameLabel: 'STAGE 2',
    stageTitle: 'CRYSTAL SPIRE FORGE',
    description: 'Jagged frost shards rise around the perimeter to crystallize the sapphire frame.',
    bgSize: '200% 300%',
    bgPosition: '100% 0%',
    rgbaStripPosition: '20% 0%',
  },
  {
    stageNumber: 3,
    frameLabel: 'STAGE 3',
    stageTitle: 'CRYO VORTEX CONDENSATION',
    description: 'Frostveil LVL 1 forms inside a swirling azure mist and crystalline halo.',
    bgSize: '200% 300%',
    bgPosition: '0% 50%',
    rgbaStripPosition: '40% 0%',
  },
  {
    stageNumber: 4,
    frameLabel: 'STAGE 4',
    stageTitle: 'FROSTBLADE EMERGENCE',
    description: 'The cryo knight steps forward past the icy card border with frostblade drawn.',
    bgSize: '200% 300%',
    bgPosition: '100% 50%',
    rgbaStripPosition: '60% 0%',
  },
  {
    stageNumber: 5,
    frameLabel: 'STAGE 5',
    stageTitle: 'SHARDLOCK SHOCKWAVE',
    description: 'Freezing cyan crystals burst outward to anchor the card onto the battlefield.',
    bgSize: '200% 300%',
    bgPosition: '0% 100%',
    rgbaStripPosition: '80% 0%',
  },
  {
    stageNumber: 6,
    frameLabel: 'STAGE 6',
    stageTitle: 'GLACIAL GUARD LOCKED',
    description: 'Rime mist clears cleanly into the crisp static Frostveil LVL 1 card.',
    bgSize: '200% 300%',
    bgPosition: '100% 100%',
    rgbaStripPosition: '100% 0%',
  },
];

export const VOLTREAVER_SUMMON_STAGES: CardAttackStageMeta[] = [
  {
    stageNumber: 1,
    frameLabel: 'STAGE 1',
    stageTitle: 'STORM CONDUIT RIFT',
    description: 'High-voltage lightning rings crack open over the summoned battlefield slot.',
    bgSize: '200% 300%',
    bgPosition: '0% 0%',
    rgbaStripPosition: '0% 0%',
  },
  {
    stageNumber: 2,
    frameLabel: 'STAGE 2',
    stageTitle: 'ARC COIL MATERIALIZATION',
    description: 'Crackling storm arcs trace out the dark steel border from top to bottom.',
    bgSize: '200% 300%',
    bgPosition: '100% 0%',
    rgbaStripPosition: '20% 0%',
  },
  {
    stageNumber: 3,
    frameLabel: 'STAGE 3',
    stageTitle: 'PLASMA SURGE CORE',
    description: 'Voltreaver LVL 1 materializes inside an electric cyan-violet cyclone.',
    bgSize: '200% 300%',
    bgPosition: '0% 50%',
    rgbaStripPosition: '40% 0%',
  },
  {
    stageNumber: 4,
    frameLabel: 'STAGE 4',
    stageTitle: 'TEMPEST BREAKOUT',
    description: 'Lightning bolts leap out of the card corners as the storm knight lands.',
    bgSize: '200% 300%',
    bgPosition: '100% 50%',
    rgbaStripPosition: '60% 0%',
  },
  {
    stageNumber: 5,
    frameLabel: 'STAGE 5',
    stageTitle: 'THUNDERCLAP ANCHOR',
    description: 'Radial plasma arcs ground the unit sharply into the tactical row.',
    bgSize: '200% 300%',
    bgPosition: '0% 100%',
    rgbaStripPosition: '80% 0%',
  },
  {
    stageNumber: 6,
    frameLabel: 'STAGE 6',
    stageTitle: 'CONDUIT GUARD LOCKED',
    description: 'Static arcs fade cleanly into the crisp Voltreaver LVL 1 card frame.',
    bgSize: '200% 300%',
    bgPosition: '100% 100%',
    rgbaStripPosition: '100% 0%',
  },
];

export const CARD_SUMMON_SEQUENCE_OPTIONS: CardSummonSequenceMeta[] = [
  {
    id: 'none',
    label: 'STANDARD PORTAL',
    subtitle: 'Uses the default battlefield portal beams & slam',
    gifUrl: null,
    rgbaStripUrl: null,
    sheetUrl: null,
    durationMs: 700,
    boxWidthPct: 100,
    boxHeightPct: 100,
    centerLeftPct: '50%',
    centerTopPct: '50%',
    stages: [],
  },
  {
    id: 'terrabane-summon-rise',
    label: 'TERRABANE EARTH VORTEX',
    subtitle: 'HD 60fps 6-Stage Extract Y Earth Vortex & Monolith Summon (LVL 1)',
    gifUrl: TERRABANE_SUMMON_GIF_URL,
    rgbaStripUrl: TERRABANE_SUMMON_RGBA_SHEET_URL,
    sheetUrl: TERRABANE_SUMMON_SHEET_URL,
    cols: 6,
    rows: 1,
    durationMs: 1620,
    boxWidthPct: 219,
    boxHeightPct: 146,
    centerLeftPct: '58.6%',
    centerTopPct: '43.5%',
    stages: TERRABANE_SUMMON_STAGES,
  },
  {
    id: 'malakor-summon-erupt',
    label: 'MALAKOR CALDERA ERUPTION',
    subtitle: 'HD 60fps 6-Stage Extract Y Molten Caldera Portal Summon (LVL 1)',
    gifUrl: MALAKOR_SUMMON_GIF_URL,
    rgbaStripUrl: MALAKOR_SUMMON_RGBA_SHEET_URL,
    sheetUrl: MALAKOR_SUMMON_SHEET_URL,
    cols: 6,
    rows: 1,
    durationMs: 1620,
    boxWidthPct: 219,
    boxHeightPct: 146,
    centerLeftPct: '57.5%',
    centerTopPct: '43.6%',
    stages: MALAKOR_SUMMON_STAGES,
  },
  {
    id: 'frostveil-summon-rift',
    label: 'FROSTVEIL GLACIAL RIFT',
    subtitle: 'HD 60fps 6-Stage Extract Y Cryo Rift & Shard Emergence (LVL 1)',
    gifUrl: FROSTVEIL_SUMMON_GIF_URL,
    rgbaStripUrl: FROSTVEIL_SUMMON_RGBA_SHEET_URL,
    sheetUrl: FROSTVEIL_SUMMON_SHEET_URL,
    cols: 6,
    rows: 1,
    durationMs: 1600,
    boxWidthPct: 205,
    boxHeightPct: 142,
    centerLeftPct: '50%',
    centerTopPct: '46%',
    stages: FROSTVEIL_SUMMON_STAGES,
  },
  {
    id: 'voltreaver-summon-surge',
    label: 'VOLTREAVER STORM CONDUIT',
    subtitle: 'HD 60fps 6-Stage Extract Y Plasma Storm Portal Emergence (LVL 1)',
    gifUrl: VOLTREAVER_SUMMON_GIF_URL,
    rgbaStripUrl: VOLTREAVER_SUMMON_RGBA_SHEET_URL,
    sheetUrl: VOLTREAVER_SUMMON_SHEET_URL,
    cols: 6,
    rows: 1,
    durationMs: 1580,
    boxWidthPct: 205,
    boxHeightPct: 142,
    centerLeftPct: '50%',
    centerTopPct: '46%',
    stages: VOLTREAVER_SUMMON_STAGES,
  },
  {
    id: 'custom-movie-summon',
    label: 'CUSTOM EXTRACT Y SUMMON WEBP',
    subtitle: 'Custom HD sheet-to-WebP summon built in Movie Studio',
    gifUrl: null,
    rgbaStripUrl: null,
    sheetUrl: null,
    durationMs: 1560,
    boxWidthPct: 190,
    boxHeightPct: 145,
    centerLeftPct: '50%',
    centerTopPct: '48%',
    stages: [],
  },
];

export const SUMMON_EXTRACT_Y_PRESETS: ExtractYSummonExamplePreset[] = [
  {
    id: 'malakor-summon-erupt',
    characterKey: 'malakor',
    title: 'MALAKOR LVL 1 CALDERA SUMMON',
    subtitle:
      'HD 60fps volcanic rift opening, hellfire frame forging, molten ring materialization & twin-maul arrival onto the board.',
    badge: 'LVL 1 SUMMON #1 · MALAKOR',
    gifUrl: MALAKOR_SUMMON_GIF_URL,
    rgbaStripUrl: MALAKOR_SUMMON_RGBA_SHEET_URL,
    sheetUrl: MALAKOR_SUMMON_SHEET_URL,
    boxWidthPct: 219,
    boxHeightPct: 146,
    centerLeftPct: 57.5,
    centerTopPct: 43.6,
    recommendedSpeed: 1.0,
    recommendedSmoothness: 88,
    slicerPreset: {
      cols: 2,
      rows: 3,
      maxFrameDim: 440,
      sheetTopPct: 1.5,
      sheetBottomPct: 3.5,
      sheetLeftPct: 0,
      sheetRightPct: 0,
      topTrimPct: 2,
      bottomTrimPct: 0,
      sideTrimPct: 2,
      autoCropBounds: true,
      cutout: {
        cutBlack: true,
        cutWhite: false,
        tolerance: 24,
        feather: 85,
        cleanupSpeckles: true,
      },
    },
    stageTitles: [
      'CALDERA RIFT OPENING',
      'HELLFIRE PILLAR FORGE',
      'MAGMA RING CRYSTALLIZATION',
      'TWIN-MAUL EMERGENCE',
      'VOLCANIC LANDING BLAST',
      'FORGE GUARD LOCKED',
    ],
  },
  {
    id: 'terrabane-summon-rise',
    characterKey: 'terrabane',
    title: 'TERRABANE LVL 1 EARTH VORTEX',
    subtitle:
      'HD 60fps golden runic earth fissure, rising basalt monolith pillar, sandstorm condensation & shockwave arrival.',
    badge: 'LVL 1 SUMMON #2 · TERRABANE',
    gifUrl: TERRABANE_SUMMON_GIF_URL,
    rgbaStripUrl: TERRABANE_SUMMON_RGBA_SHEET_URL,
    sheetUrl: TERRABANE_SUMMON_SHEET_URL,
    boxWidthPct: 219,
    boxHeightPct: 146,
    centerLeftPct: 58.6,
    centerTopPct: 43.5,
    recommendedSpeed: 1.0,
    recommendedSmoothness: 88,
    slicerPreset: {
      cols: 2,
      rows: 3,
      maxFrameDim: 440,
      sheetTopPct: 2,
      sheetBottomPct: 3.5,
      sheetLeftPct: 0,
      sheetRightPct: 0,
      topTrimPct: 1,
      bottomTrimPct: 0,
      sideTrimPct: 2,
      autoCropBounds: true,
      cutout: {
        cutBlack: true,
        cutWhite: false,
        tolerance: 24,
        feather: 85,
        cleanupSpeckles: true,
      },
    },
    stageTitles: [
      'RUNIC EARTH VORTEX',
      'MONOLITH RUNE PILLAR',
      'AMBER DUST MATERIALIZATION',
      'RUNIC RIBBON SURGE',
      'STONE SLAM SHOCKWAVE',
      'SETTLED BATTLE STANCE',
    ],
  },
  {
    id: 'frostveil-summon-rift',
    characterKey: 'frostveil',
    title: 'FROSTVEIL LVL 1 GLACIAL RIFT',
    subtitle:
      'HD 60fps cryo vortex ring, sapphire ice shard condensation, frostblade emergence & glacial shockwave arrival.',
    badge: 'LVL 1 SUMMON #3 · FROSTVEIL',
    gifUrl: FROSTVEIL_SUMMON_GIF_URL,
    rgbaStripUrl: FROSTVEIL_SUMMON_RGBA_SHEET_URL,
    sheetUrl: FROSTVEIL_SUMMON_SHEET_URL,
    boxWidthPct: 205,
    boxHeightPct: 142,
    centerLeftPct: 50,
    centerTopPct: 46,
    recommendedSpeed: 1.0,
    recommendedSmoothness: 88,
    slicerPreset: {
      cols: 2,
      rows: 3,
      maxFrameDim: 440,
      sheetTopPct: 1.5,
      sheetBottomPct: 2,
      sheetLeftPct: 0,
      sheetRightPct: 0,
      topTrimPct: 1,
      bottomTrimPct: 1,
      sideTrimPct: 2,
      autoCropBounds: true,
      cutout: {
        cutBlack: true,
        cutWhite: false,
        tolerance: 18,
        feather: 60,
        cleanupSpeckles: true,
      },
    },
    stageTitles: [
      'GLACIAL RIFT OPENING',
      'CRYSTAL SPIRE FORGE',
      'CRYO VORTEX CONDENSATION',
      'FROSTBLADE EMERGENCE',
      'SHARDLOCK SHOCKWAVE',
      'GLACIAL GUARD LOCKED',
    ],
  },
  {
    id: 'voltreaver-summon-surge',
    characterKey: 'voltreaver',
    title: 'VOLTREAVER LVL 1 STORM CONDUIT',
    subtitle:
      'HD 60fps plasma arc portal, electric coil formation, tempest breakout & thunderclap anchor onto the row.',
    badge: 'LVL 1 SUMMON #4 · VOLTREAVER',
    gifUrl: VOLTREAVER_SUMMON_GIF_URL,
    rgbaStripUrl: VOLTREAVER_SUMMON_RGBA_SHEET_URL,
    sheetUrl: VOLTREAVER_SUMMON_SHEET_URL,
    boxWidthPct: 205,
    boxHeightPct: 142,
    centerLeftPct: 50,
    centerTopPct: 46,
    recommendedSpeed: 1.0,
    recommendedSmoothness: 88,
    slicerPreset: {
      cols: 2,
      rows: 3,
      maxFrameDim: 440,
      sheetTopPct: 1.5,
      sheetBottomPct: 2,
      sheetLeftPct: 0,
      sheetRightPct: 0,
      topTrimPct: 1,
      bottomTrimPct: 1,
      sideTrimPct: 2,
      autoCropBounds: true,
      cutout: {
        cutBlack: true,
        cutWhite: false,
        tolerance: 18,
        feather: 60,
        cleanupSpeckles: true,
      },
    },
    stageTitles: [
      'STORM CONDUIT RIFT',
      'ARC COIL MATERIALIZATION',
      'PLASMA SURGE CORE',
      'TEMPEST BREAKOUT',
      'THUNDERCLAP ANCHOR',
      'CONDUIT GUARD LOCKED',
    ],
  },
];

export function defaultSummonSequenceForCard(
  card: (Pick<CardData, 'id'> & Partial<Pick<CardData, 'artKey' | 'name'>>) | null | undefined
): CardSummonSequenceId {
  if (!card) return 'none';
  if (
    card.id.startsWith('card-terrabane-') ||
    card.artKey?.startsWith('terrabane-') ||
    card.name?.toUpperCase().startsWith('TERRABANE')
  ) {
    return 'terrabane-summon-rise';
  }
  if (
    card.id === 'card-malakor-lvl1' ||
    card.artKey === 'malakor-lvl1' ||
    card.name?.toUpperCase() === 'MALAKOR LVL 1'
  ) {
    return 'malakor-summon-erupt';
  }
  if (
    card.id === 'card-frostveil-lvl1' ||
    card.artKey === 'frostveil-initiate' ||
    card.name?.toUpperCase() === 'FROSTVEIL LVL 1'
  ) {
    return 'frostveil-summon-rift';
  }
  if (
    card.id === 'card-voltreaver-lvl1' ||
    card.artKey === 'voltreaver-squire' ||
    card.name?.toUpperCase() === 'VOLTREAVER LVL 1'
  ) {
    return 'voltreaver-summon-surge';
  }
  return 'none';
}

export function resolveCardSummonSequenceId(
  card:
    | (Pick<CardData, 'id'> &
        Partial<
          Pick<CardData, 'artKey' | 'name' | 'summonSequence' | 'customSummonGifUrl' | 'customSummonStripUrl'>
        >)
    | null
    | undefined
): CardSummonSequenceId {
  if (!card) return 'none';
  if (card.summonSequence === 'custom-movie-summon') {
    return 'custom-movie-summon';
  }
  if (
    card.summonSequence === 'none' ||
    card.summonSequence === 'terrabane-summon-rise' ||
    card.summonSequence === 'malakor-summon-erupt' ||
    card.summonSequence === 'frostveil-summon-rift' ||
    card.summonSequence === 'voltreaver-summon-surge'
  ) {
    return card.summonSequence;
  }
  if (card.customSummonGifUrl || card.customSummonStripUrl) {
    return 'custom-movie-summon';
  }
  return defaultSummonSequenceForCard(card);
}

export function cardSummonSequenceSpec(
  sequenceId: CardSummonSequenceId | undefined
): CardSummonSequenceMeta {
  return (
    CARD_SUMMON_SEQUENCE_OPTIONS.find((opt) => opt.id === sequenceId) ??
    CARD_SUMMON_SEQUENCE_OPTIONS[0]
  );
}

export interface CardSummonPlaybackSpec {
  sequenceId: CardSummonSequenceId;
  speed: number;
  smoothness: number;
  durationMs: number;
  stripUrl: string | null;
  frameCount: number;
  cols: number;
  rows: number;
  gifUrl: string | null;
  webmUrl: string | null;
  uvFx?: ExtractYUvFxConfig;
  replacesStaticCard: boolean;
  boxWidthPct: number;
  boxHeightPct: number;
  centerLeftPct: string;
  centerTopPct: string;
}

export function resolveCardSummonPlayback(
  card:
    | (Pick<CardData, 'id'> &
        Partial<
          Pick<
            CardData,
            | 'artKey'
            | 'name'
            | 'summonSequence'
            | 'summonSpeed'
            | 'summonSmoothness'
            | 'customSummonGifUrl'
            | 'customSummonStripUrl'
            | 'customSummonFrameCount'
            | 'customSummonCols'
            | 'customSummonRows'
            | 'customSummonWebmUrl'
            | 'customSummonUvFx'
            | 'customSummonReplacesCard'
            | 'customSummonBoxWidthPct'
            | 'customSummonBoxHeightPct'
            | 'customSummonCenterLeftPct'
            | 'customSummonCenterTopPct'
          >
        >)
    | null
    | undefined
): CardSummonPlaybackSpec {
  const sequenceId = resolveCardSummonSequenceId(card);
  const speed = clampAttackSpeed(card?.summonSpeed);
  const smoothness = clampAttackSmoothness(
    card?.summonSmoothness ?? DEFAULT_CARD_SUMMON_SMOOTHNESS
  );

  if (
    sequenceId === 'terrabane-summon-rise' ||
    sequenceId === 'malakor-summon-erupt' ||
    sequenceId === 'frostveil-summon-rift' ||
    sequenceId === 'voltreaver-summon-surge'
  ) {
    const seqSpec = cardSummonSequenceSpec(sequenceId);
    const durationMs = Math.max(480, Math.round(seqSpec.durationMs / speed));
    const hasCustomStrip = Boolean(card?.customSummonStripUrl);
    const frameCount = hasCustomStrip && typeof card?.customSummonFrameCount === 'number'
      ? Math.max(1, Math.min(512, Math.round(card.customSummonFrameCount)))
      : Math.max(1, seqSpec.stages.length || 6);
    return {
      sequenceId,
      speed,
      smoothness,
      durationMs,
      stripUrl: card?.customSummonStripUrl ?? seqSpec.rgbaStripUrl,
      frameCount,
      cols: hasCustomStrip ? (card?.customSummonCols ?? frameCount) : (seqSpec.cols ?? frameCount),
      rows: hasCustomStrip ? (card?.customSummonRows ?? 1) : (seqSpec.rows ?? 1),
      gifUrl: card?.customSummonGifUrl ?? seqSpec.gifUrl,
      webmUrl: card?.customSummonWebmUrl ?? null,
      uvFx: card?.customSummonUvFx,
      replacesStaticCard: Boolean(card?.customSummonReplacesCard),
      boxWidthPct: typeof card?.customSummonBoxWidthPct === 'number' ? Math.round(card.customSummonBoxWidthPct) : seqSpec.boxWidthPct,
      boxHeightPct: typeof card?.customSummonBoxHeightPct === 'number' ? Math.round(card.customSummonBoxHeightPct) : seqSpec.boxHeightPct,
      centerLeftPct: typeof card?.customSummonCenterLeftPct === 'number' ? `${card.customSummonCenterLeftPct}%` : seqSpec.centerLeftPct,
      centerTopPct: typeof card?.customSummonCenterTopPct === 'number' ? `${card.customSummonCenterTopPct}%` : seqSpec.centerTopPct,
    };
  }

  if (sequenceId === 'custom-movie-summon' && (card?.customSummonStripUrl || card?.customSummonGifUrl || card?.customSummonWebmUrl)) {
    const frameCount = Math.max(1, Math.min(512, Math.round(card?.customSummonFrameCount ?? 6)));
    const baseMs = Math.max(700, frameCount * 210);
    const durationMs = Math.max(420, Math.round(baseMs / speed));
    const cols = card?.customSummonCols ? Math.max(1, Math.round(card.customSummonCols)) : frameCount;
    const rows = card?.customSummonRows ? Math.max(1, Math.round(card.customSummonRows)) : Math.max(1, Math.ceil(frameCount / cols));
    return {
      sequenceId,
      speed,
      smoothness,
      durationMs,
      stripUrl: card?.customSummonStripUrl ?? null,
      frameCount,
      cols,
      rows,
      gifUrl: card?.customSummonGifUrl ?? null,
      webmUrl: card?.customSummonWebmUrl ?? null,
      uvFx: card?.customSummonUvFx,
      replacesStaticCard: Boolean(card?.customSummonReplacesCard),
      boxWidthPct: Math.round(card?.customSummonBoxWidthPct ?? 100),
      boxHeightPct: Math.round(card?.customSummonBoxHeightPct ?? 100),
      centerLeftPct: `${card?.customSummonCenterLeftPct ?? 50}%`,
      centerTopPct: `${card?.customSummonCenterTopPct ?? 50}%`,
    };
  }

  return {
    sequenceId: 'none',
    speed,
    smoothness,
    durationMs: 700,
    stripUrl: null,
    frameCount: 0,
    cols: 1,
    rows: 1,
    gifUrl: null,
    webmUrl: null,
    replacesStaticCard: false,
    boxWidthPct: 100,
    boxHeightPct: 100,
    centerLeftPct: '50%',
    centerTopPct: '50%',
  };
}

// ================= EXTRACT Y ABILITY ACTIVATION SEQUENCES =================

export interface CardAbilitySequenceMeta {
  id: CardAbilitySequenceId;
  label: string;
  subtitle: string;
  gifUrl: string | null;
  rgbaStripUrl: string | null;
  sheetUrl: string | null;
  durationMs: number;
  boxWidthPct: number;
  boxHeightPct: number;
  centerLeftPct: string;
  centerTopPct: string;
  stages: CardAttackStageMeta[];
}

export interface ExtractYAbilityExamplePreset {
  id: 'terrabane-ability-draw';
  characterKey: 'terrabane';
  title: string;
  subtitle: string;
  badge: string;
  gifUrl: string;
  rgbaStripUrl: string;
  sheetUrl: string;
  boxWidthPct: number;
  boxHeightPct: number;
  centerLeftPct: number;
  centerTopPct: number;
  recommendedSpeed: number;
  recommendedSmoothness: number;
  slicerPreset: SheetSliceParams;
  stageTitles: [string, string, string, string, string, string];
}

export const TERRABANE_ABILITY_DRAW_STAGES: CardAttackStageMeta[] = [
  {
    stageNumber: 1,
    frameLabel: 'STAGE 1',
    stageTitle: 'ARCHIVE GUARD',
    description: 'Terrabane holds his basalt hammer steady as golden draw energy wakes.',
    bgSize: '200% 300%',
    bgPosition: '0% 0%',
    rgbaStripPosition: '0% 0%',
  },
  {
    stageNumber: 2,
    frameLabel: 'STAGE 2',
    stageTitle: 'RUNIC ARCHIVE CHANNEL',
    description: 'Amber and cyan conjuration runes ignite in front of the card frame.',
    bgSize: '200% 300%',
    bgPosition: '100% 0%',
    rgbaStripPosition: '20% 0%',
  },
  {
    stageNumber: 3,
    frameLabel: 'STAGE 3',
    stageTitle: 'FLOATING CARD MANIFEST',
    description: 'A glowing golden card materializes beside Terrabane outside the border.',
    bgSize: '200% 300%',
    bgPosition: '0% 50%',
    rgbaStripPosition: '40% 0%',
  },
  {
    stageNumber: 4,
    frameLabel: 'STAGE 4',
    stageTitle: 'ARCANE HAND DRAW',
    description: 'Radiant ribbons arc upward as Terrabane pulls the drawn card into hand.',
    bgSize: '200% 300%',
    bgPosition: '100% 50%',
    rgbaStripPosition: '60% 0%',
  },
  {
    stageNumber: 5,
    frameLabel: 'STAGE 5',
    stageTitle: 'ASTRAL CONJURE SURGE',
    description: 'Runic sparks burst around the frame while locking the drawn card.',
    bgSize: '200% 300%',
    bgPosition: '0% 100%',
    rgbaStripPosition: '80% 0%',
  },
  {
    stageNumber: 6,
    frameLabel: 'STAGE 6',
    stageTitle: 'GUARD RECOVERY',
    description: 'Sparks subside cleanly back into Terrabane’s resting battle frame.',
    bgSize: '200% 300%',
    bgPosition: '100% 100%',
    rgbaStripPosition: '100% 0%',
  },
];

export const CARD_ABILITY_SEQUENCE_OPTIONS: CardAbilitySequenceMeta[] = [
  {
    id: 'none',
    label: 'STANDARD ABILITY',
    subtitle: 'Triggers the ability directly with minimal battlefield feedback',
    gifUrl: null,
    rgbaStripUrl: null,
    sheetUrl: null,
    durationMs: 650,
    boxWidthPct: 100,
    boxHeightPct: 100,
    centerLeftPct: '50%',
    centerTopPct: '50%',
    stages: [],
  },
  {
    id: 'terrabane-ability-draw',
    label: 'TERRABANE DRAW CARD',
    subtitle: 'HD 60fps 6-Stage Extract Y Runic Draw Card Conjuration',
    gifUrl: TERRABANE_ABILITY_DRAW_GIF_URL,
    rgbaStripUrl: TERRABANE_ABILITY_DRAW_RGBA_SHEET_URL,
    sheetUrl: TERRABANE_ABILITY_DRAW_SHEET_URL,
    durationMs: 1580,
    boxWidthPct: 138,
    boxHeightPct: 111,
    centerLeftPct: '50.8%',
    centerTopPct: '49.2%',
    stages: TERRABANE_ABILITY_DRAW_STAGES,
  },
  {
    id: 'custom-movie-ability',
    label: 'CUSTOM EXTRACT Y ABILITY WEBP',
    subtitle: 'Custom HD sheet-to-WebP ability built in Movie Studio',
    gifUrl: null,
    rgbaStripUrl: null,
    sheetUrl: null,
    durationMs: 1520,
    boxWidthPct: 145,
    boxHeightPct: 120,
    centerLeftPct: '50%',
    centerTopPct: '50%',
    stages: [],
  },
];

export const ABILITY_EXTRACT_Y_PRESETS: ExtractYAbilityExamplePreset[] = [
  {
    id: 'terrabane-ability-draw',
    characterKey: 'terrabane',
    title: 'TERRABANE DRAW 1 CARD',
    subtitle:
      'HD 60fps Extract Y ability conjuration: select Wheel Slot 2, click to channel amber runes, pull a floating card out of the frame & draw into hand.',
    badge: 'HD ABILITY · WHEEL SLOT 2 · DRAW 1 CARD',
    gifUrl: TERRABANE_ABILITY_DRAW_GIF_URL,
    rgbaStripUrl: TERRABANE_ABILITY_DRAW_RGBA_SHEET_URL,
    sheetUrl: TERRABANE_ABILITY_DRAW_SHEET_URL,
    boxWidthPct: 138,
    boxHeightPct: 111,
    centerLeftPct: 50.8,
    centerTopPct: 49.2,
    recommendedSpeed: 1.0,
    recommendedSmoothness: DEFAULT_CARD_ABILITY_SMOOTHNESS,
    slicerPreset: {
      cols: 2,
      rows: 3,
      maxFrameDim: 448,
      sheetTopPct: 0,
      sheetBottomPct: 0,
      sheetLeftPct: 0,
      sheetRightPct: 0,
      topTrimPct: 0,
      bottomTrimPct: 0,
      sideTrimPct: 0,
      autoCropBounds: true,
      cutout: {
        cutBlack: true,
        cutWhite: false,
        tolerance: 5,
        feather: 45,
        cleanupSpeckles: true,
      },
    },
    stageTitles: [
      'ARCHIVE GUARD',
      'RUNIC ARCHIVE CHANNEL',
      'FLOATING CARD MANIFEST',
      'ARCANE HAND DRAW',
      'ASTRAL CONJURE SURGE',
      'GUARD RECOVERY',
    ],
  },
];

export function defaultAbilitySequenceForCard(
  card: (Pick<CardData, 'id'> & Partial<Pick<CardData, 'artKey' | 'name'>>) | null | undefined
): CardAbilitySequenceId {
  if (!card) return 'none';
  if (
    card.id.startsWith('card-terrabane-') ||
    card.artKey?.startsWith('terrabane-') ||
    card.name?.toUpperCase().startsWith('TERRABANE')
  ) {
    return 'terrabane-ability-draw';
  }
  return 'none';
}

export function resolveCardAbilitySequenceId(
  card:
    | (Pick<CardData, 'id'> &
        Partial<
          Pick<CardData, 'artKey' | 'name' | 'abilitySequence' | 'customAbilityGifUrl' | 'customAbilityStripUrl'>
        >)
    | null
    | undefined
): CardAbilitySequenceId {
  if (!card) return 'none';
  if (card.abilitySequence === 'custom-movie-ability') {
    return 'custom-movie-ability';
  }
  if (card.abilitySequence === 'none' || card.abilitySequence === 'terrabane-ability-draw') {
    return card.abilitySequence;
  }
  if (card.customAbilityGifUrl || card.customAbilityStripUrl) {
    return 'custom-movie-ability';
  }
  return defaultAbilitySequenceForCard(card);
}

export function cardAbilitySequenceSpec(
  sequenceId: CardAbilitySequenceId | undefined
): CardAbilitySequenceMeta {
  return (
    CARD_ABILITY_SEQUENCE_OPTIONS.find((opt) => opt.id === sequenceId) ??
    CARD_ABILITY_SEQUENCE_OPTIONS[0]
  );
}

export interface CardAbilityPlaybackSpec {
  sequenceId: CardAbilitySequenceId;
  speed: number;
  smoothness: number;
  durationMs: number;
  stripUrl: string | null;
  frameCount: number;
  cols: number;
  rows: number;
  gifUrl: string | null;
  webmUrl: string | null;
  uvFx?: ExtractYUvFxConfig;
  replacesStaticCard: boolean;
  boxWidthPct: number;
  boxHeightPct: number;
  centerLeftPct: string;
  centerTopPct: string;
}

export function resolveCardAbilityPlayback(
  card:
    | (Pick<CardData, 'id'> &
        Partial<
          Pick<
            CardData,
            | 'artKey'
            | 'name'
            | 'abilitySequence'
            | 'abilitySpeed'
            | 'abilitySmoothness'
            | 'customAbilityGifUrl'
            | 'customAbilityStripUrl'
            | 'customAbilityFrameCount'
            | 'customAbilityCols'
            | 'customAbilityRows'
            | 'customAbilityWebmUrl'
            | 'customAbilityUvFx'
            | 'customAbilityReplacesCard'
            | 'customAbilityBoxWidthPct'
            | 'customAbilityBoxHeightPct'
            | 'customAbilityCenterLeftPct'
            | 'customAbilityCenterTopPct'
          >
        >)
    | null
    | undefined
): CardAbilityPlaybackSpec {
  const sequenceId = resolveCardAbilitySequenceId(card);
  const speed = clampAttackSpeed(card?.abilitySpeed);
  const smoothness = clampAttackSmoothness(
    card?.abilitySmoothness ?? DEFAULT_CARD_ABILITY_SMOOTHNESS
  );

  if (sequenceId === 'terrabane-ability-draw') {
    const seqSpec = cardAbilitySequenceSpec(sequenceId);
    const durationMs = Math.max(460, Math.round(seqSpec.durationMs / speed));
    const hasCustomStrip = Boolean(card?.customAbilityStripUrl);
    const frameCount = hasCustomStrip && typeof card?.customAbilityFrameCount === 'number'
      ? Math.max(1, Math.min(512, Math.round(card.customAbilityFrameCount)))
      : Math.max(1, seqSpec.stages.length || 6);
    return {
      sequenceId,
      speed,
      smoothness,
      durationMs,
      stripUrl: card?.customAbilityStripUrl ?? seqSpec.rgbaStripUrl,
      frameCount,
      cols: hasCustomStrip ? (card?.customAbilityCols ?? frameCount) : frameCount,
      rows: hasCustomStrip ? (card?.customAbilityRows ?? 1) : 1,
      gifUrl: card?.customAbilityGifUrl ?? seqSpec.gifUrl,
      webmUrl: card?.customAbilityWebmUrl ?? null,
      uvFx: card?.customAbilityUvFx,
      replacesStaticCard: Boolean(card?.customAbilityReplacesCard),
      boxWidthPct: typeof card?.customAbilityBoxWidthPct === 'number' ? Math.round(card.customAbilityBoxWidthPct) : seqSpec.boxWidthPct,
      boxHeightPct: typeof card?.customAbilityBoxHeightPct === 'number' ? Math.round(card.customAbilityBoxHeightPct) : seqSpec.boxHeightPct,
      centerLeftPct: typeof card?.customAbilityCenterLeftPct === 'number' ? `${card.customAbilityCenterLeftPct}%` : seqSpec.centerLeftPct,
      centerTopPct: typeof card?.customAbilityCenterTopPct === 'number' ? `${card.customAbilityCenterTopPct}%` : seqSpec.centerTopPct,
    };
  }

  if (sequenceId === 'custom-movie-ability' && (card?.customAbilityStripUrl || card?.customAbilityGifUrl || card?.customAbilityWebmUrl)) {
    const frameCount = Math.max(1, Math.min(512, Math.round(card?.customAbilityFrameCount ?? 6)));
    const baseMs = Math.max(660, frameCount * 210);
    const durationMs = Math.max(400, Math.round(baseMs / speed));
    const cols = card?.customAbilityCols ? Math.max(1, Math.round(card.customAbilityCols)) : frameCount;
    const rows = card?.customAbilityRows ? Math.max(1, Math.round(card.customAbilityRows)) : Math.max(1, Math.ceil(frameCount / cols));
    return {
      sequenceId,
      speed,
      smoothness,
      durationMs,
      stripUrl: card?.customAbilityStripUrl ?? null,
      frameCount,
      cols,
      rows,
      gifUrl: card?.customAbilityGifUrl ?? null,
      webmUrl: card?.customAbilityWebmUrl ?? null,
      uvFx: card?.customAbilityUvFx,
      replacesStaticCard: Boolean(card?.customAbilityReplacesCard),
      boxWidthPct: Math.round(card?.customAbilityBoxWidthPct ?? 100),
      boxHeightPct: Math.round(card?.customAbilityBoxHeightPct ?? 100),
      centerLeftPct: `${card?.customAbilityCenterLeftPct ?? 50}%`,
      centerTopPct: `${card?.customAbilityCenterTopPct ?? 50}%`,
    };
  }

  return {
    sequenceId: 'none',
    speed,
    smoothness,
    durationMs: 650,
    stripUrl: null,
    frameCount: 0,
    cols: 1,
    rows: 1,
    gifUrl: null,
    webmUrl: null,
    replacesStaticCard: false,
    boxWidthPct: 100,
    boxHeightPct: 100,
    centerLeftPct: '50%',
    centerTopPct: '50%',
  };
}

// ================= EXTRACT Y DEFAULT RESET & PRESET STORAGE =================

export function buildMalakorDefaultExtractYCard(card: CardData): CardData {
  return {
    ...card,
    attackSequence: 'malakor-caldera-strike',
    attackSpeed: 1.0,
    attackSmoothness: 75,
    customAttackGifUrl: undefined,
    customAttackStripUrl: undefined,
    customAttackFrameCount: undefined,
    customAttackReplacesCard: undefined,
    customAttackBoxWidthPct: undefined,
    customAttackBoxHeightPct: undefined,
    customAttackCenterLeftPct: undefined,
    customAttackCenterTopPct: undefined,
    summonSequence: 'malakor-summon-erupt',
    summonSpeed: 1.0,
    summonSmoothness: DEFAULT_CARD_SUMMON_SMOOTHNESS,
    customSummonGifUrl: undefined,
    customSummonStripUrl: undefined,
    customSummonFrameCount: undefined,
    customSummonReplacesCard: undefined,
    customSummonBoxWidthPct: undefined,
    customSummonBoxHeightPct: undefined,
    customSummonCenterLeftPct: undefined,
    customSummonCenterTopPct: undefined,
  };
}

export function buildTerrabaneDefaultExtractYCard(card: CardData): CardData {
  const isLvl1 = card.id === 'card-terrabane-lvl1';
  const isLvl2 = card.id === 'card-terrabane-lvl2';
  return {
    ...card,
    effectText: isLvl1
      ? 'Draw : 1 Card\nTransform : LVL 2 (Survive 2 Turns)'
      : isLvl2
        ? 'Draw : 1 Card\nFury : +20% Attack Surge'
        : 'Draw : 1 Card',
    effectSlots: [
      { slotNumber: 1, effectId: 'strike', enabled: true, durationMs: 1500 },
      { slotNumber: 2, effectId: 'draw', enabled: true, durationMs: 1600, value: 1 },
      isLvl1
        ? {
            slotNumber: 3,
            effectId: 'transform',
            enabled: true,
            durationMs: 2200,
            value: 2,
            requiredTurns: 2,
            targetCardId: 'card-terrabane-lvl2',
          }
        : isLvl2
          ? {
              slotNumber: 3,
              effectId: 'fury',
              enabled: true,
              durationMs: 1600,
              value: 20,
            }
          : { slotNumber: 3, effectId: null, enabled: false, durationMs: 1500 },
      { slotNumber: 4, effectId: null, enabled: false, durationMs: 1500 },
      { slotNumber: 5, effectId: null, enabled: false, durationMs: 1500 },
    ],
    // LVL 1 keeps Hammer Strike; LVL 2+ defaults to Attack A (Monolith Quake) — Attack B is selectable in forge/tutorial.
    attackSequence: isLvl1 ? 'terrabane-hammer-strike' : TERRABANE_LVL2_MONOLITH_QUAKE_ID,
    attackSpeed: 1.0,
    attackSmoothness: 75,
    customAttackGifUrl: undefined,
    customAttackStripUrl: undefined,
    customAttackFrameCount: undefined,
    customAttackReplacesCard: undefined,
    customAttackBoxWidthPct: undefined,
    customAttackBoxHeightPct: undefined,
    customAttackCenterLeftPct: undefined,
    customAttackCenterTopPct: undefined,
    summonSequence: 'terrabane-summon-rise',
    summonSpeed: 1.0,
    summonSmoothness: DEFAULT_CARD_SUMMON_SMOOTHNESS,
    customSummonGifUrl: undefined,
    customSummonStripUrl: undefined,
    customSummonFrameCount: undefined,
    customSummonReplacesCard: undefined,
    customSummonBoxWidthPct: undefined,
    customSummonBoxHeightPct: undefined,
    customSummonCenterLeftPct: undefined,
    customSummonCenterTopPct: undefined,
    abilitySequence: 'terrabane-ability-draw',
    abilitySpeed: 1.0,
    abilitySmoothness: DEFAULT_CARD_ABILITY_SMOOTHNESS,
    customAbilityGifUrl: undefined,
    customAbilityStripUrl: undefined,
    customAbilityFrameCount: undefined,
    customAbilityReplacesCard: undefined,
    customAbilityBoxWidthPct: undefined,
    customAbilityBoxHeightPct: undefined,
    customAbilityCenterLeftPct: undefined,
    customAbilityCenterTopPct: undefined,
  };
}

export const EXTRACT_Y_PRESETS_STORAGE_KEY = 'abyssal_extract_y_presets_v1';

export const BUILTIN_EXTRACT_Y_PRESETS: ExtractYPreset[] = [
  {
    id: 'builtin-malakor-default',
    name: 'Malakor LVL 1 (Default Extract Y)',
    characterKey: 'malakor',
    mode: 'summon',
    vfxCategory: 'summoning-effect',
    vfxIntensity: 1.0,
    vfxSpeed: 1.0,
    vfxColorPreset: 'magma',
    attackSequence: 'malakor-caldera-strike',
    attackSpeed: 1.0,
    attackSmoothness: 75,
    summonSequence: 'malakor-summon-erupt',
    summonSpeed: 1.0,
    summonSmoothness: DEFAULT_CARD_SUMMON_SMOOTHNESS,
    updatedAt: 0,
    isBuiltIn: true,
  },
  {
    id: 'builtin-terrabane-default',
    name: 'Terrabane LVL 1 (Default Extract Y)',
    characterKey: 'terrabane',
    mode: 'summon',
    vfxCategory: 'summoning-effect',
    vfxIntensity: 1.0,
    vfxSpeed: 1.0,
    vfxColorPreset: 'magma',
    attackSequence: 'terrabane-hammer-strike',
    attackSpeed: 1.0,
    attackSmoothness: 75,
    summonSequence: 'terrabane-summon-rise',
    summonSpeed: 1.0,
    summonSmoothness: DEFAULT_CARD_SUMMON_SMOOTHNESS,
    abilitySequence: 'terrabane-ability-draw',
    abilitySpeed: 1.0,
    abilitySmoothness: DEFAULT_CARD_ABILITY_SMOOTHNESS,
    updatedAt: 0,
    isBuiltIn: true,
  },
  {
    id: 'builtin-terrabane-infinity-12',
    name: 'Terrabane LVL 1 (3-Sheet 12-Frame Infinity Strike)',
    characterKey: 'terrabane',
    mode: 'attack',
    vfxCategory: 'effect-impact',
    vfxIntensity: 1.1,
    vfxSpeed: 1.0,
    vfxColorPreset: 'magma',
    attackSequence: TERRABANE_INFINITY_12_ID,
    attackSpeed: 1.0,
    attackSmoothness: 88,
    summonSequence: 'terrabane-summon-rise',
    summonSpeed: 1.0,
    summonSmoothness: DEFAULT_CARD_SUMMON_SMOOTHNESS,
    abilitySequence: 'terrabane-ability-draw',
    abilitySpeed: 1.0,
    abilitySmoothness: DEFAULT_CARD_ABILITY_SMOOTHNESS,
    updatedAt: 0,
    isBuiltIn: true,
  },
  {
    id: 'builtin-frostveil-default',
    name: 'Frostveil LVL 1 (Cryo Rift Summon)',
    characterKey: 'frostveil',
    mode: 'summon',
    vfxCategory: 'summoning-effect',
    vfxIntensity: 1.0,
    vfxSpeed: 1.0,
    vfxColorPreset: 'frost',
    attackSequence: 'none',
    attackSpeed: 1.0,
    attackSmoothness: 75,
    summonSequence: 'frostveil-summon-rift',
    summonSpeed: 1.0,
    summonSmoothness: DEFAULT_CARD_SUMMON_SMOOTHNESS,
    updatedAt: 0,
    isBuiltIn: true,
  },
  {
    id: 'builtin-voltreaver-default',
    name: 'Voltreaver LVL 1 (Storm Conduit Summon)',
    characterKey: 'voltreaver',
    mode: 'summon',
    vfxCategory: 'summoning-effect',
    vfxIntensity: 1.0,
    vfxSpeed: 1.0,
    vfxColorPreset: 'frost',
    attackSequence: 'none',
    attackSpeed: 1.0,
    attackSmoothness: 75,
    summonSequence: 'voltreaver-summon-surge',
    summonSpeed: 1.0,
    summonSmoothness: DEFAULT_CARD_SUMMON_SMOOTHNESS,
    updatedAt: 0,
    isBuiltIn: true,
  },
  {
    id: 'builtin-terrabane-draw-ability',
    name: 'Terrabane Draw 1 Card (Slot 2 Extract Y)',
    characterKey: 'terrabane',
    mode: 'ability',
    vfxCategory: 'ability-trigger-effect',
    vfxIntensity: 1.0,
    vfxSpeed: 1.0,
    vfxColorPreset: 'magma',
    attackSequence: 'terrabane-hammer-strike',
    attackSpeed: 1.0,
    attackSmoothness: 75,
    summonSequence: 'terrabane-summon-rise',
    summonSpeed: 1.0,
    summonSmoothness: DEFAULT_CARD_SUMMON_SMOOTHNESS,
    abilitySequence: 'terrabane-ability-draw',
    abilitySpeed: 1.0,
    abilitySmoothness: DEFAULT_CARD_ABILITY_SMOOTHNESS,
    updatedAt: 0,
    isBuiltIn: true,
  },
];

export function loadExtractYPresets(): ExtractYPreset[] {
  if (typeof window === 'undefined' || !window.localStorage) {
    return [...BUILTIN_EXTRACT_Y_PRESETS];
  }
  try {
    const raw = window.localStorage.getItem(EXTRACT_Y_PRESETS_STORAGE_KEY);
    if (!raw) return [...BUILTIN_EXTRACT_Y_PRESETS];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [...BUILTIN_EXTRACT_Y_PRESETS];
    const userPresets = parsed.filter(
      (p): p is ExtractYPreset =>
        Boolean(p && typeof p.id === 'string' && typeof p.name === 'string' && !p.isBuiltIn)
    );
    return [...BUILTIN_EXTRACT_Y_PRESETS, ...userPresets];
  } catch {
    return [...BUILTIN_EXTRACT_Y_PRESETS];
  }
}

export function saveExtractYPreset(
  preset: Omit<ExtractYPreset, 'id' | 'updatedAt' | 'isBuiltIn'> & { id?: string }
): ExtractYPreset[] {
  const existing = loadExtractYPresets().filter((p) => !p.isBuiltIn);
  const cleanName = preset.name.trim().slice(0, 48) || 'Custom Extract Y Preset';
  const entry: ExtractYPreset = {
    ...preset,
    name: cleanName,
    id:
      preset.id && !preset.id.startsWith('builtin-')
        ? preset.id
        : `eyp-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    updatedAt: Date.now(),
    isBuiltIn: false,
  };
  const nextUser = [entry, ...existing.filter((p) => p.id !== entry.id)].slice(0, 24);
  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      window.localStorage.setItem(EXTRACT_Y_PRESETS_STORAGE_KEY, JSON.stringify(nextUser));
    } catch {
      // Ignore storage quota errors
    }
  }
  return [...BUILTIN_EXTRACT_Y_PRESETS, ...nextUser];
}

export type MovieChannelRole = 'summon' | 'ability' | 'attack';

export interface ActionMovieHandoff {
  cardId: string;
  channel: MovieChannelRole;
  sequenceId: string;
  speed: number;
  smoothness: number;
  requestId: number;
}

export interface MovieEditorPresetSeed {
  cardId: string;
  channel: MovieChannelRole;
  sequenceId: string;
  sequenceLabel: string;
  sheetUrl: string | null;
  stripUrl: string | null;
  gifUrl: string | null;
  webmUrl?: string | null;
  uvFx?: ExtractYUvFxConfig;
  frameCount: number;
  cols?: number;
  rows?: number;
  durationMs: number;
  replacesCard: boolean;
  boxWidthPct: number;
  boxHeightPct: number;
  centerLeftPct: number;
  centerTopPct: number;
  speed: number;
  smoothness: number;
  slicerParams: SheetSliceParams;
  isCompositeVfxOnly: boolean;
}

const DEFAULT_WORKSTATION_SLICE: SheetSliceParams = {
  cols: 2,
  rows: 3,
  maxFrameDim: 448,
  sheetTopPct: 2,
  sheetBottomPct: 3,
  sheetLeftPct: 0,
  sheetRightPct: 0,
  topTrimPct: 1,
  bottomTrimPct: 1,
  sideTrimPct: 2,
  autoCropBounds: true,
  cutout: { ...DEFAULT_CUTOUT_OPTIONS, cutWhite: false, tolerance: 18, feather: 45 },
};

function parsePctNumber(raw: string | undefined, fallback: number): number {
  if (!raw) return fallback;
  const parsed = Number.parseFloat(raw.replace('%', '').trim());
  return Number.isFinite(parsed) ? parsed : fallback;
}

function buildHorizontalStripSliceParams(frameCount: number, cols?: number, rows?: number): SheetSliceParams {
  const safeCols = cols && cols >= 1 ? cols : Math.max(1, Math.min(12, Math.round(frameCount)));
  const safeRows = rows && rows >= 1 ? rows : 1;
  return {
    cols: safeCols,
    rows: safeRows,
    maxFrameDim: 448,
    sheetTopPct: 0,
    sheetBottomPct: 0,
    sheetLeftPct: 0,
    sheetRightPct: 0,
    topTrimPct: 0,
    bottomTrimPct: 0,
    sideTrimPct: 0,
    leftTrimPct: 0,
    rightTrimPct: 0,
    autoCropBounds: false,
    cutout: {
      cutBlack: false,
      cutWhite: false,
      tolerance: 8,
      feather: 0,
      cleanupSpeckles: false,
    },
  };
}

export function resolveMovieEditorPresetForSequence(
  card: CardData,
  channel: MovieChannelRole,
  overrideSequenceId?: string
): MovieEditorPresetSeed {
  if (channel === 'summon') {
    const seqId = (overrideSequenceId || resolveCardSummonSequenceId(card)) as CardSummonSequenceId;
    const preset = SUMMON_EXTRACT_Y_PRESETS.find((p) => p.id === seqId);
    const meta = cardSummonSequenceSpec(seqId);
    const isCustom = seqId === 'custom-movie-summon';
    const hasCustomMedia = Boolean(card.customSummonStripUrl || card.customSummonGifUrl);
    const stripUrl = isCustom && hasCustomMedia
      ? card.customSummonStripUrl ?? null
      : card.customSummonStripUrl ?? preset?.rgbaStripUrl ?? meta.rgbaStripUrl;
    const gifUrl = isCustom && hasCustomMedia
      ? card.customSummonGifUrl ?? null
      : card.customSummonGifUrl ?? preset?.gifUrl ?? meta.gifUrl;
    const frameCount = isCustom
      ? Math.max(1, card.customSummonFrameCount ?? 6)
      : card.customSummonStripUrl && card.customSummonFrameCount
        ? Math.max(1, card.customSummonFrameCount)
        : Math.max(1, meta.stages.length || 6);
    const cols = card.customSummonCols ?? meta.cols ?? frameCount;
    const rows = card.customSummonRows ?? meta.rows ?? 1;
    const rawSheetUrl = isCustom ? null : preset?.sheetUrl ?? meta.sheetUrl;
    const sheetUrl = rawSheetUrl ?? stripUrl ?? gifUrl;

    return {
      cardId: card.id,
      channel: 'summon',
      sequenceId: seqId,
      sequenceLabel: preset?.title ?? meta.label,
      sheetUrl,
      stripUrl,
      gifUrl,
      webmUrl: card.customSummonWebmUrl ?? null,
      uvFx: card.customSummonUvFx,
      frameCount,
      cols,
      rows,
      durationMs: meta.durationMs,
      replacesCard: Boolean(card.customSummonReplacesCard),
      boxWidthPct: card.customSummonBoxWidthPct ?? preset?.boxWidthPct ?? meta.boxWidthPct,
      boxHeightPct: card.customSummonBoxHeightPct ?? preset?.boxHeightPct ?? meta.boxHeightPct,
      centerLeftPct: card.customSummonCenterLeftPct ?? preset?.centerLeftPct ?? parsePctNumber(meta.centerLeftPct, 57.5),
      centerTopPct: card.customSummonCenterTopPct ?? preset?.centerTopPct ?? parsePctNumber(meta.centerTopPct, 43.6),
      speed: clampAttackSpeed(card.summonSpeed ?? preset?.recommendedSpeed),
      smoothness: clampAttackSmoothness(
        card.summonSmoothness ?? preset?.recommendedSmoothness ?? DEFAULT_CARD_SUMMON_SMOOTHNESS
      ),
      slicerParams: rawSheetUrl && preset?.slicerPreset
        ? { ...preset.slicerPreset, cutout: { ...preset.slicerPreset.cutout } }
        : sheetUrl && !rawSheetUrl
          ? buildHorizontalStripSliceParams(frameCount, cols, rows)
          : { ...DEFAULT_WORKSTATION_SLICE, cutout: { ...DEFAULT_WORKSTATION_SLICE.cutout } },
      isCompositeVfxOnly: seqId === 'none',
    };
  }

  if (channel === 'ability') {
    const seqId = (overrideSequenceId || resolveCardAbilitySequenceId(card)) as CardAbilitySequenceId;
    const preset = ABILITY_EXTRACT_Y_PRESETS.find((p) => p.id === seqId);
    const meta = cardAbilitySequenceSpec(seqId);
    const isCustom = seqId === 'custom-movie-ability';
    const hasCustomMedia = Boolean(card.customAbilityStripUrl || card.customAbilityGifUrl);
    const stripUrl = isCustom && hasCustomMedia
      ? card.customAbilityStripUrl ?? null
      : card.customAbilityStripUrl ?? preset?.rgbaStripUrl ?? meta.rgbaStripUrl;
    const gifUrl = isCustom && hasCustomMedia
      ? card.customAbilityGifUrl ?? null
      : card.customAbilityGifUrl ?? preset?.gifUrl ?? meta.gifUrl;
    const frameCount = isCustom
      ? Math.max(1, card.customAbilityFrameCount ?? 6)
      : card.customAbilityStripUrl && card.customAbilityFrameCount
        ? Math.max(1, card.customAbilityFrameCount)
        : Math.max(1, meta.stages.length || 6);
    const cols = card.customAbilityCols ?? frameCount;
    const rows = card.customAbilityRows ?? 1;
    const rawSheetUrl = isCustom ? null : preset?.sheetUrl ?? meta.sheetUrl;
    const sheetUrl = rawSheetUrl ?? stripUrl ?? gifUrl;

    return {
      cardId: card.id,
      channel: 'ability',
      sequenceId: seqId,
      sequenceLabel: preset?.title ?? meta.label,
      sheetUrl,
      stripUrl,
      gifUrl,
      webmUrl: card.customAbilityWebmUrl ?? null,
      uvFx: card.customAbilityUvFx,
      frameCount,
      cols,
      rows,
      durationMs: meta.durationMs,
      replacesCard: Boolean(card.customAbilityReplacesCard),
      boxWidthPct: card.customAbilityBoxWidthPct ?? preset?.boxWidthPct ?? meta.boxWidthPct,
      boxHeightPct: card.customAbilityBoxHeightPct ?? preset?.boxHeightPct ?? meta.boxHeightPct,
      centerLeftPct: card.customAbilityCenterLeftPct ?? preset?.centerLeftPct ?? parsePctNumber(meta.centerLeftPct, 50.8),
      centerTopPct: card.customAbilityCenterTopPct ?? preset?.centerTopPct ?? parsePctNumber(meta.centerTopPct, 49.2),
      speed: clampAttackSpeed(card.abilitySpeed ?? preset?.recommendedSpeed),
      smoothness: clampAttackSmoothness(
        card.abilitySmoothness ?? preset?.recommendedSmoothness ?? DEFAULT_CARD_ABILITY_SMOOTHNESS
      ),
      slicerParams: rawSheetUrl && preset?.slicerPreset
        ? { ...preset.slicerPreset, cutout: { ...preset.slicerPreset.cutout } }
        : sheetUrl && !rawSheetUrl
          ? buildHorizontalStripSliceParams(frameCount, cols, rows)
          : { ...DEFAULT_WORKSTATION_SLICE, cutout: { ...DEFAULT_WORKSTATION_SLICE.cutout } },
      isCompositeVfxOnly: seqId === 'none',
    };
  }

  // channel === 'attack'
  const seqId = (overrideSequenceId || resolveCardAttackSequenceId(card)) as CardAttackSequenceId;
  const meta = cardAttackSequenceSpec(seqId);
  const malakorPreset =
    seqId === 'malakor-caldera-strike'
      ? MALAKOR_ATTACK_EXAMPLES.find((p) => p.id === 'malakor-twin-maul')
      : undefined;
  const isCustom = seqId === 'custom-movie-gif';
  const hasCustomMedia = Boolean(card.customAttackStripUrl || card.customAttackGifUrl);
  const isXxvBreakout = seqId === TERRABANE_XXV_BREAKOUT_ID;
  const isInfinity12 = seqId === TERRABANE_INFINITY_12_ID;
  const isLvl2Vfx =
    seqId === TERRABANE_LVL2_MONOLITH_QUAKE_ID || seqId === TERRABANE_LVL2_BASALT_CLEAVE_ID;

  const stripUrl = isCustom && hasCustomMedia
    ? card.customAttackStripUrl ?? null
    : card.customAttackStripUrl ?? malakorPreset?.rgbaStripUrl ?? meta.rgbaStripUrl;
  const gifUrl = isCustom && hasCustomMedia
    ? card.customAttackGifUrl ?? null
    : card.customAttackGifUrl ?? malakorPreset?.gifUrl ?? meta.gifUrl;
  const frameCount = isCustom
    ? Math.max(1, card.customAttackFrameCount ?? 6)
    : card.customAttackStripUrl && card.customAttackFrameCount
      ? Math.max(1, card.customAttackFrameCount)
      : Math.max(1, meta.stages.length || (isLvl2Vfx ? 1 : 6));
  const cols = card.customAttackCols ?? meta.cols ?? frameCount;
  const rows = card.customAttackRows ?? meta.rows ?? 1;
  const rawSheetUrl = isCustom ? null : isInfinity12 ? meta.rgbaStripUrl : malakorPreset?.sheetUrl ?? meta.sheetUrl;
  const sheetUrl = rawSheetUrl ?? stripUrl ?? gifUrl;

  const slicerParams: SheetSliceParams =
    rawSheetUrl && malakorPreset?.slicerPreset
      ? { ...malakorPreset.slicerPreset, cutout: { ...malakorPreset.slicerPreset.cutout } }
      : isInfinity12
        ? buildHorizontalStripSliceParams(12, 4, 3)
        : rawSheetUrl && seqId === 'terrabane-hammer-strike'
          ? {
              cols: 2,
              rows: 3,
              maxFrameDim: 448,
              sheetTopPct: 2,
              sheetBottomPct: 2,
              sheetLeftPct: 0,
              sheetRightPct: 0,
              topTrimPct: 1,
              bottomTrimPct: 1,
              sideTrimPct: 2,
              autoCropBounds: true,
              cutout: { cutBlack: true, cutWhite: false, tolerance: 14, feather: 35, cleanupSpeckles: true },
            }
          : rawSheetUrl && isXxvBreakout
            ? {
                cols: 2,
                rows: 3,
                maxFrameDim: 448,
                sheetTopPct: 1,
                sheetBottomPct: 1,
                sheetLeftPct: 0,
                sheetRightPct: 0,
                topTrimPct: 0,
                bottomTrimPct: 0,
                sideTrimPct: 1,
                autoCropBounds: true,
                cutout: { cutBlack: true, cutWhite: false, tolerance: 8, feather: 30, cleanupSpeckles: true },
              }
            : sheetUrl && !rawSheetUrl
              ? buildHorizontalStripSliceParams(frameCount, cols, rows)
              : { ...DEFAULT_WORKSTATION_SLICE, cutout: { ...DEFAULT_WORKSTATION_SLICE.cutout } };

  return {
    cardId: card.id,
    channel: 'attack',
    sequenceId: seqId,
    sequenceLabel: malakorPreset?.title ?? meta.label,
    sheetUrl,
    stripUrl,
    gifUrl,
    webmUrl: card.customAttackWebmUrl ?? meta.webmUrl ?? null,
    uvFx: card.customAttackUvFx,
    frameCount,
    cols,
    rows,
    durationMs: meta.durationMs,
    replacesCard: Boolean(card.customAttackReplacesCard),
    boxWidthPct: card.customAttackBoxWidthPct ?? malakorPreset?.boxWidthPct ?? meta.boxWidthPct,
    boxHeightPct: card.customAttackBoxHeightPct ?? malakorPreset?.boxHeightPct ?? meta.boxHeightPct,
    centerLeftPct: card.customAttackCenterLeftPct ?? malakorPreset?.centerLeftPct ?? parsePctNumber(meta.centerLeftPct, 50),
    centerTopPct: card.customAttackCenterTopPct ?? malakorPreset?.centerTopPct ?? parsePctNumber(meta.centerTopPct, 50),
    speed: clampAttackSpeed(card.attackSpeed ?? malakorPreset?.recommendedSpeed),
    smoothness: clampAttackSmoothness(
      card.attackSmoothness ?? malakorPreset?.recommendedSmoothness ?? DEFAULT_CARD_ATTACK_SMOOTHNESS
    ),
    slicerParams,
    isCompositeVfxOnly: seqId === 'none' || isLvl2Vfx,
  };
}

export function deleteExtractYPreset(id: string): ExtractYPreset[] {
  if (id.startsWith('builtin-')) return loadExtractYPresets();
  const nextUser = loadExtractYPresets().filter((p) => !p.isBuiltIn && p.id !== id);
  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      window.localStorage.setItem(EXTRACT_Y_PRESETS_STORAGE_KEY, JSON.stringify(nextUser));
    } catch {
      // Ignore storage errors
    }
  }
  return [...BUILTIN_EXTRACT_Y_PRESETS, ...nextUser];
}

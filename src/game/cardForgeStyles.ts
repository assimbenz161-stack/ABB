import type {
  AttackIconId,
  CardAttackRange,
  CardFrameId,
  CardStyleId,
  HealthIconId,
  PowerStyleId,
  RarityTier,
  TypeShapeId,
} from '../types/game';

export interface CardFrameSpec {
  id: CardFrameId;
  label: string;
  subtitle: string;
  /** Consistent gunmetal / dark iron metallic outer rail gradient */
  outerBg: string;
  /** Brushed steel edge color */
  borderColor: string;
  /** Recessed charcoal inner bevel color */
  innerBorderColor: string;
  /** Neutral metallic shadow (no colored frame tint) */
  glowShadow: string;
  /** Metallic diamond accent fill */
  diamondBg: string;
  /** Metallic highlight edge */
  diamondBorder: string;
  /** Subtle ambient preview halo (for Card Forge showcase lighting) */
  previewHalo: string;
  /** Architectural silhouette identifier */
  shapeVariant: CardFrameId;
}

const STEEL_OUTER_BG =
  'linear-gradient(165deg, #52565e 0%, #23252a 46%, #17181c 74%, #40444c 100%)';
const STEEL_BORDER = '#8c9199';
const STEEL_INNER_BORDER = '#555a63';
const STEEL_SHADOW =
  '0 0 18px rgba(148, 163, 184, 0.22), 0 16px 36px rgba(0, 0, 0, 0.88)';
const STEEL_DIAMOND_BG = '#6e737c';
const STEEL_DIAMOND_BORDER = '#cbd5e1';

export const CARD_FRAME_OPTIONS: CardFrameSpec[] = [
  {
    id: 'default',
    label: '- DEFAULT -',
    subtitle: 'Clean beveled gunmetal frame with minimal side rivets',
    outerBg: STEEL_OUTER_BG,
    borderColor: STEEL_BORDER,
    innerBorderColor: STEEL_INNER_BORDER,
    glowShadow: STEEL_SHADOW,
    diamondBg: STEEL_DIAMOND_BG,
    diamondBorder: STEEL_DIAMOND_BORDER,
    previewHalo: 'rgba(148, 163, 184, 0.18)',
    shapeVariant: 'default',
  },
  {
    id: 'flame-x',
    label: 'FLAME X',
    subtitle: 'Winged side diamonds, pointed apex & nadir diamond crests',
    outerBg: STEEL_OUTER_BG,
    borderColor: '#9ca3af',
    innerBorderColor: STEEL_INNER_BORDER,
    glowShadow: STEEL_SHADOW,
    diamondBg: '#7a808a',
    diamondBorder: '#e2e8f0',
    previewHalo: 'rgba(234, 88, 12, 0.42)',
    shapeVariant: 'flame-x',
  },
  {
    id: 'void-abyss',
    label: 'VOID SPIRE',
    subtitle: 'Gothic cathedral corner spires & elongated vertical sigil clasps',
    outerBg: STEEL_OUTER_BG,
    borderColor: STEEL_BORDER,
    innerBorderColor: STEEL_INNER_BORDER,
    glowShadow: STEEL_SHADOW,
    diamondBg: STEEL_DIAMOND_BG,
    diamondBorder: '#d8dee9',
    previewHalo: 'rgba(139, 92, 246, 0.36)',
    shapeVariant: 'void-abyss',
  },
  {
    id: 'runic-gold',
    label: 'IMPERIAL CREST',
    subtitle: 'Stepped temple corner brackets & wide crowned plinths',
    outerBg: STEEL_OUTER_BG,
    borderColor: '#9aa0a8',
    innerBorderColor: STEEL_INNER_BORDER,
    glowShadow: STEEL_SHADOW,
    diamondBg: '#838994',
    diamondBorder: '#e5e7eb',
    previewHalo: 'rgba(217, 119, 6, 0.34)',
    shapeVariant: 'runic-gold',
  },
  {
    id: 'frost-iron',
    label: 'BASTION PLATE',
    subtitle: 'Heavy chamfered armor corners & riveted shield side latches',
    outerBg: STEEL_OUTER_BG,
    borderColor: STEEL_BORDER,
    innerBorderColor: STEEL_INNER_BORDER,
    glowShadow: STEEL_SHADOW,
    diamondBg: STEEL_DIAMOND_BG,
    diamondBorder: '#e2e8f0',
    previewHalo: 'rgba(56, 189, 248, 0.32)',
    shapeVariant: 'frost-iron',
  },
  {
    id: 'venom-thorns',
    label: 'SERPENT FANG',
    subtitle: 'Barbed talon corners & twin-fang spiked iron side thorns',
    outerBg: STEEL_OUTER_BG,
    borderColor: STEEL_BORDER,
    innerBorderColor: STEEL_INNER_BORDER,
    glowShadow: STEEL_SHADOW,
    diamondBg: STEEL_DIAMOND_BG,
    diamondBorder: '#d1d5db',
    previewHalo: 'rgba(34, 197, 94, 0.28)',
    shapeVariant: 'venom-thorns',
  },
];

export interface RarityButtonTheme {
  border: string;
  hoverBorder: string;
  outerBg: string;
  outerHoverBg: string;
  innerBg: string;
  innerHoverBg: string;
  textColor: string;
  hoverGlow: string;
  tileBg: string;
  tileHoverBg: string;
}

export const RARITY_BUTTON_COLORS: Record<RarityTier, RarityButtonTheme> = {
  COMMON: {
    border: '#94a3b8',
    hoverBorder: '#e2e8f0',
    outerBg: 'linear-gradient(180deg, #94a3b8 0%, #475569 100%)',
    outerHoverBg: 'linear-gradient(180deg, #e2e8f0 0%, #64748b 100%)',
    innerBg: 'linear-gradient(180deg, #272930 0%, #15161a 100%)',
    innerHoverBg: 'linear-gradient(180deg, #3c404b 0%, #20232a 100%)',
    textColor: '#e2e8f0',
    hoverGlow: '0 0 12px rgba(203, 213, 225, 0.52)',
    tileBg: 'linear-gradient(180deg, #2b2f38 0%, #16181e 100%)',
    tileHoverBg: 'linear-gradient(180deg, #434957 0%, #23262e 100%)',
  },
  UNCOMMON: {
    border: '#22c55e',
    hoverBorder: '#86efac',
    outerBg: 'linear-gradient(180deg, #4ade80 0%, #15803d 100%)',
    outerHoverBg: 'linear-gradient(180deg, #bbf7d0 0%, #16a34a 100%)',
    innerBg: 'linear-gradient(180deg, #132a1d 0%, #09160e 100%)',
    innerHoverBg: 'linear-gradient(180deg, #1d422d 0%, #0e2417 100%)',
    textColor: '#bbf7d0',
    hoverGlow: '0 0 12px rgba(74, 222, 128, 0.58)',
    tileBg: 'linear-gradient(180deg, #163323 0%, #0a1810 100%)',
    tileHoverBg: 'linear-gradient(180deg, #224f36 0%, #10261a 100%)',
  },
  RARE: {
    border: '#3b82f6',
    hoverBorder: '#93c5fd',
    outerBg: 'linear-gradient(180deg, #60a5fa 0%, #1d4ed8 100%)',
    outerHoverBg: 'linear-gradient(180deg, #bfdbfe 0%, #2563eb 100%)',
    innerBg: 'linear-gradient(180deg, #14223d 0%, #09101f 100%)',
    innerHoverBg: 'linear-gradient(180deg, #1f3661 0%, #0f1c36 100%)',
    textColor: '#bae6fd',
    hoverGlow: '0 0 12px rgba(96, 165, 250, 0.6)',
    tileBg: 'linear-gradient(180deg, #182a4c 0%, #0b1324 100%)',
    tileHoverBg: 'linear-gradient(180deg, #243f73 0%, #12203d 100%)',
  },
  EPIC: {
    border: '#a855f7',
    hoverBorder: '#e9d5ff',
    outerBg: 'linear-gradient(180deg, #c084fc 0%, #7e22ce 100%)',
    outerHoverBg: 'linear-gradient(180deg, #f3e8ff 0%, #9333ea 100%)',
    innerBg: 'linear-gradient(180deg, #26153b 0%, #12091d 100%)',
    innerHoverBg: 'linear-gradient(180deg, #3c215c 0%, #1d0f2e 100%)',
    textColor: '#f3e8ff',
    hoverGlow: '0 0 13px rgba(192, 132, 252, 0.62)',
    tileBg: 'linear-gradient(180deg, #2e1947 0%, #150b21 100%)',
    tileHoverBg: 'linear-gradient(180deg, #47276e 0%, #221236 100%)',
  },
  LEGENDARY: {
    border: '#f59e0b',
    hoverBorder: '#fde68a',
    outerBg: 'linear-gradient(180deg, #fbbf24 0%, #92400e 100%)',
    outerHoverBg: 'linear-gradient(180deg, #fef08a 0%, #d97706 100%)',
    innerBg: 'linear-gradient(180deg, #332312 0%, #181007 100%)',
    innerHoverBg: 'linear-gradient(180deg, #4d351a 0%, #291b0c 100%)',
    textColor: '#fef08a',
    hoverGlow: '0 0 14px rgba(251, 191, 36, 0.65)',
    tileBg: 'linear-gradient(180deg, #3d2a14 0%, #1c1308 100%)',
    tileHoverBg: 'linear-gradient(180deg, #593e1e 0%, #2c1e0c 100%)',
  },
};

export function getRarityButtonColors(rarity: RarityTier): RarityButtonTheme {
  return RARITY_BUTTON_COLORS[rarity] ?? RARITY_BUTTON_COLORS.COMMON;
}

export interface CardStyleOption {
  id: CardStyleId;
  label: string;
  description: string;
  layout: 'classic' | 'crest-bar';
  shapeVariant:
    | 'classic'
    | 'hexagon'
    | 'chamfered'
    | 'cathedral-arch'
    | 'octagonal'
    | 'pill-crest';
  headerBg: string;
  titleColor: string;
  sublineColor: string;
  footerBg: string;
  footerBorder: string;
  subtitleBg: string;
  subtitleBorder: string;
  subtitleTextColor: string;
  crestClipPath?: string;
  crestBorderRadius?: string;
  tileButtonRadius: string;
  outerBorderRadius: string;
  innerBorderRadius: string;
  artBorderRadius?: string;
  artClipPath?: string;
  statWellStyle: 'flat' | 'chamfered' | 'pill';
  /** Legacy compatibility fields retained for tests */
  crestOuterHoverBg: string;
  tileButtonHoverBg: string;
}

const NEUTRAL_HEADER_BG = 'linear-gradient(180deg, #272930 0%, #15161a 100%)';
const NEUTRAL_FOOTER_BG = 'linear-gradient(180deg, #25272d 0%, #15161a 100%)';
const NEUTRAL_SUBTITLE_BG = '#111216';
const NEUTRAL_SUBTITLE_BORDER = '#353840';

export const CARD_STYLE_OPTIONS: CardStyleOption[] = [
  {
    id: 'unclassic-basic',
    label: 'UNCLASSIC HEXAGON',
    description:
      'Centered header, POWER: orb & beveled hexagonal crest plate',
    layout: 'crest-bar',
    shapeVariant: 'hexagon',
    headerBg: NEUTRAL_HEADER_BG,
    titleColor: '#f3ead8',
    sublineColor: '#b4bac4',
    footerBg: NEUTRAL_FOOTER_BG,
    footerBorder: '#5b5e66',
    subtitleBg: NEUTRAL_SUBTITLE_BG,
    subtitleBorder: NEUTRAL_SUBTITLE_BORDER,
    subtitleTextColor: '#c9c3b8',
    crestClipPath: 'polygon(8% 0%, 92% 0%, 100% 50%, 92% 100%, 8% 100%, 0% 50%)',
    tileButtonRadius: '9999px',
    outerBorderRadius: '14px',
    innerBorderRadius: '10px',
    statWellStyle: 'flat',
    crestOuterHoverBg: 'linear-gradient(180deg, #fde68a 0%, #b45309 100%)',
    tileButtonHoverBg: 'linear-gradient(180deg, #443528 0%, #241b14 100%)',
  },
  {
    id: 'classic',
    label: 'CLASSIC FANTASY',
    description:
      'Traditional left-aligned header, winged rarity gem & Attack/Health labels',
    layout: 'classic',
    shapeVariant: 'classic',
    headerBg: 'linear-gradient(180deg, #2b2725 0%, #181617 100%)',
    titleColor: '#f7ecd7',
    sublineColor: '#d8b4fe',
    footerBg: 'linear-gradient(180deg, #2c231c 0%, #191410 100%)',
    footerBorder: '#755a38',
    subtitleBg: '#17120e',
    subtitleBorder: '#574229',
    subtitleTextColor: '#e5d1af',
    crestClipPath: 'polygon(8% 0%, 92% 0%, 100% 50%, 92% 100%, 8% 100%, 0% 50%)',
    tileButtonRadius: '6px',
    outerBorderRadius: '14px',
    innerBorderRadius: '10px',
    statWellStyle: 'flat',
    crestOuterHoverBg: 'linear-gradient(180deg, #fde68a 0%, #d97706 100%)',
    tileButtonHoverBg: 'linear-gradient(180deg, #523d2c 0%, #2c2017 100%)',
  },
  {
    id: 'obsidian-royal',
    label: 'CHAMFERED BASTION',
    description:
      'Diagonal bevel-cut art aperture, angled stat wells & angular pentagon crest',
    layout: 'crest-bar',
    shapeVariant: 'chamfered',
    headerBg: NEUTRAL_HEADER_BG,
    titleColor: '#f3ead8',
    sublineColor: '#b4bac4',
    footerBg: NEUTRAL_FOOTER_BG,
    footerBorder: '#5b5e66',
    subtitleBg: NEUTRAL_SUBTITLE_BG,
    subtitleBorder: NEUTRAL_SUBTITLE_BORDER,
    subtitleTextColor: '#c9c3b8',
    crestClipPath: 'polygon(14% 0%, 86% 0%, 100% 50%, 86% 100%, 14% 100%, 0% 50%)',
    tileButtonRadius: '4px',
    outerBorderRadius: '6px',
    innerBorderRadius: '4px',
    artClipPath:
      'polygon(14px 0%, calc(100% - 14px) 0%, 100% 14px, 100% calc(100% - 14px), calc(100% - 14px) 100%, 14px 100%, 0% calc(100% - 14px), 0% 14px)',
    statWellStyle: 'chamfered',
    crestOuterHoverBg: 'linear-gradient(180deg, #fde68a 0%, #b45309 100%)',
    tileButtonHoverBg: 'linear-gradient(180deg, #443528 0%, #241b14 100%)',
  },
  {
    id: 'crimson-gothic',
    label: 'CATHEDRAL ARCH',
    description:
      'Vaulted gothic arch portrait silhouette & pointed heraldic shield crest',
    layout: 'crest-bar',
    shapeVariant: 'cathedral-arch',
    headerBg: NEUTRAL_HEADER_BG,
    titleColor: '#f3ead8',
    sublineColor: '#b4bac4',
    footerBg: NEUTRAL_FOOTER_BG,
    footerBorder: '#5b5e66',
    subtitleBg: NEUTRAL_SUBTITLE_BG,
    subtitleBorder: NEUTRAL_SUBTITLE_BORDER,
    subtitleTextColor: '#c9c3b8',
    crestClipPath: 'polygon(6% 0%, 94% 0%, 100% 56%, 50% 100%, 0% 56%)',
    tileButtonRadius: '6px 6px 12px 12px',
    outerBorderRadius: '34px 34px 12px 12px',
    innerBorderRadius: '28px 28px 8px 8px',
    artBorderRadius: '46% 46% 8px 8px / 24% 24% 8px 8px',
    statWellStyle: 'flat',
    crestOuterHoverBg: 'linear-gradient(180deg, #fde68a 0%, #b45309 100%)',
    tileButtonHoverBg: 'linear-gradient(180deg, #443528 0%, #241b14 100%)',
  },
  {
    id: 'arcane-runic',
    label: 'OCTAGONAL SEAL',
    description:
      'Deep octagonal cut-corner portrait & eight-sided faceted seal crest',
    layout: 'crest-bar',
    shapeVariant: 'octagonal',
    headerBg: NEUTRAL_HEADER_BG,
    titleColor: '#f3ead8',
    sublineColor: '#b4bac4',
    footerBg: NEUTRAL_FOOTER_BG,
    footerBorder: '#5b5e66',
    subtitleBg: NEUTRAL_SUBTITLE_BG,
    subtitleBorder: NEUTRAL_SUBTITLE_BORDER,
    subtitleTextColor: '#c9c3b8',
    crestClipPath:
      'polygon(16% 0%, 84% 0%, 100% 30%, 100% 70%, 84% 100%, 16% 100%, 0% 70%, 0% 30%)',
    tileButtonRadius: '3px',
    outerBorderRadius: '18px 4px 18px 4px',
    innerBorderRadius: '14px 3px 14px 3px',
    artClipPath:
      'polygon(22px 0%, calc(100% - 22px) 0%, 100% 22px, 100% calc(100% - 22px), calc(100% - 22px) 100%, 22px 100%, 0% calc(100% - 22px), 0% 22px)',
    statWellStyle: 'chamfered',
    crestOuterHoverBg: 'linear-gradient(180deg, #fde68a 0%, #b45309 100%)',
    tileButtonHoverBg: 'linear-gradient(180deg, #443528 0%, #241b14 100%)',
  },
  {
    id: 'emerald-sylvan',
    label: 'PILL MEDALLION',
    description:
      'Soft pill-framed portrait window, oval crest medallion & rounded stat pods',
    layout: 'crest-bar',
    shapeVariant: 'pill-crest',
    headerBg: NEUTRAL_HEADER_BG,
    titleColor: '#f3ead8',
    sublineColor: '#b4bac4',
    footerBg: NEUTRAL_FOOTER_BG,
    footerBorder: '#5b5e66',
    subtitleBg: NEUTRAL_SUBTITLE_BG,
    subtitleBorder: NEUTRAL_SUBTITLE_BORDER,
    subtitleTextColor: '#c9c3b8',
    crestBorderRadius: '9999px',
    tileButtonRadius: '9999px',
    outerBorderRadius: '22px',
    innerBorderRadius: '18px',
    artBorderRadius: '16px',
    statWellStyle: 'pill',
    crestOuterHoverBg: 'linear-gradient(180deg, #fde68a 0%, #b45309 100%)',
    tileButtonHoverBg: 'linear-gradient(180deg, #443528 0%, #241b14 100%)',
  },
];

export function getCardStyleSpec(styleId?: CardStyleId | null): CardStyleOption {
  return (
    CARD_STYLE_OPTIONS.find((s) => s.id === styleId) ??
    CARD_STYLE_OPTIONS.find((s) => s.id === 'classic')!
  );
}

export interface PowerStyleSpec {
  id: PowerStyleId;
  label: string;
  description: string;
  gradient: string;
  borderColor: string;
  shadow: string;
  labelColor: string;
}

export const POWER_STYLE_OPTIONS: PowerStyleSpec[] = [
  {
    id: 'default',
    label: '- DEFAULT - (SAPPHIRE ORB)',
    description: 'Classic 3D sapphire orb with electric blue glow',
    gradient:
      'radial-gradient(circle at 32% 24%, #60a5fa 0%, #2563eb 28%, #162e75 64%, #07112e 100%)',
    borderColor: '#7cc0ff',
    shadow:
      '0 0 16px rgba(37, 99, 235, 0.85), 0 0 5px rgba(147, 197, 253, 0.72), inset 0 2px 4px rgba(191, 219, 254, 0.55), inset 0 -7px 12px rgba(5, 11, 34, 0.92)',
    labelColor: '#e0f2fe',
  },
  {
    id: 'sapphire-crest',
    label: 'ARCANE SAPPHIRE',
    description: 'Cyan-rimmed arcane energy orb with luminous inner ring',
    gradient:
      'radial-gradient(circle at 32% 24%, #bae6fd 0%, #0284c7 34%, #0c4a6e 70%, #041d2e 100%)',
    borderColor: '#38bdf8',
    shadow:
      '0 0 18px rgba(56, 189, 248, 0.88), inset 0 0 0 2px rgba(224, 242, 254, 0.45), inset 0 -7px 12px rgba(4, 29, 46, 0.9)',
    labelColor: '#e0f2fe',
  },
  {
    id: 'crimson-core',
    label: 'CRIMSON CORE',
    description: 'Molten ruby ember orb forged in hellfire',
    gradient:
      'radial-gradient(circle at 32% 24%, #fecaca 0%, #dc2626 32%, #7f1d1d 68%, #2a0606 100%)',
    borderColor: '#f87171',
    shadow:
      '0 0 16px rgba(220, 38, 38, 0.85), 0 0 5px rgba(252, 165, 165, 0.7), inset 0 2px 4px rgba(254, 202, 202, 0.55), inset 0 -7px 12px rgba(42, 6, 6, 0.92)',
    labelColor: '#fee2e2',
  },
  {
    id: 'solar-gold',
    label: 'SOLAR GOLD',
    description: 'Radiant burnished amber and gilded gold orb',
    gradient:
      'radial-gradient(circle at 32% 24%, #fef08a 0%, #d97706 32%, #78350f 68%, #271203 100%)',
    borderColor: '#fbbf24',
    shadow:
      '0 0 16px rgba(245, 158, 11, 0.85), 0 0 5px rgba(253, 224, 71, 0.7), inset 0 2px 4px rgba(254, 240, 138, 0.55), inset 0 -7px 12px rgba(39, 18, 3, 0.92)',
    labelColor: '#fef3c7',
  },
  {
    id: 'void-amethyst',
    label: 'VOID AMETHYST',
    description: 'Abyssal violet-purple arcane power orb',
    gradient:
      'radial-gradient(circle at 32% 24%, #e9d5ff 0%, #9333ea 30%, #4c1d95 68%, #1a0736 100%)',
    borderColor: '#c084fc',
    shadow:
      '0 0 16px rgba(147, 51, 234, 0.85), 0 0 5px rgba(216, 180, 254, 0.7), inset 0 2px 4px rgba(233, 213, 255, 0.55), inset 0 -7px 12px rgba(26, 7, 54, 0.92)',
    labelColor: '#f3e8ff',
  },
  {
    id: 'emerald-jade',
    label: 'EMERALD JADE',
    description: 'Venomous emerald-green crystal orb',
    gradient:
      'radial-gradient(circle at 32% 24%, #bbf7d0 0%, #16a34a 32%, #14532d 68%, #042110 100%)',
    borderColor: '#4ade80',
    shadow:
      '0 0 16px rgba(22, 163, 74, 0.85), 0 0 5px rgba(134, 239, 172, 0.7), inset 0 2px 4px rgba(187, 247, 208, 0.55), inset 0 -7px 12px rgba(4, 33, 16, 0.92)',
    labelColor: '#dcfce7',
  },
  {
    id: 'gunmetal-steel',
    label: 'GUNMETAL STEEL',
    description: 'Forged dark iron and brushed steel crest',
    gradient:
      'linear-gradient(165deg, #646973 0%, #2a2d34 52%, #14161b 100%)',
    borderColor: '#cbd5e1',
    shadow:
      '0 0 14px rgba(148, 163, 184, 0.45), inset 0 1px 3px rgba(255, 255, 255, 0.35), inset 0 -6px 10px rgba(0, 0, 0, 0.88)',
    labelColor: '#e2e8f0',
  },
];

export interface TypeShapeSpec {
  id: TypeShapeId;
  label: string;
  description: string;
  clipPath?: string;
  borderRadius?: string;
}

export const TYPE_SHAPE_OPTIONS: TypeShapeSpec[] = [
  {
    id: 'default',
    label: '- DEFAULT - (CIRCLE)',
    description: 'Classic circular element medallion',
    borderRadius: '9999px',
  },
  {
    id: 'hexagon',
    label: 'HEXAGON CREST',
    description: 'Six-sided arcane hex emblem',
    clipPath: 'polygon(50% 0%, 95% 25%, 95% 75%, 50% 100%, 5% 75%, 5% 25%)',
  },
  {
    id: 'diamond',
    label: 'DIAMOND SIGIL',
    description: 'Four-pointed faceted diamond crest',
    clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)',
  },
  {
    id: 'shield',
    label: 'HERALDIC SHIELD',
    description: 'Armored knight shield medallion',
    clipPath: 'polygon(10% 0%, 90% 0%, 95% 58%, 50% 100%, 5% 58%)',
  },
  {
    id: 'octagon',
    label: 'BASTION OCTAGON',
    description: 'Chamfered eight-sided iron seal',
    clipPath:
      'polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)',
  },
  {
    id: 'square',
    label: 'RUNIC SQUARE',
    description: 'Beveled dark-fantasy square tablet',
    borderRadius: '22%',
  },
];

export const CARD_CLASSIFICATIONS: string[] = [
  'DEMON / FIEND',
  'Beast',
  'Undead',
  'Demon',
  'Dragon',
  'Humanoid',
  'Elemental',
  'Construct',
];

export const CARD_ATTACK_RANGES: { id: CardAttackRange; label: string }[] = [
  { id: 'melee', label: 'MELEE / FRONT LANE' },
  { id: 'ranged', label: 'RANGED / BACK LINE' },
  { id: 'hybrid', label: 'ALL LANES / HYBRID' },
  { id: 'flank', label: 'ASSASSIN / FLANK' },
];

export const ATTACK_ICON_OPTIONS: { id: AttackIconId; label: string }[] = [
  { id: 'sword', label: 'Sword' },
  { id: 'swords', label: 'Twin Blades' },
  { id: 'axe', label: 'Battleaxe' },
  { id: 'flame', label: 'Flame' },
  { id: 'zap', label: 'Lightning' },
  { id: 'skull', label: 'Skull' },
  { id: 'crosshair', label: 'Target' },
  { id: 'none', label: 'No Icon' },
];

export const HEALTH_ICON_OPTIONS: { id: HealthIconId; label: string }[] = [
  { id: 'heart', label: 'Heart' },
  { id: 'shield', label: 'Shield' },
  { id: 'heart-pulse', label: 'Vital Pulse' },
  { id: 'sparkles', label: 'Spirit' },
  { id: 'droplet', label: 'Crimson Vial' },
  { id: 'plus', label: 'Cross' },
  { id: 'gem', label: 'Vital Gem' },
  { id: 'none', label: 'No Icon' },
];

export function getCardFrameSpec(frameId?: CardFrameId | null): CardFrameSpec {
  return (
    CARD_FRAME_OPTIONS.find((f) => f.id === frameId) ?? CARD_FRAME_OPTIONS[0]
  );
}

export function getPowerStyleSpec(styleId?: PowerStyleId | null): PowerStyleSpec {
  return (
    POWER_STYLE_OPTIONS.find((s) => s.id === styleId) ?? POWER_STYLE_OPTIONS[0]
  );
}

export function getTypeShapeSpec(shapeId?: TypeShapeId | null): TypeShapeSpec {
  return (
    TYPE_SHAPE_OPTIONS.find((s) => s.id === shapeId) ?? TYPE_SHAPE_OPTIONS[0]
  );
}

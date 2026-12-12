import type { CardAttackRange, CardFrameId, CardStyleId } from '../types/game';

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

export interface CardStyleOption {
  id: CardStyleId;
  label: string;
  description: string;
}

export const CARD_STYLE_OPTIONS: CardStyleOption[] = [
  {
    id: 'unclassic-basic',
    label: 'UNCLASSIC BASIC',
    description:
      'Centered title & type header, POWER: orb, beveled metallic rarity crest & italic footer',
  },
  {
    id: 'classic',
    label: 'CLASSIC FANTASY',
    description:
      'Traditional left-aligned header, winged rarity gem & Attack/Health labels',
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

export function getCardFrameSpec(frameId?: CardFrameId | null): CardFrameSpec {
  return (
    CARD_FRAME_OPTIONS.find((f) => f.id === frameId) ?? CARD_FRAME_OPTIONS[0]
  );
}

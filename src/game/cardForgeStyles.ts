import type {
  AttackIconId,
  CardAttackRange,
  CardFrameId,
  CardStyleId,
  CrestButtonId,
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
  {
    id: 'evo-l1-rectangle',
    label: 'EVO L1: BASIC RECTANGLE',
    subtitle: 'Clean riveted dark iron rectangular frame with crisp steel bevels',
    outerBg: STEEL_OUTER_BG,
    borderColor: '#7b8490',
    innerBorderColor: '#48505c',
    glowShadow: STEEL_SHADOW,
    diamondBg: STEEL_DIAMOND_BG,
    diamondBorder: STEEL_DIAMOND_BORDER,
    previewHalo: 'rgba(96, 165, 250, 0.24)',
    shapeVariant: 'evo-l1-rectangle',
  },
  {
    id: 'evo-l2-chamfered',
    label: 'EVO L2: CHAMFERED ANGLES',
    subtitle: 'Angled octagon-chamfered corners with raised armored corner bevels',
    outerBg: STEEL_OUTER_BG,
    borderColor: '#8d96a4',
    innerBorderColor: '#525b68',
    glowShadow: STEEL_SHADOW,
    diamondBg: STEEL_DIAMOND_BG,
    diamondBorder: '#e2e8f0',
    previewHalo: 'rgba(56, 189, 248, 0.28)',
    shapeVariant: 'evo-l2-chamfered',
  },
  {
    id: 'evo-l3-notched',
    label: 'EVO L3: NOTCHED GEOMETRY',
    subtitle: 'Chamfered armor brackets with recessed side notches and steel tabs',
    outerBg: STEEL_OUTER_BG,
    borderColor: '#98a1af',
    innerBorderColor: '#586270',
    glowShadow: STEEL_SHADOW,
    diamondBg: '#7b8390',
    diamondBorder: '#e2e8f0',
    previewHalo: 'rgba(129, 140, 248, 0.30)',
    shapeVariant: 'evo-l3-notched',
  },
  {
    id: 'evo-l4-winged',
    label: 'EVO L4: WINGED SILHOUETTE',
    subtitle: 'Flared winged top corners, side iron spurs and armored lower wings',
    outerBg: STEEL_OUTER_BG,
    borderColor: '#a3acb9',
    innerBorderColor: '#5e6876',
    glowShadow: STEEL_SHADOW,
    diamondBg: '#838b98',
    diamondBorder: '#f1f5f9',
    previewHalo: 'rgba(167, 139, 250, 0.34)',
    shapeVariant: 'evo-l4-winged',
  },
  {
    id: 'evo-l5-battle-shield',
    label: 'EVO L5: BATTLE-SHIELD',
    subtitle: 'Tiered shoulder armor plates, side shield spikes and pointed lower keel',
    outerBg: STEEL_OUTER_BG,
    borderColor: '#adb6c4',
    innerBorderColor: '#667180',
    glowShadow: STEEL_SHADOW,
    diamondBg: '#8d96a3',
    diamondBorder: '#f8fafc',
    previewHalo: 'rgba(192, 132, 252, 0.38)',
    shapeVariant: 'evo-l5-battle-shield',
  },
  {
    id: 'evo-l6-mythic-apex',
    label: 'EVO L6: MYTHIC APEX',
    subtitle: 'Razor-spiked apex fangs, flared corner talons and double-beveled iron thorns',
    outerBg: STEEL_OUTER_BG,
    borderColor: '#cbd5e1',
    innerBorderColor: '#758090',
    glowShadow: STEEL_SHADOW,
    diamondBg: '#9ca3af',
    diamondBorder: '#ffffff',
    previewHalo: 'rgba(56, 189, 248, 0.44)',
    shapeVariant: 'evo-l6-mythic-apex',
  },
  {
    id: 'ember-l1-rectangle',
    label: 'EMBER L1: BASIC RECTANGLE',
    subtitle: 'Weathered charcoal-iron rectangle with forged corner rivets',
    outerBg: STEEL_OUTER_BG,
    borderColor: '#7e766e',
    innerBorderColor: '#4a443e',
    glowShadow: STEEL_SHADOW,
    diamondBg: '#6d665f',
    diamondBorder: '#cbd5e1',
    previewHalo: 'rgba(234, 88, 12, 0.25)',
    shapeVariant: 'ember-l1-rectangle',
  },
  {
    id: 'ember-l2-chamfered',
    label: 'EMBER L2: CHAMFERED ANGLES',
    subtitle: 'Ash-iron octagonal chamfered corners with raised bevel brackets',
    outerBg: STEEL_OUTER_BG,
    borderColor: '#8d837a',
    innerBorderColor: '#544d46',
    glowShadow: STEEL_SHADOW,
    diamondBg: '#7a7269',
    diamondBorder: '#e2e8f0',
    previewHalo: 'rgba(234, 88, 12, 0.28)',
    shapeVariant: 'ember-l2-chamfered',
  },
  {
    id: 'ember-l3-notched',
    label: 'EMBER L3: NOTCHED GEOMETRY',
    subtitle: 'Stepped notched corner brackets with recessed mid-rail iron clasps',
    outerBg: STEEL_OUTER_BG,
    borderColor: '#988e84',
    innerBorderColor: '#5c544d',
    glowShadow: STEEL_SHADOW,
    diamondBg: '#857d73',
    diamondBorder: '#e2e8f0',
    previewHalo: 'rgba(249, 115, 22, 0.32)',
    shapeVariant: 'ember-l3-notched',
  },
  {
    id: 'ember-l4-demon-wings',
    label: 'EMBER L4: DEMON WINGED',
    subtitle: 'Sweeping demon bat-wing shoulder horns, flared base wings & side spikes',
    outerBg: STEEL_OUTER_BG,
    borderColor: '#a69b90',
    innerBorderColor: '#665d55',
    glowShadow: STEEL_SHADOW,
    diamondBg: '#91887d',
    diamondBorder: '#f1f5f9',
    previewHalo: 'rgba(249, 115, 22, 0.38)',
    shapeVariant: 'ember-l4-demon-wings',
  },
  {
    id: 'ember-l5-battle-shield',
    label: 'EMBER L5: BATTLE-SHIELD',
    subtitle: 'Tiered shoulder pauldrons, armored side spurs & pointed lower shield keel',
    outerBg: STEEL_OUTER_BG,
    borderColor: '#b3a79c',
    innerBorderColor: '#70665d',
    glowShadow: STEEL_SHADOW,
    diamondBg: '#9c9286',
    diamondBorder: '#f8fafc',
    previewHalo: 'rgba(251, 146, 60, 0.42)',
    shapeVariant: 'ember-l5-battle-shield',
  },
  {
    id: 'ember-l6-mythic-apex',
    label: 'EMBER L6: MYTHIC APEX',
    subtitle: 'Flared diagonal talon blades, spiked side spurs & ember-forged apex crown',
    outerBg: STEEL_OUTER_BG,
    borderColor: '#d1c7bd',
    innerBorderColor: '#80766c',
    glowShadow: STEEL_SHADOW,
    diamondBg: '#aba095',
    diamondBorder: '#ffffff',
    previewHalo: 'rgba(251, 191, 36, 0.46)',
    shapeVariant: 'ember-l6-mythic-apex',
  },
  {
    id: 'frost-l1-crystal',
    label: 'FROST L1: CRYSTAL SLATE',
    subtitle: 'Brushed cobalt-slate iron rectangle with frosted corner rivets',
    outerBg: STEEL_OUTER_BG,
    borderColor: '#7b93ab',
    innerBorderColor: '#485a6e',
    glowShadow: STEEL_SHADOW,
    diamondBg: '#6c8299',
    diamondBorder: '#bae6fd',
    previewHalo: 'rgba(56, 189, 248, 0.25)',
    shapeVariant: 'frost-l1-crystal',
  },
  {
    id: 'frost-l2-chamfer',
    label: 'FROST L2: GLACIAL CHAMFER',
    subtitle: 'Beveled silver-cobalt corners with engraved frost facet inlays',
    outerBg: STEEL_OUTER_BG,
    borderColor: '#8ea8c4',
    innerBorderColor: '#52687e',
    glowShadow: STEEL_SHADOW,
    diamondBg: '#7a94ad',
    diamondBorder: '#e0f2fe',
    previewHalo: 'rgba(56, 189, 248, 0.30)',
    shapeVariant: 'frost-l2-chamfer',
  },
  {
    id: 'frost-l3-spire',
    label: 'FROST L3: RUNE SPIRE',
    subtitle: 'Crowned ice-crystal apex spire, side prism clasps & stepped corners',
    outerBg: STEEL_OUTER_BG,
    borderColor: '#9db8d4',
    innerBorderColor: '#5b748d',
    glowShadow: STEEL_SHADOW,
    diamondBg: '#86a2be',
    diamondBorder: '#e0f2fe',
    previewHalo: 'rgba(56, 189, 248, 0.36)',
    shapeVariant: 'frost-l3-spire',
  },
  {
    id: 'frost-l4-winged',
    label: 'FROST L4: FROST WINGS',
    subtitle: 'Sweeping glacial shoulder blades, faceted side crystals & flared base',
    outerBg: STEEL_OUTER_BG,
    borderColor: '#acc8e4',
    innerBorderColor: '#64809b',
    glowShadow: STEEL_SHADOW,
    diamondBg: '#92b0cd',
    diamondBorder: '#f0f9ff',
    previewHalo: 'rgba(56, 189, 248, 0.42)',
    shapeVariant: 'frost-l4-winged',
  },
  {
    id: 'frost-l5-bastion',
    label: 'FROST L5: ARCTIC BASTION',
    subtitle: 'Armored frost-dragon pauldrons, dual ice spurs & pointed bastion keel',
    outerBg: STEEL_OUTER_BG,
    borderColor: '#bdd6ef',
    innerBorderColor: '#6f8ca8',
    glowShadow: STEEL_SHADOW,
    diamondBg: '#a0bdd8',
    diamondBorder: '#f8fafc',
    previewHalo: 'rgba(34, 211, 238, 0.46)',
    shapeVariant: 'frost-l5-bastion',
  },
  {
    id: 'frost-l6-sovereign',
    label: 'FROST L6: SOVEREIGN APEX',
    subtitle: 'Radiant crystalline dragon-wings, storm-ice apex crown & razor spurs',
    outerBg: STEEL_OUTER_BG,
    borderColor: '#d4e8fa',
    innerBorderColor: '#7f9cb8',
    glowShadow: STEEL_SHADOW,
    diamondBg: '#b3cee6',
    diamondBorder: '#ffffff',
    previewHalo: 'rgba(56, 189, 248, 0.56)',
    shapeVariant: 'frost-l6-sovereign',
  },
  {
    id: 'volt-l1-conduit',
    label: 'VOLT L1: STORM CONDUIT',
    subtitle: 'Gunmetal-slate iron frame with electric cobalt corner rivets',
    outerBg: STEEL_OUTER_BG,
    borderColor: '#7689a3',
    innerBorderColor: '#435166',
    glowShadow: STEEL_SHADOW,
    diamondBg: '#667b96',
    diamondBorder: '#7dd3fc',
    previewHalo: 'rgba(56, 189, 248, 0.28)',
    shapeVariant: 'volt-l1-conduit',
  },
  {
    id: 'volt-l2-bevel',
    label: 'VOLT L2: SURGE BEVEL',
    subtitle: 'Chamfered storm-steel corners with etched copper-gold conduit lines',
    outerBg: STEEL_OUTER_BG,
    borderColor: '#8aa0bc',
    innerBorderColor: '#4d5f78',
    glowShadow: STEEL_SHADOW,
    diamondBg: '#778ea8',
    diamondBorder: '#bae6fd',
    previewHalo: 'rgba(56, 189, 248, 0.34)',
    shapeVariant: 'volt-l2-bevel',
  },
  {
    id: 'volt-l3-horned',
    label: 'VOLT L3: HORNED TEMPEST',
    subtitle: 'Charged apex lightning crest with horned corner brackets & coil clasps',
    outerBg: STEEL_OUTER_BG,
    borderColor: '#9bb3d1',
    innerBorderColor: '#586c87',
    glowShadow: STEEL_SHADOW,
    diamondBg: '#839bb8',
    diamondBorder: '#e0f2fe',
    previewHalo: 'rgba(59, 130, 246, 0.38)',
    shapeVariant: 'volt-l3-horned',
  },
  {
    id: 'volt-l4-thunder-wings',
    label: 'VOLT L4: THUNDER WINGS',
    subtitle: 'Sweeping storm-blade shoulder wings, arc spurs & charged base',
    outerBg: STEEL_OUTER_BG,
    borderColor: '#abc4e3',
    innerBorderColor: '#637a96',
    glowShadow: STEEL_SHADOW,
    diamondBg: '#90a9c7',
    diamondBorder: '#f0f9ff',
    previewHalo: 'rgba(56, 189, 248, 0.44)',
    shapeVariant: 'volt-l4-thunder-wings',
  },
  {
    id: 'volt-l5-rune-archon',
    label: 'VOLT L5: RUNE ARCHON',
    subtitle: 'Tiered tempest pauldrons, twin arc-blades & pointed maelstrom keel',
    outerBg: STEEL_OUTER_BG,
    borderColor: '#bdd4f0',
    innerBorderColor: '#6f87a6',
    glowShadow: STEEL_SHADOW,
    diamondBg: '#9fb8d6',
    diamondBorder: '#f8fafc',
    previewHalo: 'rgba(56, 189, 248, 0.50)',
    shapeVariant: 'volt-l5-rune-archon',
  },
  {
    id: 'volt-l6-maelstrom',
    label: 'VOLT L6: MAELSTROM APEX',
    subtitle: 'Mythic storm-dragon wings, gilded thunder crown & razor lightning talons',
    outerBg: STEEL_OUTER_BG,
    borderColor: '#d4e6fc',
    innerBorderColor: '#7f98b8',
    glowShadow: STEEL_SHADOW,
    diamondBg: '#b3cbe6',
    diamondBorder: '#ffffff',
    previewHalo: 'rgba(56, 189, 248, 0.60)',
    shapeVariant: 'volt-l6-maelstrom',
  },
  // Terrabane Frames (Lv 1–6)
  {
    id: 'terra-l1-slate',
    label: 'TERRA L1: BASALT SLATE',
    subtitle: 'Carved granite-iron rectangle pinned with amber-bronze quarry rivets',
    outerBg: STEEL_OUTER_BG,
    borderColor: '#8d8072',
    innerBorderColor: '#52493f',
    glowShadow: STEEL_SHADOW,
    diamondBg: '#7a6f62',
    diamondBorder: '#fcd34d',
    previewHalo: 'rgba(217, 119, 6, 0.25)',
    shapeVariant: 'terra-l1-slate',
  },
  {
    id: 'terra-l2-bevel',
    label: 'TERRA L2: QUARRY BEVEL',
    subtitle: 'Heavy stone-chamfered corners etched with glowing magma seam lines',
    outerBg: STEEL_OUTER_BG,
    borderColor: '#9c8d7d',
    innerBorderColor: '#5c5246',
    glowShadow: STEEL_SHADOW,
    diamondBg: '#877a6b',
    diamondBorder: '#fde68a',
    previewHalo: 'rgba(217, 119, 6, 0.30)',
    shapeVariant: 'terra-l2-bevel',
  },
  {
    id: 'terra-l3-runic',
    label: 'TERRA L3: RUNIC MONOLITH',
    subtitle: 'Stepped monolith plinths with recessed crag clasps & rune brackets',
    outerBg: STEEL_OUTER_BG,
    borderColor: '#aa9a89',
    innerBorderColor: '#665b4e',
    glowShadow: STEEL_SHADOW,
    diamondBg: '#948676',
    diamondBorder: '#fef08a',
    previewHalo: 'rgba(245, 158, 11, 0.36)',
    shapeVariant: 'terra-l3-runic',
  },
  {
    id: 'terra-l4-crag-wings',
    label: 'TERRA L4: CRAG PAULDRONS',
    subtitle: 'Jagged basalt shoulder spires, quarry side wedges & moss-trimmed base',
    outerBg: STEEL_OUTER_BG,
    borderColor: '#b8a896',
    innerBorderColor: '#706456',
    glowShadow: STEEL_SHADOW,
    diamondBg: '#a19282',
    diamondBorder: '#fef3c7',
    previewHalo: 'rgba(245, 158, 11, 0.42)',
    shapeVariant: 'terra-l4-crag-wings',
  },
  {
    id: 'terra-l5-titan-bastion',
    label: 'TERRA L5: TITAN BASTION',
    subtitle: 'Armored stone-titan fortress plates with molten caldera spurs',
    outerBg: STEEL_OUTER_BG,
    borderColor: '#c7b7a5',
    innerBorderColor: '#7a6e5f',
    glowShadow: STEEL_SHADOW,
    diamondBg: '#b0a18f',
    diamondBorder: '#fffbeb',
    previewHalo: 'rgba(234, 88, 12, 0.46)',
    shapeVariant: 'terra-l5-titan-bastion',
  },
  {
    id: 'terra-l6-obsidian-apex',
    label: 'TERRA L6: OBSIDIAN APEX',
    subtitle: 'Colossal horned obsidian monolith crown & magma-veined crag talons',
    outerBg: STEEL_OUTER_BG,
    borderColor: '#dbccb9',
    innerBorderColor: '#8c7e6d',
    glowShadow: STEEL_SHADOW,
    diamondBg: '#c2b29f',
    diamondBorder: '#ffffff',
    previewHalo: 'rgba(245, 158, 11, 0.56)',
    shapeVariant: 'terra-l6-obsidian-apex',
  },
  // Blightfang Frames (Lv 1–6)
  {
    id: 'blight-l1-scale',
    label: 'BLIGHT L1: SERPENT SCALE',
    subtitle: 'Weathered bronze-slate iron rectangle pinned with jade venom studs',
    outerBg: STEEL_OUTER_BG,
    borderColor: '#758f7d',
    innerBorderColor: '#415247',
    glowShadow: STEEL_SHADOW,
    diamondBg: '#647d6c',
    diamondBorder: '#86efac',
    previewHalo: 'rgba(34, 197, 94, 0.25)',
    shapeVariant: 'blight-l1-scale',
  },
  {
    id: 'blight-l2-fang',
    label: 'BLIGHT L2: BARBED FANG',
    subtitle: 'Twin-fang beveled corners with emerald-edged poison vents',
    outerBg: STEEL_OUTER_BG,
    borderColor: '#83a18d',
    innerBorderColor: '#4b5e51',
    glowShadow: STEEL_SHADOW,
    diamondBg: '#718f7b',
    diamondBorder: '#bbf7d0',
    previewHalo: 'rgba(34, 197, 94, 0.30)',
    shapeVariant: 'blight-l2-fang',
  },
  {
    id: 'blight-l3-barbed',
    label: 'BLIGHT L3: VIPER THORNS',
    subtitle: 'Notched serpent-hood crown with barbed side dagger clasps',
    outerBg: STEEL_OUTER_BG,
    borderColor: '#91b39c',
    innerBorderColor: '#546b5c',
    glowShadow: STEEL_SHADOW,
    diamondBg: '#7e9e89',
    diamondBorder: '#dcfce7',
    previewHalo: 'rgba(34, 197, 94, 0.36)',
    shapeVariant: 'blight-l3-barbed',
  },
  {
    id: 'blight-l4-viper-wings',
    label: 'BLIGHT L4: VIPER WINGS',
    subtitle: 'Swept curved assassin blades framing the top rails & side spurs',
    outerBg: STEEL_OUTER_BG,
    borderColor: '#a0c4ac',
    innerBorderColor: '#5e7867',
    glowShadow: STEEL_SHADOW,
    diamondBg: '#8cad97',
    diamondBorder: '#ecfdf5',
    previewHalo: 'rgba(16, 185, 129, 0.42)',
    shapeVariant: 'blight-l4-viper-wings',
  },
  {
    id: 'blight-l5-plague-aegis',
    label: 'BLIGHT L5: PLAGUE AEGIS',
    subtitle: 'Serpent-scale shoulder plates, twin venom spurs & pointed keel',
    outerBg: STEEL_OUTER_BG,
    borderColor: '#b0d6bd',
    innerBorderColor: '#698572',
    glowShadow: STEEL_SHADOW,
    diamondBg: '#9bbfa7',
    diamondBorder: '#f0fdf4',
    previewHalo: 'rgba(16, 185, 129, 0.48)',
    shapeVariant: 'blight-l5-plague-aegis',
  },
  {
    id: 'blight-l6-hydra-apex',
    label: 'BLIGHT L6: HYDRA APEX',
    subtitle: 'Triple-fanged hydra crest, razor jade talons & venomous wing blades',
    outerBg: STEEL_OUTER_BG,
    borderColor: '#c7ebd3',
    innerBorderColor: '#769681',
    glowShadow: STEEL_SHADOW,
    diamondBg: '#b0d4bc',
    diamondBorder: '#ffffff',
    previewHalo: 'rgba(34, 197, 94, 0.58)',
    shapeVariant: 'blight-l6-hydra-apex',
  },
  // Dawnblade Frames (Lv 1–6)
  {
    id: 'dawn-l1-ivory',
    label: 'DAWN L1: IVORY PLATE',
    subtitle: 'Polished pewter-steel rectangle pinned with gilded solar studs',
    outerBg: STEEL_OUTER_BG,
    borderColor: '#b0a68e',
    innerBorderColor: '#696251',
    glowShadow: STEEL_SHADOW,
    diamondBg: '#998f79',
    diamondBorder: '#fde68a',
    previewHalo: 'rgba(250, 204, 21, 0.26)',
    shapeVariant: 'dawn-l1-ivory',
  },
  {
    id: 'dawn-l2-gilded',
    label: 'DAWN L2: GILDED CHAMFER',
    subtitle: 'Ivory-steel chamfered corners inlaid with radiant sunburst ribs',
    outerBg: STEEL_OUTER_BG,
    borderColor: '#bfb49a',
    innerBorderColor: '#756d5a',
    glowShadow: STEEL_SHADOW,
    diamondBg: '#a89d84',
    diamondBorder: '#fef08a',
    previewHalo: 'rgba(250, 204, 21, 0.32)',
    shapeVariant: 'dawn-l2-gilded',
  },
  {
    id: 'dawn-l3-sanctum',
    label: 'DAWN L3: SANCTUM ARCH',
    subtitle: 'Stepped cathedral-sun apex spire with winged side reliquaries',
    outerBg: STEEL_OUTER_BG,
    borderColor: '#ccc1a7',
    innerBorderColor: '#807762',
    glowShadow: STEEL_SHADOW,
    diamondBg: '#b5aa91',
    diamondBorder: '#fef9c3',
    previewHalo: 'rgba(251, 191, 36, 0.38)',
    shapeVariant: 'dawn-l3-sanctum',
  },
  {
    id: 'dawn-l4-seraph-wings',
    label: 'DAWN L4: SERAPH WINGS',
    subtitle: 'Feathered golden seraph shoulder wings & radiant sun-crest finial',
    outerBg: STEEL_OUTER_BG,
    borderColor: '#d9ceb4',
    innerBorderColor: '#8c826b',
    glowShadow: STEEL_SHADOW,
    diamondBg: '#c2b69d',
    diamondBorder: '#fefce8',
    previewHalo: 'rgba(251, 191, 36, 0.44)',
    shapeVariant: 'dawn-l4-seraph-wings',
  },
  {
    id: 'dawn-l5-temple-aegis',
    label: 'DAWN L5: TEMPLE AEGIS',
    subtitle: 'Tiered paladin pauldrons, celestial wing spurs & pointed keel',
    outerBg: STEEL_OUTER_BG,
    borderColor: '#e6dbc2',
    innerBorderColor: '#998e75',
    glowShadow: STEEL_SHADOW,
    diamondBg: '#cfc4aa',
    diamondBorder: '#ffffff',
    previewHalo: 'rgba(245, 158, 11, 0.50)',
    shapeVariant: 'dawn-l5-temple-aegis',
  },
  {
    id: 'dawn-l6-celestial-apex',
    label: 'DAWN L6: CELESTIAL APEX',
    subtitle: 'Blazing solar halo crown, seraphic wing-blades & sacred starburst corners',
    outerBg: STEEL_OUTER_BG,
    borderColor: '#f5ecd5',
    innerBorderColor: '#a89c82',
    glowShadow: STEEL_SHADOW,
    diamondBg: '#ded2b8',
    diamondBorder: '#ffffff',
    previewHalo: 'rgba(250, 204, 21, 0.60)',
    shapeVariant: 'dawn-l6-celestial-apex',
  },
  // Duskweaver Frames (Lv 1–6)
  {
    id: 'dusk-l1-sigil',
    label: 'DUSK L1: ASTRAL SIGIL',
    subtitle: 'Midnight-iron rectangle studded with amethyst eclipse diamonds',
    outerBg: STEEL_OUTER_BG,
    borderColor: '#8a82a8',
    innerBorderColor: '#4e4866',
    glowShadow: STEEL_SHADOW,
    diamondBg: '#766f94',
    diamondBorder: '#ddd6fe',
    previewHalo: 'rgba(139, 92, 246, 0.28)',
    shapeVariant: 'dusk-l1-sigil',
  },
  {
    id: 'dusk-l2-eclipse',
    label: 'DUSK L2: ECLIPSE BEVEL',
    subtitle: 'Arcane chamfered corners etched with silver crescent moon arcs',
    outerBg: STEEL_OUTER_BG,
    borderColor: '#988fb8',
    innerBorderColor: '#585173',
    glowShadow: STEEL_SHADOW,
    diamondBg: '#837aa3',
    diamondBorder: '#ede9fe',
    previewHalo: 'rgba(139, 92, 246, 0.34)',
    shapeVariant: 'dusk-l2-eclipse',
  },
  {
    id: 'dusk-l3-spire',
    label: 'DUSK L3: VOID SPIRE',
    subtitle: 'Crescent astrolabe crown with horned arcane brackets & side runes',
    outerBg: STEEL_OUTER_BG,
    borderColor: '#a69dc7',
    innerBorderColor: '#635b80',
    glowShadow: STEEL_SHADOW,
    diamondBg: '#9188b2',
    diamondBorder: '#f3e8ff',
    previewHalo: 'rgba(168, 85, 247, 0.40)',
    shapeVariant: 'dusk-l3-spire',
  },
  {
    id: 'dusk-l4-astral-wings',
    label: 'DUSK L4: ASTRAL WINGS',
    subtitle: 'Swept void-silver shoulder crescents & floating star-prism spurs',
    outerBg: STEEL_OUTER_BG,
    borderColor: '#b5acd6',
    innerBorderColor: '#6e668c',
    glowShadow: STEEL_SHADOW,
    diamondBg: '#9f96bf',
    diamondBorder: '#faf5ff',
    previewHalo: 'rgba(168, 85, 247, 0.46)',
    shapeVariant: 'dusk-l4-astral-wings',
  },
  {
    id: 'dusk-l5-rift-bastion',
    label: 'DUSK L5: RIFT BASTION',
    subtitle: 'Orbital astrolabe crown, void-steel pauldrons & pointed rift keel',
    outerBg: STEEL_OUTER_BG,
    borderColor: '#c4bce6',
    innerBorderColor: '#797199',
    glowShadow: STEEL_SHADOW,
    diamondBg: '#aea5cf',
    diamondBorder: '#ffffff',
    previewHalo: 'rgba(192, 132, 252, 0.52)',
    shapeVariant: 'dusk-l5-rift-bastion',
  },
  {
    id: 'dusk-l6-abyssal-apex',
    label: 'DUSK L6: ABYSSAL APEX',
    subtitle: 'Cosmic eclipse halo crest, star-forged wing spires & violet void talons',
    outerBg: STEEL_OUTER_BG,
    borderColor: '#d9d1f5',
    innerBorderColor: '#887fa8',
    glowShadow: STEEL_SHADOW,
    diamondBg: '#c0b7e0',
    diamondBorder: '#ffffff',
    previewHalo: 'rgba(168, 85, 247, 0.62)',
    shapeVariant: 'dusk-l6-abyssal-apex',
  },
  // Crimsonhorn Frames (Lv 1–6)
  {
    id: 'crimson-l1-plate',
    label: 'CRIMSON L1: IRON PLATE',
    subtitle: 'Dark forged iron rectangle pinned with ruby war-studs',
    outerBg: STEEL_OUTER_BG,
    borderColor: '#997578',
    innerBorderColor: '#593e40',
    glowShadow: STEEL_SHADOW,
    diamondBg: '#856265',
    diamondBorder: '#fca5a5',
    previewHalo: 'rgba(220, 38, 38, 0.28)',
    shapeVariant: 'crimson-l1-plate',
  },
  {
    id: 'crimson-l2-bevel',
    label: 'CRIMSON L2: BLOOD BEVEL',
    subtitle: 'Spiked chamfered corners inlaid with scarlet-steel forge grooves',
    outerBg: STEEL_OUTER_BG,
    borderColor: '#a88184',
    innerBorderColor: '#66474a',
    glowShadow: STEEL_SHADOW,
    diamondBg: '#946e71',
    diamondBorder: '#fecaca',
    previewHalo: 'rgba(220, 38, 38, 0.34)',
    shapeVariant: 'crimson-l2-bevel',
  },
  {
    id: 'crimson-l3-horned',
    label: 'CRIMSON L3: HORNED WARLORD',
    subtitle: 'Dual demon-horn apex crown with spiked side iron clasps',
    outerBg: STEEL_OUTER_BG,
    borderColor: '#b88e91',
    innerBorderColor: '#735053',
    glowShadow: STEEL_SHADOW,
    diamondBg: '#a37b7e',
    diamondBorder: '#fee2e2',
    previewHalo: 'rgba(239, 68, 68, 0.40)',
    shapeVariant: 'crimson-l3-horned',
  },
  {
    id: 'crimson-l4-blood-wings',
    label: 'CRIMSON L4: BLOOD WINGS',
    subtitle: 'Jagged demon-iron bat wings & barbed axe-blade side spurs',
    outerBg: STEEL_OUTER_BG,
    borderColor: '#c79ca0',
    innerBorderColor: '#805a5d',
    glowShadow: STEEL_SHADOW,
    diamondBg: '#b3898c',
    diamondBorder: '#fef2f2',
    previewHalo: 'rgba(239, 68, 68, 0.46)',
    shapeVariant: 'crimson-l4-blood-wings',
  },
  {
    id: 'crimson-l5-warlord-aegis',
    label: 'CRIMSON L5: WARLORD AEGIS',
    subtitle: 'Spiked hell-iron shoulder pauldrons, crimson side blades & war keel',
    outerBg: STEEL_OUTER_BG,
    borderColor: '#d6aaae',
    innerBorderColor: '#8c6367',
    glowShadow: STEEL_SHADOW,
    diamondBg: '#c2979b',
    diamondBorder: '#ffffff',
    previewHalo: 'rgba(220, 38, 38, 0.52)',
    shapeVariant: 'crimson-l5-warlord-aegis',
  },
  {
    id: 'crimson-l6-abyssal-apex',
    label: 'CRIMSON L6: ABYSSAL APEX',
    subtitle: 'Crowned obsidian-horn citadel crest & molten ruby battle talons',
    outerBg: STEEL_OUTER_BG,
    borderColor: '#ebd0d3',
    innerBorderColor: '#9c7175',
    glowShadow: STEEL_SHADOW,
    diamondBg: '#d4afb3',
    diamondBorder: '#ffffff',
    previewHalo: 'rgba(239, 68, 68, 0.62)',
    shapeVariant: 'crimson-l6-abyssal-apex',
  },
];

export interface CrestButtonSpec {
  id: CrestButtonId;
  label: string;
  description: string;
}

export const CREST_BUTTON_OPTIONS: CrestButtonSpec[] = [
  {
    id: 'default',
    label: '- DEFAULT -',
    description: 'Uses card style default rarity gem or pill crest button',
  },
  {
    id: 'l1-iron-shield',
    label: 'LVL 1: IRON SHIELD',
    description: 'Beveled gunmetal heater shield center crest button',
  },
  {
    id: 'l2-hex-plate',
    label: 'LVL 2: HEXAGON PLATE',
    description: 'Faceted silver-slate hexagon medallion button',
  },
  {
    id: 'l3-winged-diamond',
    label: 'LVL 3: WINGED DIAMOND',
    description: 'Silver faceted diamond crest flanked by gilded wings',
  },
  {
    id: 'l4-golden-wings',
    label: 'LVL 4: GOLDEN WINGS',
    description: 'Spread-wing gilded steel crest emblem button',
  },
  {
    id: 'l5-battle-crest',
    label: 'LVL 5: BATTLE CREST',
    description: 'Tiered armored winged battle-shield crest button',
  },
  {
    id: 'l6-mythic-starburst',
    label: 'LVL 6: MYTHIC STARBURST',
    description: 'Radiant ice-crystal core set inside an 8-point starburst medallion',
  },
  {
    id: 'ef-l1-riveted-square',
    label: 'EMBER L1: RIVETED SQUARE',
    description: 'Brushed gunmetal square iron plate pinned with 4 corner rivets',
  },
  {
    id: 'ef-l2-faceted-shield',
    label: 'EMBER L2: FACETED SHIELD',
    description: 'Beveled steel heater shield with central vertical ridge',
  },
  {
    id: 'ef-l3-inverted-delta',
    label: 'EMBER L3: INVERTED DELTA',
    description: 'Notched inverted steel triangle crest with recessed delta core',
  },
  {
    id: 'ef-l4-demon-wings',
    label: 'EMBER L4: DEMON BAT WINGS',
    description: 'Sculpted dark-iron demon bat-wing crest emblem button',
  },
  {
    id: 'ef-l5-crossed-swords',
    label: 'EMBER L5: CROSSED SWORDS',
    description: 'Armored steel shield backed by twin crossed longswords',
  },
  {
    id: 'ef-l6-flame-crown',
    label: 'EMBER L6: MYTHIC FLAME CROWN',
    description: 'Ornate silver-ash multi-spiked dragon crown medallion button',
  },
  {
    id: 'fv-l1-shard',
    label: 'FROST L1: ICE SHARD PLATE',
    description: 'Beveled frost-cobalt tablet inset with a crisp crystal shard',
  },
  {
    id: 'fv-l2-rune-hex',
    label: 'FROST L2: RUNE HEXAGON',
    description: 'Six-sided glacial steel medallion etched with an arctic star rune',
  },
  {
    id: 'fv-l3-winged-prism',
    label: 'FROST L3: WINGED PRISM',
    description: 'Faceted sapphire crystal prism flanked by swept silver frost wings',
  },
  {
    id: 'fv-l4-frost-wings',
    label: 'FROST L4: GLACIAL WINGS',
    description: 'Spread-wing storm-ice crest guarding a beveled arctic shield',
  },
  {
    id: 'fv-l5-bastion-aegis',
    label: 'FROST L5: BASTION AEGIS',
    description: 'Armored frost-runed heater shield backed by razor ice pinions',
  },
  {
    id: 'fv-l6-arctic-crown',
    label: 'FROST L6: ARCTIC STAR-CROWN',
    description: 'Mythic winged crystal crown cradling a luminous frost-lightning core',
  },
  {
    id: 'vr-l1-spark',
    label: 'VOLT L1: SPARK CORE',
    description: 'Gunmetal storm diamond housing a crackling electric spark node',
  },
  {
    id: 'vr-l2-chevron',
    label: 'VOLT L2: SURGE CHEVRON',
    description: 'Beveled slate-indigo chevron shield crest with gilded arc trim',
  },
  {
    id: 'vr-l3-twin-blades',
    label: 'VOLT L3: TWIN STORM BLADES',
    description: 'Electric cobalt core flanked by swept twin lightning war-blades',
  },
  {
    id: 'vr-l4-storm-wings',
    label: 'VOLT L4: THUNDER WINGS',
    description: 'Spread-wing storm crest guarding an arc-charged steel shield',
  },
  {
    id: 'vr-l5-rune-ring',
    label: 'VOLT L5: RUNE ARCHON CREST',
    description: 'Armored storm-runed shield backed by blazing thunder pinions',
  },
  {
    id: 'vr-l6-maelstrom-crown',
    label: 'VOLT L6: MAELSTROM CROWN',
    description: 'Mythic multi-spiked thunder crown cradling a radiant storm-diamond core',
  },
  // Terrabane Crest Buttons
  {
    id: 'tb-l1-stone-tablet',
    label: 'TERRA L1: STONE TABLET',
    description: 'Carved granite tablet inset with an amber magma core',
  },
  {
    id: 'tb-l2-magma-hex',
    label: 'TERRA L2: MAGMA HEXAGON',
    description: 'Six-sided obsidian stone crest veined with molten amber runes',
  },
  {
    id: 'tb-l3-twin-pillars',
    label: 'TERRA L3: TWIN MONOLITHS',
    description: 'Stepped stone core flanked by carved granite pillar wings',
  },
  {
    id: 'tb-l4-crag-wings',
    label: 'TERRA L4: CRAG WINGS',
    description: 'Jagged basalt wings cradling a molten quarry shield',
  },
  {
    id: 'tb-l5-monolith-aegis',
    label: 'TERRA L5: MONOLITH AEGIS',
    description: 'Runed stone titan heater shield backed by obsidian spurs',
  },
  {
    id: 'tb-l6-caldera-crown',
    label: 'TERRA L6: CALDERA CROWN',
    description: 'Horned obsidian caldera crown housing a blazing earth-fire gem',
  },
  // Blightfang Crest Buttons
  {
    id: 'bf-l1-drop',
    label: 'BLIGHT L1: VENOM DROP',
    description: 'Dark slate medallion housing a glowing emerald toxin drop',
  },
  {
    id: 'bf-l2-viper-hex',
    label: 'BLIGHT L2: VIPER HEXAGON',
    description: 'Serpent-scale hexagon crest etched with twin acid fangs',
  },
  {
    id: 'bf-l3-twin-fangs',
    label: 'BLIGHT L3: TWIN FANGS',
    description: 'Jade poison core flanked by curved twin assassin blades',
  },
  {
    id: 'bf-l4-serpent-wings',
    label: 'BLIGHT L4: SERPENT WINGS',
    description: 'Razor emerald wing-blades guarding a scaled venom shield',
  },
  {
    id: 'bf-l5-plague-shield',
    label: 'BLIGHT L5: PLAGUE SHIELD',
    description: 'Barbed serpent heater shield backed by toxic jade pinions',
  },
  {
    id: 'bf-l6-venom-crown',
    label: 'BLIGHT L6: HYDRA CROWN',
    description: 'Multi-fanged hydra crown cradling a luminous jade venom gem',
  },
  // Dawnblade Crest Buttons
  {
    id: 'db-l1-sun-crest',
    label: 'DAWN L1: SUNBURST SEAL',
    description: 'Ivory-gold medallion housing a radiant solar star',
  },
  {
    id: 'db-l2-radiant-hex',
    label: 'DAWN L2: RADIANT HEXAGON',
    description: 'Gilded paladin hexagon etched with celestial cross-rays',
  },
  {
    id: 'db-l3-winged-blade',
    label: 'DAWN L3: WINGED BLADE',
    description: 'Luminous gold blade crest flanked by feathered seraph wings',
  },
  {
    id: 'db-l4-seraph-wings',
    label: 'DAWN L4: SERAPH WINGS',
    description: 'Spread angelic golden wings guarding an ivory heater shield',
  },
  {
    id: 'db-l5-templar-aegis',
    label: 'DAWN L5: TEMPLAR AEGIS',
    description: 'Sacred solar heater shield backed by gilded seraph pinions',
  },
  {
    id: 'db-l6-solar-crown',
    label: 'DAWN L6: CELESTIAL CROWN',
    description: 'Radiant halo sun-crown cradling a blazing dawn-diamond core',
  },
  // Duskweaver Crest Buttons
  {
    id: 'dw-l1-void-orb',
    label: 'DUSK L1: VOID SIGIL',
    description: 'Midnight silver medallion housing a luminous amethyst void star',
  },
  {
    id: 'dw-l2-astral-hex',
    label: 'DUSK L2: ASTRAL HEXAGON',
    description: 'Arcane indigo hexagon etched with cosmic eclipse rings',
  },
  {
    id: 'dw-l3-twin-crescents',
    label: 'DUSK L3: TWIN CRESCENTS',
    description: 'Astral prism flanked by swept silver lunar crescent blades',
  },
  {
    id: 'dw-l4-void-wings',
    label: 'DUSK L4: VOID WINGS',
    description: 'Ethereal midnight wings cradling a starlit obsidian shield',
  },
  {
    id: 'dw-l5-nexus-aegis',
    label: 'DUSK L5: NEXUS AEGIS',
    description: 'Astrolabe-ringed void shield backed by arcane wing spires',
  },
  {
    id: 'dw-l6-eclipse-crown',
    label: 'DUSK L6: ECLIPSE CROWN',
    description: 'Cosmic void crown cradling an orbiting amethyst star-gem',
  },
  // Crimsonhorn Crest Buttons
  {
    id: 'ch-l1-blood-diamond',
    label: 'CRIMSON L1: BLOOD DIAMOND',
    description: 'Charcoal-iron diamond housing a glowing ruby blood-core',
  },
  {
    id: 'ch-l2-iron-hex',
    label: 'CRIMSON L2: WAR IRON HEX',
    description: 'Forged crimson-steel hexagon etched with twin horned runes',
  },
  {
    id: 'ch-l3-twin-axes',
    label: 'CRIMSON L3: TWIN WAR AXES',
    description: 'Molten ruby core flanked by sweeping crimson battleaxe blades',
  },
  {
    id: 'ch-l4-demon-wings',
    label: 'CRIMSON L4: BLOOD WINGS',
    description: 'Spiked scarlet demon wings guarding an obsidian war shield',
  },
  {
    id: 'ch-l5-blood-aegis',
    label: 'CRIMSON L5: BLOOD AEGIS',
    description: 'Crimson-iron vanguard shield backed by jagged demon pinions',
  },
  {
    id: 'ch-l6-crimson-crown',
    label: 'CRIMSON L6: ABYSSAL CROWN',
    description: 'Horned warlord crown cradling a blazing molten ruby core',
  },
];

export function getCrestButtonSpec(buttonId?: CrestButtonId | null): CrestButtonSpec {
  return CREST_BUTTON_OPTIONS.find((b) => b.id === buttonId) ?? CREST_BUTTON_OPTIONS[0];
}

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
    | 'ironclad'
    | 'emberfang-charcoal'
    | 'frostveil-glacial'
    | 'voltreaver-storm'
    | 'terrabane-monolith'
    | 'blightfang-venom'
    | 'dawnblade-radiant'
    | 'duskweaver-astral'
    | 'crimsonhorn-bloodiron'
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
  {
    id: 'ironclad-steel',
    label: 'IRONCLAD STEEL',
    description:
      'Dark forged steel plates, left-aligned warrior header, glowing sapphire orb & bottom stat crest',
    layout: 'classic',
    shapeVariant: 'ironclad',
    headerBg: 'linear-gradient(180deg, #1b222e 0%, #10141c 100%)',
    titleColor: '#f1f5f9',
    sublineColor: '#94a3b8',
    footerBg: 'linear-gradient(180deg, #1a202c 0%, #0f131b 100%)',
    footerBorder: '#475569',
    subtitleBg: '#0c1017',
    subtitleBorder: '#334155',
    subtitleTextColor: '#cbd5e1',
    crestClipPath: 'polygon(12% 0%, 88% 0%, 100% 50%, 50% 100%, 0% 50%)',
    tileButtonRadius: '6px',
    outerBorderRadius: '6px',
    innerBorderRadius: '4px',
    statWellStyle: 'flat',
    crestOuterHoverBg: 'linear-gradient(180deg, #e2e8f0 0%, #64748b 100%)',
    tileButtonHoverBg: 'linear-gradient(180deg, #334155 0%, #1e293b 100%)',
  },
  {
    id: 'emberfang-charcoal',
    label: 'EMBERFANG OBSIDIAN',
    description:
      'Charred ash-obsidian iron header & footer, glowing flame seal & sculpted gunmetal power badge',
    layout: 'classic',
    shapeVariant: 'emberfang-charcoal',
    headerBg: 'linear-gradient(180deg, #27221e 0%, #141210 100%)',
    titleColor: '#f5efe6',
    sublineColor: '#b5ada3',
    footerBg: 'linear-gradient(180deg, #24201c 0%, #131110 100%)',
    footerBorder: '#595048',
    subtitleBg: '#100e0c',
    subtitleBorder: '#3b342d',
    subtitleTextColor: '#d6cbc0',
    crestClipPath: 'polygon(12% 0%, 88% 0%, 100% 50%, 50% 100%, 0% 50%)',
    tileButtonRadius: '6px',
    outerBorderRadius: '6px',
    innerBorderRadius: '4px',
    statWellStyle: 'flat',
    crestOuterHoverBg: 'linear-gradient(180deg, #fdba74 0%, #9a3412 100%)',
    tileButtonHoverBg: 'linear-gradient(180deg, #3b332c 0%, #1f1a16 100%)',
  },
  {
    id: 'frostveil-glacial',
    label: 'FROSTVEIL GLACIAL',
    description:
      'Deep abyssal slate-cobalt header & footer, icy silver filigree & crystal-frost emblems',
    layout: 'classic',
    shapeVariant: 'frostveil-glacial',
    headerBg: 'linear-gradient(180deg, #1b2432 0%, #0e141e 100%)',
    titleColor: '#f0f7ff',
    sublineColor: '#93c5fd',
    footerBg: 'linear-gradient(180deg, #192230 0%, #0d121b 100%)',
    footerBorder: '#47617d',
    subtitleBg: '#0b1018',
    subtitleBorder: '#2c3f55',
    subtitleTextColor: '#cbd5e1',
    crestClipPath: 'polygon(12% 0%, 88% 0%, 100% 50%, 50% 100%, 0% 50%)',
    tileButtonRadius: '6px',
    outerBorderRadius: '8px',
    innerBorderRadius: '5px',
    statWellStyle: 'flat',
    crestOuterHoverBg: 'linear-gradient(180deg, #7dd3fc 0%, #0369a1 100%)',
    tileButtonHoverBg: 'linear-gradient(180deg, #27384d 0%, #141d29 100%)',
  },
  {
    id: 'voltreaver-storm',
    label: 'VOLTREAVER STORM',
    description:
      'Deep storm-indigo iron header & footer, electric sky filigree & tempest emblems',
    layout: 'classic',
    shapeVariant: 'voltreaver-storm',
    headerBg: 'linear-gradient(180deg, #1d2236 0%, #0e111d 100%)',
    titleColor: '#f0f6ff',
    sublineColor: '#7dd3fc',
    footerBg: 'linear-gradient(180deg, #1a1f31 0%, #0c0f1a 100%)',
    footerBorder: '#4b5f85',
    subtitleBg: '#0b0e18',
    subtitleBorder: '#2e3b57',
    subtitleTextColor: '#cbd5e1',
    crestClipPath: 'polygon(12% 0%, 88% 0%, 100% 50%, 50% 100%, 0% 50%)',
    tileButtonRadius: '6px',
    outerBorderRadius: '8px',
    innerBorderRadius: '5px',
    statWellStyle: 'flat',
    crestOuterHoverBg: 'linear-gradient(180deg, #7dd3fc 0%, #1d4ed8 100%)',
    tileButtonHoverBg: 'linear-gradient(180deg, #273352 0%, #13192b 100%)',
  },
  {
    id: 'terrabane-monolith',
    label: 'TERRABANE MONOLITH',
    description:
      'Obsidian-basalt stone header & footer with molten amber runes & granite trim',
    layout: 'classic',
    shapeVariant: 'terrabane-monolith',
    headerBg: 'linear-gradient(180deg, #2a241f 0%, #14110f 100%)',
    titleColor: '#fef3c7',
    sublineColor: '#fbbf24',
    footerBg: 'linear-gradient(180deg, #26201b 0%, #12100d 100%)',
    footerBorder: '#6e5c49',
    subtitleBg: '#100e0c',
    subtitleBorder: '#473b2f',
    subtitleTextColor: '#e7dcc8',
    crestClipPath: 'polygon(12% 0%, 88% 0%, 100% 50%, 50% 100%, 0% 50%)',
    tileButtonRadius: '6px',
    outerBorderRadius: '8px',
    innerBorderRadius: '5px',
    statWellStyle: 'flat',
    crestOuterHoverBg: 'linear-gradient(180deg, #fcd34d 0%, #b45309 100%)',
    tileButtonHoverBg: 'linear-gradient(180deg, #47392c 0%, #241c15 100%)',
  },
  {
    id: 'blightfang-venom',
    label: 'BLIGHTFANG VENOM',
    description:
      'Dark swamp-jade iron header & footer with acid-emerald venom accents',
    layout: 'classic',
    shapeVariant: 'blightfang-venom',
    headerBg: 'linear-gradient(180deg, #172820 0%, #0b1410 100%)',
    titleColor: '#ecfdf5',
    sublineColor: '#4ade80',
    footerBg: 'linear-gradient(180deg, #15241c 0%, #0a120e 100%)',
    footerBorder: '#3b634b',
    subtitleBg: '#09100c',
    subtitleBorder: '#264232',
    subtitleTextColor: '#bbf7d0',
    crestClipPath: 'polygon(12% 0%, 88% 0%, 100% 50%, 50% 100%, 0% 50%)',
    tileButtonRadius: '6px',
    outerBorderRadius: '8px',
    innerBorderRadius: '5px',
    statWellStyle: 'flat',
    crestOuterHoverBg: 'linear-gradient(180deg, #86efac 0%, #15803d 100%)',
    tileButtonHoverBg: 'linear-gradient(180deg, #1f3d2d 0%, #0f2118 100%)',
  },
  {
    id: 'dawnblade-radiant',
    label: 'DAWNBLADE RADIANT',
    description:
      'Ivory-bronze celestial header & footer with gilded solar filigree',
    layout: 'classic',
    shapeVariant: 'dawnblade-radiant',
    headerBg: 'linear-gradient(180deg, #2e291e 0%, #17140e 100%)',
    titleColor: '#fffbeb',
    sublineColor: '#fde047',
    footerBg: 'linear-gradient(180deg, #2b261b 0%, #15120c 100%)',
    footerBorder: '#8c774b',
    subtitleBg: '#12100a',
    subtitleBorder: '#5c4e30',
    subtitleTextColor: '#fef3c7',
    crestClipPath: 'polygon(12% 0%, 88% 0%, 100% 50%, 50% 100%, 0% 50%)',
    tileButtonRadius: '6px',
    outerBorderRadius: '8px',
    innerBorderRadius: '5px',
    statWellStyle: 'flat',
    crestOuterHoverBg: 'linear-gradient(180deg, #fef08a 0%, #ca8a04 100%)',
    tileButtonHoverBg: 'linear-gradient(180deg, #4d4229 0%, #262013 100%)',
  },
  {
    id: 'duskweaver-astral',
    label: 'DUSKWEAVER ASTRAL',
    description:
      'Midnight-amethyst void header & footer with cosmic violet starlight trim',
    layout: 'classic',
    shapeVariant: 'duskweaver-astral',
    headerBg: 'linear-gradient(180deg, #201a36 0%, #100c1d 100%)',
    titleColor: '#f5f3ff',
    sublineColor: '#c084fc',
    footerBg: 'linear-gradient(180deg, #1d1830 0%, #0e0b1a 100%)',
    footerBorder: '#5c4b8a',
    subtitleBg: '#0c0917',
    subtitleBorder: '#3b2e5e',
    subtitleTextColor: '#ddd6fe',
    crestClipPath: 'polygon(12% 0%, 88% 0%, 100% 50%, 50% 100%, 0% 50%)',
    tileButtonRadius: '6px',
    outerBorderRadius: '8px',
    innerBorderRadius: '5px',
    statWellStyle: 'flat',
    crestOuterHoverBg: 'linear-gradient(180deg, #e9d5ff 0%, #7e22ce 100%)',
    tileButtonHoverBg: 'linear-gradient(180deg, #322754 0%, #19132b 100%)',
  },
  {
    id: 'crimsonhorn-bloodiron',
    label: 'CRIMSONHORN BLOODIRON',
    description:
      'Scarlet-iron warlord header & footer with molten ruby forge filigree',
    layout: 'classic',
    shapeVariant: 'crimsonhorn-bloodiron',
    headerBg: 'linear-gradient(180deg, #2e171b 0%, #160a0c 100%)',
    titleColor: '#fef2f2',
    sublineColor: '#f87171',
    footerBg: 'linear-gradient(180deg, #291418 0%, #14090b 100%)',
    footerBorder: '#7d3b42',
    subtitleBg: '#12080a',
    subtitleBorder: '#522429',
    subtitleTextColor: '#fecaca',
    crestClipPath: 'polygon(12% 0%, 88% 0%, 100% 50%, 50% 100%, 0% 50%)',
    tileButtonRadius: '6px',
    outerBorderRadius: '8px',
    innerBorderRadius: '5px',
    statWellStyle: 'flat',
    crestOuterHoverBg: 'linear-gradient(180deg, #fca5a5 0%, #b91c1c 100%)',
    tileButtonHoverBg: 'linear-gradient(180deg, #4a2126 0%, #261013 100%)',
  },
];

export function getCardStyleSpec(styleId?: CardStyleId | null): CardStyleOption {
  return (
    CARD_STYLE_OPTIONS.find((s) => s.id === styleId) ??
    CARD_STYLE_OPTIONS.find((s) => s.id === 'classic')!
  );
}

export type PowerBadgeShapeVariant =
  | 'circle'
  | 'octagon'
  | 'cogwheel'
  | 'winged'
  | 'shield'
  | 'starburst'
  | 'diamond'
  | 'hex-crest'
  | 'frost-crown'
  | 'volt-capacitor'
  | 'volt-hex'
  | 'volt-gear'
  | 'volt-winged'
  | 'volt-aegis'
  | 'volt-maelstrom'
  | 'terra-boulder'
  | 'terra-hex'
  | 'terra-gear'
  | 'terra-winged'
  | 'terra-bulwark'
  | 'terra-caldera'
  | 'blight-vial'
  | 'blight-hex'
  | 'blight-gear'
  | 'blight-winged'
  | 'blight-shield'
  | 'blight-hydra'
  | 'dawn-sunorb'
  | 'dawn-hex'
  | 'dawn-gear'
  | 'dawn-winged'
  | 'dawn-aegis'
  | 'dawn-celestial'
  | 'dusk-eclipse'
  | 'dusk-hex'
  | 'dusk-gear'
  | 'dusk-winged'
  | 'dusk-shield'
  | 'dusk-astral'
  | 'crimson-ruby'
  | 'crimson-hex'
  | 'crimson-gear'
  | 'crimson-winged'
  | 'crimson-shield'
  | 'crimson-infernal';

export interface PowerStyleSpec {
  id: PowerStyleId;
  label: string;
  description: string;
  gradient: string;
  borderColor: string;
  shadow: string;
  labelColor: string;
  shapeVariant?: PowerBadgeShapeVariant;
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
    shapeVariant: 'circle',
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
    shapeVariant: 'circle',
  },
  {
    id: 'ironclad-sapphire',
    label: 'IRONCLAD SAPPHIRE',
    description: 'Steel-rimmed royal cobalt orb with bright silver-blue halo',
    gradient:
      'radial-gradient(circle at 35% 28%, #60a5fa 0%, #1d4ed8 38%, #1e3a8a 72%, #0a1438 100%)',
    borderColor: '#bfdbfe',
    shadow:
      '0 0 18px rgba(59, 130, 246, 0.92), 0 0 6px rgba(191, 219, 254, 0.8), inset 0 0 0 2px rgba(147, 197, 253, 0.55), inset 0 -6px 12px rgba(6, 12, 38, 0.92)',
    labelColor: '#eff6ff',
    shapeVariant: 'circle',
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
    shapeVariant: 'circle',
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
    shapeVariant: 'circle',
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
    shapeVariant: 'circle',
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
    shapeVariant: 'circle',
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
    shapeVariant: 'circle',
  },
  {
    id: 'ember-steel-disc',
    label: 'EMBER L1: STEEL DISC',
    description: 'Clean beveled charcoal-iron disc with brushed pewter rim',
    gradient: 'radial-gradient(circle at 35% 28%, #52555c 0%, #2b2d33 52%, #141519 100%)',
    borderColor: '#a8a29e',
    shadow:
      '0 4px 12px rgba(0, 0, 0, 0.88), inset 0 1px 3px rgba(255, 255, 255, 0.25), inset 0 -5px 9px rgba(0, 0, 0, 0.9)',
    labelColor: '#e7e5e4',
    shapeVariant: 'circle',
  },
  {
    id: 'ember-octagon',
    label: 'EMBER L2: OCTAGON SEAL',
    description: 'Chamfered eight-sided dark iron seal badge',
    gradient: 'linear-gradient(165deg, #52545c 0%, #2a2c32 54%, #15161a 100%)',
    borderColor: '#cbd5e1',
    shadow: '0 4px 14px rgba(0, 0, 0, 0.9)',
    labelColor: '#e7e5e4',
    shapeVariant: 'octagon',
  },
  {
    id: 'ember-cogwheel',
    label: 'EMBER L3: IRON COGWHEEL',
    description: 'Eight-tooth notched iron gear bezel framing dark forge core',
    gradient: 'radial-gradient(circle at 35% 30%, #4e5057 0%, #24262b 58%, #121317 100%)',
    borderColor: '#cbd5e1',
    shadow: '0 4px 14px rgba(0, 0, 0, 0.9)',
    labelColor: '#e7e5e4',
    shapeVariant: 'cogwheel',
  },
  {
    id: 'ember-winged-orb',
    label: 'EMBER L4: WINGED CREST',
    description: 'Sweeping demon steel wings cradling a gunmetal power medallion',
    gradient: 'radial-gradient(circle at 35% 30%, #4e5057 0%, #24262b 58%, #121317 100%)',
    borderColor: '#d6d3d1',
    shadow: '0 4px 14px rgba(0, 0, 0, 0.9)',
    labelColor: '#f5f5f4',
    shapeVariant: 'winged',
  },
  {
    id: 'ember-shield-seal',
    label: 'EMBER L5: HEATER SHIELD',
    description: 'Armored dark gunmetal heater shield badge',
    gradient: 'linear-gradient(165deg, #4b4e57 0%, #23252b 56%, #121318 100%)',
    borderColor: '#e2e8f0',
    shadow: '0 4px 14px rgba(0, 0, 0, 0.92)',
    labelColor: '#f5f5f4',
    shapeVariant: 'shield',
  },
  {
    id: 'ember-mythic-star',
    label: 'EMBER L6: MYTHIC STARBURST',
    description: 'Spiked 8-point bronze-steel sunburst medallion framing dark core',
    gradient: 'radial-gradient(circle at 35% 30%, #4b4744 0%, #22201e 60%, #121110 100%)',
    borderColor: '#d6c3b3',
    shadow: '0 4px 16px rgba(0, 0, 0, 0.94)',
    labelColor: '#fef3c7',
    shapeVariant: 'starburst',
  },
  {
    id: 'frost-l1-prism',
    label: 'FROST L1: ICE PRISM',
    description: 'Faceted silver-cobalt diamond prism power seal',
    gradient: 'linear-gradient(155deg, #38506e 0%, #1b283a 56%, #0c1420 100%)',
    borderColor: '#93c5fd',
    shadow: '0 4px 12px rgba(0, 0, 0, 0.9)',
    labelColor: '#e0f2fe',
    shapeVariant: 'diamond',
  },
  {
    id: 'frost-l2-hex-seal',
    label: 'FROST L2: HEXAGON SEAL',
    description: 'Double-beveled glacial steel hexagon rune badge',
    gradient: 'linear-gradient(165deg, #36506e 0%, #1a2738 56%, #0d1522 100%)',
    borderColor: '#bae6fd',
    shadow: '0 4px 14px rgba(0, 0, 0, 0.9)',
    labelColor: '#e0f2fe',
    shapeVariant: 'hex-crest',
  },
  {
    id: 'frost-l3-shard-gear',
    label: 'FROST L3: RUNE COGWHEEL',
    description: 'Notched glacial silver gear framing an abyssal frost core',
    gradient: 'radial-gradient(circle at 35% 30%, #3d5a7a 0%, #192738 58%, #0b131e 100%)',
    borderColor: '#bae6fd',
    shadow: '0 4px 14px rgba(0, 0, 0, 0.9)',
    labelColor: '#e0f2fe',
    shapeVariant: 'cogwheel',
  },
  {
    id: 'frost-l4-wing-crest',
    label: 'FROST L4: WINGED SEAL',
    description: 'Sweeping frosted steel wings cradling a cobalt medallion',
    gradient: 'radial-gradient(circle at 35% 30%, #3d5a7a 0%, #192738 58%, #0b131e 100%)',
    borderColor: '#e0f2fe',
    shadow: '0 4px 14px rgba(0, 0, 0, 0.9)',
    labelColor: '#f0f9ff',
    shapeVariant: 'winged',
  },
  {
    id: 'frost-l5-aegis-shield',
    label: 'FROST L5: AEGIS SHIELD',
    description: 'Armored silver-ice heater shield power seal',
    gradient: 'linear-gradient(165deg, #3a5473 0%, #182638 56%, #0c1420 100%)',
    borderColor: '#e0f2fe',
    shadow: '0 4px 14px rgba(0, 0, 0, 0.92)',
    labelColor: '#f0f9ff',
    shapeVariant: 'shield',
  },
  {
    id: 'frost-l6-sovereign',
    label: 'FROST L6: SOVEREIGN CROWN',
    description: 'Crowned 8-point arctic crystal starburst power seal',
    gradient: 'radial-gradient(circle at 35% 30%, #38bdf8 0%, #163252 55%, #091322 100%)',
    borderColor: '#e0f2fe',
    shadow: '0 4px 18px rgba(56, 189, 248, 0.48)',
    labelColor: '#f0f9ff',
    shapeVariant: 'frost-crown',
  },
  {
    id: 'volt-l1-capacitor',
    label: 'VOLT L1: STORM CAPACITOR',
    description: 'Storm-indigo iron disc rimmed with an electric sky-blue arc ring',
    gradient: 'radial-gradient(circle at 35% 28%, #38bdf8 0%, #1e3a5f 48%, #0c1526 100%)',
    borderColor: '#7dd3fc',
    shadow: '0 4px 14px rgba(56, 189, 248, 0.35)',
    labelColor: '#e0f2fe',
    shapeVariant: 'volt-capacitor',
  },
  {
    id: 'volt-l2-hex-coil',
    label: 'VOLT L2: SURGE HEX COIL',
    description: 'Chamfered tempest-steel hexagon framing an arc-charged core',
    gradient: 'linear-gradient(165deg, #3b5982 0%, #1a2842 54%, #0b1220 100%)',
    borderColor: '#bae6fd',
    shadow: '0 4px 14px rgba(56, 189, 248, 0.40)',
    labelColor: '#e0f2fe',
    shapeVariant: 'volt-hex',
  },
  {
    id: 'volt-l3-spark-gear',
    label: 'VOLT L3: TURBINE GEAR',
    description: 'Notched electric dynamo gear bezel around a storm-indigo node',
    gradient: 'radial-gradient(circle at 35% 30%, #3b5d8a 0%, #192842 58%, #0a111f 100%)',
    borderColor: '#7dd3fc',
    shadow: '0 4px 15px rgba(56, 189, 248, 0.44)',
    labelColor: '#e0f2fe',
    shapeVariant: 'volt-gear',
  },
  {
    id: 'volt-l4-wing-dynamo',
    label: 'VOLT L4: WINGED DYNAMO',
    description: 'Swept lightning-blade wings cradling a cobalt dynamo seal',
    gradient: 'radial-gradient(circle at 35% 30%, #3b5d8a 0%, #192842 58%, #0a111f 100%)',
    borderColor: '#e0f2fe',
    shadow: '0 4px 16px rgba(56, 189, 248, 0.48)',
    labelColor: '#f0f9ff',
    shapeVariant: 'volt-winged',
  },
  {
    id: 'volt-l5-storm-aegis',
    label: 'VOLT L5: STORM AEGIS',
    description: 'Armored electric-cobalt heater shield with gilded thunder trim',
    gradient: 'linear-gradient(165deg, #385885 0%, #17253e 56%, #0a101e 100%)',
    borderColor: '#bae6fd',
    shadow: '0 4px 16px rgba(56, 189, 248, 0.50)',
    labelColor: '#f0f9ff',
    shapeVariant: 'volt-aegis',
  },
  {
    id: 'volt-l6-maelstrom-seal',
    label: 'VOLT L6: MAELSTROM SEAL',
    description: 'Crowned 8-point lightning maelstrom starburst medallion',
    gradient: 'radial-gradient(circle at 35% 30%, #38bdf8 0%, #1a325c 52%, #091020 100%)',
    borderColor: '#f0f9ff',
    shadow: '0 4px 20px rgba(56, 189, 248, 0.60)',
    labelColor: '#ffffff',
    shapeVariant: 'volt-maelstrom',
  },
  // Terrabane Power Seals
  {
    id: 'terra-l1-boulder',
    label: 'TERRA L1: MAGMA BOULDER',
    description: 'Weathered granite orb veined with glowing molten amber cracks',
    gradient: 'radial-gradient(circle at 35% 28%, #f59e0b 0%, #574534 48%, #1c1610 100%)',
    borderColor: '#fbbf24',
    shadow: '0 4px 14px rgba(217, 119, 6, 0.40)',
    labelColor: '#fef3c7',
    shapeVariant: 'terra-boulder',
  },
  {
    id: 'terra-l2-hex-granite',
    label: 'TERRA L2: GRANITE HEXAGON',
    description: 'Beveled obsidian-granite hexagon framing an amber rune core',
    gradient: 'linear-gradient(165deg, #5c4c3d 0%, #2d251d 54%, #14100d 100%)',
    borderColor: '#fcd34d',
    shadow: '0 4px 14px rgba(217, 119, 6, 0.42)',
    labelColor: '#fef3c7',
    shapeVariant: 'terra-hex',
  },
  {
    id: 'terra-l3-rune-gear',
    label: 'TERRA L3: QUARRY COGWHEEL',
    description: 'Notched stone-iron gear ring framing a blazing forge center',
    gradient: 'radial-gradient(circle at 35% 30%, #d97706 0%, #3b3026 58%, #14100d 100%)',
    borderColor: '#fde68a',
    shadow: '0 4px 15px rgba(245, 158, 11, 0.45)',
    labelColor: '#fef3c7',
    shapeVariant: 'terra-gear',
  },
  {
    id: 'terra-l4-crag-wings',
    label: 'TERRA L4: CRAG WINGS',
    description: 'Jagged stone shoulder wings cradling an amber-cored bastion',
    gradient: 'radial-gradient(circle at 35% 30%, #f59e0b 0%, #3b3026 58%, #14100d 100%)',
    borderColor: '#fef08a',
    shadow: '0 4px 16px rgba(245, 158, 11, 0.48)',
    labelColor: '#fffbeb',
    shapeVariant: 'terra-winged',
  },
  {
    id: 'terra-l5-bulwark',
    label: 'TERRA L5: TITAN BULWARK',
    description: 'Heavy granite heater shield trimmed with glowing magma gold',
    gradient: 'linear-gradient(165deg, #544638 0%, #29221b 56%, #120e0b 100%)',
    borderColor: '#fde68a',
    shadow: '0 4px 16px rgba(234, 88, 12, 0.50)',
    labelColor: '#fffbeb',
    shapeVariant: 'terra-bulwark',
  },
  {
    id: 'terra-l6-caldera-star',
    label: 'TERRA L6: CALDERA STAR',
    description: 'Crowned 8-point volcanic obsidian starburst medallion',
    gradient: 'radial-gradient(circle at 35% 30%, #f59e0b 0%, #4d351c 52%, #170f08 100%)',
    borderColor: '#fffbeb',
    shadow: '0 4px 20px rgba(245, 158, 11, 0.58)',
    labelColor: '#ffffff',
    shapeVariant: 'terra-caldera',
  },
  // Blightfang Power Seals
  {
    id: 'blight-l1-vial',
    label: 'BLIGHT L1: TOXIN VIAL',
    description: 'Dark slate orb glowing with concentrated emerald venom',
    gradient: 'radial-gradient(circle at 35% 28%, #4ade80 0%, #165e36 48%, #072113 100%)',
    borderColor: '#4ade80',
    shadow: '0 4px 14px rgba(34, 197, 94, 0.40)',
    labelColor: '#dcfce7',
    shapeVariant: 'blight-vial',
  },
  {
    id: 'blight-l2-scale-hex',
    label: 'BLIGHT L2: SERPENT HEXAGON',
    description: 'Scaled emerald-bronze hexagon framing a toxic jade core',
    gradient: 'linear-gradient(165deg, #274f38 0%, #13291d 54%, #08120c 100%)',
    borderColor: '#86efac',
    shadow: '0 4px 14px rgba(34, 197, 94, 0.42)',
    labelColor: '#dcfce7',
    shapeVariant: 'blight-hex',
  },
  {
    id: 'blight-l3-thorn-gear',
    label: 'BLIGHT L3: THORN GEAR',
    description: 'Barbed serpent gear bezel around a luminous venom core',
    gradient: 'radial-gradient(circle at 35% 30%, #22c55e 0%, #173624 58%, #08140d 100%)',
    borderColor: '#bbf7d0',
    shadow: '0 4px 15px rgba(34, 197, 94, 0.46)',
    labelColor: '#dcfce7',
    shapeVariant: 'blight-gear',
  },
  {
    id: 'blight-l4-viper-wings',
    label: 'BLIGHT L4: VIPER WINGS',
    description: 'Curved emerald dagger-wings cradling a dark serpent medallion',
    gradient: 'radial-gradient(circle at 35% 30%, #22c55e 0%, #173624 58%, #08140d 100%)',
    borderColor: '#dcfce7',
    shadow: '0 4px 16px rgba(16, 185, 129, 0.50)',
    labelColor: '#ecfdf5',
    shapeVariant: 'blight-winged',
  },
  {
    id: 'blight-l5-toxin-shield',
    label: 'BLIGHT L5: PLAGUE SHIELD',
    description: 'Armored serpent-scale heater shield with acid-green trim',
    gradient: 'linear-gradient(165deg, #254d36 0%, #12261a 56%, #07120c 100%)',
    borderColor: '#86efac',
    shadow: '0 4px 16px rgba(16, 185, 129, 0.52)',
    labelColor: '#ecfdf5',
    shapeVariant: 'blight-shield',
  },
  {
    id: 'blight-l6-hydra-seal',
    label: 'BLIGHT L6: HYDRA SEAL',
    description: 'Crowned 8-point hydra venom starburst medallion',
    gradient: 'radial-gradient(circle at 35% 30%, #4ade80 0%, #144a2a 52%, #06170d 100%)',
    borderColor: '#ecfdf5',
    shadow: '0 4px 20px rgba(34, 197, 94, 0.60)',
    labelColor: '#ffffff',
    shapeVariant: 'blight-hydra',
  },
  // Dawnblade Power Seals
  {
    id: 'dawn-l1-sunorb',
    label: 'DAWN L1: SOLAR ORB',
    description: 'Burnished ivory-gold orb radiating warm celestial dawn light',
    gradient: 'radial-gradient(circle at 35% 28%, #fef08a 0%, #ca8a04 48%, #422b04 100%)',
    borderColor: '#fde047',
    shadow: '0 4px 14px rgba(250, 204, 21, 0.42)',
    labelColor: '#fef9c3',
    shapeVariant: 'dawn-sunorb',
  },
  {
    id: 'dawn-l2-prism-hex',
    label: 'DAWN L2: SUN PRISM HEX',
    description: 'Gilded ivory hexagon framing a radiant sunfire crystal',
    gradient: 'linear-gradient(165deg, #7a632b 0%, #3d3115 54%, #1a1408 100%)',
    borderColor: '#fef08a',
    shadow: '0 4px 14px rgba(250, 204, 21, 0.44)',
    labelColor: '#fef9c3',
    shapeVariant: 'dawn-hex',
  },
  {
    id: 'dawn-l3-halo-gear',
    label: 'DAWN L3: HALO COG SEAL',
    description: 'Sunburst gilded gear bezel framing a luminous dawn center',
    gradient: 'radial-gradient(circle at 35% 30%, #facc15 0%, #52411b 58%, #1c1608 100%)',
    borderColor: '#fef9c3',
    shadow: '0 4px 15px rgba(251, 191, 36, 0.48)',
    labelColor: '#fffbeb',
    shapeVariant: 'dawn-gear',
  },
  {
    id: 'dawn-l4-seraph-wings',
    label: 'DAWN L4: SERAPH WINGS',
    description: 'Feathered golden seraph wings cradling a solar medallion',
    gradient: 'radial-gradient(circle at 35% 30%, #facc15 0%, #52411b 58%, #1c1608 100%)',
    borderColor: '#fefce8',
    shadow: '0 4px 16px rgba(251, 191, 36, 0.52)',
    labelColor: '#ffffff',
    shapeVariant: 'dawn-winged',
  },
  {
    id: 'dawn-l5-holy-aegis',
    label: 'DAWN L5: TEMPLAR AEGIS',
    description: 'Sacred ivory-and-gold heater shield with radiant sun trim',
    gradient: 'linear-gradient(165deg, #75602c 0%, #382d14 56%, #171207 100%)',
    borderColor: '#fef08a',
    shadow: '0 4px 16px rgba(245, 158, 11, 0.54)',
    labelColor: '#ffffff',
    shapeVariant: 'dawn-aegis',
  },
  {
    id: 'dawn-l6-celestial-star',
    label: 'DAWN L6: CELESTIAL STAR',
    description: 'Blazing 8-point seraphic starburst crown power seal',
    gradient: 'radial-gradient(circle at 35% 30%, #fef08a 0%, #8a6412 52%, #291c04 100%)',
    borderColor: '#ffffff',
    shadow: '0 4px 20px rgba(250, 204, 21, 0.62)',
    labelColor: '#ffffff',
    shapeVariant: 'dawn-celestial',
  },
  // Duskweaver Power Seals
  {
    id: 'dusk-l1-eclipse',
    label: 'DUSK L1: ECLIPSE ORB',
    description: 'Midnight-indigo orb rimmed with glowing violet starlight',
    gradient: 'radial-gradient(circle at 35% 28%, #c084fc 0%, #3b2166 48%, #120824 100%)',
    borderColor: '#c084fc',
    shadow: '0 4px 14px rgba(168, 85, 247, 0.42)',
    labelColor: '#f3e8ff',
    shapeVariant: 'dusk-eclipse',
  },
  {
    id: 'dusk-l2-astral-hex',
    label: 'DUSK L2: ASTRAL HEX',
    description: 'Obsidian-silver hexagon etched with cosmic amethyst runes',
    gradient: 'linear-gradient(165deg, #3c2e66 0%, #1e1636 54%, #0c0917 100%)',
    borderColor: '#ddd6fe',
    shadow: '0 4px 14px rgba(168, 85, 247, 0.46)',
    labelColor: '#f3e8ff',
    shapeVariant: 'dusk-hex',
  },
  {
    id: 'dusk-l3-astrolabe',
    label: 'DUSK L3: ASTROLABE GEAR',
    description: 'Orbital star-ring cog bezel framing a void singularity core',
    gradient: 'radial-gradient(circle at 35% 30%, #a855f7 0%, #2a1d4d 58%, #0f0a1f 100%)',
    borderColor: '#e9d5ff',
    shadow: '0 4px 15px rgba(168, 85, 247, 0.50)',
    labelColor: '#faf5ff',
    shapeVariant: 'dusk-gear',
  },
  {
    id: 'dusk-l4-void-wings',
    label: 'DUSK L4: VOID WINGS',
    description: 'Crescent silver-violet wings cradling an astral void orb',
    gradient: 'radial-gradient(circle at 35% 30%, #a855f7 0%, #2a1d4d 58%, #0f0a1f 100%)',
    borderColor: '#f3e8ff',
    shadow: '0 4px 16px rgba(168, 85, 247, 0.54)',
    labelColor: '#ffffff',
    shapeVariant: 'dusk-winged',
  },
  {
    id: 'dusk-l5-rift-shield',
    label: 'DUSK L5: RIFT SHIELD',
    description: 'Cosmic obsidian heater shield inlaid with amethyst trim',
    gradient: 'linear-gradient(165deg, #3a2b63 0%, #1b1333 56%, #0b0817 100%)',
    borderColor: '#ddd6fe',
    shadow: '0 4px 16px rgba(192, 132, 252, 0.55)',
    labelColor: '#ffffff',
    shapeVariant: 'dusk-shield',
  },
  {
    id: 'dusk-l6-astral-star',
    label: 'DUSK L6: ASTRAL STAR',
    description: 'Crowned 8-point void-eclipse starburst medallion',
    gradient: 'radial-gradient(circle at 35% 30%, #c084fc 0%, #3b1c6e 52%, #110624 100%)',
    borderColor: '#ffffff',
    shadow: '0 4px 20px rgba(168, 85, 247, 0.65)',
    labelColor: '#ffffff',
    shapeVariant: 'dusk-astral',
  },
  // Crimsonhorn Power Seals
  {
    id: 'crimson-l1-ruby',
    label: 'CRIMSON L1: BLOOD RUBY',
    description: 'Forged dark-iron orb pulsing with molten scarlet hellfire',
    gradient: 'radial-gradient(circle at 35% 28%, #f87171 0%, #7f1d1d 48%, #260707 100%)',
    borderColor: '#f87171',
    shadow: '0 4px 14px rgba(220, 38, 38, 0.44)',
    labelColor: '#fee2e2',
    shapeVariant: 'crimson-ruby',
  },
  {
    id: 'crimson-l2-forged-hex',
    label: 'CRIMSON L2: WAR HEXAGON',
    description: 'Spiked scarlet-iron hexagon framing a burning ruby core',
    gradient: 'linear-gradient(165deg, #63282c 0%, #301215 54%, #140708 100%)',
    borderColor: '#fca5a5',
    shadow: '0 4px 14px rgba(220, 38, 38, 0.46)',
    labelColor: '#fee2e2',
    shapeVariant: 'crimson-hex',
  },
  {
    id: 'crimson-l3-war-gear',
    label: 'CRIMSON L3: HELLFORGE GEAR',
    description: 'Toothed war-iron gear ring framing a blazing blood core',
    gradient: 'radial-gradient(circle at 35% 30%, #ef4444 0%, #47191d 58%, #170709 100%)',
    borderColor: '#fecaca',
    shadow: '0 4px 15px rgba(239, 68, 68, 0.50)',
    labelColor: '#fef2f2',
    shapeVariant: 'crimson-gear',
  },
  {
    id: 'crimson-l4-blood-wings',
    label: 'CRIMSON L4: BLOOD WINGS',
    description: 'Jagged demon-iron wings cradling a crimson vanguard crest',
    gradient: 'radial-gradient(circle at 35% 30%, #ef4444 0%, #47191d 58%, #170709 100%)',
    borderColor: '#fee2e2',
    shadow: '0 4px 16px rgba(239, 68, 68, 0.54)',
    labelColor: '#ffffff',
    shapeVariant: 'crimson-winged',
  },
  {
    id: 'crimson-l5-iron-aegis',
    label: 'CRIMSON L5: BLOOD AEGIS',
    description: 'Heavy scarlet-steel heater shield trimmed in molten ember',
    gradient: 'linear-gradient(165deg, #612529 0%, #2e1113 56%, #120607 100%)',
    borderColor: '#fca5a5',
    shadow: '0 4px 16px rgba(220, 38, 38, 0.56)',
    labelColor: '#ffffff',
    shapeVariant: 'crimson-shield',
  },
  {
    id: 'crimson-l6-infernal-star',
    label: 'CRIMSON L6: INFERNAL STAR',
    description: 'Crowned 8-point crimson demon starburst medallion',
    gradient: 'radial-gradient(circle at 35% 30%, #f87171 0%, #6b151a 52%, #1f0507 100%)',
    borderColor: '#ffffff',
    shadow: '0 4px 20px rgba(239, 68, 68, 0.65)',
    labelColor: '#ffffff',
    shapeVariant: 'crimson-infernal',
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
    id: 'warrior-helm',
    label: 'WARRIOR HELM MEDALLION',
    description: 'Circular dark medallion stamped with a horned steel warrior helm',
    borderRadius: '9999px',
  },
  {
    id: 'ember-medallion',
    label: 'EMBER IRON MEDALLION',
    description: 'Recessed dark obsidian-iron ring with warm bronze bezel around element icon',
    borderRadius: '9999px',
  },
  {
    id: 'frost-crystal',
    label: 'FROST CRYSTAL MEDALLION',
    description: 'Faceted silver-cobalt octagonal crystal ring framing elemental sigils',
    borderRadius: '9999px',
  },
  {
    id: 'storm-coil',
    label: 'STORM COIL MEDALLION',
    description: 'Storm-indigo arc-coil ring charged with electric cobalt & gold highlights',
    borderRadius: '9999px',
  },
  {
    id: 'earth-monolith',
    label: 'EARTH MONOLITH MEDALLION',
    description: 'Beveled obsidian-granite stone octagon veined with glowing amber magma',
    borderRadius: '9999px',
  },
  {
    id: 'venom-chalice',
    label: 'VENOM SERPENT MEDALLION',
    description: 'Dark jade-bronze serpent ring charged with luminous emerald toxin',
    borderRadius: '9999px',
  },
  {
    id: 'solar-halo',
    label: 'SOLAR HALO MEDALLION',
    description: 'Gilded celestial ivory-gold ring radiating sacred solar light',
    borderRadius: '9999px',
  },
  {
    id: 'void-astrolabe',
    label: 'VOID ASTROLABE MEDALLION',
    description: 'Midnight-silver orbital ring infused with amethyst astral starlight',
    borderRadius: '9999px',
  },
  {
    id: 'blood-signet',
    label: 'BLOOD IRON MEDALLION',
    description: 'Forged crimson-steel war signet glowing with molten ruby fire',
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
  'WARRIOR',
  'FROST KNIGHT',
  'STORM KNIGHT',
  'STONE WARDEN',
  'VENOM REAPER',
  'SOLAR PALADIN',
  'VOID WARLOCK',
  'BLOOD VANGUARD',
  'FIRE',
  'DEMON / FIEND',
  'DEMON KNIGHT',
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

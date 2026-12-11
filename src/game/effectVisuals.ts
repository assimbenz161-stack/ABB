import type {
  CardData,
  CardWheelSlot,
  EffectArtByMode,
  EffectModeId,
  VisualArtId,
  WheelEffectId,
} from '../types/game';

/** Aura painted over a card that wears one of the visual artworks. */
export interface VisualArtAura {
  /** The exact artwork gradient selected in Cards Libraries → Effect Triggers. */
  art: string;
  /** Colour of the outer ring around the card. */
  ring: string;
  /** Outer glow, as a box-shadow shorthand. */
  glow: string;
  /** Screen-blended wash painted inside the card frame. */
  wash: string;
}

/** One swatch in Effect Triggers step 3: its thumbnail gradient plus the aura it paints. */
export interface VisualArtOption {
  id: VisualArtId;
  label: string;
  /** Thumbnail gradient drawn on the swatch button. */
  gradient: string;
  /**
   * Aura painted over the card preview — absent for the bare "none" swatch.
   * `art` is filled from this option's own gradient when the aura is read.
   */
  aura?: Omit<VisualArtAura, 'art'>;
}

export interface WheelEffectMeta {
  id: WheelEffectId;
  label: string;
  modeTitle: string;
  shortDetail: string;
  bannerText: string;
  color: string;
  secondary: string;
  glow: string;
  aura: VisualArtAura;
}

export const DEFAULT_SLOT_DURATION_MS = 1500;
export const MIN_SLOT_DURATION_MS = 500;
export const MAX_SLOT_DURATION_MS = 3000;

export const WHEEL_EFFECT_META: Record<WheelEffectId, WheelEffectMeta> = {
  strike: {
    id: 'strike',
    label: 'STRIKE MODE',
    modeTitle: 'STRIKE MODE',
    shortDetail: 'Default Attack',
    bannerText: 'STRIKE ATTACK',
    color: '#d97706',
    secondary: '#fbbf24',
    glow: 'rgba(251, 191, 36, 0.92)',
    aura: {
      art: 'linear-gradient(152deg, #ffd8a8 0%, #f0663a 36%, #8a1c12 70%, #2b0d0a 100%)',
      ring: 'rgba(251,191,36,0.9)',
      glow: '0 0 26px rgba(251,191,36,0.88), 0 0 60px rgba(217,119,6,0.5)',
      wash: 'radial-gradient(ellipse at 50% 114%, rgba(251,191,36,0.58) 0%, rgba(245,158,11,0.22) 48%, rgba(245,158,11,0) 76%)',
    },
  },
  draw: {
    id: 'draw',
    label: 'DRAW CARDS',
    modeTitle: 'DRAW CARDS MODE',
    shortDetail: '3 Cards',
    bannerText: '+3 CARDS',
    color: '#d97706',
    secondary: '#fde68a',
    glow: 'rgba(251, 191, 36, 0.95)',
    aura: {
      art: 'radial-gradient(circle at 50% 50%, rgba(253,230,138,0.85) 0%, rgba(56,189,248,0.35) 58%, rgba(12,10,18,0) 100%)',
      ring: 'rgba(253,224,71,0.94)',
      glow: '0 0 28px rgba(253,224,71,0.95), 0 0 68px rgba(56,189,248,0.55)',
      wash: 'radial-gradient(ellipse at 50% 114%, rgba(253,224,71,0.62) 0%, rgba(56,189,248,0.25) 50%, rgba(56,189,248,0) 78%)',
    },
  },
  heal: {
    id: 'heal',
    label: 'HEAL UNIT',
    modeTitle: 'HEAL UNIT MODE',
    shortDetail: '+200 HP',
    bannerText: '+200 HEAL',
    color: '#16a34a',
    secondary: '#86efac',
    glow: 'rgba(34, 197, 94, 0.95)',
    aura: {
      art: 'radial-gradient(ellipse at 50% 24%, #dcfce7 0%, #4ade80 34%, #15803d 70%, #052e16 100%)',
      ring: 'rgba(74,222,128,0.92)',
      glow: '0 0 28px rgba(34,197,94,0.95), 0 0 66px rgba(16,185,129,0.55)',
      wash: 'radial-gradient(ellipse at 50% 116%, rgba(74,222,128,0.62) 0%, rgba(34,197,94,0.25) 48%, rgba(34,197,94,0) 76%)',
    },
  },
  shield: {
    id: 'shield',
    label: 'GAIN SHIELD',
    modeTitle: 'GAIN SHIELD MODE',
    shortDetail: '+180 Shield',
    bannerText: '+180 SHIELD',
    color: '#2563eb',
    secondary: '#93c5fd',
    glow: 'rgba(59, 130, 246, 0.95)',
    aura: {
      art: 'linear-gradient(180deg, #0b1b2b 0%, #1d4ed8 60%, #e0f2fe 100%)',
      ring: 'rgba(147,197,253,0.92)',
      glow: '0 0 28px rgba(59,130,246,0.95), 0 0 66px rgba(125,211,252,0.55)',
      wash: 'radial-gradient(ellipse at 50% 118%, rgba(191,219,254,0.68) 0%, rgba(59,130,246,0.28) 46%, rgba(59,130,246,0) 78%)',
    },
  },
  burn: {
    id: 'burn',
    label: 'BURN TARGET',
    modeTitle: 'BURN TARGET MODE',
    shortDetail: '+45 Burn',
    bannerText: 'BURN +45',
    color: '#ea580c',
    secondary: '#fdba74',
    glow: 'rgba(249, 115, 22, 0.95)',
    aura: {
      art: 'linear-gradient(152deg, #fef08a 0%, #f97316 40%, #991b1b 75%, #240906 100%)',
      ring: 'rgba(251,146,60,0.94)',
      glow: '0 0 28px rgba(249,115,22,0.96), 0 0 66px rgba(220,38,38,0.58)',
      wash: 'radial-gradient(ellipse at 50% 116%, rgba(251,146,60,0.65) 0%, rgba(239,68,68,0.28) 48%, rgba(239,68,68,0) 76%)',
    },
  },
  curse: {
    id: 'curse',
    label: 'CURSE ENEMY',
    modeTitle: 'CURSE ENEMY MODE',
    shortDetail: 'Hex -25% ATK',
    bannerText: 'HEX -25% ATK',
    color: '#9333ea',
    secondary: '#e9d5ff',
    glow: 'rgba(192, 132, 252, 0.96)',
    aura: {
      art: 'radial-gradient(ellipse at 50% 16%, #d8b4fe 0%, #a855f7 34%, #581c87 70%, #1b0b28 100%)',
      ring: 'rgba(192,132,252,0.94)',
      glow: '0 0 28px rgba(168,85,247,0.95), 0 0 66px rgba(134,239,172,0.45)',
      wash: 'radial-gradient(ellipse at 50% 116%, rgba(168,85,247,0.62) 0%, rgba(134,239,172,0.26) 46%, rgba(134,239,172,0) 76%)',
    },
  },
  overcharge: {
    id: 'overcharge',
    label: 'OVERCHARGE',
    modeTitle: 'OVERCHARGE MODE',
    shortDetail: '+35% ATK Surge',
    bannerText: 'OVERCHARGE!',
    color: '#0891b2',
    secondary: '#a5f3fc',
    glow: 'rgba(34, 211, 238, 0.96)',
    aura: {
      art: 'radial-gradient(circle at 50% 22%, #ecfeff 0%, #22d3ee 28%, #0284c7 66%, #082f49 100%)',
      ring: 'rgba(103,232,249,0.95)',
      glow: '0 0 28px rgba(34,211,238,0.96), 0 0 68px rgba(14,165,233,0.58)',
      wash: 'radial-gradient(ellipse at 50% 112%, rgba(103,232,249,0.64) 0%, rgba(14,165,233,0.28) 48%, rgba(14,165,233,0) 76%)',
    },
  },
};

/** The 6 effects shown in Column 3 (Effect Gallery) in 2x3 order matching the screenshots. */
export const EFFECT_GALLERY_IDS: WheelEffectId[] = [
  'draw',
  'heal',
  'shield',
  'burn',
  'curse',
  'overcharge',
];

export const EFFECT_GALLERY_ITEMS: WheelEffectMeta[] = EFFECT_GALLERY_IDS.map(
  (id) => WHEEL_EFFECT_META[id]
);

/** Clamp a slot trigger duration in ms into the 0.5s – 3.0s forge slider window. */
export function clampSlotDurationMs(ms: number | null | undefined): number {
  if (typeof ms !== 'number' || !Number.isFinite(ms)) return DEFAULT_SLOT_DURATION_MS;
  return Math.max(MIN_SLOT_DURATION_MS, Math.min(MAX_SLOT_DURATION_MS, Math.round(ms)));
}

/** Map legacy EffectModeId to the new WheelEffectId. */
export function modeIdToWheelEffect(mode: EffectModeId | null | undefined): WheelEffectId {
  switch (mode) {
    case 'heal':
      return 'heal';
    case 'shield':
      return 'shield';
    case 'lightning':
      return 'overcharge';
    case 'curse':
      return 'curse';
    case 'strike':
    default:
      return 'strike';
  }
}

/** Map WheelEffectId back to legacy EffectModeId for attackVisuals/tests. */
export function wheelEffectToModeId(effectId: WheelEffectId | null | undefined): EffectModeId {
  switch (effectId) {
    case 'heal':
      return 'heal';
    case 'shield':
      return 'shield';
    case 'curse':
      return 'curse';
    case 'overcharge':
    case 'draw':
      return 'lightning';
    case 'burn':
    case 'strike':
    default:
      return 'strike';
  }
}

/** Build the default 5 wheel slots for a card (Slot 1 = Strike enabled, Slots 2..5 empty or migrated). */
export function getCardWheelSlots(
  card?: Pick<
    CardData,
    'effectSlots' | 'effectTrigger' | 'attackMode' | 'drawOnSummon'
  > | null
): CardWheelSlot[] {
  if (card?.effectSlots && Array.isArray(card.effectSlots) && card.effectSlots.length === 5) {
    return card.effectSlots.map((slot, idx) => {
      const slotNumber = (idx + 1) as 1 | 2 | 3 | 4 | 5;
      if (slotNumber === 1) {
        return {
          slotNumber: 1,
          effectId: 'strike',
          enabled: typeof slot?.enabled === 'boolean' ? slot.enabled : true,
          durationMs: clampSlotDurationMs(slot?.durationMs),
        };
      }
      const effectId =
        slot?.effectId && slot.effectId in WHEEL_EFFECT_META ? slot.effectId : null;
      return {
        slotNumber,
        effectId,
        enabled: effectId !== null && slot?.enabled !== false,
        durationMs: clampSlotDurationMs(slot?.durationMs),
      };
    });
  }

  const base: CardWheelSlot[] = [
    { slotNumber: 1, effectId: 'strike', enabled: true, durationMs: DEFAULT_SLOT_DURATION_MS },
    { slotNumber: 2, effectId: null, enabled: false, durationMs: DEFAULT_SLOT_DURATION_MS },
    { slotNumber: 3, effectId: null, enabled: false, durationMs: DEFAULT_SLOT_DURATION_MS },
    { slotNumber: 4, effectId: null, enabled: false, durationMs: DEFAULT_SLOT_DURATION_MS },
    { slotNumber: 5, effectId: null, enabled: false, durationMs: DEFAULT_SLOT_DURATION_MS },
  ];

  // If a card had a legacy non-strike Effect Trigger saved, preserve it into Slot 2 automatically.
  const legacyMode = card?.effectTrigger?.mode ?? card?.attackMode;
  if (legacyMode && legacyMode !== 'strike') {
    base[1] = {
      slotNumber: 2,
      effectId: modeIdToWheelEffect(legacyMode),
      enabled: true,
      durationMs: clampSlotDurationMs(card?.effectTrigger?.durationMs),
    };
  }

  return base;
}

export function isWheelSlotActive(slot: CardWheelSlot | undefined | null): boolean {
  return Boolean(slot && slot.enabled && slot.effectId !== null);
}

/**
 * Step to the next active (non-empty & enabled) slot in the 5-slot wheel,
 * skipping empty or disabled slots cleanly.
 */
export function stepNonEmptyWheelSlot(
  slots: CardWheelSlot[],
  currentIndex: number,
  dir: 1 | -1
): number {
  const count = slots.length || 5;
  for (let step = 1; step <= count; step++) {
    const candidate = (((currentIndex + dir * step) % count) + count) % count;
    if (isWheelSlotActive(slots[candidate])) {
      return candidate;
    }
  }
  return ((currentIndex % count) + count) % count;
}

export function findFirstActiveWheelSlot(slots: CardWheelSlot[]): number {
  const idx = slots.findIndex((s) => isWheelSlotActive(s));
  return idx >= 0 ? idx : 0;
}

export function auraForWheelEffect(effectId: WheelEffectId | null | undefined): VisualArtAura | null {
  if (!effectId) return null;
  return WHEEL_EFFECT_META[effectId]?.aura ?? null;
}

/** The five legacy effect modes, in scroll-wheel order. */
export const EFFECT_MODE_IDS: EffectModeId[] = ['strike', 'heal', 'shield', 'lightning', 'curse'];

export const NO_VISUAL_ART: VisualArtOption = {
  id: 'none',
  label: 'NO VISUAL ARTWORK',
  gradient: 'linear-gradient(160deg, #17130f 0%, #0d0b09 100%)',
};

/** Step 3 — every effect mode brings its own artwork set to the forge. */
export const VISUAL_ART_OPTIONS_BY_MODE: Record<EffectModeId, VisualArtOption[]> = {
  strike: [
    NO_VISUAL_ART,
    {
      id: 'ember-strike',
      label: 'EMBER SLASH',
      gradient:
        'radial-gradient(circle at 50% 76%, rgba(255,244,214,0.95) 0%, rgba(255,244,214,0) 36%),' +
        ' linear-gradient(152deg, #ffd8a8 0%, #f0663a 36%, #8a1c12 70%, #2b0d0a 100%)',
      aura: {
        ring: 'rgba(251,113,133,0.9)',
        glow: '0 0 26px rgba(251,113,133,0.95), 0 0 66px rgba(244,63,94,0.55)',
        wash:
          'radial-gradient(ellipse at 50% 116%, rgba(251,113,133,0.62) 0%, rgba(244,63,94,0.24) 46%, rgba(244,63,94,0) 74%)',
      },
    },
  ],
  heal: [
    NO_VISUAL_ART,
    {
      id: 'life-fountain',
      label: 'LIFE FOUNTAIN',
      gradient:
        'radial-gradient(circle at 50% 78%, rgba(224,247,255,0.92) 0%, rgba(224,247,255,0) 36%),' +
        ' radial-gradient(ellipse at 50% 16%, #e0f7ff 0%, #7dd3fc 20%, #0ea5e9 50%, #075985 76%, #0c1e33 100%)',
      aura: {
        ring: 'rgba(125,211,252,0.85)',
        glow: '0 0 26px rgba(56,189,248,0.95), 0 0 66px rgba(14,165,233,0.55)',
        wash:
          'radial-gradient(ellipse at 50% 116%, rgba(34,211,238,0.62) 0%, rgba(56,189,248,0.24) 46%, rgba(56,189,248,0) 74%)',
      },
    },
  ],
  shield: [
    NO_VISUAL_ART,
    {
      id: 'aegis-dome',
      label: 'AEGIS DOME',
      gradient:
        'radial-gradient(ellipse at 50% 106%, rgba(255,255,255,0.95) 0%, rgba(186,230,253,0.8) 32%, rgba(56,189,248,0.32) 62%, rgba(12,30,51,0) 86%),' +
        ' linear-gradient(180deg, #0b1b2b 0%, #0e7490 62%, #e0f2fe 100%)',
      aura: {
        ring: 'rgba(186,230,253,0.9)',
        glow: '0 0 26px rgba(125,211,252,0.95), 0 0 66px rgba(56,189,248,0.5)',
        wash:
          'radial-gradient(ellipse at 50% 118%, rgba(224,242,254,0.7) 0%, rgba(125,211,252,0.3) 44%, rgba(125,211,252,0) 78%)',
      },
    },
  ],
  lightning: [
    NO_VISUAL_ART,
    {
      id: 'storm-bolt',
      label: 'STORM BOLT',
      gradient:
        'radial-gradient(circle at 50% 22%, #fffbe6 0%, #fde047 26%, #a855f7 64%, #2e1065 100%)',
      aura: {
        ring: 'rgba(253,224,71,0.9)',
        glow: '0 0 26px rgba(253,224,71,0.95), 0 0 66px rgba(168,85,247,0.55)',
        wash:
          'radial-gradient(ellipse at 50% 112%, rgba(253,224,71,0.6) 0%, rgba(168,85,247,0.28) 48%, rgba(168,85,247,0) 76%)',
      },
    },
  ],
  curse: [
    NO_VISUAL_ART,
    {
      id: 'hex-bloom',
      label: 'HEX BLOOM',
      gradient:
        'radial-gradient(circle at 50% 80%, rgba(187,247,208,0.9) 0%, rgba(187,247,208,0) 36%),' +
        ' radial-gradient(ellipse at 50% 16%, #d8b4fe 0%, #a855f7 34%, #581c87 70%, #1b0b28 100%)',
      aura: {
        ring: 'rgba(192,132,252,0.9)',
        glow: '0 0 26px rgba(168,85,247,0.95), 0 0 66px rgba(134,239,172,0.45)',
        wash:
          'radial-gradient(ellipse at 50% 116%, rgba(168,85,247,0.6) 0%, rgba(134,239,172,0.26) 46%, rgba(134,239,172,0) 76%)',
      },
    },
  ],
};

/** Every visual aura artwork option available across all abilities in Art & Arena Forge. */
export const ALL_VISUAL_ART_OPTIONS: VisualArtOption[] = [
  NO_VISUAL_ART,
  VISUAL_ART_OPTIONS_BY_MODE.strike[1],
  VISUAL_ART_OPTIONS_BY_MODE.heal[1],
  VISUAL_ART_OPTIONS_BY_MODE.shield[1],
  VISUAL_ART_OPTIONS_BY_MODE.lightning[1],
  VISUAL_ART_OPTIONS_BY_MODE.curse[1],
];

export function visualArtOptionById(artId: VisualArtId | null | undefined): VisualArtOption | null {
  if (!artId) return null;
  return ALL_VISUAL_ART_OPTIONS.find((opt) => opt.id === artId) ?? null;
}

export function visualAuraForId(artId: VisualArtId | null | undefined): VisualArtAura | null {
  if (!artId || artId === 'none') return null;
  const option = visualArtOptionById(artId);
  if (!option?.aura) return null;
  return { ...option.aura, art: option.gradient };
}

/** Swatches offered in step 3 — the set depends on the mode picked in step 2. */
export function visualArtOptionsFor(mode: EffectModeId | null): VisualArtOption[] {
  return mode ? VISUAL_ART_OPTIONS_BY_MODE[mode] : [];
}

/** A stored or freshly picked artwork only counts if the current mode owns it. */
export function isVisualArtForMode(mode: EffectModeId | null, art: VisualArtId): boolean {
  if (art === 'none') return true;
  return visualArtOptionsFor(mode).some((option) => option.id === art);
}

/** Keep only artwork entries whose own mode really owns them (old or hand-edited saves). */
export function sanitizeArtByMode(raw: EffectArtByMode | undefined): EffectArtByMode {
  const clean: EffectArtByMode = {};
  if (!raw) return clean;
  for (const mode of EFFECT_MODE_IDS) {
    const art = raw[mode];
    if (art && isVisualArtForMode(mode, art)) clean[mode] = art;
  }
  return clean;
}

/**
 * Aura the card should wear for one effect mode.
 * The card only shows art the player saved with APPLY EFFECT TO CARD, so a bare
 * card stays bare until the forge writes a recipe or a per-mode artwork onto it.
 */
export function effectAuraForMode(
  card: Pick<CardData, 'effectArtByMode' | 'effectTrigger'> | null | undefined,
  mode: EffectModeId | null
): VisualArtAura | null {
  if (!card || !mode) return null;
  // A legacy/attack-mode save may explicitly contain `none` for this mode.
  // Do not let that erase a real artwork configured in Effect Triggers.
  const saved = card.effectArtByMode?.[mode];
  const applied = card.effectTrigger?.mode === mode ? card.effectTrigger.visualArt : undefined;
  const art = saved && saved !== 'none' ? saved : applied ?? saved;
  if (!art || art === 'none') return null;
  if (!isVisualArtForMode(mode, art)) return null;
  const option = visualArtOptionsFor(mode).find((candidate) => candidate.id === art);
  if (!option?.aura) return null;
  return { ...option.aura, art: option.gradient };
}

/** Duration for an effect mode; `null` means its field visual never expires. */
export function effectDurationForMode(
  card: Pick<CardData, 'effectDurationByMode' | 'effectTrigger'> | null | undefined,
  mode: EffectModeId | null
): number | null {
  if (!card || !mode) return null;
  const savedDuration = card.effectDurationByMode?.[mode];
  if (savedDuration !== undefined) return savedDuration;
  return card.effectTrigger?.mode === mode ? card.effectTrigger.durationMs : null;
}

/**
 * Resolves the customized aura artwork for a specific wheel ability on a card.
 * Returns null if the card has not had an aura art applied for that ability
 * (Trigger Abilities only configures ability mechanics, not visual card art).
 */
export function cardWheelAura(
  card: Pick<CardData, 'effectArtByWheel' | 'effectArtByMode' | 'effectTrigger'> | null | undefined,
  effectId: WheelEffectId | null | undefined
): VisualArtAura | null {
  if (!card || !effectId) return null;
  const wheelArt = card.effectArtByWheel?.[effectId];
  if (wheelArt !== undefined) {
    return visualAuraForId(wheelArt);
  }
  return effectAuraForMode(card, wheelEffectToModeId(effectId));
}

/** Resolves trigger visual duration (ms or null for infinite) for a card's wheel ability. */
export function cardWheelDurationMs(
  card:
    | Pick<CardData, 'effectDurationByWheel' | 'effectDurationByMode' | 'effectTrigger'>
    | null
    | undefined,
  effectId: WheelEffectId | null | undefined,
  fallbackMs: number | null = DEFAULT_SLOT_DURATION_MS
): number | null {
  if (!card || !effectId) return fallbackMs;
  const wheelDur = card.effectDurationByWheel?.[effectId];
  if (wheelDur !== undefined) return wheelDur;
  const modeDur = effectDurationForMode(card, wheelEffectToModeId(effectId));
  if (modeDur !== null) return modeDur;
  return fallbackMs;
}

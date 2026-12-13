import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Check,
  Cog,
  Crosshair,
  Edit3,
  Grid,
  Hammer,
  HelpCircle,
  Image as ImageIcon,
  Layers,
  Palette,
  Play,
  Plus,
  RotateCcw,
  Search,
  Shield,
  Shuffle,
  Skull,
  Sparkles,
  Sword,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import type {
  AttackArtId,
  CardData,
  CardWheelSlot,
  DeletedArchiveItem,
  EffectArtByMode,
  EffectDurationByMode,
  ElementType,
  EffectModeId,
  ForgePreset,
  RarityTier,
  SummonArtId,
  TargetImpactConfig,
  TargetImpactEffectId,
  TargetImpactTiming,
  TargetImpactsMap,
  VisualArtId,
  WheelAttackArtMap,
  WheelEffectArtMap,
  WheelEffectDurationMap,
  WheelEffectId,
} from '../types/game';
import { GameCard } from './GameCard';
import { BattleCardTile } from './BattleCardTile';
import { CardScrollWheel, WheelEffectBadge } from './CardScrollWheel';
import { EffectAuraOverlay } from './EffectAuraOverlay';
import { AttackPreviewModal } from './AttackPreviewModal';
import { EffectPreviewModal } from './EffectPreviewModal';
import { SummonPreviewModal } from './SummonPreviewModal';
import { TargetImpactArtworkThumb } from './TargetImpactOverlay';
import { TargetImpactPreviewModal } from './TargetImpactPreviewModal';
import { LibraryCardForgePanel } from './LibraryCardForgePanel';
import { AI_ART_PROMPTS, BUNDLED_ART_URLS } from '../data/artRegistry';
import { ElementEmblem } from './PowerSocketIcon';
import { soundEngine } from '../audio/soundEngine';
import { getCardStyleSpec } from '../game/cardForgeStyles';
import { computeEvolutionStatProgression, formatStatDisplay } from '../game/cardLogic';
import {
  ALL_VISUAL_ART_OPTIONS,
  DEFAULT_SLOT_DURATION_MS,
  EFFECT_GALLERY_ITEMS,
  MAX_SLOT_DURATION_MS,
  MIN_SLOT_DURATION_MS,
  WHEEL_EFFECT_META,
  buildEffectTextFromSlots,
  clampSlotDurationMs,
  clampSlotValue,
  getCardWheelSlots,
  isWheelSlotActive,
  resolveSlotValue,
  stepNonEmptyWheelSlot,
  visualArtOptionById,
  wheelEffectToModeId,
} from '../game/effectVisuals';
import { SUMMON_ART_OPTIONS, summonArtColors } from '../game/summonVisuals';
import {
  ATTACK_ART_OPTIONS,
  attackArtSpec,
  type AttackArtOption,
} from '../game/attackVisuals';
import {
  TARGET_IMPACT_EFFECTS,
  TARGET_IMPACT_TIMING_LABELS,
  artworksForImpactEffect,
  clampImpactSpeed,
  clampImpactTransparency,
  formatImpactSpeedLabel,
  loadPersistedTargetImpacts,
  savePersistedTargetImpacts,
  targetImpactArtworkById,
  targetImpactEffectMeta,
} from '../game/targetImpactVisuals';

interface CardsLibraryViewProps {
  cards: CardData[];
  cachedArtMap: Record<string, string>;
  onRegenerateArt: (key: string, prompt: string) => Promise<void>;
  onUploadArtKey?: (key: string, dataUrl: string) => Promise<void>;
  onResetArtKey?: (key: string) => Promise<void>;
  onAssignArtKey?: (targetKey: string, url: string) => Promise<void>;
  onBack: () => void;
  onDeleteCustomCard?: (cardId: string) => void;
  /** Archived items deleted from across the game (cards, forge presets). */
  deletedItems?: DeletedArchiveItem[];
  onArchiveDeletedPreset?: (preset: ForgePreset) => void;
  onRestoreDeletedItem?: (deletedItemId: string) => void;
  externalPresetsSyncKey?: number;
  /** Persists an edited card (used by APPLY EFFECT TO CARD & Card Forge Modify). */
  onUpdateCard?: (card: CardData) => void;
  /** Persists a newly forged custom card into the library. */
  onSaveCard?: (card: CardData) => void;
  /** Adds a card to the equipped battle deck. */
  onAddToBattleDeck?: (cardId: string) => boolean;
  equippedBattleDeckName?: string;
  equippedBattleDeckCount?: number;
  /** Optional external navigation trigger (e.g. opening directly to Card Forge). */
  initialNavigation?: {
    mainCategory: MainCategory;
    artForgeSubTab?: ArtForgeSubTab;
    key: number;
  };
  /** Persisted continuous Target Impact visual/timing map. */
  targetImpacts?: TargetImpactsMap;
  onUpdateTargetImpacts?: (next: TargetImpactsMap) => void;
}

export type MainCategory = 'core-principles' | 'art-forge' | 'general';
type GeneralSubTab = 'tutorial' | 'all' | 'arena-art' | 'deleted';
export type ArtForgeSubTab =
  | 'effect-triggers'
  | 'summon-arts'
  | 'target-impacts'
  | 'card-forge';
type CoreSubTab = 'trigger-abilities' | 'summoned-tokens' | 'combat-rules';

const RARITY_OPTIONS: ('ALL' | RarityTier)[] = [
  'ALL',
  'COMMON',
  'UNCOMMON',
  'RARE',
  'EPIC',
  'LEGENDARY',
];

/** Compact filter chrome cloned from the Battle Deck Builder "manage cards" vault. */
const FILTER_LABEL_CLASS =
  'block text-[9px] font-display font-bold tracking-[0.14em] text-[#b8aa93] mb-1';
const FILTER_INPUT_CLASS =
  'bg-[#141110] border border-[#5b472f] rounded px-2 py-1.5 text-[11px] text-[#f3ead8] placeholder:text-[#7a6c58] focus:outline-none focus:border-amber-400/80';

function elementChipLabel(element: ElementType): string {
  switch (element) {
    case 'POISON / DARK':
      return 'Poison/Dark';
    case 'LIGHTNING':
      return 'Lightning';
    default:
      return element.charAt(0) + element.slice(1).toLowerCase();
  }
}

/** Step 4 — trigger duration ticks from 0.5s to 3.0s matching the forge slider. */
const SLOT_DURATION_TICKS_SEC = [0.5, 1.0, 1.5, 2.0, 3.0];

/** Effect & Attack Forge duration presets (0.5s, 1.5s, 3.0s, Infinite). */
const EFFECT_DURATION_PRESETS: { label: string; ms: number | null }[] = [
  { label: '0.5s (Flash)', ms: 500 },
  { label: '1.5s (Standard)', ms: 1500 },
  { label: '3.0s (Extended)', ms: 3000 },
  { label: '∞ INFINITE', ms: null },
];

const ARENA_ART_ASSETS = [
  {
    key: 'card-back',
    title: 'Card Back',
    subtitle: 'Opponent hand & face-down dragon crest card back',
    fallbackUrl: BUNDLED_ART_URLS.cardBack,
    frameAspect: 'aspect-[3/4] max-w-[170px]',
  },
  {
    key: 'deck-enemy',
    title: 'Enemy Deck Pile',
    subtitle: 'Charred ironwood & fiery amber opponent deck crest',
    fallbackUrl: BUNDLED_ART_URLS.deckEnemy,
    frameAspect: 'aspect-[3/4] max-w-[170px]',
  },
  {
    key: 'deck-player',
    title: 'Player Deck Pile',
    subtitle: 'Weathered bronze & luminous sapphire rune deck crest',
    fallbackUrl: BUNDLED_ART_URLS.deckPlayer,
    frameAspect: 'aspect-[3/4] max-w-[170px]',
  },
  {
    key: 'graveyard-pile',
    title: 'Graveyard Tomb',
    subtitle: 'Gothic carved skull stone slab with dark violet mist',
    fallbackUrl: BUNDLED_ART_URLS.graveyardPile,
    frameAspect: 'aspect-[3/4] max-w-[170px]',
  },
  {
    key: 'bg-arena',
    title: 'Battlefield Cavern Backdrop',
    subtitle: 'Dark underground arena stone floor & rim-lit cavern',
    fallbackUrl: BUNDLED_ART_URLS.arenaBg,
    frameAspect: 'aspect-video w-full',
  },
  {
    key: 'bg-menu',
    title: 'Main Menu Dragon Backdrop',
    subtitle: 'Title screen crystal-horned shadow beast artwork',
    fallbackUrl: BUNDLED_ART_URLS.menuBg,
    frameAspect: 'aspect-video w-full',
  },
] as const;

export const CardsLibraryView: React.FC<CardsLibraryViewProps> = ({
  cards,
  cachedArtMap,
  onRegenerateArt,
  onUploadArtKey,
  onResetArtKey,
  onAssignArtKey,
  onBack,
  onDeleteCustomCard,
  deletedItems = [],
  onArchiveDeletedPreset,
  onRestoreDeletedItem,
  externalPresetsSyncKey = 0,
  onUpdateCard,
  onSaveCard,
  onAddToBattleDeck,
  equippedBattleDeckName,
  equippedBattleDeckCount,
  initialNavigation,
  targetImpacts: targetImpactsProp,
  onUpdateTargetImpacts,
}) => {
  const [mainCategory, setMainCategory] = useState<MainCategory>(
    () => initialNavigation?.mainCategory ?? 'core-principles'
  );
  const [generalSubTab, setGeneralSubTab] = useState<GeneralSubTab>('all');
  const [artForgeSubTab, setArtForgeSubTab] = useState<ArtForgeSubTab>(
    () => initialNavigation?.artForgeSubTab ?? 'effect-triggers'
  );
  const [coreSubTab, setCoreSubTab] = useState<CoreSubTab>('trigger-abilities');

  useEffect(() => {
    if (!initialNavigation) return;
    setMainCategory(initialNavigation.mainCategory);
    if (initialNavigation.artForgeSubTab) {
      setArtForgeSubTab(initialNavigation.artForgeSubTab);
    }
  }, [initialNavigation]);

  const [tutorialCardId, setTutorialCardId] = useState<string>(
    cards[0]?.id || 'card-shadow-fiend'
  );
  const [tutorialEffectOpen, setTutorialEffectOpen] = useState(false);
  const [regenBusyKey, setRegenBusyKey] = useState<string | null>(null);
  const [regenError, setRegenError] = useState<string | null>(null);
  const [modifyingAsset, setModifyingAsset] = useState<{
    key: string;
    title: string;
    prompt: string;
  } | null>(null);

  const [customCardBackKeys, setCustomCardBackKeys] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem('saved_custom_card_back_keys');
      if (raw) return JSON.parse(raw);
    } catch {}
    return [];
  });

  useEffect(() => {
    if (externalPresetsSyncKey === 0) return;
    try {
      const raw = localStorage.getItem('saved_custom_card_back_keys');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setCustomCardBackKeys(
            parsed.filter((k): k is string => typeof k === 'string' && k.length > 0)
          );
        }
      }
    } catch {}
  }, [externalPresetsSyncKey]);

  const [assigningCardBack, setAssigningCardBack] = useState<{
    key: string;
    title: string;
    src: string;
  } | null>(null);

  const handleAddNewCardBack = () => {
    soundEngine.playClick();
    const newKey = `card-back-custom-${Date.now()}`;
    setModifyingAsset({
      key: newKey,
      title: 'New Custom Card Back',
      prompt: 'Dark fantasy ornate trading card back featuring dragon crest and golden runic filigree',
    });
  };

  // Filters for Show All Cards
  const [searchQuery, setSearchQuery] = useState('');
  const [rarityFilter, setRarityFilter] = useState<'ALL' | RarityTier>('ALL');
  const [elementFilter, setElementFilter] = useState<'ALL' | ElementType>('ALL');
  const [editingForgeCardId, setEditingForgeCardId] = useState<string | null>(null);

  const editingForgeCard = useMemo(
    () => (editingForgeCardId ? cards.find((c) => c.id === editingForgeCardId) ?? null : null),
    [cards, editingForgeCardId]
  );

  const tutorialCard =
    cards.find((c) => c.id === tutorialCardId) || cards[0];
  const tutorialWheelSlots = useMemo(
    () => getCardWheelSlots(tutorialCard ?? null),
    [tutorialCard]
  );

  const filteredCards = useMemo(() => {
    return cards.filter((c) => {
      if (rarityFilter !== 'ALL' && c.rarity !== rarityFilter) return false;
      if (elementFilter !== 'ALL' && c.element !== elementFilter) return false;
      if (
        searchQuery.trim() &&
        !c.name.toLowerCase().includes(searchQuery.trim().toLowerCase()) &&
        !c.effectText.toLowerCase().includes(searchQuery.trim().toLowerCase())
      ) {
        return false;
      }
      return true;
    });
  }, [cards, rarityFilter, elementFilter, searchQuery]);

  // ================= ART & ARENA FORGE → UNIFIED EFFECT & ATTACK TRIGGERS FORGE =================
  const [forgeSearch, setForgeSearch] = useState('');
  const [forgeElement, setForgeElement] = useState<'ALL' | ElementType>('ALL');
  const [forgeRarity, setForgeRarity] = useState<'ALL' | RarityTier>('ALL');
  const [forgePowerMin, setForgePowerMin] = useState('0');
  const [forgePowerMax, setForgePowerMax] = useState('100');
  const [forgeAttackMin, setForgeAttackMin] = useState('0');
  const [forgeAttackMax, setForgeAttackMax] = useState('1000');
  const [selectedForgeCardId, setSelectedForgeCardId] = useState<string | null>(
    () => cards[0]?.id ?? null
  );
  const [selectedForgeEffectId, setSelectedForgeEffectId] = useState<WheelEffectId>('strike');
  const [forgeVisualArtId, setForgeVisualArtId] = useState<VisualArtId>('none');
  const [forgeAttackArtId, setForgeAttackArtId] = useState<AttackArtId>('element');
  const [forgeDurationMs, setForgeDurationMs] = useState<number | null>(1500);
  const [forgeEffectArtByWheel, setForgeEffectArtByWheel] = useState<WheelEffectArtMap>({});
  const [forgeEffectDurationByWheel, setForgeEffectDurationByWheel] =
    useState<WheelEffectDurationMap>({});
  const [forgeAttackArtByWheel, setForgeAttackArtByWheel] = useState<WheelAttackArtMap>({});
  const [forgeNotice, setForgeNotice] = useState<string | null>(null);
  const [forgeEffectPreviewOpen, setForgeEffectPreviewOpen] = useState(false);
  const [forgeAttackPreviewOpen, setForgeAttackPreviewOpen] = useState(false);

  // ================= ART & ARENA FORGE → TARGET IMPACTS (CONTINUOUS COMBAT EFFECTS) =================
  const [savedTargetImpacts, setSavedTargetImpacts] = useState<TargetImpactsMap>(() =>
    targetImpactsProp ?? loadPersistedTargetImpacts()
  );
  useEffect(() => {
    if (targetImpactsProp) {
      setSavedTargetImpacts(targetImpactsProp);
    }
  }, [targetImpactsProp]);

  const [selectedImpactEffectId, setSelectedImpactEffectId] =
    useState<TargetImpactEffectId>('burn');
  const [draftImpactConfig, setDraftImpactConfig] = useState<TargetImpactConfig>(() =>
    (targetImpactsProp ?? loadPersistedTargetImpacts()).burn
  );
  const [timingMenuOpen, setTimingMenuOpen] = useState(true);
  const [impactPreviewOpen, setImpactPreviewOpen] = useState(false);
  const [impactSaveNotice, setImpactSaveNotice] = useState<string | null>(null);

  useEffect(() => {
    setDraftImpactConfig(savedTargetImpacts[selectedImpactEffectId]);
    setImpactSaveNotice(null);
  }, [selectedImpactEffectId, savedTargetImpacts]);

  const activeImpactEffectMeta = useMemo(
    () => targetImpactEffectMeta(selectedImpactEffectId),
    [selectedImpactEffectId]
  );
  const availableImpactArtworks = useMemo(
    () => artworksForImpactEffect(selectedImpactEffectId),
    [selectedImpactEffectId]
  );
  const activeImpactArtwork = useMemo(
    () => targetImpactArtworkById(draftImpactConfig.artworkId),
    [draftImpactConfig.artworkId]
  );

  const handleSaveTargetImpact = () => {
    soundEngine.playClick();
    const normalized: TargetImpactConfig = {
      effectId: selectedImpactEffectId,
      artworkId: draftImpactConfig.artworkId,
      timing: draftImpactConfig.timing,
      speed: clampImpactSpeed(draftImpactConfig.speed),
      transparency: clampImpactTransparency(draftImpactConfig.transparency),
    };
    const nextMap: TargetImpactsMap = {
      ...savedTargetImpacts,
      [selectedImpactEffectId]: normalized,
    };
    setSavedTargetImpacts(nextMap);
    savePersistedTargetImpacts(nextMap);
    onUpdateTargetImpacts?.(nextMap);
    setImpactSaveNotice(
      `Saved ${activeImpactEffectMeta.title}: ${activeImpactArtwork.shortName} (${TARGET_IMPACT_TIMING_LABELS[normalized.timing]} · ${formatImpactSpeedLabel(normalized.speed)} · ${normalized.transparency}%).`
    );
  };

  // ================= CORE PRINCIPLES → TRIGGER ABILITIES (ABILITY SLOT FORGE) =================
  const [effectSearch, setEffectSearch] = useState('');
  const [effectElement, setEffectElement] = useState<'ALL' | ElementType>('ALL');
  const [effectRarity, setEffectRarity] = useState<'ALL' | RarityTier>('ALL');
  const [effectPowerMin, setEffectPowerMin] = useState('0');
  const [effectPowerMax, setEffectPowerMax] = useState('100');
  const [effectAttackMin, setEffectAttackMin] = useState('0');
  const [effectAttackMax, setEffectAttackMax] = useState('1000');
  const [selectedEffectCardId, setSelectedEffectCardId] = useState<string | null>(
    () => cards[0]?.id ?? null
  );
  const [draftSlots, setDraftSlots] = useState<CardWheelSlot[]>(() =>
    getCardWheelSlots(cards[0] ?? null)
  );
  /** 0-based index of the currently edited slot (0 = Slot 1 .. 4 = Slot 5). Defaults to Slot 2 (index 1). */
  const [selectedSlotIdx, setSelectedSlotIdx] = useState<number>(1);
  const [applyNotice, setApplyNotice] = useState<string | null>(null);
  const [effectPreviewModalOpen, setEffectPreviewModalOpen] = useState(false);
  const [effectInspect, setEffectInspect] = useState<{ card: CardData; rect: DOMRect } | null>(
    null
  );

  const effectElements = useMemo(() => {
    const seen: ElementType[] = [];
    for (const c of cards) if (!seen.includes(c.element)) seen.push(c.element);
    return seen;
  }, [cards]);

  const filteredEffectCards = useMemo(() => {
    const q = effectSearch.trim().toLowerCase();
    const pMin = Number(effectPowerMin) || 0;
    const pMax = effectPowerMax === '' ? 100 : Number(effectPowerMax) || 100;
    const aMin = Number(effectAttackMin) || 0;
    const aMax = effectAttackMax === '' ? 1000 : Number(effectAttackMax) || 1000;
    return cards.filter((c) => {
      if (effectElement !== 'ALL' && c.element !== effectElement) return false;
      if (effectRarity !== 'ALL' && c.rarity !== effectRarity) return false;
      if (c.power < pMin || c.power > pMax) return false;
      if (c.attack < aMin || c.attack > aMax) return false;
      if (q && !`${c.name} ${c.effectText} ${c.element} ${c.rarity}`.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [
    cards,
    effectSearch,
    effectElement,
    effectRarity,
    effectPowerMin,
    effectPowerMax,
    effectAttackMin,
    effectAttackMax,
  ]);

  const selectedEffectCard = useMemo(
    () => cards.find((c) => c.id === selectedEffectCardId) ?? null,
    [cards, selectedEffectCardId]
  );

  // Hydrate the 5 wheel slots whenever the user picks a different card in Column 1.
  useEffect(() => {
    const card = cards.find((c) => c.id === selectedEffectCardId) ?? null;
    const loaded = getCardWheelSlots(card);
    setDraftSlots(loaded);
    // Focus Slot 2 by default (index 1) for immediate effect gallery assignment, matching the Forge layout.
    setSelectedSlotIdx(1);
    setApplyNotice(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedEffectCardId]);

  const currentSlot = draftSlots[selectedSlotIdx] ?? draftSlots[1];
  const activeSlotEffectId: WheelEffectId | null =
    currentSlot && isWheelSlotActive(currentSlot) ? currentSlot.effectId : null;
  const activePreviewEffectMeta = activeSlotEffectId
    ? WHEEL_EFFECT_META[activeSlotEffectId]
    : null;
  const activeSlotValue = activeSlotEffectId
    ? resolveSlotValue(currentSlot, activeSlotEffectId)
    : 0;
  const activeSlotDurationMs = clampSlotDurationMs(
    currentSlot?.durationMs ?? DEFAULT_SLOT_DURATION_MS
  );
  const activeSlotDurationSec = Number((activeSlotDurationMs / 1000).toFixed(1));

  const slotsMatchSaved = useMemo(() => {
    if (!selectedEffectCard) return false;
    const saved = getCardWheelSlots(selectedEffectCard);
    return JSON.stringify(saved) === JSON.stringify(draftSlots);
  }, [selectedEffectCard, draftSlots]);

  useEffect(() => {
    setApplyNotice(null);
  }, [selectedEffectCardId, draftSlots, selectedSlotIdx]);

  const persistSlotList = (nextSlots: CardWheelSlot[]) => {
    if (!selectedEffectCard) return;
    const primaryActive =
      nextSlots.find((s, i) => i > 0 && isWheelSlotActive(s)) ??
      nextSlots.find((s) => isWheelSlotActive(s));
    const syncedMode: EffectModeId = wheelEffectToModeId(primaryActive?.effectId ?? 'strike');
    const updatedEffectText = buildEffectTextFromSlots(nextSlots);
    onUpdateCard?.({
      ...selectedEffectCard,
      effectSlots: nextSlots,
      attackMode: syncedMode,
      effectText: updatedEffectText,
      drawOnSummon: undefined,
    });
    setSelectedForgeCardId(selectedEffectCard.id);
  };

  const handleToggleStrikeSlot = () => {
    soundEngine.playClick();
    const nextSlots = draftSlots.map((slot, idx) =>
      idx === 0 ? { ...slot, effectId: 'strike' as const, enabled: !slot.enabled } : slot
    );
    setDraftSlots(nextSlots);
    persistSlotList(nextSlots);
  };

  const handleSelectGalleryEffect = (effectId: WheelEffectId) => {
    soundEngine.playClick();
    // If Slot 1 (Strike Mode) is focused when picking an Effect Gallery card, route to Slot 2 automatically.
    const targetIdx = selectedSlotIdx === 0 ? 1 : selectedSlotIdx;
    if (selectedSlotIdx === 0) {
      setSelectedSlotIdx(1);
    }
    setDraftSlots((prev) =>
      prev.map((slot, idx) =>
        idx === targetIdx
          ? {
              ...slot,
              effectId,
              enabled: true,
              durationMs: clampSlotDurationMs(slot.durationMs || DEFAULT_SLOT_DURATION_MS),
              value: clampSlotValue(
                effectId,
                slot.effectId === effectId ? slot.value : undefined
              ),
            }
          : slot
      )
    );
  };

  const handleSlotValueChange = (rawValue: number) => {
    setDraftSlots((prev) =>
      prev.map((slot, idx) => {
        if (idx !== selectedSlotIdx || !slot.effectId) return slot;
        return {
          ...slot,
          value: clampSlotValue(slot.effectId, rawValue),
        };
      })
    );
  };

  const handleClearSlot = (slotIdx: number) => {
    if (slotIdx === 0) return;
    soundEngine.playClick();
    const nextSlots = draftSlots.map((slot, idx) =>
      idx === slotIdx ? { ...slot, effectId: null, enabled: false, value: undefined } : slot
    );
    setDraftSlots(nextSlots);
    persistSlotList(nextSlots);
  };

  const handleClearExtraSlots = () => {
    soundEngine.playClick();
    const nextSlots = draftSlots.map((slot, idx) =>
      idx === 0 ? slot : { ...slot, effectId: null, enabled: false, value: undefined }
    );
    setDraftSlots(nextSlots);
    setSelectedSlotIdx(1);
    persistSlotList(nextSlots);
  };

  const handleSlotDurationChange = (seconds: number) => {
    const ms = clampSlotDurationMs(Math.round(seconds * 1000));
    setDraftSlots((prev) =>
      prev.map((slot, idx) => (idx === selectedSlotIdx ? { ...slot, durationMs: ms } : slot))
    );
  };

  const handlePreviewWheelScroll = (dir: 1 | -1) => {
    const nextIdx = stepNonEmptyWheelSlot(draftSlots, selectedSlotIdx, dir);
    if (nextIdx !== selectedSlotIdx) {
      soundEngine.playClick();
      setSelectedSlotIdx(nextIdx);
    }
  };

  const handleOpenLivePreview = () => {
    soundEngine.playClick();
    if (!selectedEffectCard) {
      setApplyNotice('Pick a card in column 1 first.');
      return;
    }
    if (!activeSlotEffectId) {
      setApplyNotice(`Assign an effect from Column 3 to Slot ${selectedSlotIdx + 1} first.`);
      return;
    }
    setEffectPreviewModalOpen(true);
  };

  const handleSaveEffectToSlot = () => {
    soundEngine.playClick();
    if (!selectedEffectCard) {
      setApplyNotice('Pick a card in column 1 first.');
      return;
    }
    const primaryActive =
      draftSlots.find((s, i) => i > 0 && isWheelSlotActive(s)) ??
      draftSlots.find((s) => isWheelSlotActive(s));
    const syncedMode: EffectModeId = wheelEffectToModeId(primaryActive?.effectId ?? 'strike');
    const updatedEffectText = buildEffectTextFromSlots(draftSlots);

    // Trigger Abilities configures ability slots, potency values, and card.effectText — never paints visual card aura art.
    onUpdateCard?.({
      ...selectedEffectCard,
      effectSlots: draftSlots,
      attackMode: syncedMode,
      effectText: updatedEffectText,
      drawOnSummon: undefined,
    });
    setSelectedForgeCardId(selectedEffectCard.id);

    const slotMeta = currentSlot?.effectId ? WHEEL_EFFECT_META[currentSlot.effectId] : null;
    const detailText =
      slotMeta && slotMeta.tweak
        ? ` (${slotMeta.formatShortDetail(resolveSlotValue(currentSlot, slotMeta.id))})`
        : '';
    setApplyNotice(
      `Saved Slot ${selectedSlotIdx + 1}: ${slotMeta ? slotMeta.label : 'EMPTY SLOT'}${detailText} (${activeSlotDurationSec.toFixed(1)}s) to ${selectedEffectCard.name}.`
    );
  };

  const clearEffectFilters = () => {
    soundEngine.playClick();
    setEffectSearch('');
    setEffectElement('ALL');
    setEffectRarity('ALL');
    setEffectPowerMin('0');
    setEffectPowerMax('100');
    setEffectAttackMin('0');
    setEffectAttackMax('1000');
  };

  // ================= UNIFIED EFFECT & ATTACK TRIGGERS FORGE LOGIC =================
  const filteredForgeCards = useMemo(() => {
    const q = forgeSearch.trim().toLowerCase();
    const pMin = Number(forgePowerMin) || 0;
    const pMax = forgePowerMax === '' ? 100 : Number(forgePowerMax) || 100;
    const aMin = Number(forgeAttackMin) || 0;
    const aMax = forgeAttackMax === '' ? 1000 : Number(forgeAttackMax) || 1000;
    return cards.filter((c) => {
      if (forgeElement !== 'ALL' && c.element !== forgeElement) return false;
      if (forgeRarity !== 'ALL' && c.rarity !== forgeRarity) return false;
      if (c.power < pMin || c.power > pMax) return false;
      if (c.attack < aMin || c.attack > aMax) return false;
      if (q && !`${c.name} ${c.effectText} ${c.element} ${c.rarity}`.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [
    cards,
    forgeSearch,
    forgeElement,
    forgeRarity,
    forgePowerMin,
    forgePowerMax,
    forgeAttackMin,
    forgeAttackMax,
  ]);

  const selectedForgeCard = useMemo(
    () => cards.find((c) => c.id === selectedForgeCardId) ?? null,
    [cards, selectedForgeCardId]
  );

  const forgeCardAllSlots = useMemo(
    () => getCardWheelSlots(selectedForgeCard),
    [selectedForgeCard]
  );

  const forgeActiveSlots = useMemo(
    () => forgeCardAllSlots.filter((s) => isWheelSlotActive(s) && s.effectId !== null),
    [forgeCardAllSlots]
  );

  const hydrateAbilitySelectionForCard = (
    card: CardData | null,
    effectId: WheelEffectId,
    artMap: WheelEffectArtMap,
    durMap: WheelEffectDurationMap,
    atkMap: WheelAttackArtMap,
    slotList: CardWheelSlot[]
  ) => {
    const mappedMode = wheelEffectToModeId(effectId);
    const savedVisual: VisualArtId =
      artMap[effectId] ??
      (effectId !== 'draw' && effectId !== 'burn'
        ? card?.effectArtByMode?.[mappedMode]
        : undefined) ??
      (effectId !== 'draw' && card?.effectTrigger?.mode === mappedMode
        ? card.effectTrigger.visualArt
        : undefined) ??
      'none';
    const savedAttack: AttackArtId =
      atkMap[effectId] ??
      (effectId !== 'draw' && effectId !== 'burn'
        ? card?.attackArtByMode?.[mappedMode]
        : undefined) ??
      (effectId === 'strike' ? card?.attackArt : undefined) ??
      'element';
    const matchingSlot = slotList.find((s) => s.effectId === effectId);
    const savedDur =
      durMap[effectId] !== undefined
        ? durMap[effectId]!
        : matchingSlot?.durationMs ?? DEFAULT_SLOT_DURATION_MS;

    setForgeVisualArtId(savedVisual);
    setForgeAttackArtId(savedAttack);
    setForgeDurationMs(savedDur);
  };

  useEffect(() => {
    const card = cards.find((c) => c.id === selectedForgeCardId) ?? null;
    const slotList = getCardWheelSlots(card);
    const active = slotList.filter((s) => isWheelSlotActive(s) && s.effectId !== null);
    const artMap: WheelEffectArtMap = { ...(card?.effectArtByWheel ?? {}) };
    const durMap: WheelEffectDurationMap = { ...(card?.effectDurationByWheel ?? {}) };
    const atkMap: WheelAttackArtMap = { ...(card?.attackArtByWheel ?? {}) };

    setForgeEffectArtByWheel(artMap);
    setForgeEffectDurationByWheel(durMap);
    setForgeAttackArtByWheel(atkMap);

    const stillActive = active.find((s) => s.effectId === selectedForgeEffectId);
    const initialEffect: WheelEffectId =
      stillActive?.effectId ?? active[0]?.effectId ?? 'strike';
    setSelectedForgeEffectId(initialEffect);
    hydrateAbilitySelectionForCard(card, initialEffect, artMap, durMap, atkMap, slotList);
    setForgeNotice(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedForgeCardId, selectedForgeCard?.effectSlots]);

  const selectedForgeAbilityMeta = WHEEL_EFFECT_META[selectedForgeEffectId];
  const selectedForgeAbilitySlot = useMemo(
    () => forgeActiveSlots.find((s) => s.effectId === selectedForgeEffectId) ?? null,
    [forgeActiveSlots, selectedForgeEffectId]
  );
  const selectedForgeSlotIdx = selectedForgeAbilitySlot
    ? selectedForgeAbilitySlot.slotNumber - 1
    : 0;

  const selectedForgeVisualOption = useMemo(
    () => visualArtOptionById(forgeVisualArtId) ?? ALL_VISUAL_ART_OPTIONS[0],
    [forgeVisualArtId]
  );

  const forgePreviewAura = useMemo(() => {
    if (!selectedForgeVisualOption?.aura) return null;
    return {
      ...selectedForgeVisualOption.aura,
      art: selectedForgeVisualOption.gradient,
    };
  }, [selectedForgeVisualOption]);

  const activeForgeAttackArtOption = useMemo(
    () => ATTACK_ART_OPTIONS.find((o) => o.id === forgeAttackArtId) ?? ATTACK_ART_OPTIONS[0],
    [forgeAttackArtId]
  );

  const resolvedForgeAttackPreview = useMemo(
    () => attackArtSpec(forgeAttackArtId, selectedForgeCard?.element ?? 'DARK'),
    [forgeAttackArtId, selectedForgeCard?.element]
  );

  const forgeSavedOnCard = useMemo(() => {
    if (!selectedForgeCard || !selectedForgeAbilitySlot) return false;
    const savedVisual = selectedForgeCard.effectArtByWheel?.[selectedForgeEffectId] ?? 'none';
    const savedAttack = selectedForgeCard.attackArtByWheel?.[selectedForgeEffectId] ?? 'element';
    const savedDur =
      selectedForgeCard.effectDurationByWheel?.[selectedForgeEffectId] !== undefined
        ? selectedForgeCard.effectDurationByWheel[selectedForgeEffectId]
        : selectedForgeAbilitySlot.durationMs;
    return (
      savedVisual === forgeVisualArtId &&
      savedAttack === forgeAttackArtId &&
      savedDur === forgeDurationMs
    );
  }, [
    selectedForgeCard,
    selectedForgeAbilitySlot,
    selectedForgeEffectId,
    forgeVisualArtId,
    forgeAttackArtId,
    forgeDurationMs,
  ]);

  const handleSelectForgeAbility = (effectId: WheelEffectId) => {
    soundEngine.playClick();
    setSelectedForgeEffectId(effectId);
    hydrateAbilitySelectionForCard(
      selectedForgeCard,
      effectId,
      forgeEffectArtByWheel,
      forgeEffectDurationByWheel,
      forgeAttackArtByWheel,
      forgeCardAllSlots
    );
    setForgeNotice(null);
  };

  const handleApplyForgeArtwork = () => {
    soundEngine.playClick();
    if (!selectedForgeCard) {
      setForgeNotice('Pick a card in step 1 first.');
      return;
    }
    if (!selectedForgeAbilitySlot) {
      setForgeNotice('This card has no active ability configured — enable one in Core Principles first.');
      return;
    }
    const nextArtByWheel: WheelEffectArtMap = {
      ...forgeEffectArtByWheel,
      [selectedForgeEffectId]: forgeVisualArtId,
    };
    const nextDurByWheel: WheelEffectDurationMap = {
      ...forgeEffectDurationByWheel,
      [selectedForgeEffectId]: forgeDurationMs,
    };
    const nextAtkByWheel: WheelAttackArtMap = {
      ...forgeAttackArtByWheel,
      [selectedForgeEffectId]: forgeAttackArtId,
    };
    setForgeEffectArtByWheel(nextArtByWheel);
    setForgeEffectDurationByWheel(nextDurByWheel);
    setForgeAttackArtByWheel(nextAtkByWheel);

    const mappedMode = wheelEffectToModeId(selectedForgeEffectId);
    const nextArtByMode: EffectArtByMode = {
      ...(selectedForgeCard.effectArtByMode ?? {}),
      [mappedMode]: forgeVisualArtId,
    };
    const nextDurByMode: EffectDurationByMode = {
      ...(selectedForgeCard.effectDurationByMode ?? {}),
      [mappedMode]: forgeDurationMs,
    };
    const nextAtkByMode: Partial<Record<EffectModeId, AttackArtId>> = {
      ...(selectedForgeCard.attackArtByMode ?? {}),
      [mappedMode]: forgeAttackArtId,
    };

    onUpdateCard?.({
      ...selectedForgeCard,
      effectArtByWheel: nextArtByWheel,
      effectDurationByWheel: nextDurByWheel,
      attackArtByWheel: nextAtkByWheel,
      attackMode: mappedMode,
      attackArt: forgeAttackArtId,
      attackArtByMode: nextAtkByMode,
      effectArtByMode: nextArtByMode,
      effectDurationByMode: nextDurByMode,
      effectTrigger: {
        mode: mappedMode,
        visualArt: forgeVisualArtId,
        durationMs: forgeDurationMs,
      },
    });

    setForgeNotice(
      `Applied ${selectedForgeVisualOption.label} · ${activeForgeAttackArtOption.label} to ${selectedForgeAbilityMeta.label} on ${selectedForgeCard.name}.`
    );
  };

  const clearForgeFilters = () => {
    soundEngine.playClick();
    setForgeSearch('');
    setForgeElement('ALL');
    setForgeRarity('ALL');
    setForgePowerMin('0');
    setForgePowerMax('100');
    setForgeAttackMin('0');
    setForgeAttackMax('1000');
  };

  // Keep the hover preview on screen: prefer the right side, flip near the edge.
  const inspectStyle = (rect: DOMRect) => {
    const popW = 240;
    const popH = 320;
    const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
    const vh = typeof window !== 'undefined' ? window.innerHeight : 800;
    let left = rect.right + 14;
    if (left + popW > vw - 10) left = rect.left - popW - 14;
    if (left < 10) left = Math.max(10, Math.min(vw - popW - 10, rect.left));
    const top = Math.max(10, Math.min(rect.top - 16, vh - popH - 10));
    return { left, top };
  };

  const handleRandomTutorialCard = () => {
    soundEngine.playClick();
    if (cards.length <= 1) return;
    const pool = cards.filter((c) => c.id !== tutorialCard?.id);
    const pick = pool[Math.floor(Math.random() * pool.length)];
    if (pick) setTutorialCardId(pick.id);
  };

  const handleRegenCardArt = async (card: CardData) => {
    soundEngine.playClick();
    setRegenError(null);
    setRegenBusyKey(card.artKey);
    try {
      await onRegenerateArt(
        card.artKey,
        `Dark fantasy trading card portrait of ${card.name} (${card.element}), ${card.effectText}`
      );
    } catch (err) {
      setRegenError(err instanceof Error ? err.message : 'Failed to regenerate art.');
    } finally {
      setRegenBusyKey(null);
    }
  };

  const handleRegenAssetArt = async (key: string, title: string) => {
    soundEngine.playClick();
    setRegenError(null);
    setRegenBusyKey(key);
    try {
      const prompt = AI_ART_PROMPTS[key]?.prompt || title;
      await onRegenerateArt(key, prompt);
    } catch (err) {
      setRegenError(err instanceof Error ? err.message : `Failed to paint ${title}.`);
    } finally {
      setRegenBusyKey(null);
    }
  };

  const handleRegenAssetArtWithPrompt = async (key: string, prompt: string) => {
    soundEngine.playClick();
    setRegenError(null);
    setRegenBusyKey(key);
    try {
      await onRegenerateArt(key, prompt);
      if (key.startsWith('card-back-custom-') && !customCardBackKeys.includes(key)) {
        const updated = [...customCardBackKeys, key];
        setCustomCardBackKeys(updated);
        localStorage.setItem('saved_custom_card_back_keys', JSON.stringify(updated));
      }
    } catch (err) {
      setRegenError(err instanceof Error ? err.message : 'Failed to paint asset art.');
    } finally {
      setRegenBusyKey(null);
    }
  };

  // ================= SUMMONING ARTS → 1. SELECT CARD =================
  const [summonSearch, setSummonSearch] = useState('');
  const [selectedSummonCardId, setSelectedSummonCardId] = useState<string | null>(
    () => cards[0]?.id ?? null
  );
  const [summonArtId, setSummonArtId] = useState<SummonArtId>('element');
  const [summonNotice, setSummonNotice] = useState<string | null>(null);
  const [summonPreviewModalOpen, setSummonPreviewModalOpen] = useState(false);

  const filteredSummonCards = useMemo(() => {
    const q = summonSearch.trim().toLowerCase();
    return cards.filter((c) => {
      if (!q) return true;
      return `${c.name} ${c.effectText} ${c.element} ${c.rarity}`.toLowerCase().includes(q);
    });
  }, [cards, summonSearch]);

  const selectedSummonCard = useMemo(
    () => cards.find((c) => c.id === selectedSummonCardId) ?? null,
    [cards, selectedSummonCardId]
  );

  const activeSummonArt = useMemo(
    () => SUMMON_ART_OPTIONS.find((o) => o.id === summonArtId) ?? SUMMON_ART_OPTIONS[0],
    [summonArtId]
  );

  /** Ring colours previewed in panel 3 — ELEMENTAL follows the selected card. */
  const summonPreviewColors = summonArtColors(
    activeSummonArt.id,
    selectedSummonCard?.element ?? 'DARK'
  );

  const summonSavedOnCard = Boolean(
    selectedSummonCard && (selectedSummonCard.summonArt ?? 'element') === summonArtId
  );

  // Picking a card in step 1 loads the summon art it already wears.
  useEffect(() => {
    const card = cards.find((c) => c.id === selectedSummonCardId);
    setSummonArtId(card?.summonArt ?? 'element');
    setSummonNotice(null);
    // Keyed on the card only — choosing an art must not reload the card.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedSummonCardId]);

  useEffect(() => {
    setSummonNotice(null);
  }, [summonArtId]);

  const handleSummonPlayPreview = () => {
    soundEngine.playClick();
    if (!selectedSummonCard) {
      setSummonNotice('Pick a card in step 1 first.');
      return;
    }
    setSummonPreviewModalOpen(true);
  };
  const handleApplySummonArt = () => {
    soundEngine.playClick();
    if (!selectedSummonCard) {
      setSummonNotice('Pick a card in step 1 first.');
      return;
    }
    onUpdateCard?.({ ...selectedSummonCard, summonArt: summonArtId });
    setSummonNotice(
      `Applied ${activeSummonArt.label} summon art to ${selectedSummonCard.name}.`
    );
  };

  /** Back to the card's own element colours. */
  const handleResetSummonArt = () => {
    soundEngine.playClick();
    if (!selectedSummonCard) {
      setSummonNotice('Pick a card in step 1 first.');
      return;
    }
    onUpdateCard?.({ ...selectedSummonCard, summonArt: undefined });
    setSummonArtId('element');
    setSummonNotice(`${selectedSummonCard.name} now uses its own element colours.`);
  };

  const handleFileUpload = (key: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !onUploadArtKey) return;
    setRegenError(null);
    const reader = new FileReader();
    reader.onload = async () => {
      if (typeof reader.result === 'string') {
        try {
          await onUploadArtKey(key, reader.result);
          soundEngine.playCardOverlay();
        } catch {
          setRegenError('Failed to save uploaded artwork.');
        }
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="min-h-[100dvh] w-full overflow-x-hidden bg-[#0d1016] text-[#f3ead8] flex flex-col">
      {/* Top Header Bar */}
      <div className="border-b border-[#5b472f] bg-[#171311] px-4 sm:px-6 py-3 sm:py-4 flex flex-wrap items-center justify-between gap-3 sm:gap-4">
        <div className="flex items-center gap-3 sm:gap-4 min-w-0">
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onBack();
            }}
            className="btn-bronze-stone px-3.5 sm:px-4 py-2 rounded-md flex items-center gap-2 text-xs sm:text-sm font-semibold cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
          <div className="min-w-0">
            <h1 className="font-display text-lg sm:text-2xl font-bold tracking-wider text-[#f3cf88] truncate">
              CARDS LIBRARIES
            </h1>
            <p className="text-[11px] sm:text-xs text-[#b5a58d]">
              {cards.length} Total Cards ·{' '}
              {mainCategory === 'art-forge' && artForgeSubTab === 'card-forge'
                ? editingForgeCard
                  ? `Modifying ${editingForgeCard.name}`
                  : 'Card Forge & Creation Studio'
                : mainCategory === 'general' && generalSubTab === 'deleted'
                ? `Deleted Stuff Archive (${deletedItems.length})`
                : 'Battle Mode Archive & Collection'}
            </p>
          </div>
        </div>

        {/* Top 3 Main Category Tabs — Core Principles first */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setMainCategory('core-principles');
            }}
            className={`px-4 py-2 rounded-lg font-display text-xs sm:text-sm font-bold tracking-wider flex items-center gap-2 cursor-pointer transition-all border ${
              mainCategory === 'core-principles'
                ? 'bg-gradient-to-b from-[#4a3620] to-[#241a10] border-amber-400 text-amber-200 shadow-[0_0_15px_rgba(251,191,36,0.4)]'
                : 'bg-[#181310] border-[#5a442e] text-[#a99a82] hover:border-[#8f6e43] hover:text-[#d6c4a8]'
            }`}
          >
            <Cog className="w-4 h-4 text-amber-300" />
            CORE PRINCIPLES
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setMainCategory('art-forge');
            }}
            className={`px-4 py-2 rounded-lg font-display text-xs sm:text-sm font-bold tracking-wider flex items-center gap-2 cursor-pointer transition-all border ${
              mainCategory === 'art-forge'
                ? 'bg-gradient-to-b from-[#4a3620] to-[#241a10] border-amber-400 text-amber-200 shadow-[0_0_15px_rgba(251,191,36,0.4)]'
                : 'bg-[#181310] border-[#5a442e] text-[#a99a82] hover:border-[#8f6e43] hover:text-[#d6c4a8]'
            }`}
          >
            <Palette className="w-4 h-4 text-amber-300" />
            ART &amp; ARENA FORGE
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setMainCategory('general');
            }}
            className={`px-4 py-2 rounded-lg font-display text-xs sm:text-sm font-bold tracking-wider flex items-center gap-2 cursor-pointer transition-all border ${
              mainCategory === 'general'
                ? 'bg-gradient-to-b from-[#4a3620] to-[#241a10] border-amber-400 text-amber-200 shadow-[0_0_15px_rgba(251,191,36,0.4)]'
                : 'bg-[#181310] border-[#5a442e] text-[#a99a82] hover:border-[#8f6e43] hover:text-[#d6c4a8]'
            }`}
          >
            <BookOpen className="w-4 h-4 text-amber-300" />
            GENERAL ARCHIVES
          </button>
        </div>
      </div>

      {/* Sub-Navigation Bar */}
      <div className="bg-[#120f0d] border-b border-[#433120] px-4 sm:px-6 py-2.5 flex flex-wrap items-center gap-2">
        {mainCategory === 'general' && (
          <>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setGeneralSubTab('all');
              }}
              className={`px-4 py-1.5 rounded font-display text-xs font-bold tracking-wider flex items-center gap-2 cursor-pointer transition-all ${
                generalSubTab === 'all'
                  ? 'btn-bronze-gold text-amber-100 shadow'
                  : 'btn-bronze-stone text-[#cfc2ab]'
              }`}
            >
              <Grid className="w-3.5 h-3.5" />
              ALL CARDS ({cards.length})
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setGeneralSubTab('arena-art');
              }}
              className={`px-4 py-1.5 rounded font-display text-xs font-bold tracking-wider flex items-center gap-2 cursor-pointer transition-all ${
                generalSubTab === 'arena-art'
                  ? 'btn-bronze-gold text-amber-100 shadow'
                  : 'btn-bronze-stone text-[#cfc2ab]'
              }`}
            >
              <ImageIcon className="w-3.5 h-3.5" />
              ARENA &amp; PILE ARTWORK
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setGeneralSubTab('tutorial');
              }}
              className={`px-4 py-1.5 rounded font-display text-xs font-bold tracking-wider flex items-center gap-2 cursor-pointer transition-all ${
                generalSubTab === 'tutorial'
                  ? 'btn-bronze-gold text-amber-100 shadow'
                  : 'btn-bronze-stone text-[#cfc2ab]'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              TUTORIAL GUIDE
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setGeneralSubTab('deleted');
              }}
              className={`px-4 py-1.5 rounded font-display text-xs font-bold tracking-wider flex items-center gap-2 cursor-pointer transition-all ${
                generalSubTab === 'deleted'
                  ? 'btn-bronze-gold text-amber-100 shadow'
                  : 'btn-bronze-stone text-[#cfc2ab]'
              }`}
            >
              <Trash2 className="w-3.5 h-3.5 text-rose-300" />
              DELETED STUFF ({deletedItems.length})
            </button>
          </>
        )}

        {mainCategory === 'art-forge' && (
          <>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setArtForgeSubTab('effect-triggers');
              }}
              className={`px-4 py-1.5 rounded font-display text-xs font-bold tracking-wider flex items-center gap-2 cursor-pointer transition-all ${
                artForgeSubTab === 'effect-triggers'
                  ? 'btn-bronze-gold text-amber-100 shadow'
                  : 'btn-bronze-stone text-[#cfc2ab]'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              EFFECT &amp; ATTACK TRIGGERS
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setArtForgeSubTab('summon-arts');
              }}
              className={`px-4 py-1.5 rounded font-display text-xs font-bold tracking-wider flex items-center gap-2 cursor-pointer transition-all ${
                artForgeSubTab === 'summon-arts'
                  ? 'btn-bronze-gold text-amber-100 shadow'
                  : 'btn-bronze-stone text-[#cfc2ab]'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              SUMMONING ARTS
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setArtForgeSubTab('target-impacts');
              }}
              className={`px-4 py-1.5 rounded font-display text-xs font-bold tracking-wider flex items-center gap-2 cursor-pointer transition-all ${
                artForgeSubTab === 'target-impacts'
                  ? 'btn-bronze-gold text-amber-100 shadow'
                  : 'btn-bronze-stone text-[#cfc2ab]'
              }`}
            >
              <Crosshair className="w-3.5 h-3.5" />
              TARGET IMPACTS
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setArtForgeSubTab('card-forge');
              }}
              className={`px-4 py-1.5 rounded font-display text-xs font-bold tracking-wider flex items-center gap-2 cursor-pointer transition-all ${
                artForgeSubTab === 'card-forge'
                  ? 'btn-bronze-gold text-amber-100 shadow'
                  : 'btn-bronze-stone text-[#cfc2ab]'
              }`}
            >
              <Hammer className="w-3.5 h-3.5" />
              CARD FORGE
            </button>
          </>
        )}

        {mainCategory === 'core-principles' && (
          <>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setCoreSubTab('trigger-abilities');
              }}
              className={`px-4 py-1.5 rounded font-display text-xs font-bold tracking-wider flex items-center gap-2 cursor-pointer transition-all ${
                coreSubTab === 'trigger-abilities'
                  ? 'btn-bronze-gold text-amber-100 shadow'
                  : 'btn-bronze-stone text-[#cfc2ab]'
              }`}
            >
              <Skull className="w-3.5 h-3.5 text-purple-300" />
              TRIGGER ABILITIES
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setCoreSubTab('summoned-tokens');
              }}
              className={`px-4 py-1.5 rounded font-display text-xs font-bold tracking-wider flex items-center gap-2 cursor-pointer transition-all ${
                coreSubTab === 'summoned-tokens'
                  ? 'btn-bronze-gold text-amber-100 shadow'
                  : 'btn-bronze-stone text-[#cfc2ab]'
              }`}
            >
              <Layers className="w-3.5 h-3.5 text-sky-300" />
              SUMMONED TOKENS
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setCoreSubTab('combat-rules');
              }}
              className={`px-4 py-1.5 rounded font-display text-xs font-bold tracking-wider flex items-center gap-2 cursor-pointer transition-all ${
                coreSubTab === 'combat-rules'
                  ? 'btn-bronze-gold text-amber-100 shadow'
                  : 'btn-bronze-stone text-[#cfc2ab]'
              }`}
            >
              <Shield className="w-3.5 h-3.5 text-emerald-300" />
              COMBAT RULES
            </button>
          </>
        )}
      </div>

      {/* Main Content Area */}
      <main className="flex-1 max-w-[1360px] w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* ================= GENERAL ARCHIVES ================= */}
        {mainCategory === 'general' && generalSubTab === 'tutorial' && tutorialCard && (
          <div className="space-y-8">
            <div className="fantasy-panel rounded-xl p-5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <HelpCircle className="w-6 h-6 text-amber-300 shrink-0" />
                <div>
                  <h2 className="font-display text-lg font-bold tracking-wider text-[#f5d28c]">
                    TUTORIAL SHOW: CARD ANATOMY &amp; BATTLE ABILITIES
                  </h2>
                  <p className="text-sm text-[#c8b99f]">
                    Click the small Rarity gem at the bottom-center of the card to preview its effect, or scroll over field cards in Battle Mode to switch ability slots.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <label htmlFor="tutorial-card-select" className="text-xs font-semibold text-[#cbb89a]">
                  Showcase Card:
                </label>
                <select
                  id="tutorial-card-select"
                  value={tutorialCard.id}
                  onChange={(e) => setTutorialCardId(e.target.value)}
                  className="fantasy-inset rounded-md px-3 py-2 text-sm text-[#f3ead8] focus:outline-none focus:ring-2 focus:ring-amber-400"
                >
                  {cards.map((c) => (
                    <option key={c.id} value={c.id} className="bg-[#181412]">
                      {c.name} ({c.rarity})
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={handleRandomTutorialCard}
                  className="btn-bronze-stone px-3.5 py-2 rounded-md flex items-center gap-1.5 text-xs font-bold tracking-wider cursor-pointer whitespace-nowrap"
                >
                  <Shuffle className="w-3.5 h-3.5 text-amber-300" />
                  Random
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 flex flex-col items-center fantasy-panel rounded-xl p-6">
                <div className="mb-3 inline-flex items-center gap-2 px-4 py-1.5 rounded-md bg-[#181412] border border-[#7c613d] text-xs font-display font-bold tracking-wider text-amber-200">
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                  CLICK RARITY GEM TO PREVIEW EFFECT
                </div>

                <GameCard
                  card={tutorialCard}
                  cachedArtMap={cachedArtMap}
                  socketLayout="none"
                  showPowerLabel={getCardStyleSpec(tutorialCard.cardStyle).layout === 'crest-bar'}
                  effectOpen={tutorialEffectOpen}
                  onToggleEffect={() => setTutorialEffectOpen((v) => !v)}
                />

                <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playCardOverlay();
                      setTutorialEffectOpen((v) => !v);
                    }}
                    className="btn-bronze-purple px-5 py-2 rounded-md text-xs font-display font-bold tracking-wider cursor-pointer"
                  >
                    {tutorialEffectOpen ? 'Hide Effect Overlay' : 'Show Effect Overlay'}
                  </button>
                  <button
                    type="button"
                    disabled={regenBusyKey === tutorialCard.artKey}
                    onClick={() => handleRegenCardArt(tutorialCard)}
                    className="btn-bronze-gold px-4 py-2 rounded-md text-xs font-display font-bold tracking-wider cursor-pointer disabled:opacity-50"
                  >
                    {regenBusyKey === tutorialCard.artKey ? 'Painting AI Art...' : 'Regenerate Art'}
                  </button>
                </div>
                {regenError && (
                  <p className="mt-2 text-xs text-rose-300 text-center max-w-xs">{regenError}</p>
                )}
              </div>

              <div className="lg:col-span-7 space-y-6">
                <div className="fantasy-panel rounded-xl p-6">
                  <h3 className="font-display text-lg font-bold tracking-wider text-[#f5d28c] mb-4">
                    CARD ANATOMY BREAKDOWN
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                    <div className="fantasy-inset rounded-lg p-3.5">
                      <div className="font-display text-xs font-bold text-amber-300 mb-1">
                        1. TOP-LEFT · NAME &amp; TYPE
                      </div>
                      <p className="text-[#d6c9b2]">
                        Displays the Element Emblem, Card Name (<strong>{tutorialCard.name}</strong>), and Element/Type (<strong>{tutorialCard.element}</strong>).
                      </p>
                    </div>
                    <div className="fantasy-inset rounded-lg p-3.5">
                      <div className="font-display text-xs font-bold text-sky-300 mb-1">
                        2. TOP-RIGHT · POWER (0–100)
                      </div>
                      <p className="text-[#d6c9b2]">
                        Overall power rating from 0 to 100 (currently <strong className="tabular-nums">{formatStatDisplay(tutorialCard.power)}</strong>), scaling ability potency across all 9 battlefield slots.
                      </p>
                    </div>
                    <div className="fantasy-inset rounded-lg p-3.5">
                      <div className="font-display text-xs font-bold text-rose-300 mb-1">
                        3. BOTTOM · ATTACK &amp; HEALTH (0–1000)
                      </div>
                      <p className="text-[#d6c9b2]">
                        Attack (<strong className="tabular-nums">{formatStatDisplay(tutorialCard.attack)}</strong>) and Health (<strong className="tabular-nums">{formatStatDisplay(tutorialCard.health)}</strong>) determine combat trades and commander damage in Battle Mode.
                      </p>
                    </div>
                    <div className="fantasy-inset rounded-lg p-3.5">
                      <div className="font-display text-xs font-bold text-purple-300 mb-1">
                        4. BATTLE WHEEL · RARITY GEM
                      </div>
                      <p className="text-[#d6c9b2]">
                        Hover field cards and scroll to rotate through up to 5 active Battle Wheel abilities, or click the Rarity gem to read the card effect overlay.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="fantasy-panel rounded-xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-display text-lg font-bold tracking-wider text-[#f5d28c]">
                      BATTLE ABILITY WHEEL (5 SLOTS)
                    </h3>
                    <span className="font-mono-nums text-xs font-bold text-amber-200">
                      ACTIVE SLOTS ({tutorialWheelSlots.filter((s) => isWheelSlotActive(s)).length}/5)
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
                    {tutorialWheelSlots.map((slot, idx) => {
                      const effectId = slot.effectId;
                      const active = isWheelSlotActive(slot) && effectId !== null;
                      const meta = active && effectId ? WHEEL_EFFECT_META[effectId] : null;
                      const resolvedValue =
                        active && effectId ? resolveSlotValue(slot, effectId) : 0;
                      return (
                        <div
                          key={`tutorial-slot-${idx}`}
                          className={`fantasy-inset rounded-lg p-3 flex flex-col items-center text-center gap-2 ${
                            active ? '' : 'opacity-50'
                          }`}
                        >
                          <div className="text-[10px] font-display font-bold tracking-wider text-[#9f8f76]">
                            SLOT {idx + 1}
                          </div>
                          {meta && effectId ? (
                            <>
                              <WheelEffectBadge effectId={effectId} size="sm" />
                              <div className="font-display text-xs font-bold text-[#f3ead8]">
                                {meta.label}
                              </div>
                              <div className="text-[11px] font-semibold text-amber-300">
                                {meta.formatShortDetail(resolvedValue)}
                              </div>
                              <p className="text-[11px] text-[#b8aa93] leading-snug">
                                {meta.formatEffectTextLine(resolvedValue) ||
                                  'Standard combat strike using the unit’s Attack rating.'}
                              </p>
                            </>
                          ) : (
                            <div className="py-4 text-[11px] text-[#8a7d6a]">
                              Empty Slot — skipped when scrolling in Battle Mode
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* ================= EXTRACT X & APP INSTRUCTIONS ================= */}
                <div className="fantasy-panel rounded-xl p-6 space-y-6">
                  <div className="flex items-center gap-3 border-b border-[#5b472f]/50 pb-4">
                    <Sparkles className="w-6 h-6 text-amber-300 shrink-0" />
                    <div>
                      <h3 className="font-display text-lg font-bold tracking-wider text-[#f5d28c]">
                        APP INSTRUCTIONS &amp; EXTRACT X PROTOCOL
                      </h3>
                      <p className="text-xs text-[#c8b99f]">
                        Comprehensive operational guide for card forging, battle mechanics, and asset extraction patterns.
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="fantasy-inset rounded-lg p-4 space-y-3">
                      <h4 className="font-display text-sm font-bold text-amber-300 flex items-center gap-2">
                        <Hammer className="w-4 h-4" />
                        1. The Extract X Protocol &amp; New Character Creation
                      </h4>
                      <div className="rounded-md border border-amber-500/40 bg-amber-950/30 px-3 py-2 text-xs text-amber-100 leading-relaxed">
                        <strong>Strict Rule:</strong> Never do Extract X without following every instruction below — <strong>always generate dedicated Lv 1–6 portraits immediately</strong> during the same build and never defer portraits to a later turn or substitute filtered clones.
                      </div>
                      <p className="text-xs text-[#d6c9b2] leading-relaxed">
                        <strong>Extract X means create a brand-new character:</strong> add one new character with 6 levels (Lv 1 through Lv 6), and every level gets everything — its own portrait, frame, crest button, power seal, stats, and sockets. Each Extract X update adds a batch of <strong>new characters</strong> (15 in the latest update). When an image attachment or character batch is provided under the name <strong>&quot;Extract X&quot;</strong> (or when requested to forge new evolution characters), the workflow executes every mandatory step in full:
                      </p>
                      <ul className="text-xs text-[#c8b99f] space-y-1.5 list-disc list-inside">
                        <li><strong>Always Generate Unique Lv 1–6 Portraits Immediately:</strong> Every character MUST receive dedicated, distinct artwork for EVERY level from Lv 1 through Lv 6 showing clear visual progression (apprentice/hatchling at Lv 1 &rarr; seasoned vanguard &rarr; champion &rarr; mythic sovereign apex at Lv 6). Always generate a 3&times;2 evolution sheet per character, slice all 6 cells cleanly into square Lv 1–6 portraits, register distinct portrait files in the art registry, and never reuse or tint-clone one base image across levels.</li>
                        <li><strong>Creative Varied Starting Power:</strong> Characters must NOT all start at the same flat Power. Each character receives a unique, lore-fitting starting Power and whole-integer stat curve based on archetype (e.g. 4 for rapid void reapers, 5 for agile hunters, 6 for shadow beasts, 7 for sirens, 9 for magma drakes, 10 for solar phoenixes, 11 for seraphs, 14 for fortress golems) with zero UI decimals.</li>
                        <li><strong>Complete 6-Tier Component Suite:</strong> Forges all 6 evolved frames (Lv 1–6) with distinct geometry and metallic gunmetal finishes, 6 center crest buttons with custom SVG emblems, 6 sculpted power seals, 1 custom card style, and 1 bespoke element medallion.</li>
                        <li><strong>Clean Seed Cards &amp; Full Presets:</strong> Creates all 6 progression seed cards with whole-integer stats and empty default effect descriptions (secondary elements unlock at Lv 5–6), wired into Load Forge Preset and Full Character Presets.</li>
                        <li><strong>Extract X Batch Standard:</strong> Every Extract X update adds a batch of new characters, each fully equipped with a custom 3&times;2 evolution sheet sliced into 6 unique level portraits. Latest batch (15 characters, 90 portraits): Bristleback (Ironhide War Boar), Noctua (Moonmoth Matriarch), Lokomar (Ironbound Steam Golem), Aerissa (Storm Harpy), Petriss (Stone Basilisk), Medusara (Petrifying Gorgon), Khimara (Triad Chimera), Alarion (Storm Pegasus), Vektis (Void Mantis), Prismal (Living Prism), Nix (Void Panther), Borin (Emberforge Dwarf), Aeliana (Thornwood Elf Ranger), Malachar (Hexblood Warlock), and Ignissa (Magma Elemental) — following the previous Nerion-to-Elkarion batch, the Kitsara-to-Gorokan batch, the Thalassor-to-Chelonar batch, the Morgatha/Kenjira batch, and the earlier 5-character batch (Tidemir, Zephyra, Gravehowl, Ironvow, Pyresoul), all under the same Extract X name.</li>
                      </ul>
                    </div>

                    <div className="fantasy-inset rounded-lg p-4 space-y-3">
                      <h4 className="font-display text-sm font-bold text-sky-300 flex items-center gap-2">
                        <Layers className="w-4 h-4" />
                        2. Card Forge, Presets &amp; Dynamic Library Effects
                      </h4>
                      <p className="text-xs text-[#d6c9b2] leading-relaxed">
                        Customize visual styles and build exact card mechanics directly in the Library:
                      </p>
                      <ul className="text-xs text-[#c8b99f] space-y-1.5 list-disc list-inside">
                        <li><strong>Dynamic Effect Text:</strong> All default cards begin with zero effects and empty effect text. Assigning an Attack, Trigger, or Wheel ability in the Library automatically updates the card&apos;s effect description (such as &quot;Draw Ability : 5 Cards&quot;).</li>
                        <li><strong>5-Socket Ability Wheel:</strong> Toggle Slot 1 physical strikes or configure Slots 2–5 abilities with custom potency and durations. In Tactical Battle, scroll over a field card to open the wheel, highlight an ability, and release/close the wheel to trigger it cleanly.</li>
                        <li><strong>Full Character Presets &amp; Scrollable Gallery:</strong> Use <em>Full Character Presets</em> to browse every character with collapsible Lv 1–6 rows, and browse portraits smoothly inside the scrollable Card Forge gallery.</li>
                      </ul>
                    </div>

                    <div className="fantasy-inset rounded-lg p-4 space-y-3">
                      <h4 className="font-display text-sm font-bold text-emerald-300 flex items-center gap-2">
                        <Shield className="w-4 h-4" />
                        3. Tactical Battle, Previews &amp; General Archives
                      </h4>
                      <p className="text-xs text-[#d6c9b2] leading-relaxed">
                        Turn-based combat, inspection controls, and arena customization:
                      </p>
                      <ul className="text-xs text-[#c8b99f] space-y-1.5 list-disc list-inside">
                        <li><strong>3-Tier Card Previews &amp; Clean Right-Click:</strong> Hover any card or Deck Editor/Hero slot for the quick small hover zoom (customizable timing and size), hold hover up to 6 seconds for the longer hover preview, or right-click for the big card preview (with native browser menus disabled on the battlefield).</li>
                        <li><strong>Arena, Pile &amp; Visual Tabs:</strong> Arena &amp; Pile art customization lives inside <em>General Archives</em>, while <em>Target Impacts</em> sits right after <em>Summoning Arts</em> in Visual Effects.</li>
                        <li><strong>Power Economy &amp; Controls:</strong> Player and enemy power scales by +2 per turn (Turn 1 = 2 Power), with Fullscreen mode and Admin Backup/Restore in Settings.</li>
                      </ul>
                    </div>

                    <div className="fantasy-inset rounded-lg p-4 space-y-3">
                      <h4 className="font-display text-sm font-bold text-purple-300 flex items-center gap-2">
                        <Trash2 className="w-4 h-4" />
                        4. Deleted Stuff Archive &amp; Restore
                      </h4>
                      <p className="text-xs text-[#d6c9b2] leading-relaxed">
                        Accidentally deleted a card or forge preset?
                      </p>
                      <ul className="text-xs text-[#c8b99f] space-y-1.5 list-disc list-inside">
                        <li><strong>General Archive:</strong> Every deleted item across the app is safely archived in the &quot;Deleted Stuff&quot; tab under General Archives.</li>
                        <li><strong>One-Click Restore:</strong> Click the Restore button on any archived card or preset to instantly return it to your active library or preset selector.</li>
                      </ul>
                    </div>
                  </div>

                  {/* Monster Leveling & Average Card Power Benchmark Table (Lv 1–6) */}
                  <div className="fantasy-inset rounded-lg p-4 space-y-3 border border-[#5b472f]/60">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h4 className="font-display text-sm font-bold text-amber-200 tracking-wider">
                          5. MONSTER LEVELING &amp; AVERAGE POWER BENCHMARK (LV 1–6)
                        </h4>
                        <p className="text-xs text-[#c8b99f] mt-0.5">
                          Example of how a monster levels up from Lv 1 to Lv 6 and the average card Attack, Health, and Power curve across all monsters in Abyssal Legends.
                        </p>
                      </div>
                      <span className="text-[10px] font-display font-bold tracking-wider px-2.5 py-1 rounded border border-amber-500/40 bg-[#1c1610] text-amber-200">
                        AVERAGE MONSTER CURVE
                      </span>
                    </div>

                    <div className="overflow-x-auto rounded-lg border border-[#3e3123] bg-[#0e0c0a]">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="border-b border-[#34291d] text-[#a9987e] font-display tracking-wider text-[11px]">
                            <th className="py-2.5 px-3">Level</th>
                            <th className="py-2.5 px-3">Attack (Gain)</th>
                            <th className="py-2.5 px-3">Health (Gain)</th>
                            <th className="py-2.5 px-3">Power (Gain)</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#241c14] font-mono-nums">
                          {computeEvolutionStatProgression().map((row) => (
                            <tr
                              key={`tutorial-benchmark-lv${row.level}`}
                              className="hover:bg-[#19140f] transition-colors text-[#f3ead8]"
                            >
                              <td className="py-2 px-3 font-display font-bold text-amber-200">
                                Lv {row.level}
                              </td>
                              <td className="py-2 px-3 whitespace-nowrap">
                                <span className="font-bold">{formatStatDisplay(row.attack)}</span>{' '}
                                <span className="italic text-[#a69882]">
                                  ({row.level === 1 ? 'base' : `+${formatStatDisplay(row.attackGain)}`})
                                </span>
                              </td>
                              <td className="py-2 px-3 whitespace-nowrap">
                                <span className="font-bold">{formatStatDisplay(row.health)}</span>{' '}
                                <span className="italic text-[#a69882]">
                                  ({row.level === 1 ? 'base' : `+${formatStatDisplay(row.healthGain)}`})
                                </span>
                              </td>
                              <td className="py-2 px-3 whitespace-nowrap">
                                <span className="font-bold">{formatStatDisplay(row.power)}</span>{' '}
                                <span className="italic text-[#a69882]">
                                  ({row.level === 1 ? 'base' : `+${formatStatDisplay(row.powerGain)}`})
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {mainCategory === 'general' && generalSubTab === 'all' && (
          <div className="space-y-6">
            <div className="fantasy-panel rounded-xl p-4 flex flex-wrap items-center justify-between gap-4">
              <div className="relative flex-1 min-w-[240px]">
                <Search className="w-4 h-4 text-[#a9987e] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search cards by name or effect..."
                  aria-label="Search cards"
                  className="w-full fantasy-inset rounded-lg pl-9 pr-3 py-2 text-sm text-[#f3ead8] placeholder-[#827460] focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <select
                  value={rarityFilter}
                  onChange={(e) => setRarityFilter(e.target.value as 'ALL' | RarityTier)}
                  aria-label="Filter by rarity"
                  className="fantasy-inset rounded-lg px-3 py-2 text-sm text-[#f3ead8]"
                >
                  <option value="ALL" className="bg-[#181412]">All Rarities</option>
                  <option value="COMMON" className="bg-[#181412]">Common</option>
                  <option value="UNCOMMON" className="bg-[#181412]">Uncommon</option>
                  <option value="RARE" className="bg-[#181412]">Rare</option>
                  <option value="EPIC" className="bg-[#181412]">Epic</option>
                  <option value="LEGENDARY" className="bg-[#181412]">Legendary</option>
                </select>

                <select
                  value={elementFilter}
                  onChange={(e) => setElementFilter(e.target.value as 'ALL' | ElementType)}
                  aria-label="Filter by element"
                  className="fantasy-inset rounded-lg px-3 py-2 text-sm text-[#f3ead8]"
                >
                  <option value="ALL" className="bg-[#181412]">All Elements</option>
                  <option value="DARK" className="bg-[#181412]">Dark</option>
                  <option value="POISON / DARK" className="bg-[#181412]">Poison / Dark</option>
                  <option value="FIRE" className="bg-[#181412]">Fire</option>
                  <option value="LIGHT" className="bg-[#181412]">Light</option>
                  <option value="LIGHTNING" className="bg-[#181412]">Lightning</option>
                  <option value="FROST" className="bg-[#181412]">Frost</option>
                  <option value="EARTH" className="bg-[#181412]">Earth</option>
                </select>
              </div>
            </div>

            {filteredCards.length === 0 ? (
              <div className="fantasy-panel rounded-xl p-12 text-center">
                <p className="font-display text-lg text-[#d8c8ae]">
                  No cards match your current filters.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 justify-items-center">
                {filteredCards.map((card) => (
                  <div key={card.id} className="flex flex-col items-center gap-2.5">
                    <GameCard
                      card={card}
                      cachedArtMap={cachedArtMap}
                      compact
                      socketLayout="none"
                      showPowerLabel={getCardStyleSpec(card.cardStyle).layout === 'crest-bar'}
                    />
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          soundEngine.playClick();
                          setEditingForgeCardId(card.id);
                          setMainCategory('art-forge');
                          setArtForgeSubTab('card-forge');
                        }}
                        className="btn-bronze-stone px-3 py-1 rounded text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5 text-amber-300" />
                        Modify
                      </button>
                      {onDeleteCustomCard && (
                        <button
                          type="button"
                          onClick={() => {
                            soundEngine.playClick();
                            if (editingForgeCardId === card.id) {
                              setEditingForgeCardId(null);
                            }
                            onDeleteCustomCard(card.id);
                          }}
                          aria-label={`Delete card ${card.name}`}
                          className="btn-bronze-crimson px-2.5 py-1 rounded text-xs flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Delete
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ================= GENERAL ARCHIVES → DELETED STUFF ================= */}
        {mainCategory === 'general' && generalSubTab === 'deleted' && (
          <div className="space-y-6">
            <div className="fantasy-panel rounded-xl p-5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Trash2 className="w-6 h-6 text-rose-300 shrink-0" />
                <div>
                  <h2 className="font-display text-lg font-bold tracking-wider text-[#f5d28c]">
                    DELETED STUFF ARCHIVE
                  </h2>
                  <p className="text-sm text-[#c8b99f]">
                    Everything deleted via a Delete button across the game is preserved here. Click Restore on any item to bring it back.
                  </p>
                </div>
              </div>
              <span className="px-3 py-1 rounded border border-[#5b472f] bg-[#16120f] font-display text-xs font-bold tracking-wider text-amber-200">
                {deletedItems.length} {deletedItems.length === 1 ? 'ITEM' : 'ITEMS'}
              </span>
            </div>

            {deletedItems.length === 0 ? (
              <div className="fantasy-panel rounded-xl p-12 text-center space-y-2">
                <p className="font-display text-lg text-[#d8c8ae]">
                  No deleted items in the archive.
                </p>
                <p className="text-xs text-[#9b8c76]">
                  Deleted forged cards and forge presets will appear here with a Restore button.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 justify-items-center">
                {deletedItems.map((item) => {
                  const deletedLabel = new Date(item.deletedAt).toLocaleString(undefined, {
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  });

                  if (item.kind === 'card') {
                    return (
                      <div key={item.id} className="flex flex-col items-center gap-2.5">
                        <GameCard
                          card={item.card}
                          cachedArtMap={cachedArtMap}
                          compact
                          socketLayout="none"
                          showPowerLabel={
                            getCardStyleSpec(item.card.cardStyle).layout === 'crest-bar'
                          }
                        />
                        <div className="text-[10.5px] font-display tracking-wider text-[#b5a58d] text-center">
                          CARD · Deleted {deletedLabel}
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            soundEngine.playCardOverlay();
                            onRestoreDeletedItem?.(item.id);
                          }}
                          className="btn-bronze-gold px-4 py-1.5 rounded text-xs font-display font-bold tracking-wider flex items-center gap-1.5 cursor-pointer"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          Restore
                        </button>
                      </div>
                    );
                  }

                  return (
                    <div
                      key={item.id}
                      className="fantasy-panel rounded-xl p-4 w-full max-w-[270px] flex flex-col justify-between gap-3 border border-[#6e5635]"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="px-2 py-0.5 rounded border border-amber-500/40 bg-amber-950/50 text-[10px] font-display font-bold tracking-wider text-amber-200">
                            FORGE PRESET
                          </span>
                          <span className="text-[10px] text-[#9b8c76]">{deletedLabel}</span>
                        </div>
                        <h3 className="font-display text-base font-bold tracking-wider text-[#f3cf88] truncate">
                          {item.preset.name}
                        </h3>
                        <div className="fantasy-inset rounded-lg p-2.5 text-xs text-[#cbb89a] space-y-1">
                          <div className="flex justify-between">
                            <span>Power / ATK / HP</span>
                            <span className="font-mono-nums text-amber-200 font-bold">
                              P{item.preset.power} · {item.preset.attack}/{item.preset.health}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span>Card Size</span>
                            <span className="font-mono-nums text-[#efe2c8]">
                              {item.preset.cardWidth}×{item.preset.cardHeight}%
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span>Style / Frame</span>
                            <span className="text-[#efe2c8] uppercase">
                              {item.preset.cardFrame}
                            </span>
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          soundEngine.playCardOverlay();
                          onRestoreDeletedItem?.(item.id);
                        }}
                        className="w-full btn-bronze-gold px-4 py-2 rounded text-xs font-display font-bold tracking-wider flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        Restore
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ================= GENERAL ARCHIVES → ARENA & PILE ARTWORK ================= */}
        {mainCategory === 'general' && generalSubTab === 'arena-art' && (
          <div className="space-y-6">
            <div className="fantasy-panel rounded-xl p-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-lg font-bold tracking-wider text-[#f5d28c]">
                  ARENA, CARD BACK, DECK &amp; GRAVEYARD ARTWORK
                </h2>
                <p className="text-sm text-[#c8b99f]">
                  Regenerate dark-fantasy illustrations via Gemini AI or upload custom artwork stored locally across sessions.
                </p>
              </div>
              {regenError && (
                <p className="text-xs text-rose-300 font-semibold">{regenError}</p>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {ARENA_ART_ASSETS.map((asset) => {
                const isCustomCached = Boolean(cachedArtMap[asset.key]);
                const resolvedSrc = cachedArtMap[asset.key] || asset.fallbackUrl;
                const isBusy = regenBusyKey === asset.key;

                return (
                  <div
                    key={asset.key}
                    className="fantasy-panel rounded-xl p-4 sm:p-5 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-display text-base font-bold tracking-wider text-[#f3cf88]">
                            {asset.title}
                          </h3>
                          <p className="text-xs text-[#b5a58d]">{asset.subtitle}</p>
                        </div>
                        <span
                          className={`shrink-0 px-2 py-0.5 rounded text-[10px] font-bold border ${
                            isCustomCached
                              ? 'bg-emerald-950/80 text-emerald-300 border-emerald-500/40'
                              : 'bg-[#1a1612] text-[#b9a78e] border-[#5f4a2e]'
                          }`}
                        >
                          {isCustomCached ? 'Cached Custom' : 'Bundled'}
                        </span>
                      </div>

                      <div className="flex items-center justify-center rounded-lg bg-[#090b10] border border-[#4a3a26] p-3 min-h-[190px]">
                        <div
                          className={`relative overflow-hidden rounded-lg border-2 border-[#7b603b] shadow-[0_12px_26px_rgba(0,0,0,0.8)] ${asset.frameAspect}`}
                        >
                          <img
                            src={resolvedSrc}
                            alt={asset.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => {
                          soundEngine.playClick();
                          if (asset.key === 'card-back') {
                            setAssigningCardBack({
                              key: 'card-back',
                              title: 'Card Backs Collection',
                              src: resolvedSrc,
                            });
                          } else {
                            setModifyingAsset({
                              key: asset.key,
                              title: asset.title,
                              prompt: AI_ART_PROMPTS[asset.key]?.prompt || asset.subtitle,
                            });
                          }
                        }}
                        className="flex-1 min-w-[130px] btn-bronze-gold px-3 py-2 rounded font-display text-xs font-bold tracking-wider flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        {isBusy ? 'Painting AI...' : asset.key === 'card-back' ? 'Card Backs Collection' : 'Modify Artwork'}
                      </button>

                      {onUploadArtKey && (
                        <label className="btn-bronze-stone px-3 py-2 rounded font-display text-xs font-bold tracking-wider flex items-center gap-1.5 cursor-pointer">
                          <Upload className="w-3.5 h-3.5 text-amber-300" />
                          Upload
                          <input
                            type="file"
                            accept="image/*"
                            aria-label={`Upload custom art for ${asset.title}`}
                            onChange={(e) => handleFileUpload(asset.key, e)}
                            className="sr-only"
                          />
                        </label>
                      )}

                      {isCustomCached && onResetArtKey && (
                        <button
                          type="button"
                          onClick={() => {
                            soundEngine.playClick();
                            void onResetArtKey(asset.key);
                          }}
                          aria-label={`Reset ${asset.title} art to default`}
                          className="btn-bronze-crimson px-2.5 py-2 rounded text-xs font-bold flex items-center gap-1 cursor-pointer"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          Reset
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {mainCategory === 'art-forge' && artForgeSubTab === 'effect-triggers' && (
          <div className="space-y-6">
            {/* Workflow banner */}
            <div className="fantasy-panel rounded-xl p-5 sm:p-6">
              <h2 className="font-display text-xl font-bold tracking-wider text-[#f5d28c] mb-2">
                EFFECT &amp; ATTACK TRIGGERS - VISUAL ARTWORK &amp; VFX FORGE
              </h2>
              <p className="text-sm text-[#c8b99f]">
                Customize visual aura artwork, attack &amp; cast VFX beams, and duration for any
                ability slot configured on a card in Core Principles. Pick a card, choose one of
                its active abilities (such as Strike Mode or Draw Cards), pair any aura or beam art
                to it, and apply.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 items-start">
              {/* ============ 1. SELECT CARD ============ */}
              <section className="rounded-xl border border-amber-400/60 bg-gradient-to-b from-[#1d1813] to-[#12100d] p-4 shadow-[0_0_18px_rgba(251,191,36,0.12)] flex flex-col gap-3">
                <h3 className="font-display text-sm font-bold tracking-wider text-[#f3cf88]">
                  1. SELECT CARD
                </h3>

                <div className="relative">
                  <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#8a7d6a] pointer-events-none" />
                  <input
                    id="forge-effect-card-search"
                    type="text"
                    value={forgeSearch}
                    onChange={(e) => setForgeSearch(e.target.value)}
                    placeholder="Search Name, Effect, Stats..."
                    aria-label="Search cards for visual effect and attack artwork"
                    className={`${FILTER_INPUT_CLASS} w-full pl-8`}
                  />
                </div>

                <div>
                  <span className={FILTER_LABEL_CLASS}>ELEMENT / TYPE:</span>
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        setForgeElement('ALL');
                      }}
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider border cursor-pointer transition-colors ${
                        forgeElement === 'ALL'
                          ? 'bg-amber-400/90 text-[#241a0c] border-amber-200'
                          : 'bg-[#1d1813] text-[#cfc1a8] border-[#5b472f] hover:border-amber-400/70'
                      }`}
                    >
                      All
                    </button>
                    {effectElements.map((el) => (
                      <button
                        key={el}
                        type="button"
                        onClick={() => {
                          soundEngine.playClick();
                          setForgeElement(el);
                        }}
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider border cursor-pointer transition-colors inline-flex items-center gap-1 ${
                          forgeElement === el
                            ? 'bg-amber-400/90 text-[#241a0c] border-amber-200'
                            : 'bg-[#1d1813] text-[#cfc1a8] border-[#5b472f] hover:border-amber-400/70'
                        }`}
                      >
                        <ElementEmblem element={el} className="w-3.5 h-3.5" />
                        {elementChipLabel(el)}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="col-span-2">
                    <label className={FILTER_LABEL_CLASS} htmlFor="forge-effect-rarity">
                      RARITY:
                    </label>
                    <select
                      id="forge-effect-rarity"
                      value={forgeRarity}
                      onChange={(e) => setForgeRarity(e.target.value as 'ALL' | RarityTier)}
                      className={`${FILTER_INPUT_CLASS} w-full cursor-pointer`}
                    >
                      {RARITY_OPTIONS.map((r) => (
                        <option key={r} value={r} className="bg-[#181412]">
                          {r === 'ALL' ? 'All Rarities' : r.charAt(0) + r.slice(1).toLowerCase()}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <span className={FILTER_LABEL_CLASS}>POWER:</span>
                    <div className="flex items-center gap-1 text-[10px] text-[#8a7d6a]">
                      <input
                        type="number"
                        min={0}
                        max={100}
                        value={forgePowerMin}
                        onChange={(e) => setForgePowerMin(e.target.value)}
                        aria-label="Minimum power"
                        className={`${FILTER_INPUT_CLASS} w-14`}
                      />
                      <span>-</span>
                      <input
                        type="number"
                        min={0}
                        max={100}
                        value={forgePowerMax}
                        onChange={(e) => setForgePowerMax(e.target.value)}
                        aria-label="Maximum power"
                        className={`${FILTER_INPUT_CLASS} w-14`}
                      />
                    </div>
                  </div>

                  <div>
                    <span className={FILTER_LABEL_CLASS}>ATTACK:</span>
                    <div className="flex items-center gap-1 text-[10px] text-[#8a7d6a]">
                      <input
                        type="number"
                        min={0}
                        max={1000}
                        step={10}
                        value={forgeAttackMin}
                        onChange={(e) => setForgeAttackMin(e.target.value)}
                        aria-label="Minimum attack"
                        className={`${FILTER_INPUT_CLASS} w-16`}
                      />
                      <span>-</span>
                      <input
                        type="number"
                        min={0}
                        max={1000}
                        step={10}
                        value={forgeAttackMax}
                        onChange={(e) => setForgeAttackMax(e.target.value)}
                        aria-label="Maximum attack"
                        className={`${FILTER_INPUT_CLASS} w-16`}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-display font-bold tracking-wider text-[#f3cf88] tabular-nums">
                    {filteredForgeCards.length} / {cards.length} CARDS SHOWN
                  </span>
                  <button
                    type="button"
                    onClick={clearForgeFilters}
                    className="inline-flex items-center gap-1 text-[10px] font-bold tracking-wider text-[#8a7d6a] hover:text-rose-300 cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    CLEAR
                  </button>
                </div>

                <div className="max-h-[460px] overflow-y-auto overflow-x-auto pr-1 pb-1">
                  {filteredForgeCards.length === 0 ? (
                    <div className="fantasy-inset rounded-lg py-8 px-3 text-center text-[11px] text-[#b8aa93]">
                      No cards match those filters.
                    </div>
                  ) : (
                    <div className="grid grid-cols-[repeat(auto-fill,minmax(80px,1fr))] justify-items-center gap-x-1.5 gap-y-3 pt-2">
                      {filteredForgeCards.map((card) => {
                        const isSelected = selectedForgeCardId === card.id;
                        return (
                          <div key={card.id} className="relative flex justify-center">
                            <BattleCardTile
                              card={card}
                              cachedArtMap={cachedArtMap}
                              variant="hand"
                              cardScale={0.64}
                              namePlateWrap
                              isSelected={isSelected}
                              ariaLabel={`Select ${card.name} for effect & attack artwork`}
                              onClick={() => {
                                soundEngine.playClick();
                                setSelectedForgeCardId(card.id);
                                setSelectedEffectCardId(card.id);
                              }}
                              onHoverStart={(el) =>
                                setEffectInspect({ card, rect: el.getBoundingClientRect() })
                              }
                              onHoverEnd={() => setEffectInspect(null)}
                            />
                            {isSelected && (
                              <span
                                aria-hidden="true"
                                className="pointer-events-none absolute -top-1 -right-1 w-5 h-5 rounded-full bg-amber-400 border-2 border-[#241a0c] flex items-center justify-center shadow-[0_2px_8px_rgba(0,0,0,0.7)]"
                              >
                                <Check className="w-3 h-3" strokeWidth={4} />
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                <div className="fantasy-inset rounded-lg px-3 py-2 text-[11px] text-[#cbb89a]">
                  {selectedForgeCard ? (
                    <>
                      Selected:{' '}
                      <strong className="text-amber-200">{selectedForgeCard.name}</strong> (
                      {selectedForgeCard.rarity})
                    </>
                  ) : (
                    <span className="text-[#8a7d6a]">No card selected yet — click one above.</span>
                  )}
                </div>
              </section>

              {/* ============ 2. CHOOSE CONFIGURED ABILITY ============ */}
              <section className="rounded-xl border border-amber-400/60 bg-gradient-to-b from-[#1d1813] to-[#12100d] p-4 shadow-[0_0_18px_rgba(251,191,36,0.12)] flex flex-col gap-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display text-sm font-bold tracking-wider text-[#f3cf88]">
                      2. CHOOSE CONFIGURED ABILITY
                    </h3>
                    <p className="text-[10.5px] text-[#a7977e] mt-0.5">
                      Driven by {selectedForgeCard?.name ?? 'this card'}&apos;s active slots in Core Principles
                    </p>
                  </div>
                  {selectedForgeCard && (
                    <span className="shrink-0 px-2 py-0.5 rounded bg-black/50 border border-[#5a442e] font-display text-[10px] font-bold tracking-wider text-amber-200 tabular-nums">
                      {forgeActiveSlots.length} / 5 ACTIVE
                    </span>
                  )}
                </div>

                {selectedForgeCard ? (
                  forgeActiveSlots.length > 0 ? (
                    <div className="flex flex-col gap-2">
                      {forgeActiveSlots.map((slot) => {
                        const effId = slot.effectId!;
                        const meta = WHEEL_EFFECT_META[effId];
                        const isSelected = selectedForgeEffectId === effId;
                        const savedAuraId = forgeEffectArtByWheel[effId] ?? 'none';
                        const savedAttackId = forgeAttackArtByWheel[effId] ?? 'element';
                        const savedAuraLabel =
                          visualArtOptionById(savedAuraId)?.label ?? 'NO VISUAL ARTWORK';
                        const savedAtkLabel =
                          ATTACK_ART_OPTIONS.find((o) => o.id === savedAttackId)?.label ??
                          'CARD ELEMENT';

                        return (
                          <button
                            key={`forge-ability-slot-${slot.slotNumber}`}
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() => handleSelectForgeAbility(effId)}
                            className={`w-full px-3 py-2.5 rounded-lg border flex items-center gap-2.5 cursor-pointer transition-all text-left ${
                              isSelected
                                ? 'bg-gradient-to-b from-[#4a3620] to-[#241a10] border-amber-400 shadow-[0_0_14px_rgba(251,191,36,0.35)]'
                                : 'bg-[#181310] border-[#5a442e] hover:border-[#8f6e43] hover:bg-[#1d1712]'
                            }`}
                          >
                            <WheelEffectBadge effectId={effId} size="sm" />
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <span className="text-[9px] font-display font-bold tracking-wider px-1.5 py-0.5 rounded bg-black/50 border border-[#5a442e] text-amber-200">
                                  SLOT {slot.slotNumber}
                                </span>
                                <span
                                  className={`font-display text-[11px] sm:text-xs font-bold tracking-wider ${
                                    isSelected ? 'text-amber-100' : 'text-[#cfc2ab]'
                                  }`}
                                >
                                  {meta.label}
                                </span>
                              </div>
                              <div className="text-[10px] text-[#a7977e] truncate mt-0.5">
                                {meta.formatShortDetail(resolveSlotValue(slot))} · {(slot.durationMs / 1000).toFixed(1)}s
                              </div>
                              <div className="text-[9.5px] text-sky-300/90 truncate mt-0.5">
                                Aura: {savedAuraLabel} · Beam: {savedAtkLabel}
                              </div>
                            </div>
                            {isSelected && (
                              <span
                                aria-hidden="true"
                                className="w-5 h-5 rounded-full bg-amber-400 border border-amber-200 text-[#241a0c] flex items-center justify-center shrink-0 shadow-[0_2px_8px_rgba(0,0,0,0.7)]"
                              >
                                <Check className="w-3 h-3" strokeWidth={4} />
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="fantasy-inset rounded-lg py-6 px-3 text-center space-y-2.5">
                      <p className="text-[11px] text-[#cbb89a]">
                        No active abilities are enabled on{' '}
                        <strong className="text-amber-200">{selectedForgeCard.name}</strong> yet.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          soundEngine.playClick();
                          setSelectedEffectCardId(selectedForgeCard.id);
                          setMainCategory('core-principles');
                          setCoreSubTab('trigger-abilities');
                        }}
                        className="btn-bronze-gold px-3 py-1.5 rounded font-display text-[10.5px] font-bold tracking-wider cursor-pointer"
                      >
                        Configure Slots in Core Principles
                      </button>
                    </div>
                  )
                ) : (
                  <div className="fantasy-inset rounded-lg py-8 px-3 text-center text-[11px] text-[#b8aa93]">
                    Select a card in step 1 to view its configured abilities.
                  </div>
                )}

                {selectedForgeCard && forgeActiveSlots.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setSelectedEffectCardId(selectedForgeCard.id);
                      setMainCategory('core-principles');
                      setCoreSubTab('trigger-abilities');
                    }}
                    className="w-full px-3 py-2 rounded-lg border border-[#5a442e] bg-[#16120e] hover:border-amber-400/70 text-[10.5px] font-display font-bold tracking-wider text-[#d9c7a6] hover:text-amber-200 cursor-pointer transition-colors inline-flex items-center justify-center gap-1.5"
                  >
                    <Cog className="w-3.5 h-3.5 text-amber-300" />
                    Edit Slots in Core Principles
                  </button>
                )}

                <div className="fantasy-inset rounded-lg px-3 py-2 text-[11px] text-[#cbb89a] mt-auto">
                  Ability:{' '}
                  <strong className="text-amber-200">
                    {selectedForgeAbilitySlot
                      ? `Slot ${selectedForgeAbilitySlot.slotNumber} · ${selectedForgeAbilityMeta.label}`
                      : 'None enabled'}
                  </strong>
                </div>
              </section>

              {/* ============ 3. VISUAL AURA & ATTACK ART ============ */}
              <section className="rounded-xl border border-amber-400/60 bg-gradient-to-b from-[#1d1813] to-[#12100d] p-4 shadow-[0_0_18px_rgba(251,191,36,0.12)] flex flex-col gap-3">
                <h3 className="font-display text-sm font-bold tracking-wider text-[#f3cf88]">
                  3. VISUAL AURA &amp; ATTACK ART
                </h3>

                {selectedForgeCard ? (
                  <>
                    {/* Live Card Preview wearing chosen Aura + Attack Ring */}
                    <div className="flex items-center justify-center py-2">
                      <div className="relative inline-flex">
                        <GameCard
                          card={selectedForgeCard}
                          cachedArtMap={cachedArtMap}
                          socketLayout="none"
                          compact
                          enableTilt={false}
                        />
                        {forgePreviewAura && (
                          <EffectAuraOverlay aura={forgePreviewAura} variant="preview" />
                        )}
                        {forgeAttackArtId !== 'element' && (
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute -inset-2 rounded-2xl border-2"
                            style={{
                              borderColor: resolvedForgeAttackPreview.beamColor,
                              boxShadow: `0 0 18px ${resolvedForgeAttackPreview.beamColor}88`,
                            }}
                          />
                        )}
                      </div>
                    </div>

                    {/* Visual Aura Gallery (all auras available for ANY ability, e.g. Draw Cards -> Life Fountain) */}
                    <div className="space-y-1.5">
                      <span className={FILTER_LABEL_CLASS}>
                        AURA ARTWORK FOR {selectedForgeAbilityMeta.label}:
                      </span>
                      <div className="grid grid-cols-2 gap-2">
                        {ALL_VISUAL_ART_OPTIONS.map((option) => {
                          const isActive = forgeVisualArtId === option.id;
                          return (
                            <button
                              key={option.id}
                              type="button"
                              aria-pressed={isActive}
                              onClick={() => {
                                soundEngine.playClick();
                                setForgeVisualArtId(option.id);
                                setForgeNotice(null);
                              }}
                              className={`relative rounded-lg p-1.5 border flex flex-col items-center gap-1 cursor-pointer transition-all ${
                                isActive
                                  ? 'border-amber-300 bg-[#2b2013] shadow-[0_0_14px_rgba(253,224,71,0.45)]'
                                  : 'border-[#4e3d28] bg-[#15110d] hover:border-amber-400/70'
                              }`}
                            >
                              <div
                                className="relative w-full h-11 rounded border border-black/60"
                                style={{ background: option.gradient }}
                              >
                                {isActive && (
                                  <span
                                    aria-hidden="true"
                                    className="absolute top-1 right-1 w-4 h-4 rounded-full bg-amber-400 border border-amber-200 text-[#241a0c] flex items-center justify-center shadow"
                                  >
                                    <Check className="w-2.5 h-2.5" strokeWidth={4} />
                                  </span>
                                )}
                              </div>
                              <span
                                className={`font-display text-[9.5px] font-bold tracking-wider text-center leading-tight ${
                                  isActive ? 'text-amber-200' : 'text-[#b5a58d]'
                                }`}
                              >
                                {option.label}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Attack / Cast VFX Beam Gallery (also available for ALL abilities) */}
                    <div className="space-y-1.5 pt-1">
                      <span className={FILTER_LABEL_CLASS}>
                        ATTACK / CAST BEAM VFX ({ATTACK_ART_OPTIONS.length}):
                      </span>
                      <div className="max-h-[195px] overflow-y-auto pr-1 grid grid-cols-2 gap-2">
                        {ATTACK_ART_OPTIONS.map((opt) => {
                          const isSelected = forgeAttackArtId === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              aria-pressed={isSelected}
                              onClick={() => {
                                soundEngine.playClick();
                                setForgeAttackArtId(opt.id);
                                setForgeNotice(null);
                              }}
                              className={`relative rounded-lg p-1.5 border flex items-center gap-2 cursor-pointer transition-all text-left ${
                                isSelected
                                  ? 'border-amber-300 bg-[#2b2013] shadow-[0_0_12px_rgba(253,224,71,0.38)]'
                                  : 'border-[#4e3d28] bg-[#15110d] hover:border-amber-400/70'
                              }`}
                            >
                              <span
                                className="w-7 h-7 rounded shrink-0 border border-black/70 relative overflow-hidden"
                                style={{
                                  background: opt.gradient,
                                  boxShadow: `0 0 10px ${opt.beamColor}66`,
                                }}
                              >
                                <span
                                  className="absolute inset-x-1 top-1/2 -translate-y-1/2 h-1 rounded-full"
                                  style={{
                                    background: `linear-gradient(90deg, ${opt.beamColor}, ${opt.beamSecondary})`,
                                    boxShadow: `0 0 6px ${opt.beamColor}`,
                                  }}
                                />
                              </span>
                              <span
                                className={`font-display text-[9.5px] font-bold tracking-wider leading-tight flex-1 ${
                                  isSelected ? 'text-amber-200' : 'text-[#cfc2ab]'
                                }`}
                              >
                                {opt.label}
                              </span>
                              {isSelected && (
                                <Check
                                  className="w-3.5 h-3.5 text-amber-300 shrink-0"
                                  strokeWidth={3.5}
                                />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="fantasy-inset rounded-lg py-10 px-3 text-center text-[11px] text-[#b8aa93]">
                    Pick a card in step 1 first.
                  </div>
                )}
              </section>

              {/* ============ 4. DURATION, PREVIEW & APPLY ============ */}
              <section className="rounded-xl border border-amber-400/60 bg-gradient-to-b from-[#1d1813] to-[#12100d] p-4 shadow-[0_0_18px_rgba(251,191,36,0.12)] flex flex-col gap-3 min-h-[320px]">
                <h3 className="font-display text-sm font-bold tracking-wider text-[#f3cf88]">
                  4. DURATION, PREVIEW &amp; APPLY
                </h3>

                <div className="space-y-1.5">
                  <span className={FILTER_LABEL_CLASS}>AURA &amp; TRIGGER DURATION:</span>
                  <div className="grid grid-cols-2 gap-2">
                    {EFFECT_DURATION_PRESETS.map((preset) => {
                      const isCurrent = forgeDurationMs === preset.ms;
                      return (
                        <button
                          key={preset.label}
                          type="button"
                          onClick={() => {
                            soundEngine.playClick();
                            setForgeDurationMs(preset.ms);
                            setForgeNotice(null);
                          }}
                          className={`px-2.5 py-2 rounded-lg border text-[11px] font-display font-bold tracking-wider cursor-pointer transition-all ${
                            isCurrent
                              ? 'bg-gradient-to-b from-[#4a3620] to-[#241a10] border-amber-400 text-amber-100 shadow-[0_0_10px_rgba(251,191,36,0.28)]'
                              : 'bg-[#181310] border-[#5a442e] text-[#cfc2ab] hover:border-amber-400/60'
                          }`}
                        >
                          {preset.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-2 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      if (!selectedForgeCard) {
                        setForgeNotice('Pick a card in step 1 first.');
                        return;
                      }
                      if (!selectedForgeAbilitySlot) {
                        setForgeNotice('Enable at least one ability slot in Core Principles first.');
                        return;
                      }
                      setForgeEffectPreviewOpen(true);
                    }}
                    className="w-full py-2.5 rounded-lg border border-amber-400/60 bg-[#241a10] hover:border-amber-300 hover:bg-[#312314] font-display text-xs font-bold tracking-wider text-amber-100 cursor-pointer transition-colors inline-flex items-center justify-center gap-2 shadow-[0_0_14px_rgba(251,191,36,0.2)]"
                  >
                    <Play className="w-3.5 h-3.5 text-amber-300 fill-current" />
                    PLAY EFFECT PREVIEW
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      if (!selectedForgeCard) {
                        setForgeNotice('Pick a card in step 1 first.');
                        return;
                      }
                      if (!selectedForgeAbilitySlot) {
                        setForgeNotice('Enable at least one ability slot in Core Principles first.');
                        return;
                      }
                      setForgeAttackPreviewOpen(true);
                    }}
                    className="w-full btn-bronze-stone py-2.5 rounded-lg font-display text-xs font-bold tracking-wider cursor-pointer inline-flex items-center justify-center gap-2"
                  >
                    <Sword className="w-3.5 h-3.5 text-amber-300" />
                    PLAY BATTLE VFX PREVIEW
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleApplyForgeArtwork}
                  disabled={!selectedForgeCard || !selectedForgeAbilitySlot}
                  className="w-full btn-bronze-gold py-2.5 rounded-lg font-display text-xs font-bold tracking-wider cursor-pointer disabled:opacity-50 mt-auto"
                >
                  APPLY ARTWORK TO ABILITY
                </button>

                <div className="fantasy-inset rounded-lg px-3 py-2 text-[11px] text-[#cbb89a] space-y-1">
                  {selectedForgeCard && selectedForgeAbilitySlot ? (
                    <>
                      <div>
                        <strong className="text-amber-200">{selectedForgeAbilityMeta.label}</strong>
                        {' · '}
                        <span className="text-sky-300">{selectedForgeVisualOption.label}</span>
                      </div>
                      <div className="text-[10.5px] text-[#a9987e]">
                        Beam: <strong className="text-[#e7d6b8]">{activeForgeAttackArtOption.label}</strong>
                        {' · '}
                        {forgeDurationMs === null
                          ? 'Infinite'
                          : `${(forgeDurationMs / 1000).toFixed(1)}s`}
                      </div>
                      <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
                        {forgeSavedOnCard ? (
                          <span className="inline-flex items-center gap-1 rounded bg-emerald-500/15 border border-emerald-400/40 px-1.5 py-0.5 text-[10px] font-display font-bold tracking-wider text-emerald-300">
                            <Check className="w-2.5 h-2.5" strokeWidth={4} />
                            SAVED ON THIS ABILITY
                          </span>
                        ) : (
                          <span className="text-[10px] text-[#e0b458]">
                            Not saved yet — press APPLY ARTWORK TO ABILITY.
                          </span>
                        )}
                      </div>
                    </>
                  ) : (
                    <span className="text-[#8a7d6a]">
                      Select a card &amp; active ability first.
                    </span>
                  )}
                  {forgeNotice && (
                    <p
                      role="status"
                      className={`text-[10.5px] leading-snug ${
                        forgeNotice.startsWith('Applied') ? 'text-emerald-300' : 'text-rose-300'
                      }`}
                    >
                      {forgeNotice}
                    </p>
                  )}
                </div>
              </section>
            </div>
          </div>
        )}

        {mainCategory === 'art-forge' && artForgeSubTab === 'summon-arts' && (
          <div className="space-y-6">
            <div className="fantasy-panel rounded-xl p-5 sm:p-6">
              <h2 className="font-display text-xl font-bold tracking-wider text-[#f5d28c] mb-2">
                SUMMONING ARTS - PORTAL, BEAM &amp; SPARK FORGE
              </h2>
              <p className="text-sm text-[#c8b99f]">
                Every summoning art of the game, collected in one gallery. Pick a card, pick the
                art it rises with, then apply. The art sets the ring, the beams and the sparks of
                the summon that plays in battle. It does not change the card's effect aura.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 items-start">
              {/* ============ 1. SELECT CARD ============ */}
              <section className="rounded-xl border border-amber-400/60 bg-gradient-to-b from-[#1d1813] to-[#12100d] p-4 shadow-[0_0_18px_rgba(251,191,36,0.12)] flex flex-col gap-3">
                <h3 className="font-display text-sm font-bold tracking-wider text-[#f3cf88]">
                  1. SELECT CARD
                </h3>

                <div className="relative">
                  <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#8a7d6a] pointer-events-none" />
                  <input
                    id="summon-art-card-search"
                    type="text"
                    value={summonSearch}
                    onChange={(e) => setSummonSearch(e.target.value)}
                    placeholder="Search Name, Effect, Stats..."
                    aria-label="Search cards for summon art"
                    className={`${FILTER_INPUT_CLASS} w-full pl-8`}
                  />
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-display font-bold tracking-wider text-[#f3cf88] tabular-nums">
                    {filteredSummonCards.length} / {cards.length} CARDS SHOWN
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setSummonSearch('');
                    }}
                    className="inline-flex items-center gap-1 text-[10px] font-bold tracking-wider text-[#8a7d6a] hover:text-rose-300 cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    CLEAR
                  </button>
                </div>

                <div className="max-h-[460px] overflow-y-auto overflow-x-auto pr-1 pb-1">
                  {filteredSummonCards.length === 0 ? (
                    <div className="fantasy-inset rounded-lg py-8 px-3 text-center text-[11px] text-[#b8aa93]">
                      No cards match that search.
                    </div>
                  ) : (
                    <div className="grid grid-cols-[repeat(auto-fill,minmax(80px,1fr))] justify-items-center gap-x-1.5 gap-y-3 pt-2">
                      {filteredSummonCards.map((card) => {
                        const isSelected = selectedSummonCardId === card.id;
                        return (
                          <div key={card.id} className="relative flex justify-center">
                            <BattleCardTile
                              card={card}
                              cachedArtMap={cachedArtMap}
                              variant="hand"
                              cardScale={0.64}
                              namePlateWrap
                              isSelected={isSelected}
                              ariaLabel={`Select ${card.name} for its summon art`}
                              onClick={() => {
                                soundEngine.playClick();
                                setSelectedSummonCardId(card.id);
                              }}
                            />
                            {isSelected && (
                              <span
                                aria-hidden="true"
                                className="pointer-events-none absolute -top-1.5 -right-1 z-20 w-5 h-5 rounded-full bg-amber-400 border border-amber-200 text-[#241a0c] flex items-center justify-center shadow-[0_2px_8px_rgba(0,0,0,0.7)]"
                              >
                                <Check className="w-3 h-3" strokeWidth={4} />
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                <div className="fantasy-inset rounded-lg px-3 py-2 text-[11px] text-[#cbb89a]">
                  {selectedSummonCard ? (
                    <>
                      Selected:{' '}
                      <strong className="text-amber-200">{selectedSummonCard.name}</strong>{' '}
                      ({selectedSummonCard.element})
                    </>
                  ) : (
                    <span className="text-[#8a7d6a]">No card selected yet — click one above.</span>
                  )}
                </div>
              </section>

              {/* ============ 2. CHOOSE SUMMON ART ============ */}
              <section className="rounded-xl border border-amber-400/60 bg-gradient-to-b from-[#1d1813] to-[#12100d] p-4 shadow-[0_0_18px_rgba(251,191,36,0.12)] flex flex-col gap-3">
                <h3 className="font-display text-sm font-bold tracking-wider text-[#f3cf88]">
                  2. CHOOSE SUMMON ART
                </h3>

                <div className="flex flex-col gap-2">
                  {SUMMON_ART_OPTIONS.map((art) => {
                    const isSelected = summonArtId === art.id;
                    const colors = summonArtColors(art.id, selectedSummonCard?.element ?? 'DARK');
                    return (
                      <button
                        key={art.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => {
                          soundEngine.playClick();
                          setSummonArtId(art.id);
                        }}
                        className={`w-full px-3 py-2.5 rounded-lg border flex items-center gap-2.5 cursor-pointer transition-all text-left ${
                          isSelected
                            ? 'bg-gradient-to-b from-[#4a3620] to-[#241a10] border-amber-400 shadow-[0_0_14px_rgba(251,191,36,0.35)]'
                            : 'bg-[#181310] border-[#5a442e] hover:border-[#8f6e43] hover:bg-[#1d1712]'
                        }`}
                      >
                        <span
                          className="w-7 h-7 rounded-full shrink-0 border-2"
                          style={{
                            borderColor: colors.color,
                            background: art.gradient,
                            boxShadow: `0 0 10px ${colors.color}, inset 0 0 8px ${colors.secondary}`,
                          }}
                        />
                        <span
                          className={`flex-1 font-display text-[11px] sm:text-xs font-bold tracking-wider ${
                            isSelected ? 'text-amber-100' : 'text-[#cfc2ab]'
                          }`}
                        >
                          {art.label}
                        </span>
                        {isSelected && (
                          <span
                            aria-hidden="true"
                            className="w-5 h-5 rounded-full bg-amber-400 border border-amber-200 text-[#241a0c] flex items-center justify-center shrink-0 shadow-[0_2px_8px_rgba(0,0,0,0.7)]"
                          >
                            <Check className="w-3 h-3" strokeWidth={4} />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                <div className="fantasy-inset rounded-lg px-3 py-2 text-[11px] text-[#cbb89a] mt-auto">
                  Selected: <strong className="text-amber-200">{activeSummonArt.label}</strong>
                </div>
              </section>

              {/* ============ 3. SUMMON ART GALLERY ============ */}
              <section className="rounded-xl border border-amber-400/60 bg-gradient-to-b from-[#1d1813] to-[#12100d] p-4 shadow-[0_0_18px_rgba(251,191,36,0.12)] flex flex-col gap-3">
                <h3 className="font-display text-sm font-bold tracking-wider text-[#f3cf88]">
                  3. SUMMON ART GALLERY
                </h3>

                {selectedSummonCard ? (
                  <>
                    {/* The chosen card wearing the summon ring */}
                    <div id="summon-art-preview" className="flex justify-center py-4 scroll-mt-24">
                      <div className="relative inline-flex">
                        <GameCard
                          card={selectedSummonCard}
                          cachedArtMap={cachedArtMap}
                          socketLayout="none"
                          compact
                          enableTilt={false}
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute -inset-6 rounded-full border-2 animate-pulse"
                          style={{
                            borderColor: summonPreviewColors.color,
                            boxShadow: `0 0 26px ${summonPreviewColors.color}, inset 0 0 24px ${summonPreviewColors.secondary}`,
                          }}
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute -inset-6 rounded-full"
                          style={{
                            background: `radial-gradient(ellipse at center, ${summonPreviewColors.secondary}33 0%, ${summonPreviewColors.color}22 45%, transparent 72%)`,
                          }}
                        />
                      </div>
                    </div>

                    <div className="text-center font-display text-[11px] font-bold tracking-wider text-[#f3cf88]">
                      {activeSummonArt.label}
                    </div>

                    <div className="mt-auto space-y-2 pt-2">
                      <button
                        type="button"
                        onClick={handleSummonPlayPreview}
                        className="w-full py-2.5 rounded-lg border border-amber-400/60 bg-[#241a10] hover:border-amber-300 hover:bg-[#312314] font-display text-xs font-bold tracking-wider text-amber-100 cursor-pointer transition-colors inline-flex items-center justify-center gap-2 shadow-[0_0_14px_rgba(251,191,36,0.2)]"
                      >
                        <Play className="w-3.5 h-3.5 text-amber-300 fill-current" />
                        PLAY PREVIEW
                      </button>
                      <button
                        type="button"
                        onClick={handleApplySummonArt}
                        className="w-full btn-bronze-gold py-2.5 rounded-lg font-display text-xs font-bold tracking-wider cursor-pointer"
                      >
                        APPLY SUMMON ART TO CARD
                      </button>
                      <button
                        type="button"
                        onClick={handleResetSummonArt}
                        className="w-full py-2 rounded-lg border border-[#5a442e] bg-[#181310] hover:border-amber-400/70 hover:bg-[#1d1712] font-display text-[11px] font-bold tracking-wider text-[#cfc2ab] cursor-pointer transition-colors"
                      >
                        RESET TO ELEMENTAL
                      </button>

                      <div className="fantasy-inset rounded-lg px-3 py-2 text-[11px] text-[#cbb89a] space-y-1">
                        {summonSavedOnCard ? (
                          <span className="inline-flex items-center gap-1 rounded bg-emerald-500/15 border border-emerald-400/40 px-1.5 py-0.5 text-[10px] font-display font-bold tracking-wider text-emerald-300">
                            <Check className="w-2.5 h-2.5" strokeWidth={4} />
                            SAVED ON THIS CARD
                          </span>
                        ) : (
                          <span className="text-[10px] text-[#e0b458]">
                            Not saved yet — press APPLY to store it on {selectedSummonCard.name}.
                          </span>
                        )}
                        {summonNotice && (
                          <p
                            role="status"
                            className={`text-[10.5px] leading-snug ${
                              summonNotice.startsWith('Applied') ||
                              summonNotice.includes('element colours')
                                ? 'text-emerald-300'
                                : 'text-rose-300'
                            }`}
                          >
                            {summonNotice}
                          </p>
                        )}
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="fantasy-inset rounded-lg py-10 px-3 text-center text-[11px] text-[#b8aa93]">
                    Pick a card in step 1 first.
                  </div>
                )}
              </section>
            </div>
          </div>
        )}

        {/* Attack Modes was unified directly into Effect & Attack Triggers above */}

        {mainCategory === 'art-forge' && artForgeSubTab === 'target-impacts' && (
          <div className="space-y-4">
            <div className="fantasy-panel rounded-xl px-5 py-4 border border-[#7c5d36]">
              <h2 className="font-display text-lg sm:text-xl font-bold tracking-[0.08em] text-[#f5d28c]">
                TARGET IMPACTS - CONTINUOUS COMBAT EFFECTS
              </h2>
              <p className="text-xs sm:text-sm text-[#c8b99f] mt-0.5">
                Assign continuous target visuals, burn/damage ticks, timing triggers, speed, and live battle previews.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[1.06fr_1.06fr_0.96fr] gap-4 items-stretch">
              {/* ============ 1. MANAGE IMPACT EFFECTS ============ */}
              <section className="rounded-xl border border-[#6e5635] bg-gradient-to-b from-[#1a1511] to-[#110f0d] p-4 shadow-[0_12px_30px_rgba(0,0,0,0.65)] flex flex-col gap-3">
                <h3 className="font-display text-sm font-bold tracking-wider text-[#f3cf88]">
                  1. MANAGE IMPACT EFFECTS
                </h3>

                <div className="flex flex-col gap-2">
                  {TARGET_IMPACT_EFFECTS.map((eff) => {
                    const isSelected = selectedImpactEffectId === eff.id;
                    return (
                      <button
                        key={eff.id}
                        type="button"
                        onClick={() => {
                          soundEngine.playClick();
                          setSelectedImpactEffectId(eff.id);
                        }}
                        className={`relative w-full text-left rounded-lg border px-3 py-2.5 flex items-center gap-3 cursor-pointer transition-all ${
                          isSelected
                            ? 'border-[#e68a3e] bg-gradient-to-r from-[#2e1a10] via-[#24160f] to-[#1a120d] shadow-[0_0_20px_rgba(249,115,22,0.28),inset_0_0_12px_rgba(249,115,22,0.14)]'
                            : 'border-[#4a3a27] bg-[#16120f]/90 hover:border-[#8a6a3e] hover:bg-[#1e1813]'
                        }`}
                      >
                        <WheelEffectBadge effectId={eff.wheelEffectId} size="sm" />

                        <div className="min-w-0 flex-1 pr-5">
                          <div
                            className={`font-display text-xs font-bold tracking-wider leading-tight ${
                              isSelected ? 'text-[#fde68a]' : 'text-[#efe2c8]'
                            }`}
                          >
                            {eff.title}
                          </div>
                          <div className="text-[11px] text-[#b4a48a] leading-snug mt-0.5">
                            {eff.subtitle}
                          </div>
                        </div>

                        {isSelected && (
                          <span
                            aria-hidden="true"
                            className="absolute top-2 right-2 w-4 h-4 rounded-full bg-[#f97316] border border-amber-200 flex items-center justify-center shadow"
                          >
                            <Check className="w-2.5 h-2.5 text-[#1f1006]" strokeWidth={4} />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* ============ 2. CHOOSE IMPACT ARTWORK ============ */}
              <section className="rounded-xl border border-[#6e5635] bg-gradient-to-b from-[#1a1511] to-[#110f0d] p-4 shadow-[0_12px_30px_rgba(0,0,0,0.65)] flex flex-col justify-between gap-3">
                <div className="space-y-3">
                  <h3 className="font-display text-sm font-bold tracking-wider text-[#f3cf88]">
                    2. CHOOSE IMPACT ARTWORK
                  </h3>

                  <div className="flex flex-col gap-2.5 max-h-[505px] overflow-y-auto pr-1">
                    {availableImpactArtworks.map((artOpt) => {
                      const isSelected = draftImpactConfig.artworkId === artOpt.id;
                      return (
                        <button
                          key={artOpt.id}
                          type="button"
                          onClick={() => {
                            soundEngine.playClick();
                            setDraftImpactConfig((prev) => ({ ...prev, artworkId: artOpt.id }));
                            setImpactSaveNotice(null);
                          }}
                          className={`relative w-full text-left rounded-xl border p-2.5 flex items-center gap-3 cursor-pointer transition-all ${
                            isSelected
                              ? 'border-[#f5b942] bg-gradient-to-r from-[#2c2112] via-[#221910] to-[#17120e] shadow-[0_0_20px_rgba(245,185,66,0.28)]'
                              : 'border-[#4a3a27] bg-[#16120f]/90 hover:border-[#8a6a3e] hover:bg-[#1e1813]'
                          }`}
                        >
                          <TargetImpactArtworkThumb artwork={artOpt} className="w-16 h-16" />
                          <div className="min-w-0 flex-1 pr-5">
                            <div
                              className={`font-display text-xs font-bold tracking-wider leading-tight ${
                                isSelected ? 'text-[#fde68a]' : 'text-[#efe2c8]'
                              }`}
                            >
                              {artOpt.title}
                            </div>
                            <div className="text-[11px] text-[#b4a48a] leading-snug mt-1">
                              {artOpt.description}
                            </div>
                          </div>

                          {isSelected && (
                            <span
                              aria-hidden="true"
                              className="absolute top-2.5 right-2.5 w-4.5 h-4.5 rounded-full bg-amber-400 border border-[#241a0c] flex items-center justify-center shadow"
                            >
                              <Check className="w-3 h-3 text-[#241a0c]" strokeWidth={4} />
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="fantasy-inset rounded-lg px-3.5 py-2.5 text-xs text-[#cbb89a]">
                  <div>
                    Selected Artwork:{' '}
                    <strong className="text-[#f8e7c2]">{activeImpactArtwork.shortName}</strong>
                  </div>
                  <div className="text-[11px] text-[#9f8f76] mt-0.5">
                    {activeImpactArtwork.footerNote}
                  </div>
                </div>
              </section>

              {/* ============ 3. TWEAK IMPACT ============ */}
              <section className="rounded-xl border border-[#6e5635] bg-gradient-to-b from-[#1a1511] to-[#110f0d] p-4 shadow-[0_12px_30px_rgba(0,0,0,0.65)] flex flex-col justify-between gap-4">
                <div className="space-y-5">
                  <h3 className="font-display text-sm font-bold tracking-wider text-[#f3cf88]">
                    3. TWEAK IMPACT
                  </h3>

                  {/* TRIGGER TIMING */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="target-impact-timing-btn"
                      className="block font-display text-[10px] font-bold tracking-[0.14em] text-[#cbb89a]"
                    >
                      TRIGGER TIMING
                    </label>
                    <button
                      id="target-impact-timing-btn"
                      type="button"
                      aria-expanded={timingMenuOpen}
                      onClick={() => {
                        soundEngine.playClick();
                        setTimingMenuOpen((prev) => !prev);
                      }}
                      className="w-full rounded-lg border border-[#8f6c3f] bg-[#17120e] px-3 py-2 flex items-center justify-between text-xs font-display font-bold tracking-wider text-[#f8e7c2] hover:border-amber-400 cursor-pointer transition-colors"
                    >
                      <span>[ {TARGET_IMPACT_TIMING_LABELS[draftImpactConfig.timing].toUpperCase()} ]</span>
                      <span className="text-amber-300 text-[10px]">{timingMenuOpen ? '▲' : '▼'}</span>
                    </button>

                    {timingMenuOpen && (
                      <div
                        role="listbox"
                        aria-label="Trigger timing options"
                        className="rounded-lg border border-[#5b472f] bg-[#14100d] overflow-hidden divide-y divide-[#33271a]"
                      >
                        {(
                          [
                            ['start-of-turn', 'Start of Turn'],
                            ['end-of-turn', 'End of Turn'],
                            ['always', 'Always Animated'],
                          ] as [TargetImpactTiming, string][]
                        ).map(([val, label]) => {
                          const active = draftImpactConfig.timing === val;
                          return (
                            <button
                              key={val}
                              type="button"
                              role="option"
                              aria-selected={active}
                              onClick={() => {
                                soundEngine.playClick();
                                setDraftImpactConfig((prev) => ({ ...prev, timing: val }));
                                setImpactSaveNotice(null);
                              }}
                              className={`w-full text-left px-3 py-2 text-xs font-medium cursor-pointer transition-colors flex items-center justify-between ${
                                active
                                  ? 'bg-[#2a2015] text-[#fde68a] font-bold'
                                  : 'text-[#cbb89a] hover:bg-[#1d1712] hover:text-white'
                              }`}
                            >
                              <span>{label}</span>
                              {active && <Check className="w-3.5 h-3.5 text-amber-300" />}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* ANIMATION SPEED */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <label
                        htmlFor="target-impact-speed-slider"
                        className="font-display text-[10px] font-bold tracking-[0.14em] text-[#cbb89a]"
                      >
                        ANIMATION SPEED
                      </label>
                      <span className="px-2 py-0.5 rounded border border-[#755936] bg-[#16120e] font-mono-nums text-[11px] font-bold text-[#fde68a]">
                        [ {formatImpactSpeedLabel(draftImpactConfig.speed)} ]
                      </span>
                    </div>

                    <input
                      id="target-impact-speed-slider"
                      type="range"
                      min={0.5}
                      max={2.0}
                      step={0.05}
                      value={draftImpactConfig.speed}
                      onChange={(e) => {
                        setDraftImpactConfig((prev) => ({
                          ...prev,
                          speed: clampImpactSpeed(Number(e.target.value)),
                        }));
                        setImpactSaveNotice(null);
                      }}
                      className="fantasy-slider w-full cursor-pointer"
                    />

                    <div className="flex items-center justify-between gap-1 text-[10px] font-mono-nums">
                      {[0.5, 1.0, 1.25, 1.5, 2.0].map((tick) => {
                        const isMatch = Math.abs(draftImpactConfig.speed - tick) < 0.03;
                        const label = formatImpactSpeedLabel(tick);
                        return (
                          <button
                            key={tick}
                            type="button"
                            onClick={() => {
                              soundEngine.playClick();
                              setDraftImpactConfig((prev) => ({ ...prev, speed: tick }));
                              setImpactSaveNotice(null);
                            }}
                            className={`cursor-pointer transition-colors px-1 py-0.5 rounded ${
                              isMatch
                                ? 'text-[#fde68a] font-bold'
                                : 'text-[#9e8e74] hover:text-amber-200'
                            }`}
                          >
                            {isMatch ? `[${label}]` : label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* EFFECT TRANSPARENCY */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <label
                        htmlFor="target-impact-opacity-slider"
                        className="font-display text-[10px] font-bold tracking-[0.14em] text-[#cbb89a]"
                      >
                        EFFECT TRANSPARENCY
                      </label>
                      <span className="px-2 py-0.5 rounded border border-[#755936] bg-[#16120e] font-mono-nums text-[11px] font-bold text-[#fde68a]">
                        [ {draftImpactConfig.transparency}% ]
                      </span>
                    </div>

                    <input
                      id="target-impact-opacity-slider"
                      type="range"
                      min={20}
                      max={100}
                      step={5}
                      value={draftImpactConfig.transparency}
                      onChange={(e) => {
                        setDraftImpactConfig((prev) => ({
                          ...prev,
                          transparency: clampImpactTransparency(Number(e.target.value)),
                        }));
                        setImpactSaveNotice(null);
                      }}
                      className="fantasy-slider w-full cursor-pointer"
                    />

                    <div className="flex items-center justify-between gap-1 text-[10px] font-mono-nums">
                      {[20, 50, 85, 100].map((tick) => {
                        const isMatch = draftImpactConfig.transparency === tick;
                        return (
                          <button
                            key={tick}
                            type="button"
                            onClick={() => {
                              soundEngine.playClick();
                              setDraftImpactConfig((prev) => ({
                                ...prev,
                                transparency: tick,
                              }));
                              setImpactSaveNotice(null);
                            }}
                            className={`cursor-pointer transition-colors px-1 py-0.5 rounded ${
                              isMatch
                                ? 'text-[#fde68a] font-bold'
                                : 'text-[#9e8e74] hover:text-amber-200'
                            }`}
                          >
                            {isMatch ? `[${tick}%]` : `${tick}%`}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="space-y-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playModalOpen();
                      setImpactPreviewOpen(true);
                    }}
                    className="w-full btn-bronze-gold py-2.5 rounded-lg font-display text-xs font-bold tracking-wider text-[#fff2d2] cursor-pointer inline-flex items-center justify-center gap-2 shadow-[0_0_18px_rgba(245,158,11,0.3)]"
                  >
                    <Play className="w-3.5 h-3.5 text-[#fde68a] fill-current" />
                    PLAY LIVE PREVIEW
                  </button>

                  <button
                    type="button"
                    onClick={handleSaveTargetImpact}
                    className="w-full btn-bronze-stone py-2.5 rounded-lg font-display text-xs font-bold tracking-wider text-[#efe2c8] cursor-pointer"
                  >
                    SAVE IMPACT SETTING
                  </button>

                  {impactSaveNotice && (
                    <div
                      role="status"
                      className="fantasy-inset rounded-lg px-3 py-2 text-[11px] text-emerald-300 leading-snug flex items-start gap-1.5"
                    >
                      <Check className="w-3.5 h-3.5 mt-0.5 shrink-0" strokeWidth={3} />
                      <span>{impactSaveNotice}</span>
                    </div>
                  )}
                </div>
              </section>
            </div>
          </div>
        )}

        {mainCategory === 'art-forge' && artForgeSubTab === 'card-forge' && (
          <LibraryCardForgePanel
            allCards={cards}
            cachedArtMap={cachedArtMap}
            editingCard={editingForgeCard}
            onSaveCard={onSaveCard}
            onUpdateCard={onUpdateCard}
            onCancelEdit={() => setEditingForgeCardId(null)}
            onDeletePresetToArchive={onArchiveDeletedPreset}
            presetsSyncKey={deletedItems.length + externalPresetsSyncKey}
            onAddToBattleDeck={onAddToBattleDeck}
            equippedBattleDeckName={equippedBattleDeckName}
            equippedBattleDeckCount={equippedBattleDeckCount}
            onViewAllCards={() => {
              setMainCategory('general');
              setGeneralSubTab('all');
            }}
          />
        )}

        {/* ================= CORE PRINCIPLES ================= */}
        {mainCategory === 'core-principles' && coreSubTab === 'trigger-abilities' && (
          <div className="space-y-4">
            {/* Workflow banner */}
            <div className="fantasy-panel rounded-xl px-5 py-4">
              <h2 className="font-display text-lg sm:text-xl font-bold tracking-wider text-[#f5d28c]">
                TRIGGER ABILITIES - CARD ABILITY SLOT FORGE
              </h2>
              <p className="text-xs sm:text-sm text-[#c8b99f] mt-0.5">
                Configure up to 5 ability slots per card, assign effect triggers, and tweak combat values.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-[1.06fr_1fr_1fr_1.04fr] gap-4 items-stretch">
              {/* ============ 1. SELECT CARD ============ */}
              <section className="rounded-xl border border-[#6e5635] bg-gradient-to-b from-[#1a1511] to-[#110f0d] p-4 shadow-[0_12px_30px_rgba(0,0,0,0.65)] flex flex-col gap-3">
                <h3 className="font-display text-sm font-bold tracking-wider text-[#f3cf88]">
                  1. SELECT CARD
                </h3>

                {/* Search */}
                <div className="relative">
                  <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#8a7d6a] pointer-events-none" />
                  <input
                    id="effect-trigger-card-search"
                    type="text"
                    value={effectSearch}
                    onChange={(e) => setEffectSearch(e.target.value)}
                    placeholder="Search Name, Effect, Stats..."
                    aria-label="Search cards for trigger ability slot"
                    className={`${FILTER_INPUT_CLASS} w-full pl-8`}
                  />
                </div>

                {/* Element / type chips */}
                <div>
                  <span className={FILTER_LABEL_CLASS}>ELEMENT / TYPE:</span>
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        setEffectElement('ALL');
                      }}
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider border cursor-pointer transition-colors ${
                        effectElement === 'ALL'
                          ? 'bg-amber-400/90 text-[#241a0c] border-amber-200'
                          : 'bg-[#1d1813] text-[#cfc1a8] border-[#5b472f] hover:border-amber-400/70'
                      }`}
                    >
                      All
                    </button>
                    {effectElements.map((el) => (
                      <button
                        key={el}
                        type="button"
                        onClick={() => {
                          soundEngine.playClick();
                          setEffectElement(el);
                        }}
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider border cursor-pointer transition-colors inline-flex items-center gap-1 ${
                          effectElement === el
                            ? 'bg-amber-400/90 text-[#241a0c] border-amber-200'
                            : 'bg-[#1d1813] text-[#cfc1a8] border-[#5b472f] hover:border-amber-400/70'
                        }`}
                      >
                        <ElementEmblem element={el} className="w-3.5 h-3.5" />
                        {elementChipLabel(el)}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Rarity + power/attack ranges */}
                <div className="grid grid-cols-2 gap-2">
                  <div className="col-span-2">
                    <label
                      className={FILTER_LABEL_CLASS}
                      htmlFor="effect-trigger-rarity"
                    >
                      RARITY:
                    </label>
                    <select
                      id="effect-trigger-rarity"
                      value={effectRarity}
                      onChange={(e) =>
                        setEffectRarity(e.target.value as 'ALL' | RarityTier)
                      }
                      className={`${FILTER_INPUT_CLASS} w-full cursor-pointer`}
                    >
                      {RARITY_OPTIONS.map((r) => (
                        <option key={r} value={r} className="bg-[#181412]">
                          {r === 'ALL' ? 'All Rarities' : r.charAt(0) + r.slice(1).toLowerCase()}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <span className={FILTER_LABEL_CLASS}>POWER:</span>
                    <div className="flex items-center gap-1 text-[10px] text-[#8a7d6a]">
                      <input
                        type="number"
                        min={0}
                        max={100}
                        value={effectPowerMin}
                        onChange={(e) => setEffectPowerMin(e.target.value)}
                        aria-label="Minimum power"
                        className={`${FILTER_INPUT_CLASS} w-12`}
                      />
                      <span>-</span>
                      <input
                        type="number"
                        min={0}
                        max={100}
                        value={effectPowerMax}
                        onChange={(e) => setEffectPowerMax(e.target.value)}
                        aria-label="Maximum power"
                        className={`${FILTER_INPUT_CLASS} w-12`}
                      />
                    </div>
                  </div>

                  <div>
                    <span className={FILTER_LABEL_CLASS}>ATTACK:</span>
                    <div className="flex items-center gap-1 text-[10px] text-[#8a7d6a]">
                      <input
                        type="number"
                        min={0}
                        max={1000}
                        step={10}
                        value={effectAttackMin}
                        onChange={(e) => setEffectAttackMin(e.target.value)}
                        aria-label="Minimum attack"
                        className={`${FILTER_INPUT_CLASS} w-14`}
                      />
                      <span>-</span>
                      <input
                        type="number"
                        min={0}
                        max={1000}
                        step={10}
                        value={effectAttackMax}
                        onChange={(e) => setEffectAttackMax(e.target.value)}
                        aria-label="Maximum attack"
                        className={`${FILTER_INPUT_CLASS} w-14`}
                      />
                    </div>
                  </div>
                </div>

                {/* Result count + reset */}
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-display font-bold tracking-wider text-[#f3cf88] tabular-nums">
                    {filteredEffectCards.length} / {cards.length} CARDS SHOWN
                  </span>
                  <button
                    type="button"
                    onClick={clearEffectFilters}
                    className="inline-flex items-center gap-1 text-[10px] font-bold tracking-wider text-[#8a7d6a] hover:text-rose-300 cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    CLEAR
                  </button>
                </div>

                {/* Scrollable 3-column card grid */}
                <div className="max-h-[430px] overflow-y-auto pr-1 pb-1">
                  {filteredEffectCards.length === 0 ? (
                    <div className="fantasy-inset rounded-lg py-8 px-3 text-center text-[11px] text-[#b8aa93]">
                      No cards match those filters.
                    </div>
                  ) : (
                    <div className="grid grid-cols-3 justify-items-center gap-x-1.5 gap-y-3 pt-2">
                      {filteredEffectCards.map((card) => {
                        const isSelected = selectedEffectCardId === card.id;
                        return (
                          <div key={card.id} className="relative flex justify-center">
                            <BattleCardTile
                              card={card}
                              cachedArtMap={cachedArtMap}
                              variant="hand"
                              cardScale={0.64}
                              namePlateWrap
                              isSelected={isSelected}
                              ariaLabel={`Select ${card.name} for an effect slot (${card.power} power, ${card.attack} attack, ${card.health} health)`}
                              onClick={() => {
                                soundEngine.playClick();
                                setSelectedEffectCardId(card.id);
                                setSelectedForgeCardId(card.id);
                              }}
                              onHoverStart={(el) =>
                                setEffectInspect({ card, rect: el.getBoundingClientRect() })
                              }
                              onHoverEnd={() => setEffectInspect(null)}
                            />
                            {isSelected && (
                              <span
                                aria-hidden="true"
                                className="pointer-events-none absolute -top-1.5 -right-1 z-20 w-5 h-5 rounded-full bg-amber-400 border border-amber-200 text-[#241a0c] flex items-center justify-center shadow-[0_2px_8px_rgba(0,0,0,0.7)]"
                              >
                                <Check className="w-3 h-3" strokeWidth={4} />
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </section>

              {/* ============ 2. EFFECT SLOTS (5 TOTAL) ============ */}
              <section className="rounded-xl border border-[#6e5635] bg-gradient-to-b from-[#1a1511] to-[#110f0d] p-4 shadow-[0_12px_30px_rgba(0,0,0,0.65)] flex flex-col gap-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display text-sm font-bold tracking-wider text-[#f3cf88]">
                      2. EFFECT SLOTS (5 TOTAL)
                    </h3>
                    <p className="text-[11px] text-[#a7977e] mt-0.5">
                      Manage card scroll wheel &amp; active slots
                    </p>
                  </div>
                  {draftSlots.slice(1).some((s) => isWheelSlotActive(s)) && (
                    <button
                      type="button"
                      onClick={handleClearExtraSlots}
                      className="inline-flex items-center gap-1 text-[10px] font-display font-bold tracking-wider text-[#a7977e] hover:text-rose-300 cursor-pointer shrink-0 pt-0.5"
                      title="Clear Slots 2 through 5"
                    >
                      <RotateCcw className="w-3 h-3" />
                      Clear 2–5
                    </button>
                  )}
                </div>

                {/* Slot 1: Strike Mode + Toggle Switch */}
                {(() => {
                  const slot1 = draftSlots[0];
                  const isSelected = selectedSlotIdx === 0;
                  return (
                    <div
                      onClick={() => {
                        soundEngine.playClick();
                        setSelectedSlotIdx(0);
                      }}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          soundEngine.playClick();
                          setSelectedSlotIdx(0);
                        }
                      }}
                      className={`rounded-xl border p-3 cursor-pointer transition-all ${
                        isSelected
                          ? 'bg-gradient-to-b from-[#33271a] to-[#1a1510] border-amber-400 shadow-[0_0_16px_rgba(251,191,36,0.28)]'
                          : 'bg-[#171310] border-[#4b3b29] hover:border-[#7c613d]'
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
                        <div className="w-9 h-9 rounded-lg border border-[#634c33] bg-[#221b15] flex items-center justify-center shrink-0">
                          <Sword className="w-4 h-4 text-amber-300" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-display text-xs font-bold tracking-wider text-[#f3e5c8]">
                            SLOT 1: STRIKE MODE
                          </div>
                          <p className="text-[10.5px] text-[#9c8c75] leading-snug mt-0.5">
                            Default Attack · Can be toggled Off for pacifist units
                          </p>
                        </div>
                      </div>
                      <div
                        className="mt-2.5 flex items-center gap-2.5"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          type="button"
                          role="switch"
                          aria-checked={slot1.enabled}
                          aria-label="Toggle Slot 1 Strike Mode"
                          onClick={handleToggleStrikeSlot}
                          className={`relative w-10 h-5 rounded-full transition-colors cursor-pointer border ${
                            slot1.enabled
                              ? 'bg-[#c58932] border-amber-200/80'
                              : 'bg-[#2a231c] border-[#5a4733]'
                          }`}
                        >
                          <span
                            className={`absolute top-0.5 w-3.5 h-3.5 rounded-full bg-white shadow transition-transform ${
                              slot1.enabled ? 'left-[21px]' : 'left-0.5 opacity-60'
                            }`}
                          />
                        </button>
                        <span
                          className={`text-[11px] font-semibold ${
                            slot1.enabled ? 'text-amber-100' : 'text-[#8a7d6a]'
                          }`}
                        >
                          {slot1.enabled ? 'Enabled' : 'Disabled'}
                        </span>
                      </div>
                    </div>
                  );
                })()}

                {/* Slots 2..5 */}
                <div className="flex flex-col gap-2">
                  {draftSlots.slice(1).map((slot, offsetIdx) => {
                    const slotIdx = offsetIdx + 1;
                    const isSelected = selectedSlotIdx === slotIdx;
                    const hasEffect = isWheelSlotActive(slot) && slot.effectId;
                    const meta = hasEffect ? WHEEL_EFFECT_META[slot.effectId!] : null;

                    return (
                      <div
                        key={`forge-slot-${slot.slotNumber}`}
                        data-testid={`forge-slot-${slot.slotNumber}`}
                        role="button"
                        tabIndex={0}
                        onClick={() => {
                          soundEngine.playClick();
                          setSelectedSlotIdx(slotIdx);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            soundEngine.playClick();
                            setSelectedSlotIdx(slotIdx);
                          }
                        }}
                        className={`relative rounded-xl p-2.5 cursor-pointer transition-all ${
                          isSelected
                            ? 'border-2 border-amber-400 bg-gradient-to-b from-[#3b2c1a] to-[#1b150f] shadow-[0_0_18px_rgba(251,191,36,0.3)]'
                            : hasEffect
                            ? 'border border-[#785e3a] bg-[#1a1511] hover:border-amber-400/70'
                            : 'border border-dashed border-[#493b2c] bg-[#14110f] hover:border-[#785e3a]'
                        }`}
                      >
                        <div
                          className={`flex items-center gap-2.5 ${
                            isSelected
                              ? 'rounded-lg border border-dashed border-amber-300/60 p-1.5 -m-0.5'
                              : ''
                          }`}
                        >
                          {meta ? (
                            <WheelEffectBadge effectId={meta.id} size="sm" />
                          ) : (
                            <div className="w-8 h-8 rounded-lg border border-[#493b2c] bg-[#1d1814] flex items-center justify-center shrink-0">
                              <Plus className="w-4 h-4 text-[#8c7b65]" />
                            </div>
                          )}

                          <div className="flex-1 min-w-0 pr-5">
                            <div
                              className={`font-display text-xs font-bold tracking-wider truncate ${
                                meta
                                  ? isSelected
                                    ? 'text-amber-100'
                                    : 'text-[#e8d9be]'
                                  : 'text-[#b5a48b]'
                              }`}
                            >
                              {meta
                                ? `SLOT ${slot.slotNumber}: ${meta.label}`
                                : `SLOT ${slot.slotNumber}: EMPTY SLOT`}
                            </div>
                            <div
                              className={`text-[10.5px] truncate mt-0.5 ${
                                isSelected && meta
                                  ? 'text-amber-300/90 font-semibold'
                                  : 'text-[#877865]'
                              }`}
                            >
                              {isSelected
                                ? meta
                                  ? `+ ASSIGNING EFFECT...`
                                  : `Click an effect in Gallery to assign`
                                : meta
                                ? `${meta.formatShortDetail(resolveSlotValue(slot))} · ${(slot.durationMs / 1000).toFixed(1)}s`
                                : `Locked / Click to add effect`}
                            </div>
                          </div>

                          {hasEffect && (
                            <button
                              type="button"
                              title={`Clear Slot ${slot.slotNumber}`}
                              aria-label={`Clear Slot ${slot.slotNumber}`}
                              onClick={(e) => {
                                e.stopPropagation();
                                handleClearSlot(slotIdx);
                              }}
                              className="w-5 h-5 rounded-full bg-black/45 hover:bg-rose-900/80 border border-[#614b34] text-[#b8a78f] hover:text-white flex items-center justify-center shrink-0 cursor-pointer transition-colors"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          )}
                        </div>

                        {isSelected && (
                          <span
                            aria-hidden="true"
                            className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-amber-400 border border-amber-100 text-[#241a0c] flex items-center justify-center shadow-[0_2px_8px_rgba(0,0,0,0.85)]"
                          >
                            <Check className="w-3 h-3" strokeWidth={4} />
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Col 2 Footer */}
                <div className="mt-auto pt-2 text-[11px] text-[#9b8b74]">
                  Selected:{' '}
                  <strong className="text-amber-200">SLOT {selectedSlotIdx + 1}</strong>{' '}
                  (Active Configuration)
                </div>
              </section>

              {/* ============ 3. EFFECT GALLERY ============ */}
              <section className="rounded-xl border border-[#6e5635] bg-gradient-to-b from-[#1a1511] to-[#110f0d] p-4 shadow-[0_12px_30px_rgba(0,0,0,0.65)] flex flex-col gap-3">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-sm font-bold tracking-wider text-[#f3cf88]">
                      3. EFFECT GALLERY
                    </h3>
                    <span className="text-[10px] font-display font-bold text-amber-300/85">
                      {EFFECT_GALLERY_ITEMS.length} EFFECTS
                    </span>
                  </div>
                  <p className="text-[11px] text-[#a7977e] mt-0.5">
                    All game effects — select to assign to Slot {selectedSlotIdx === 0 ? 2 : selectedSlotIdx + 1}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2.5 flex-1 content-start max-h-[475px] overflow-y-auto pr-1">
                  {EFFECT_GALLERY_ITEMS.map((item) => {
                    const isAssignedToCurrentSlot = currentSlot?.effectId === item.id;
                    const displayValue = isAssignedToCurrentSlot
                      ? resolveSlotValue(currentSlot, item.id)
                      : resolveSlotValue({ effectId: item.id }, item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        data-testid={`gallery-effect-${item.id}`}
                        aria-pressed={isAssignedToCurrentSlot}
                        onClick={() => handleSelectGalleryEffect(item.id)}
                        className={`relative rounded-xl border p-2.5 flex flex-col items-center justify-center gap-1.5 min-h-[104px] cursor-pointer transition-all ${
                          isAssignedToCurrentSlot
                            ? 'border-2 border-amber-400 bg-gradient-to-b from-[#3a2a16] to-[#19140e] shadow-[0_0_20px_rgba(251,191,36,0.34)]'
                            : 'border-[#4a3a28] bg-[#161310] hover:border-amber-400/70 hover:bg-[#1e1813]'
                        }`}
                      >
                        {isAssignedToCurrentSlot && (
                          <span
                            aria-hidden="true"
                            className="absolute top-1.5 right-1.5 w-4.5 h-4.5 rounded-full bg-amber-400 border border-amber-100 text-[#241a0c] flex items-center justify-center shadow-[0_2px_6px_rgba(0,0,0,0.8)]"
                          >
                            <Check className="w-2.5 h-2.5" strokeWidth={4} />
                          </span>
                        )}
                        <WheelEffectBadge effectId={item.id} size="md" />
                        <span
                          className={`font-display text-[10.5px] font-bold tracking-wider text-center leading-tight ${
                            isAssignedToCurrentSlot ? 'text-amber-200' : 'text-[#dfd0b8]'
                          }`}
                        >
                          {item.label}
                        </span>
                        <span className="text-[9.5px] text-[#9c8c75] text-center leading-tight">
                          {item.formatShortDetail(displayValue)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* ============ 4. TWEAK & LIVE PREVIEW ============ */}
              <section className="rounded-xl border border-[#6e5635] bg-gradient-to-b from-[#1a1511] to-[#110f0d] p-4 shadow-[0_12px_30px_rgba(0,0,0,0.65)] flex flex-col gap-3">
                <div>
                  <h3 className="font-display text-sm font-bold tracking-wider text-[#f3cf88]">
                    4. TWEAK &amp; LIVE PREVIEW
                  </h3>
                  <p className="text-[11px] text-[#a7977e] mt-0.5">
                    Live Preview &amp; Scroll Wheel Trigger
                  </p>
                </div>

                {/* Live Preview Card + 5-Slot Curved Scroll Wheel (Ability Only — No Aura Overlay) */}
                <div
                  data-testid="forge-live-preview-stage"
                  onWheel={(e) => {
                    if (Math.abs(e.deltaY) < 1 && Math.abs(e.deltaX) < 1) return;
                    e.preventDefault();
                    handlePreviewWheelScroll(e.deltaY >= 0 ? 1 : -1);
                  }}
                  className="relative rounded-xl border border-[#4a3a28] bg-[radial-gradient(circle_at_45%_45%,rgba(251,191,36,0.08),rgba(13,11,13,0.96))] py-4 px-3 flex flex-col items-center justify-center gap-2 min-h-[236px] overflow-visible"
                >
                  {selectedEffectCard ? (
                    <>
                      <div className="relative inline-flex items-center -ml-7">
                        <BattleCardTile
                          card={{
                            ...selectedEffectCard,
                            effectText: buildEffectTextFromSlots(draftSlots),
                          }}
                          cachedArtMap={cachedArtMap}
                          variant="board"
                          cardScale={1.22}
                          currentHealth={selectedEffectCard.health}
                          maxHealth={selectedEffectCard.health}
                          ariaLabel={`Live preview ${selectedEffectCard.name}`}
                        />

                        {/* 5-Slot Scroll Wheel attached on the right side of the preview card */}
                        <CardScrollWheel
                          selectedIndex={selectedSlotIdx}
                          slots={draftSlots}
                          inline
                          compact
                          interactive
                          onSelectSlot={(idx) => {
                            soundEngine.playClick();
                            setSelectedSlotIdx(idx);
                          }}
                        />
                      </div>
                      <p className="text-[10px] text-[#9b8b74] text-center">
                        Saving writes the effect description directly onto the card.
                      </p>
                    </>
                  ) : (
                    <div className="text-xs text-[#8a7d6a]">Pick a card in column 1</div>
                  )}
                </div>

                {/* Value / Potency Tweak Slider & Presets */}
                {activePreviewEffectMeta?.tweak && (
                  <div className="rounded-lg border border-[#4a3a28] bg-[#14110f] px-3 py-2.5">
                    <div className="flex items-center justify-between text-[11px] font-display font-bold tracking-wider mb-1.5">
                      <span className="text-[#c5b396]">{activePreviewEffectMeta.tweak.label}</span>
                      <span data-testid="slot-value-readout" className="text-amber-200 tabular-nums">
                        {activePreviewEffectMeta.formatShortDetail(activeSlotValue)}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={activePreviewEffectMeta.tweak.min}
                      max={activePreviewEffectMeta.tweak.max}
                      step={activePreviewEffectMeta.tweak.step}
                      value={activeSlotValue}
                      onChange={(e) => handleSlotValueChange(Number(e.target.value))}
                      aria-label={activePreviewEffectMeta.tweak.label}
                      className="fantasy-slider w-full cursor-pointer"
                    />
                    <div className="flex items-center justify-between mt-1.5 px-0.5">
                      {activePreviewEffectMeta.tweak.presets.map((preset) => {
                        const isCurrent = activeSlotValue === preset;
                        return (
                          <button
                            key={preset}
                            type="button"
                            onClick={() => {
                              soundEngine.playClick();
                              handleSlotValueChange(preset);
                            }}
                            className={`text-[10.5px] font-display font-bold cursor-pointer transition-colors ${
                              isCurrent
                                ? 'text-amber-200'
                                : 'text-[#8a7d6a] hover:text-[#d6c4a8]'
                            }`}
                          >
                            {isCurrent ? `[${preset}]` : `${preset}`}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Trigger Duration Slider (0.5s – 3.0s) */}
                <div>
                  <div className="flex items-center justify-between text-[11px] font-display font-bold tracking-wider mb-1.5">
                    <span className="text-[#c5b396]">TRIGGER DURATION</span>
                    <span className="text-amber-200 tabular-nums">
                      {activeSlotDurationSec.toFixed(1)}s
                    </span>
                  </div>
                  <input
                    type="range"
                    min={MIN_SLOT_DURATION_MS / 1000}
                    max={MAX_SLOT_DURATION_MS / 1000}
                    step={0.1}
                    value={activeSlotDurationSec}
                    onChange={(e) => handleSlotDurationChange(Number(e.target.value))}
                    aria-label="Trigger duration in seconds"
                    className="fantasy-slider w-full cursor-pointer"
                  />
                  <div className="flex items-center justify-between mt-1.5 px-0.5">
                    {SLOT_DURATION_TICKS_SEC.map((sec) => {
                      const isCurrent = Math.abs(activeSlotDurationSec - sec) < 0.06;
                      return (
                        <button
                          key={sec}
                          type="button"
                          onClick={() => {
                            soundEngine.playClick();
                            handleSlotDurationChange(sec);
                          }}
                          className={`text-[10.5px] font-display font-bold cursor-pointer transition-colors ${
                            isCurrent
                              ? 'text-amber-200'
                              : 'text-[#8a7d6a] hover:text-[#d6c4a8]'
                          }`}
                        >
                          {isCurrent ? `[${sec.toFixed(1)}s]` : `${sec.toFixed(1)}s`}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Buttons */}
                <div className="flex flex-col gap-2 mt-auto pt-1">
                  <button
                    type="button"
                    onClick={handleOpenLivePreview}
                    className="w-full btn-bronze-stone py-2.5 rounded-lg font-display text-xs font-bold tracking-wider inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 text-amber-200 fill-current" />
                    PLAY LIVE PREVIEW
                  </button>
                  <button
                    type="button"
                    onClick={handleSaveEffectToSlot}
                    className="w-full btn-bronze-gold py-2.5 rounded-lg font-display text-xs font-bold tracking-wider cursor-pointer"
                  >
                    SAVE EFFECT TO SLOT {selectedSlotIdx + 1}
                  </button>
                </div>

                {(applyNotice || slotsMatchSaved) && (
                  <div className="text-[10.5px] leading-snug text-center">
                    {applyNotice ? (
                      <span
                        role="status"
                        className={
                          applyNotice.startsWith('Saved') ? 'text-emerald-300' : 'text-rose-300'
                        }
                      >
                        {applyNotice}
                      </span>
                    ) : (
                      <span className="text-emerald-300/90 inline-flex items-center gap-1">
                        <Check className="w-3 h-3" strokeWidth={3} />
                        Saved on {selectedEffectCard?.name}
                      </span>
                    )}
                  </div>
                )}
              </section>
            </div>

            {/* Bottom Summary Bar */}
            <div className="fantasy-inset rounded-lg px-4 py-2.5 text-xs text-[#cbb89a] flex flex-wrap items-center justify-between gap-2">
              <div>
                Selected:{' '}
                <strong className="text-[#f3ead8]">
                  {selectedEffectCard?.name ?? 'None'}
                </strong>{' '}
                · Editing{' '}
                <strong className="text-amber-200">
                  Slot {selectedSlotIdx + 1}:{' '}
                  {activePreviewEffectMeta
                    ? `${activePreviewEffectMeta.label} (${activePreviewEffectMeta.formatShortDetail(activeSlotValue)})`
                    : 'Empty Slot'}
                </strong>{' '}
                · Play preview or save to apply to card.
              </div>
              <span className="text-[11px] text-[#8a7d6a]">
                Scroll over preview card to test empty-slot skipping
              </span>
            </div>
          </div>
        )}

        {mainCategory === 'core-principles' && coreSubTab === 'summoned-tokens' && (
          <div className="space-y-6">
            <div className="fantasy-panel rounded-xl p-6">
              <h2 className="font-display text-xl font-bold tracking-wider text-[#f5d28c] mb-2">
                SUMMONED TOKENS &amp; FIELD MECHANICS
              </h2>
              <p className="text-sm text-[#c8b99f] mb-6">
                Each player controls a mirrored 9-slot tactical battlefield (Slots 1–4, Center Hero Slot 5, Slots 6–9).
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="fantasy-inset rounded-lg p-4 space-y-2">
                  <div className="font-display text-sm font-bold text-amber-300">POWER-GATED SUMMONING</div>
                  <p className="text-xs text-[#d6c9b2]">
                    Summon any number of cards into open board slots each turn as long as you have enough Power. Max Power rises by +2 every turn.
                  </p>
                </div>
                <div className="fantasy-inset rounded-lg p-4 space-y-2">
                  <div className="font-display text-sm font-bold text-sky-300">REPOSITIONING &amp; SWAPPING</div>
                  <p className="text-xs text-[#d6c9b2]">
                    Units that have already attacked can be dragged and dropped onto other friendly slots to reposition or swap places.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {mainCategory === 'core-principles' && coreSubTab === 'combat-rules' && (
          <div className="space-y-6">
            <div className="fantasy-panel rounded-xl p-6">
              <h2 className="font-display text-xl font-bold tracking-wider text-[#f5d28c] mb-2">
                COMBAT RULES &amp; TURN PHASES
              </h2>
              <p className="text-sm text-[#c8b99f] mb-6">
                Master the flow of battle to outmaneuver the AI opponent and claim victory.
              </p>
              <div className="fantasy-inset rounded-lg p-5 space-y-3">
                <ol className="list-decimal list-inside text-xs text-[#d6c9b2] space-y-2">
                  <li><strong>Turn Start &amp; Draw:</strong> Draw cards from your deck and refresh status ticks (Burn damage, cooldown decrements).</li>
                  <li><strong>Summon Phase:</strong> Deploy cards from your hand into open slots on your 9-slot board using your turn Power.</li>
                  <li><strong>Combat Phase:</strong> Select ready units and strike enemy combatants or opposing commanders.</li>
                  <li><strong>End Turn:</strong> Pass the turn to the AI opponent, who executes automated tactical summons and strikes.</li>
                </ol>
              </div>
            </div>
          </div>
        )}
      </main>

      {modifyingAsset && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-[560px] fantasy-panel rounded-xl p-6 text-[#f3ead8]">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-lg font-bold text-[#f5cf87] flex items-center gap-2">
                <Edit3 className="w-5 h-5 text-amber-400" />
                MODIFY ARTWORK: {modifyingAsset.title}
              </h3>
              <button
                type="button"
                onClick={() => setModifyingAsset(null)}
                className="w-7 h-7 rounded bg-[#99382f] text-white flex items-center justify-center font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>
            <p className="text-xs text-[#cbb89a] mb-4">
              Edit the AI generation prompt/description for this asset below. When you click Regenerate with AI, it will paint a new dark-fantasy illustration and auto-update across the battlefield.
            </p>
            <div className="space-y-3 mb-5">
              <label className="block text-xs font-display font-bold text-amber-200 uppercase tracking-wider">
                AI Illustration Prompt
              </label>
              <textarea
                value={modifyingAsset.prompt}
                onChange={(e) =>
                  setModifyingAsset({ ...modifyingAsset, prompt: e.target.value })
                }
                rows={4}
                className="w-full bg-[#0a080d] border border-[#715635] rounded-lg p-3 text-sm text-[#f3ead8] focus:outline-none focus:border-amber-400"
              />
            </div>
            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setModifyingAsset(null)}
                className="btn-bronze-stone px-4 py-2 rounded text-xs font-bold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={regenBusyKey === modifyingAsset.key}
                onClick={async () => {
                  const key = modifyingAsset.key;
                  const prompt = modifyingAsset.prompt;
                  setModifyingAsset(null);
                  await handleRegenAssetArtWithPrompt(key, prompt);
                }}
                className="btn-bronze-gold px-5 py-2 rounded font-display text-xs font-bold tracking-wider cursor-pointer disabled:opacity-50 flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                {regenBusyKey === modifyingAsset?.key ? 'Painting AI...' : 'Regenerate with AI'}
              </button>
            </div>
          </div>
        </div>
      )}
      {assigningCardBack && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-[440px] fantasy-panel rounded-xl p-6 text-[#f3ead8] text-center">
            <h3 className="font-display text-lg font-bold text-[#f5cf87] mb-2">
              ASSIGN CARD BACK
            </h3>
            <p className="text-xs text-[#cbb89a] mb-4">
              Choose whether to equip this card back for yourself (Player) or for the Enemy.
            </p>
            <div className="flex justify-center mb-5">
              <div className="w-[120px] aspect-[3/4] rounded-lg overflow-hidden border-2 border-amber-400 shadow-xl">
                <img src={assigningCardBack.src} alt="Card Back Preview" className="w-full h-full object-cover" />
              </div>
            </div>
            <div className="space-y-3">
              <button
                type="button"
                onClick={async () => {
                  soundEngine.playClick();
                  await onAssignArtKey?.('card-back', assigningCardBack.src);
                  setAssigningCardBack(null);
                }}
                className="w-full btn-bronze-gold py-2.5 rounded font-display text-xs font-bold tracking-wider cursor-pointer"
              >
                Assign to Player (Me)
              </button>
              <button
                type="button"
                onClick={async () => {
                  soundEngine.playClick();
                  await onAssignArtKey?.('card-back-enemy', assigningCardBack.src);
                  setAssigningCardBack(null);
                }}
                className="w-full btn-bronze-purple py-2.5 rounded font-display text-xs font-bold tracking-wider cursor-pointer"
              >
                Assign to Enemy
              </button>
              <button
                type="button"
                onClick={() => {
                  const key = assigningCardBack.key;
                  const src = assigningCardBack.src;
                  setAssigningCardBack(null);
                  setModifyingAsset({
                    key,
                    title: 'Modify Card Back Prompt',
                    prompt: AI_ART_PROMPTS[key]?.prompt || 'Dark fantasy ornate trading card back',
                  });
                }}
                className="w-full btn-bronze-stone py-2 rounded text-xs font-bold cursor-pointer flex items-center justify-center gap-1.5"
              >
                <Edit3 className="w-3.5 h-3.5" />
                Modify Artwork Prompt
              </button>
              <button
                type="button"
                onClick={() => setAssigningCardBack(null)}
                className="w-full py-1.5 text-xs text-[#b5a58d] hover:text-white cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {forgeAttackPreviewOpen && selectedForgeCard && (
        <AttackPreviewModal
          attackerCard={selectedForgeCard}
          enemyCards={cards}
          attackArtId={forgeAttackArtId}
          attackModeLabel={selectedForgeAbilityMeta.label}
          cachedArtMap={cachedArtMap}
          onClose={() => setForgeAttackPreviewOpen(false)}
        />
      )}

      {effectPreviewModalOpen && selectedEffectCard && activeSlotEffectId && (
        <EffectPreviewModal
          card={selectedEffectCard}
          effectId={activeSlotEffectId}
          slots={draftSlots}
          activeSlotIndex={selectedSlotIdx}
          hideAura
          durationMs={activeSlotDurationMs}
          cachedArtMap={cachedArtMap}
          onClose={() => setEffectPreviewModalOpen(false)}
        />
      )}

      {forgeEffectPreviewOpen && selectedForgeCard && (
        <EffectPreviewModal
          card={selectedForgeCard}
          effectId={selectedForgeEffectId}
          slots={forgeCardAllSlots}
          activeSlotIndex={selectedForgeSlotIdx}
          visualArtId={forgeVisualArtId}
          attackArtId={forgeAttackArtId}
          durationMs={forgeDurationMs}
          cachedArtMap={cachedArtMap}
          onClose={() => setForgeEffectPreviewOpen(false)}
        />
      )}

      {summonPreviewModalOpen && selectedSummonCard && (
        <SummonPreviewModal
          card={selectedSummonCard}
          summonArtId={summonArtId}
          cachedArtMap={cachedArtMap}
          onClose={() => setSummonPreviewModalOpen(false)}
        />
      )}

      {impactPreviewOpen && (
        <TargetImpactPreviewModal
          cards={cards}
          config={draftImpactConfig}
          cachedArtMap={cachedArtMap}
          onClose={() => setImpactPreviewOpen(false)}
        />
      )}

      {/* Hover preview for the Effect Triggers card picker */}
      {effectInspect && (
        <div
          data-testid="effect-trigger-card-inspect"
          className="fixed z-50 pointer-events-none drop-shadow-[0_18px_40px_rgba(0,0,0,0.95)]"
          style={inspectStyle(effectInspect.rect)}
        >
          <GameCard
            card={effectInspect.card}
            cachedArtMap={cachedArtMap}
            socketLayout="none"
            enableTilt={false}
            compact
            effectOpen
          />
        </div>
      )}
    </div>
  );
};

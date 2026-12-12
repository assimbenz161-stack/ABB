import React, { useMemo, useRef, useState } from 'react';
import {
  Check,
  ChevronDown,
  Hammer,
  Heart,
  Minus,
  Plus,
  RotateCcw,
  Sparkles,
  Sword,
  Upload,
  X,
} from 'lucide-react';
import type {
  ArtPresetKey,
  CardAttackRange,
  CardData,
  CardFrameId,
  CardStyleId,
  ElementType,
  RarityTier,
} from '../types/game';
import { ART_PRESET_OPTIONS, FantasyArt } from './FantasyArt';
import { GameCard } from './GameCard';
import {
  ElementEmblem,
  POWER_ORB_GRADIENT,
  POWER_ORB_SHADOW,
} from './PowerSocketIcon';
import { clampNumber, validateAndBuildCustomCard } from '../game/cardLogic';
import {
  CARD_ATTACK_RANGES,
  CARD_CLASSIFICATIONS,
  CARD_FRAME_OPTIONS,
  CARD_STYLE_OPTIONS,
  getCardFrameSpec,
} from '../game/cardForgeStyles';
import { soundEngine } from '../audio/soundEngine';
import { FrameShapeSwatch } from './CardFrameOrnament';

interface LibraryCardForgePanelProps {
  cachedArtMap: Record<string, string>;
  onSaveCard?: (card: CardData) => void;
  onAddToBattleDeck?: (cardId: string) => boolean;
  equippedBattleDeckName?: string;
  equippedBattleDeckCount?: number;
  onViewAllCards?: () => void;
}

const RARITY_TIERS: RarityTier[] = ['COMMON', 'UNCOMMON', 'RARE', 'EPIC', 'LEGENDARY'];

const ELEMENT_OPTIONS: { id: ElementType; label: string }[] = [
  { id: 'FIRE', label: 'FIRE' },
  { id: 'DARK', label: 'DARK' },
  { id: 'POISON / DARK', label: 'POISON' },
  { id: 'LIGHTNING', label: 'LIGHTNING' },
  { id: 'FROST', label: 'FROST' },
  { id: 'EARTH', label: 'EARTH' },
  { id: 'LIGHT', label: 'LIGHT' },
];

const GALLERY_PORTRAIT_META: Partial<Record<ArtPresetKey, string>> = {
  'shadow-fiend': 'Shadow Fiend #04',
  'abyssal-titan': 'Abyssal Titan #01',
  'void-reaper': 'Void Reaper #12',
  'ember-drake': 'Ember Drake #07',
  'blood-knight': 'Blood Knight #02',
  'solar-valkyrie': 'Solar Valkyrie #05',
  'venom-hydra': 'Venom Hydra #08',
  'storm-archon': 'Storm Archon #09',
  'iron-colossus': 'Iron Colossus #03',
  'frost-wraith': 'Frost Wraith #11',
  'oracle-wyrm': 'Oracle Wyrm #06',
  'abyssal-oracle': 'Abyssal Oracle #10',
};

const RARITY_CHIP_CLASSES: Record<RarityTier, { active: string; idle: string }> = {
  COMMON: {
    active: 'border-slate-300 bg-slate-800/90 text-slate-100 shadow-[0_0_10px_rgba(148,163,184,0.35)]',
    idle: 'border-slate-600/70 bg-[#151210] text-slate-300 hover:border-slate-400',
  },
  UNCOMMON: {
    active: 'border-emerald-400 bg-emerald-950/90 text-emerald-200 shadow-[0_0_10px_rgba(52,211,153,0.35)]',
    idle: 'border-emerald-800/70 bg-[#151210] text-emerald-300/80 hover:border-emerald-500',
  },
  RARE: {
    active: 'border-sky-400 bg-sky-950/90 text-sky-200 shadow-[0_0_10px_rgba(56,189,248,0.35)]',
    idle: 'border-sky-800/70 bg-[#151210] text-sky-300/80 hover:border-sky-500',
  },
  EPIC: {
    active: 'border-purple-400 bg-purple-950/90 text-purple-200 shadow-[0_0_10px_rgba(192,132,252,0.38)]',
    idle: 'border-purple-800/70 bg-[#151210] text-purple-300/80 hover:border-purple-500',
  },
  LEGENDARY: {
    active: 'border-amber-400 bg-amber-950/85 text-amber-200 shadow-[0_0_12px_rgba(251,191,36,0.4)]',
    idle: 'border-amber-800/70 bg-[#151210] text-amber-300/80 hover:border-amber-500',
  },
};

const DEFAULT_FORGE_STATE = {
  name: 'HELLFIRE RAVAGER',
  subtitle: 'Harbinger of the Ashes',
  rarity: 'LEGENDARY' as RarityTier,
  elements: ['FIRE', 'DARK'] as ElementType[],
  classification: 'DEMON / FIEND',
  effectText: 'Unleashes molten hellfire across enemy lines on arrival.',
  power: 85,
  attackRange: 'melee' as CardAttackRange,
  attack: 740,
  health: 860,
  cardFrame: 'flame-x' as CardFrameId,
  cardStyle: 'unclassic-basic' as CardStyleId,
  artKey: 'shadow-fiend' as ArtPresetKey,
  customArtUrl: '',
  artScale: 100,
  artPanX: 0,
  artPanY: 0,
};

export const LibraryCardForgePanel: React.FC<LibraryCardForgePanelProps> = ({
  cachedArtMap,
  onSaveCard,
  onAddToBattleDeck,
  equippedBattleDeckName,
  equippedBattleDeckCount = 0,
  onViewAllCards,
}) => {
  const [name, setName] = useState(DEFAULT_FORGE_STATE.name);
  const [subtitle, setSubtitle] = useState(DEFAULT_FORGE_STATE.subtitle);
  const [rarity, setRarity] = useState<RarityTier>(DEFAULT_FORGE_STATE.rarity);
  const [selectedElements, setSelectedElements] = useState<ElementType[]>(
    DEFAULT_FORGE_STATE.elements
  );
  const [classification, setClassification] = useState(DEFAULT_FORGE_STATE.classification);
  const [effectText, setEffectText] = useState(DEFAULT_FORGE_STATE.effectText);
  const [power, setPower] = useState(DEFAULT_FORGE_STATE.power);
  const [attackRange, setAttackRange] = useState<CardAttackRange>(DEFAULT_FORGE_STATE.attackRange);
  const [attack, setAttack] = useState(DEFAULT_FORGE_STATE.attack);
  const [health, setHealth] = useState(DEFAULT_FORGE_STATE.health);
  const [cardFrame, setCardFrame] = useState<CardFrameId>(DEFAULT_FORGE_STATE.cardFrame);
  const [cardStyle, setCardStyle] = useState<CardStyleId>(DEFAULT_FORGE_STATE.cardStyle);
  const [artKey, setArtKey] = useState<ArtPresetKey>(DEFAULT_FORGE_STATE.artKey);
  const [customArtUrl, setCustomArtUrl] = useState(DEFAULT_FORGE_STATE.customArtUrl);
  const [artScale, setArtScale] = useState(DEFAULT_FORGE_STATE.artScale);
  const [artPanX, setArtPanX] = useState(DEFAULT_FORGE_STATE.artPanX);
  const [artPanY, setArtPanY] = useState(DEFAULT_FORGE_STATE.artPanY);

  const [classMenuOpen, setClassMenuOpen] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [savedCard, setSavedCard] = useState<CardData | null>(null);
  const [deckNotice, setDeckNotice] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const activeFrameSpec = useMemo(() => getCardFrameSpec(cardFrame), [cardFrame]);

  const primaryElement = selectedElements[0] ?? 'FIRE';
  const secondaryElement = selectedElements[1];

  const handleToggleElement = (elId: ElementType) => {
    soundEngine.playClick();
    setSelectedElements((prev) => {
      if (prev.includes(elId)) {
        if (prev.length === 1) return prev; // keep at least 1 active type
        return prev.filter((item) => item !== elId);
      }
      if (prev.length < 2) {
        return [...prev, elId];
      }
      return [prev[0], elId];
    });
    setSavedCard(null);
  };

  const previewCard: CardData = useMemo(
    () => ({
      id: 'forge-preview-card',
      name: (name || 'UNTITLED LEGEND').trim().toUpperCase(),
      subtitle: subtitle.trim() || undefined,
      classification: classification.trim() || undefined,
      attackRange,
      cardFrame,
      cardStyle,
      element: primaryElement,
      secondaryElement,
      power: clampNumber(power, 0, 100),
      attack: clampNumber(attack, 0, 1000),
      health: clampNumber(health, 1, 1000),
      rarity,
      effectText:
        effectText.trim() || 'Forged dark-fantasy champion ready for tactical battle.',
      artKey,
      customArtUrl: customArtUrl || undefined,
      artScale,
      artPanX,
      artPanY,
      sockets: ['burn', 'fury', 'crit', 'armor', 'haste'],
    }),
    [
      name,
      subtitle,
      classification,
      attackRange,
      cardFrame,
      cardStyle,
      primaryElement,
      secondaryElement,
      power,
      attack,
      health,
      rarity,
      effectText,
      artKey,
      customArtUrl,
      artScale,
      artPanX,
      artPanY,
    ]
  );

  const handleUploadArtwork = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        soundEngine.playCardOverlay();
        setCustomArtUrl(reader.result);
        setSavedCard(null);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleForgeCard = () => {
    soundEngine.playClick();
    setDeckNotice(null);
    const result = validateAndBuildCustomCard({
      name,
      subtitle,
      classification,
      attackRange,
      cardFrame,
      cardStyle,
      element: primaryElement,
      secondaryElement,
      power,
      attack,
      health,
      rarity,
      effectText:
        effectText.trim().length >= 6
          ? effectText
          : 'Forged dark-fantasy legend ready for tactical battle.',
      artKey,
      customArtUrl: customArtUrl || undefined,
      artScale,
      artPanX,
      artPanY,
      sockets: ['burn', 'fury', 'crit', 'armor', 'haste'],
    });

    if (!result.valid || !result.sanitized) {
      setErrors(result.errors);
      setSavedCard(null);
      return;
    }

    setErrors([]);
    onSaveCard?.(result.sanitized);
    setSavedCard(result.sanitized);
    soundEngine.playCardOverlay();
  };

  const handleResetForge = () => {
    soundEngine.playClick();
    setName(DEFAULT_FORGE_STATE.name);
    setSubtitle(DEFAULT_FORGE_STATE.subtitle);
    setRarity(DEFAULT_FORGE_STATE.rarity);
    setSelectedElements(DEFAULT_FORGE_STATE.elements);
    setClassification(DEFAULT_FORGE_STATE.classification);
    setEffectText(DEFAULT_FORGE_STATE.effectText);
    setPower(DEFAULT_FORGE_STATE.power);
    setAttackRange(DEFAULT_FORGE_STATE.attackRange);
    setAttack(DEFAULT_FORGE_STATE.attack);
    setHealth(DEFAULT_FORGE_STATE.health);
    setCardFrame(DEFAULT_FORGE_STATE.cardFrame);
    setCardStyle(DEFAULT_FORGE_STATE.cardStyle);
    setArtKey(DEFAULT_FORGE_STATE.artKey);
    setCustomArtUrl(DEFAULT_FORGE_STATE.customArtUrl);
    setArtScale(DEFAULT_FORGE_STATE.artScale);
    setArtPanX(DEFAULT_FORGE_STATE.artPanX);
    setArtPanY(DEFAULT_FORGE_STATE.artPanY);
    setErrors([]);
    setSavedCard(null);
    setDeckNotice(null);
  };

  const shortClassLabel = classification.split('/')[0]?.trim() || classification;

  return (
    <div className="space-y-5">
      {/* Top Studio Banner */}
      <div className="rounded-xl border border-[#5b472f] bg-gradient-to-b from-[#1a1511] to-[#110f0d] px-5 py-4 shadow-[0_10px_28px_rgba(0,0,0,0.65)] flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-lg sm:text-xl font-bold tracking-wider text-[#f5d28c]">
            CARD FORGE - CREATE NEW LEGEND
          </h2>
          <p className="text-xs sm:text-sm text-[#c8b99f] mt-0.5">
            Forge custom units by defining card metadata, stats, frame, style, and visual portrait.
          </p>
        </div>
        <div className="flex items-center gap-2 text-[11px] text-[#b8aa93]">
          <span className="px-2.5 py-1 rounded border border-[#5b472f] bg-[#16120f] font-display tracking-wider text-amber-200">
            FRAME: {activeFrameSpec.label}
          </span>
          <span className="px-2.5 py-1 rounded border border-[#5b472f] bg-[#16120f] font-display tracking-wider text-sky-200">
            STYLE:{' '}
            {CARD_STYLE_OPTIONS.find((s) => s.id === cardStyle)?.label ?? 'UNCLASSIC BASIC'}
          </span>
        </div>
      </div>

      {/* 4-Panel Studio Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 items-stretch">
        {/* ================= 1. CARD IDENTITY & METADATA ================= */}
        <section className="rounded-xl border border-[#6e5635] bg-gradient-to-b from-[#1a1511] to-[#110f0d] p-4 shadow-[0_12px_30px_rgba(0,0,0,0.65)] flex flex-col gap-3.5">
          <h3 className="font-display text-sm font-bold tracking-wider text-[#f3cf88] border-b border-[#3f3122] pb-2">
            1. CARD IDENTITY &amp; METADATA
          </h3>

          {/* Card Name */}
          <div>
            <label
              htmlFor="forge-card-name"
              className="block font-display text-[10px] font-bold tracking-[0.14em] text-[#cbb89a] mb-1"
            >
              CARD NAME
            </label>
            <input
              id="forge-card-name"
              type="text"
              maxLength={32}
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setSavedCard(null);
              }}
              placeholder="HELLFIRE RAVAGER"
              className="w-full rounded-md border border-[#5b472f] bg-[#0e0c0b] px-3 py-2 text-xs font-semibold tracking-wider text-[#f5ebd6] placeholder:text-[#6e614e] focus:outline-none focus:border-amber-400"
            />
          </div>

          {/* Title / Subtitle */}
          <div>
            <label
              htmlFor="forge-card-subtitle"
              className="block font-display text-[10px] font-bold tracking-[0.14em] text-[#cbb89a] mb-1"
            >
              TITLE / SUBTITLE
            </label>
            <input
              id="forge-card-subtitle"
              type="text"
              maxLength={44}
              value={subtitle}
              onChange={(e) => {
                setSubtitle(e.target.value);
                setSavedCard(null);
              }}
              placeholder="Harbinger of the Ashes"
              className="w-full rounded-md border border-[#5b472f] bg-[#0e0c0b] px-3 py-2 text-xs text-[#f5ebd6] placeholder:text-[#6e614e] focus:outline-none focus:border-amber-400"
            />
          </div>

          {/* Card Rarity */}
          <div>
            <span className="block font-display text-[10px] font-bold tracking-[0.14em] text-[#cbb89a] mb-1.5">
              CARD RARITY
            </span>
            <div className="flex flex-wrap gap-1.5">
              {RARITY_TIERS.map((tier) => {
                const active = rarity === tier;
                return (
                  <button
                    key={tier}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      soundEngine.playClick();
                      setRarity(tier);
                      setSavedCard(null);
                    }}
                    className={`px-2 py-1 rounded border text-[9.5px] font-display font-bold tracking-wider cursor-pointer transition-all ${
                      active ? RARITY_CHIP_CLASSES[tier].active : RARITY_CHIP_CLASSES[tier].idle
                    }`}
                  >
                    {tier}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Element / Type (Select up to 2) */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="font-display text-[10px] font-bold tracking-[0.14em] text-[#cbb89a]">
                ELEMENT / TYPE
              </span>
              <span className="text-[9.5px] font-display font-bold tracking-wider text-amber-300/90">
                {selectedElements.length}/2 SELECTED
              </span>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {ELEMENT_OPTIONS.map((el) => {
                const slotIdx = selectedElements.indexOf(el.id);
                const active = slotIdx !== -1;
                return (
                  <button
                    key={el.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleToggleElement(el.id)}
                    className={`relative px-2 py-1.5 rounded border text-[9.5px] font-display font-bold tracking-wider flex items-center gap-1.5 cursor-pointer transition-all ${
                      active
                        ? 'border-amber-400 bg-gradient-to-b from-[#3d2c19] to-[#20160d] text-amber-100 shadow-[0_0_12px_rgba(251,191,36,0.3)]'
                        : 'border-[#4a3a27] bg-[#14110f] text-[#b9aa92] hover:border-[#856741] hover:text-white'
                    }`}
                  >
                    <ElementEmblem element={el.id} className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{el.label}</span>
                    {active && selectedElements.length > 1 && (
                      <span className="ml-auto text-[8px] px-1 rounded bg-amber-400/20 text-amber-200 font-mono-nums">
                        {slotIdx + 1}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Card Classification Custom Dropdown */}
          <div className="relative">
            <span className="block font-display text-[10px] font-bold tracking-[0.14em] text-[#cbb89a] mb-1">
              CARD CLASSIFICATION
            </span>
            <button
              type="button"
              aria-haspopup="listbox"
              aria-expanded={classMenuOpen}
              onClick={() => {
                soundEngine.playClick();
                setClassMenuOpen((v) => !v);
              }}
              className="w-full rounded-md border border-[#5b472f] bg-[#0e0c0b] px-3 py-2 text-xs font-semibold text-[#f5ebd6] flex items-center justify-between gap-2 cursor-pointer hover:border-amber-400/80"
            >
              <span className="truncate">{classification}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-amber-300 transition-transform ${
                  classMenuOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {classMenuOpen && (
              <div
                role="listbox"
                aria-label="Card Classification"
                className="mt-1 rounded-md border border-[#6e5635] bg-[#151210] shadow-[0_12px_28px_rgba(0,0,0,0.9)] max-h-40 overflow-y-auto divide-y divide-[#292017]"
              >
                {CARD_CLASSIFICATIONS.map((cls) => {
                  const active = classification === cls;
                  return (
                    <button
                      key={cls}
                      type="button"
                      role="option"
                      aria-selected={active}
                      onClick={() => {
                        soundEngine.playClick();
                        setClassification(cls);
                        setClassMenuOpen(false);
                        setSavedCard(null);
                      }}
                      className={`w-full text-left px-3 py-1.5 text-xs flex items-center justify-between cursor-pointer ${
                        active
                          ? 'bg-[#2e2316] text-amber-200 font-bold'
                          : 'text-[#cbb89a] hover:bg-[#1e1813] hover:text-white'
                      }`}
                    >
                      <span>{cls}</span>
                      {active && <Check className="w-3.5 h-3.5 text-amber-300" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Card Effect Description */}
          <div className="mt-auto">
            <label
              htmlFor="forge-card-effect"
              className="block font-display text-[10px] font-bold tracking-[0.14em] text-[#cbb89a] mb-1"
            >
              CARD EFFECT TEXT
            </label>
            <textarea
              id="forge-card-effect"
              rows={2}
              value={effectText}
              onChange={(e) => {
                setEffectText(e.target.value);
                setSavedCard(null);
              }}
              placeholder="Describe the hero's signature combat effect..."
              className="w-full rounded-md border border-[#5b472f] bg-[#0e0c0b] px-2.5 py-1.5 text-[11px] text-[#e7dac2] placeholder:text-[#6e614e] focus:outline-none focus:border-amber-400 resize-none"
            />
          </div>
        </section>

        {/* ================= 2. STATS & ATTRIBUTES ================= */}
        <section className="rounded-xl border border-[#6e5635] bg-gradient-to-b from-[#1a1511] to-[#110f0d] p-4 shadow-[0_12px_30px_rgba(0,0,0,0.65)] flex flex-col gap-3.5">
          <h3 className="font-display text-sm font-bold tracking-wider text-[#f3cf88] border-b border-[#3f3122] pb-2">
            2. STATS &amp; ATTRIBUTES
          </h3>

          {/* Power Level */}
          <div>
            <span className="block font-display text-[10px] font-bold tracking-[0.14em] text-[#cbb89a] mb-1.5">
              POWER LEVEL
            </span>
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center rounded-md border border-[#5b472f] bg-[#0e0c0b] overflow-hidden">
                <button
                  type="button"
                  aria-label="Decrease power"
                  onClick={() => {
                    soundEngine.playClick();
                    setPower((v) => clampNumber(v - 5, 0, 100));
                    setSavedCard(null);
                  }}
                  className="px-2.5 py-2 bg-[#1c1713] hover:bg-[#2a211b] text-amber-200 cursor-pointer border-r border-[#453523]"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <input
                  aria-label="Power Level"
                  type="number"
                  min={0}
                  max={100}
                  value={power}
                  onChange={(e) => {
                    setPower(clampNumber(Number(e.target.value) || 0, 0, 100));
                    setSavedCard(null);
                  }}
                  className="w-16 bg-transparent text-center font-display text-sm font-bold text-white tabular-nums focus:outline-none"
                />
                <button
                  type="button"
                  aria-label="Increase power"
                  onClick={() => {
                    soundEngine.playClick();
                    setPower((v) => clampNumber(v + 5, 0, 100));
                    setSavedCard(null);
                  }}
                  className="px-2.5 py-2 bg-[#1c1713] hover:bg-[#2a211b] text-amber-200 cursor-pointer border-l border-[#453523]"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <div
                aria-hidden="true"
                className="relative overflow-hidden w-11 h-11 rounded-full flex items-center justify-center border-2 border-[#7cc0ff] shrink-0"
                style={{
                  background: POWER_ORB_GRADIENT,
                  boxShadow: POWER_ORB_SHADOW,
                }}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0.5 inset-x-2 h-1.5 rounded-full bg-gradient-to-b from-white/40 to-transparent"
                />
                <span className="relative font-display text-sm font-extrabold text-white tabular-nums drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]">
                  {power}
                </span>
              </div>
            </div>
          </div>

          {/* Attack Range */}
          <div>
            <label
              htmlFor="forge-attack-range"
              className="block font-display text-[10px] font-bold tracking-[0.14em] text-[#cbb89a] mb-1"
            >
              ATTACK RANGE
            </label>
            <select
              id="forge-attack-range"
              value={attackRange}
              onChange={(e) => {
                soundEngine.playClick();
                setAttackRange(e.target.value as CardAttackRange);
                setSavedCard(null);
              }}
              className="w-full rounded-md border border-[#5b472f] bg-[#0e0c0b] px-3 py-2 text-xs font-semibold text-[#f5ebd6] focus:outline-none focus:border-amber-400 cursor-pointer"
            >
              {CARD_ATTACK_RANGES.map((opt) => (
                <option key={opt.id} value={opt.id} className="bg-[#151210]">
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* Base Attack */}
          <div>
            <span className="block font-display text-[10px] font-bold tracking-[0.14em] text-[#cbb89a] mb-1.5">
              BASE ATTACK
            </span>
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center rounded-md border border-[#5b472f] bg-[#0e0c0b] overflow-hidden">
                <button
                  type="button"
                  aria-label="Decrease base attack"
                  onClick={() => {
                    soundEngine.playClick();
                    setAttack((v) => clampNumber(v - 20, 0, 1000));
                    setSavedCard(null);
                  }}
                  className="px-2.5 py-2 bg-[#1c1713] hover:bg-[#2a211b] text-amber-200 cursor-pointer border-r border-[#453523]"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <input
                  aria-label="Base Attack"
                  type="number"
                  min={0}
                  max={1000}
                  value={attack}
                  onChange={(e) => {
                    setAttack(clampNumber(Number(e.target.value) || 0, 0, 1000));
                    setSavedCard(null);
                  }}
                  className="w-16 bg-transparent text-center font-display text-sm font-bold text-white tabular-nums focus:outline-none"
                />
                <button
                  type="button"
                  aria-label="Increase base attack"
                  onClick={() => {
                    soundEngine.playClick();
                    setAttack((v) => clampNumber(v + 20, 0, 1000));
                    setSavedCard(null);
                  }}
                  className="px-2.5 py-2 bg-[#1c1713] hover:bg-[#2a211b] text-amber-200 cursor-pointer border-l border-[#453523]"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="w-10 h-10 rounded-lg border border-[#4f3e2a] bg-[#16120e] flex items-center justify-center shrink-0">
                <Sword className="w-5 h-5 text-slate-200" />
              </div>
            </div>
          </div>

          {/* Base Health */}
          <div>
            <span className="block font-display text-[10px] font-bold tracking-[0.14em] text-[#cbb89a] mb-1.5">
              BASE HEALTH
            </span>
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center rounded-md border border-[#5b472f] bg-[#0e0c0b] overflow-hidden">
                <button
                  type="button"
                  aria-label="Decrease base health"
                  onClick={() => {
                    soundEngine.playClick();
                    setHealth((v) => clampNumber(v - 20, 1, 1000));
                    setSavedCard(null);
                  }}
                  className="px-2.5 py-2 bg-[#1c1713] hover:bg-[#2a211b] text-amber-200 cursor-pointer border-r border-[#453523]"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <input
                  aria-label="Base Health"
                  type="number"
                  min={1}
                  max={1000}
                  value={health}
                  onChange={(e) => {
                    setHealth(clampNumber(Number(e.target.value) || 1, 1, 1000));
                    setSavedCard(null);
                  }}
                  className="w-16 bg-transparent text-center font-display text-sm font-bold text-white tabular-nums focus:outline-none"
                />
                <button
                  type="button"
                  aria-label="Increase base health"
                  onClick={() => {
                    soundEngine.playClick();
                    setHealth((v) => clampNumber(v + 20, 1, 1000));
                    setSavedCard(null);
                  }}
                  className="px-2.5 py-2 bg-[#1c1713] hover:bg-[#2a211b] text-amber-200 cursor-pointer border-l border-[#453523]"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="w-10 h-10 rounded-lg border border-[#4f3e2a] bg-[#16120e] flex items-center justify-center shrink-0">
                <Heart className="w-5 h-5 text-rose-500 fill-rose-600" />
              </div>
            </div>
          </div>

          {/* Select Frame */}
          <div>
            <label
              htmlFor="forge-select-frame"
              className="block font-display text-[10px] font-bold tracking-[0.14em] text-[#cbb89a] mb-1.5"
            >
              SELECT FRAME
            </label>
            <div className="flex items-center gap-2">
              <select
                id="forge-select-frame"
                value={cardFrame}
                onChange={(e) => {
                  soundEngine.playClick();
                  setCardFrame(e.target.value as CardFrameId);
                  setSavedCard(null);
                }}
                className="flex-1 min-w-0 rounded-md border border-[#5b472f] bg-[#0e0c0b] px-3 py-2 text-xs font-semibold text-[#f5ebd6] focus:outline-none focus:border-amber-400 cursor-pointer"
              >
                {CARD_FRAME_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id} className="bg-[#151210]">
                    {opt.label}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setCardFrame('default');
                  setSavedCard(null);
                }}
                title="Reset to - DEFAULT - frame"
                className="px-2.5 py-2 rounded-md border border-[#5b472f] bg-[#171310] hover:border-amber-400 text-[10px] font-display font-bold tracking-wider text-[#d8c7ab] cursor-pointer whitespace-nowrap"
              >
                - DEFAULT -
              </button>

              <FrameShapeSwatch frameId={cardFrame} />
            </div>
            <p className="text-[10px] text-[#9b8c76] mt-1 truncate">
              {activeFrameSpec.subtitle}
            </p>
          </div>

          {/* Card Style */}
          <div className="mt-auto">
            <label
              htmlFor="forge-card-style"
              className="block font-display text-[10px] font-bold tracking-[0.14em] text-[#cbb89a] mb-1"
            >
              CARD STYLE
            </label>
            <select
              id="forge-card-style"
              value={cardStyle}
              onChange={(e) => {
                soundEngine.playClick();
                setCardStyle(e.target.value as CardStyleId);
                setSavedCard(null);
              }}
              className="w-full rounded-md border border-[#5b472f] bg-[#0e0c0b] px-3 py-2 text-xs font-semibold text-[#f5ebd6] focus:outline-none focus:border-amber-400 cursor-pointer"
            >
              {CARD_STYLE_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id} className="bg-[#151210]">
                  {opt.label}
                </option>
              ))}
            </select>
            <p className="text-[10px] text-[#9b8c76] mt-1">
              {CARD_STYLE_OPTIONS.find((s) => s.id === cardStyle)?.description}
            </p>
          </div>
        </section>

        {/* ================= 3. PORTRAIT & ARTWORK SELECTION ================= */}
        <section className="rounded-xl border border-[#6e5635] bg-gradient-to-b from-[#1a1511] to-[#110f0d] p-4 shadow-[0_12px_30px_rgba(0,0,0,0.65)] flex flex-col gap-3">
          <h3 className="font-display text-sm font-bold tracking-wider text-[#f3cf88] border-b border-[#3f3122] pb-2">
            3. PORTRAIT &amp; ARTWORK SELECTION
          </h3>

          {/* Upload Custom Artwork */}
          <div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleUploadArtwork}
              className="hidden"
            />
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  fileInputRef.current?.click();
                }}
                className="flex-1 rounded-lg border border-dashed border-[#7a603e] bg-[#16120f] hover:border-amber-400 hover:bg-[#201912] px-3 py-2.5 flex flex-col items-center justify-center gap-0.5 cursor-pointer transition-colors"
              >
                <span className="inline-flex items-center gap-1.5 font-display text-[11px] font-bold tracking-wider text-amber-200">
                  <Upload className="w-3.5 h-3.5 text-amber-300" />
                  UPLOAD CUSTOM ARTWORK
                </span>
                <span className="text-[9.5px] text-[#9c8c75]">(PNG / JPG)</span>
              </button>

              {customArtUrl && (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setCustomArtUrl('');
                  }}
                  title="Clear uploaded portrait"
                  className="p-2.5 rounded-lg border border-rose-500/60 bg-rose-950/60 hover:bg-rose-900/80 text-rose-200 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Gallery Grid */}
          <div className="flex-1 flex flex-col min-h-0">
            <span className="block font-display text-[10px] font-bold tracking-[0.14em] text-[#cbb89a] mb-1.5">
              OR CHOOSE FROM GALLERY
            </span>
            <div className="grid grid-cols-2 gap-2 max-h-[250px] overflow-y-auto pr-1">
              {ART_PRESET_OPTIONS.map((opt) => {
                const isSelected = !customArtUrl && artKey === opt.key;
                const displayTitle = GALLERY_PORTRAIT_META[opt.key] ?? opt.label;
                return (
                  <button
                    key={opt.key}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => {
                      soundEngine.playClick();
                      setCustomArtUrl('');
                      setArtKey(opt.key);
                      setSavedCard(null);
                    }}
                    className={`relative rounded-lg overflow-hidden border text-left cursor-pointer transition-all ${
                      isSelected
                        ? 'border-2 border-amber-400 shadow-[0_0_14px_rgba(251,191,36,0.35)] bg-[#281f15]'
                        : 'border-[#4a3a27] bg-[#14110f] hover:border-amber-400/70'
                    }`}
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#0b0d12]">
                      <FantasyArt
                        artKey={opt.key}
                        cachedArtMap={cachedArtMap}
                        alt={displayTitle}
                      />
                    </div>
                    <div className="px-2 py-1 bg-[#14110e] border-t border-[#3b2f21] text-[10px] font-semibold text-[#e6d7bd] truncate">
                      {displayTitle}
                    </div>
                    {isSelected && (
                      <span
                        aria-hidden="true"
                        className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-amber-400 text-[#1d1509] flex items-center justify-center shadow"
                      >
                        <Check className="w-2.5 h-2.5" strokeWidth={4} />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Portrait Scale & Pan */}
          <div className="pt-1 border-t border-[#3a2d1f] space-y-2.5">
            <div>
              <div className="flex items-center justify-between text-[10px] font-display font-bold tracking-wider text-[#cbb89a] mb-1">
                <span>PORTRAIT SCALE: {artScale}%</span>
                {(artScale !== 100 || artPanX !== 0 || artPanY !== 0) && (
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setArtScale(100);
                      setArtPanX(0);
                      setArtPanY(0);
                    }}
                    className="text-[9.5px] text-amber-300 hover:underline cursor-pointer"
                  >
                    Reset Framing
                  </button>
                )}
              </div>
              <input
                aria-label="Portrait Scale"
                type="range"
                min={80}
                max={150}
                step={5}
                value={artScale}
                onChange={(e) => setArtScale(Number(e.target.value))}
                className="fantasy-slider w-full cursor-pointer"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-[10px] font-display font-bold tracking-wider text-[#cbb89a] mb-1">
                <span>PORTRAIT PAN (X/Y)</span>
                <span className="font-mono-nums text-[10px] text-amber-200/90">
                  {artPanX}% / {artPanY}%
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input
                  aria-label="Portrait Pan X"
                  type="range"
                  min={-40}
                  max={40}
                  step={2}
                  value={artPanX}
                  onChange={(e) => setArtPanX(Number(e.target.value))}
                  className="fantasy-slider w-full cursor-pointer"
                />
                <input
                  aria-label="Portrait Pan Y"
                  type="range"
                  min={-40}
                  max={40}
                  step={2}
                  value={artPanY}
                  onChange={(e) => setArtPanY(Number(e.target.value))}
                  className="fantasy-slider w-full cursor-pointer"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ================= 4. LIVE CARD FORGE PREVIEW ================= */}
        <section className="rounded-xl border border-[#6e5635] bg-gradient-to-b from-[#1a1511] to-[#110f0d] p-4 shadow-[0_12px_30px_rgba(0,0,0,0.65)] flex flex-col items-center gap-3">
          <h3 className="self-start font-display text-sm font-bold tracking-wider text-[#f3cf88] border-b border-[#3f3122] pb-2 w-full">
            4. LIVE CARD FORGE PREVIEW
          </h3>

          <div className="flex-1 flex items-center justify-center py-3">
            <GameCard
              card={previewCard}
              cachedArtMap={cachedArtMap}
              socketLayout="none"
              compact
              showPowerLabel={cardStyle === 'unclassic-basic'}
            />
          </div>

          <div className="text-[10.5px] font-display font-bold tracking-wider text-[#d8c7ab] text-center">
            {previewCard.name} · {rarity} {shortClassLabel.toUpperCase()} · {previewCard.power}{' '}
            POWER
          </div>

          {errors.length > 0 && (
            <div className="w-full rounded-lg border border-rose-500/70 bg-rose-950/60 px-3 py-2 text-[11px] text-rose-200 space-y-0.5">
              {errors.map((err) => (
                <div key={err}>• {err}</div>
              ))}
            </div>
          )}

          {savedCard && (
            <div className="w-full rounded-lg border border-emerald-500/70 bg-emerald-950/65 px-3 py-2 text-[11px] text-emerald-100 space-y-2">
              <div className="flex items-center gap-1.5 font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                <span>
                  Forged <strong>{savedCard.name}</strong> into Card Library!
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {onAddToBattleDeck && (
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      const ok = onAddToBattleDeck(savedCard.id);
                      setDeckNotice(
                        ok
                          ? `Added to ${equippedBattleDeckName || 'Battle Deck'} (${equippedBattleDeckCount + 1}/30).`
                          : 'Deck full or max 3 copies reached.'
                      );
                    }}
                    className="btn-bronze-purple px-2.5 py-1 rounded text-[10px] font-display font-bold tracking-wider cursor-pointer"
                  >
                    + ADD TO DECK
                  </button>
                )}
                {onViewAllCards && (
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      onViewAllCards();
                    }}
                    className="btn-bronze-stone px-2.5 py-1 rounded text-[10px] font-display font-bold tracking-wider cursor-pointer"
                  >
                    VIEW IN ALL CARDS
                  </button>
                )}
              </div>
              {deckNotice && <div className="text-[10px] text-amber-200">{deckNotice}</div>}
            </div>
          )}

          <div className="w-full space-y-2 pt-1">
            <button
              type="button"
              onClick={handleForgeCard}
              className="btn-bronze-gold w-full py-2.5 px-4 rounded-lg font-display text-sm font-bold tracking-wider text-amber-50 flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_20px_rgba(245,158,11,0.3)]"
            >
              <Hammer className="w-4 h-4 text-amber-200" />
              FORGE CARD
            </button>

            <button
              type="button"
              onClick={handleResetForge}
              className="btn-bronze-stone w-full py-2 px-4 rounded-lg font-display text-xs font-bold tracking-wider text-[#d8c7ab] flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              RESET FORGE
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

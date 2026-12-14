import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Crosshair,
  Film,
  Flame,
  Layers,
  Monitor,
  Sliders,
  Sparkles,
  Video,
  Zap,
} from 'lucide-react';
import type { CardData } from '../types/game';
import { EXTRACT_Y_CATEGORIES } from '../game/battlefieldVfxExtractY';
import { renderBattlefieldVfxOverlay } from './BattlefieldVfxShowcaseEffects';
import { CardAttackSequenceOverlay } from './CardAttackSequenceOverlay';
import { TransformationWebGLOverlay } from './TransformationWebGLOverlay';
import {
  SUMMON_EXTRACT_Y_PRESETS,
  TERRABANE_INFINITY_12_ID,
  TERRABANE_LVL2_ATTACK_SEQUENCE_IDS,
  TERRABANE_LVL2_MONOLITH_QUAKE_ID,
  TERRABANE_XXV_BREAKOUT_ID,
  cardAttackSequenceSpec,
} from '../game/attackSequences';
import { GameCard } from './GameCard';
import { soundEngine } from '../audio/soundEngine';

export type ExtractYTutorialSection =
  | 'battlefield-vfx'
  | 'attack-sequences'
  | 'movie-studio'
  | 'next-gen-upgrades'
  | 'arena-upgrades';

interface TutorialExtractYShowcaseProps {
  cards: CardData[];
  cachedArtMap: Record<string, string>;
  /** Guide-only: accepted for compatibility, never used to mutate cards. */
  onUpdateCard?: (card: CardData) => void;
  onNavigateToArtForge?: (subTab: 'abilities-animations' | 'card-forge' | 'movie') => void;
}

const FORMAT_GUIDE_ROWS = [
  {
    format: '2D RGBA Atlas (.webp/.png) + JSON',
    bestFor: 'Infinity Sheet Sequences (12–512 frames)',
    reason: 'Multi-row cols × rows atlas stays under 4096px GPU ceilings with 60fps smoothstep frame blending.',
  },
  {
    format: 'Animated WebP (24-bit RGBA)',
    bestFor: 'Universal Hero Summons & Strikes',
    reason: 'Full 24-bit color + crisp 8-bit alpha cutout without GIF palette banding or heavy bitmap overhead.',
  },
  {
    format: 'WebM (VP9 / VP8 Alpha Video)',
    bestFor: 'Long Cinema Scenes & High FPS Video',
    reason: 'Hardware-accelerated streaming playback with transparent channel support for chained multi-sheet attacks.',
  },
  {
    format: 'MP4 Video',
    bestFor: 'Full-Frame Cinematics & Trailers',
    reason: 'Compact keyframe compression for external sharing, showcase reels, and full-stage motion captures.',
  },
  {
    format: 'Animated GIF (GIF89a)',
    bestFor: 'Legacy Compatibility Exports',
    reason: 'Universal fallback with 1-bit transparency when importing into older pipelines.',
  },
];

/**
 * Read-only Extract Y guide. Explains the systems and shows auto-playing reference demos;
 * configuring/playing effects lives in Abilities (Steps 1–6), Movie Studio, and Arena Explore.
 */
export const TutorialExtractYShowcase: React.FC<TutorialExtractYShowcaseProps> = ({
  cards,
  cachedArtMap,
  onNavigateToArtForge,
}) => {
  const [activeSection, setActiveSection] = useState<ExtractYTutorialSection>('attack-sequences');

  const terrabaneCard = useMemo(
    () => cards.find((c) => c.id === 'card-terrabane-lvl1' || c.artKey === 'terrabane-lvl1') ?? cards[0],
    [cards]
  );
  const terrabaneLv2Card = useMemo(
    () =>
      cards.find((c) => c.id === 'card-terrabane-lvl2' || c.artKey === 'terrabane-lvl2') ??
      terrabaneCard,
    [cards, terrabaneCard]
  );

  const infinitySpec = useMemo(() => cardAttackSequenceSpec(TERRABANE_INFINITY_12_ID), []);

  const sectionTabs: { id: ExtractYTutorialSection; label: string; icon: React.ReactNode }[] = [
    { id: 'battlefield-vfx', label: '1. 6 BATTLEFIELD VFX LAYERS', icon: <Sparkles className="w-4 h-4 text-amber-300" /> },
    { id: 'attack-sequences', label: '2. 4 LVL 1 SUMMONS & INFINITY STRIKES', icon: <Video className="w-4 h-4 text-orange-400" /> },
    { id: 'movie-studio', label: '3. INFINITY STUDIO & FORMAT CHOOSER', icon: <Film className="w-4 h-4 text-sky-400" /> },
    { id: 'next-gen-upgrades', label: '4. LVL 2 FURY & WEBGL2 MORPH', icon: <Zap className="w-4 h-4 text-emerald-300" /> },
    { id: 'arena-upgrades', label: '5. STRIKE TARGETING & ARENA EXPLORE', icon: <Compass className="w-4 h-4 text-amber-400" /> },
  ];

  return (
    <div className="space-y-6">
      {/* Header — guide framing + workstation note */}
      <div className="fantasy-panel rounded-xl p-5 border border-amber-500/40 bg-gradient-to-r from-[#1c140d] via-[#241a12] to-[#16120e] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-amber-500/20 border border-amber-400/50 flex items-center justify-center text-amber-300 shrink-0">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <span className="px-2 py-0.5 rounded text-[10px] font-display font-bold tracking-wider uppercase bg-amber-500/20 border border-amber-400/40 text-amber-200">
                Read-only guide · Extract Y Infinity
              </span>
              <h2 className="font-display text-lg sm:text-xl font-bold tracking-wider text-[#f5d28c]">
                EXTRACT Y GUIDE: INFINITY SHEETS, 4 LVL 1 SUMMONS, UV SHADERS &amp; ARENA EXPLORE
              </h2>
            </div>
          </div>
          <span className="px-2.5 py-1 rounded bg-black/40 border border-amber-500/30 text-[10px] font-display font-bold text-amber-200">
            NOTHING HERE EDITS YOUR CARDS
          </span>
        </div>

        <p className="text-xs sm:text-sm text-[#d6c9b2] leading-relaxed">
          This tab only <strong>explains</strong> the upgraded Extract Y &amp; Arena systems (reference demos
          loop automatically). To <strong>equip or tune</strong> effects, use <strong>Abilities Studio</strong> (Steps 1–6);
          to <strong>chain sheets, slice video, or export WebP / WebM / MP4 / 2D Atlas</strong>, open{' '}
          <strong>Movie Studio</strong> and jump straight into live battle testing via <strong>Test Live in Arena</strong>.
        </p>

        <div className="flex items-start gap-2.5 rounded-lg border border-sky-500/40 bg-sky-950/25 px-3.5 py-2.5">
          <Monitor className="w-4 h-4 text-sky-300 shrink-0 mt-0.5" />
          <p className="text-[11px] sm:text-xs text-[#d6e6f5] leading-relaxed">
            <strong>Game + Workstation in one loop.</strong> Open <strong>Movie Studio</strong> inside
            Art Forge to batch-slice sheets, synthesize 24–60fps optical-flow motion, export transparent WebP/WebM/MP4,
            then click <strong>Test Live in Arena</strong> to inspect everything in combat with <strong>ARENA EXPLORE</strong>.
          </p>
        </div>

        {onNavigateToArtForge && (
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onNavigateToArtForge('abilities-animations');
              }}
              className="btn-bronze-gold px-3 py-1.5 rounded text-xs font-display font-bold tracking-wider flex items-center gap-1.5 cursor-pointer"
            >
              Open Abilities Studio <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onNavigateToArtForge('movie');
              }}
              className="btn-bronze-purple px-3 py-1.5 rounded text-xs font-display font-bold tracking-wider flex items-center gap-1.5 cursor-pointer"
            >
              Open Movie Studio (Infinity Workstation) <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Section Navigation (reading only) */}
        <div className="pt-3 border-t border-[#4a3622] flex flex-wrap gap-2">
          {sectionTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setActiveSection(tab.id);
              }}
              className={`px-3.5 py-2 rounded-lg font-display text-xs font-bold tracking-wider flex items-center gap-2 cursor-pointer transition-all border ${
                activeSection === tab.id
                  ? 'bg-[#3d2917] border-amber-400 text-amber-200 shadow-[0_0_12px_rgba(251,191,36,0.3)]'
                  : 'bg-[#15110e] border-[#503b27] text-[#a9987e] hover:text-[#e4d4ba]'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* ===== 1. 6 Battlefield VFX layers (reference) ===== */}
      {activeSection === 'battlefield-vfx' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 fantasy-panel rounded-xl p-5 space-y-3">
            <h3 className="font-display text-base font-bold tracking-wider text-[#f5cf87] flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              THE 6 EXTRACT Y BATTLEFIELD LAYERS
            </h3>
            <p className="text-xs text-[#a9987e] leading-relaxed">
              Each panel is a reusable battlefield layer. In the Abilities tab you tune the matching
              channel (Step 5) and watch it on the field preview (Step 6); colors/intensity are set
              in the studio tweaks, not here.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {EXTRACT_Y_CATEGORIES.map((cat) => (
                <div
                  key={cat.id}
                  className="p-3 rounded-lg border border-[#4a3723] bg-[#15120f] flex flex-col gap-1"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-display font-bold tracking-wider text-amber-400">
                      PANEL {cat.panelNumber}
                    </span>
                    <span className="text-[9.5px] px-1.5 py-0.5 rounded bg-black/40 border border-amber-500/30 text-amber-200">
                      {cat.badgeLabel}
                    </span>
                  </div>
                  <div className="font-display text-xs font-bold text-[#f5d28c]">{cat.title}</div>
                  <p className="text-[11px] text-[#a9987e] leading-snug">{cat.summary}</p>
                  <ul className="space-y-0.5 mt-1">
                    {cat.extractedComponents.map((comp) => (
                      <li key={comp} className="flex items-center gap-1.5 text-[10.5px] text-[#d6c9b2]">
                        <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                        <span>{comp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col items-center fantasy-panel rounded-xl p-6">
            <span className="font-display font-bold tracking-wider text-amber-300 text-xs mb-3 flex items-center gap-1.5 self-start">
              <Sparkles className="w-3.5 h-3.5" /> REFERENCE DEMO · SUMMONING LAYER
            </span>
            <div className="relative w-full aspect-[3/4] max-w-[280px] rounded-xl overflow-visible flex items-center justify-center bg-[#090b10] border-2 border-[#5a422a] shadow-[0_16px_36px_rgba(0,0,0,0.85)] p-4">
              {terrabaneCard && (
                <div className="relative z-10 transform scale-90">
                  <GameCard card={terrabaneCard} cachedArtMap={cachedArtMap} socketLayout="none" compact />
                </div>
              )}
              <div className="absolute inset-0 z-20 pointer-events-none">
                {renderBattlefieldVfxOverlay(
                  'summoning-effect',
                  { primaryColor: '#f97316', secondaryColor: '#fde047', intensity: 1, speed: 1, enabled: true },
                  { mode: 'loop', loopDeath: true, bannerTitle: `${terrabaneCard?.name?.toUpperCase() ?? 'CARD'} ACTIVATION!` }
                )}
              </div>
            </div>
            <p className="mt-3 text-center text-[11px] text-[#b8aa93] leading-relaxed">
              Auto-playing reference. The runic floor circle sits in perspective under the card,
              the light pillar rises behind it, and the vortex spins in front — the same layering
              the field preview uses in battle.
            </p>
          </div>
        </div>
      )}

      {/* ===== 2. Four LVL 1 Summons + Infinity Strike + Channels (reference) ===== */}
      {activeSection === 'attack-sequences' && (
        <div className="space-y-6">
          {/* 4 LVL 1 Hero Summon Showcase */}
          <div className="fantasy-panel rounded-xl p-5 space-y-4 border border-emerald-500/35">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-base font-bold tracking-wider text-[#f5cf87] flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                4 LVL 1 HERO SUMMONING EXAMPLES (AUTO-EQUIPPED IN SEED DECKS)
              </h3>
              <span className="px-2 py-0.5 rounded bg-emerald-950/50 border border-emerald-500/40 text-[10px] font-display font-bold text-emerald-200 tabular-nums">
                {SUMMON_EXTRACT_Y_PRESETS.length} / 4 READY IN BATTLE &amp; STUDIO
              </span>
            </div>
            <p className="text-xs text-[#d6c9b2] leading-relaxed">
              Summoning any of these four LVL 1 heroes onto the field animates strictly inside their card portrait
              while keeping the card border, cost orb, and stats rock-solid at 1:1 scale. You can load any of the 4 raw
              sheets into Movie Studio to trim borders, upscale to 24–60 frames, or bake WebM/MP4 video.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              {SUMMON_EXTRACT_Y_PRESETS.map((preset) => (
                <div
                  key={preset.id}
                  className="rounded-xl border border-[#4a3723] bg-[#120e0a] p-3.5 flex flex-col items-center gap-2.5"
                >
                  <div className="w-full flex items-center justify-between gap-1">
                    <span className="text-[10px] font-display font-bold tracking-wider text-amber-300 uppercase">
                      {preset.badge}
                    </span>
                    <span className="text-[9.5px] font-mono-nums text-[#a9987e] tabular-nums">
                      {preset.stageTitles.length}F · {preset.recommendedSmoothness}%
                    </span>
                  </div>
                  <div className="relative w-full max-w-[190px] aspect-[3/4] rounded-lg overflow-visible flex items-center justify-center bg-[#080a0f] border border-[#5a422a] p-2">
                    <div className="relative z-10 w-[132px] h-[184px] flex items-center justify-center">
                      <CardAttackSequenceOverlay
                        mode="summon"
                        sequenceId={preset.id}
                        loop
                        speed={preset.recommendedSpeed}
                        smoothness={preset.recommendedSmoothness}
                      />
                    </div>
                  </div>
                  <div className="w-full space-y-1">
                    <div className="font-display text-xs font-bold text-[#f5d28c] text-center">
                      {preset.title}
                    </div>
                    <p className="text-[10.5px] text-[#b8aa93] leading-snug text-center">
                      {preset.subtitle}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 fantasy-panel rounded-xl p-5 space-y-4">
              <h3 className="font-display text-base font-bold tracking-wider text-[#f5cf87] flex items-center gap-2">
                <Video className="w-4 h-4 text-orange-400" />
                THREE ACTION CHANNELS &amp; INFINITY 12-FRAME STRIKE
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px]">
                <div className="p-3 rounded bg-[#100d0a] border border-[#4a3622]">
                  <span className="font-bold text-emerald-200">Summon-to-Field</span>
                  <p className="mt-1 text-[#e0d3be] leading-snug">
                    Arrival sequence when a hero enters (Malakor, Terrabane, Frostveil, Voltreaver LVL 1).
                    Tuned in ACTION Step 5 → Summon.
                  </p>
                </div>
                <div className="p-3 rounded bg-[#100d0a] border border-[#4a3622]">
                  <span className="font-bold text-sky-200">Ability Activation</span>
                  <p className="mt-1 text-[#e0d3be] leading-snug">
                    Wheel-slot cast (e.g. Terrabane Slot 2 Draw 1 Card). Scroll over a field
                    card to select, then click to trigger.
                  </p>
                </div>
                <div className="p-3 rounded bg-[#100d0a] border border-[#4a3622]">
                  <span className="font-bold text-orange-200">Combat Strike</span>
                  <p className="mt-1 text-[#e0d3be] leading-snug">
                    Attack mode picked in ACTION Step 4 — including 6-frame classic strikes, Sheet XXV Breakout,
                    and the 12-frame Infinity Hammer Strike.
                  </p>
                </div>
              </div>

              {/* Infinity 12-frame spotlight */}
              <div className="rounded-lg border border-sky-500/45 bg-[#0c141d] p-3.5 space-y-2">
                <div className="font-display text-xs font-bold text-sky-300 flex items-center justify-between gap-2 uppercase tracking-wider">
                  <span className="flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-sky-300" />
                    NEW: Terrabane LVL 1 · 12-Frame 3-Sheet Infinity Strike
                  </span>
                  <span className="text-[10px] font-mono-nums text-sky-200 tabular-nums">
                    {infinitySpec.cols ?? 4}×{infinitySpec.rows ?? 3} ATLAS · {infinitySpec.durationMs}ms
                  </span>
                </div>
                <p className="text-[11px] text-[#d6e4f2] leading-relaxed">
                  Chains 3 separate 2×2 sprite sheets into one seamless 12-frame animation (Stance → Lift →
                  Overhead Raise → Swing → Stone Shockwave → Recovery), exported as a 2D <strong>4×3 RGBA Atlas WebP</strong>,{' '}
                  <strong>Animated WebP</strong>, and <strong>Transparent WebM</strong>. Equip it in{' '}
                  <strong>ACTION → Step 4</strong> or re-mix unlimited chained sheets in <strong>Movie Studio</strong>.
                </p>
              </div>

              <div className="rounded-lg border border-emerald-500/45 bg-[#0d1710] p-3.5 space-y-2">
                <div className="font-display text-xs font-bold text-emerald-300 flex items-center gap-1.5 uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-300" />
                  Extract Y Card-Preservation Rule (Portrait-Only Animation)
                </div>
                <p className="text-[11px] text-[#d6e8d8] leading-relaxed">
                  Card chrome, borders, emblems, and stat footers <strong>never stretch or enlarge</strong>:
                  animations stay locked cleanly inside the portrait aperture unless an explicit full-card breakout
                  (like Sheet XXV) or custom studio override is selected.
                </p>
              </div>

              <div className="rounded-lg border border-amber-500/40 bg-[#171008] p-3.5 space-y-2">
                <div className="font-display text-xs font-bold text-amber-300 flex items-center gap-1.5 uppercase tracking-wider">
                  <Flame className="w-3.5 h-3.5 text-orange-400" />
                  Terrabane LVL 2 — two attacks, equip one
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {TERRABANE_LVL2_ATTACK_SEQUENCE_IDS.map((id, idx) => {
                    const spec = cardAttackSequenceSpec(id);
                    return (
                      <div key={id} className="p-2.5 rounded-lg border border-[#4a3723] bg-[#100d0a]">
                        <div className="text-[10px] font-display font-bold text-amber-400">
                          ATTACK {idx + 1} / 2
                        </div>
                        <div className="font-display text-[11px] font-bold text-[#f5d28c] mt-0.5">
                          {spec.label}
                        </div>
                        <p className="text-[10px] text-[#a9987e] leading-snug mt-0.5 tabular-nums">
                          {spec.subtitle} · {spec.durationMs}ms
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col items-center fantasy-panel rounded-xl p-6 space-y-3">
              <span className="font-display font-bold tracking-wider text-amber-300 text-xs flex items-center gap-1.5 self-start">
                <Flame className="w-3.5 h-3.5 text-orange-400" /> STRIKE REFERENCE DEMOS
              </span>

              <div className="relative w-full max-w-[280px] h-[230px] rounded-xl overflow-visible flex items-center justify-center bg-[#090b10] border-2 border-sky-500/50 shadow-[0_14px_30px_rgba(0,0,0,0.85)] p-3">
                <div className="relative z-10 w-[166px] h-[214px] flex items-center justify-center">
                  <CardAttackSequenceOverlay
                    mode="attack"
                    sequenceId={TERRABANE_INFINITY_12_ID}
                    loop
                    speed={1}
                    smoothness={88}
                  />
                </div>
              </div>
              <p className="text-center text-[11px] text-sky-200 font-semibold">
                Terrabane LVL 1 · 12-Frame 3-Sheet Infinity Strike (4×3 Atlas)
              </p>

              <div className="relative w-full max-w-[280px] h-[160px] rounded-xl overflow-visible flex items-center justify-center bg-[#090b10] border border-[#5a422a] p-2">
                <CardAttackSequenceOverlay
                  mode="attack"
                  sequenceId="terrabane-hammer-strike"
                  loop
                  speed={1}
                  smoothness={75}
                />
              </div>
              <p className="text-center text-[11px] text-[#b8aa93]">
                Terrabane LVL 1 · Classic 6-Frame Hammer Strike
              </p>

              <div className="grid grid-cols-2 gap-2.5 w-full max-w-[280px]">
                <div className="flex flex-col items-center gap-1">
                  <div className="relative w-full h-[130px] rounded-lg overflow-visible flex items-center justify-center bg-[#090b10] border border-emerald-500/40 p-1.5">
                    <CardAttackSequenceOverlay
                      mode="attack"
                      sequenceId={TERRABANE_XXV_BREAKOUT_ID}
                      loop
                      speed={1}
                      smoothness={85}
                    />
                  </div>
                  <span className="text-[10px] text-[#b8aa93] text-center">Sheet XXV Breakout</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <div className="relative w-full h-[130px] rounded-lg overflow-visible flex items-center justify-center bg-[#090b10] border border-[#5a422a] p-1.5">
                    <CardAttackSequenceOverlay
                      mode="attack"
                      sequenceId={TERRABANE_LVL2_MONOLITH_QUAKE_ID}
                      loop
                      speed={1}
                      smoothness={75}
                    />
                  </div>
                  <span className="text-[10px] text-[#b8aa93] text-center">LVL 2 Monolith Quake</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===== 3. Infinity Movie Studio & Format Chooser (how-to) ===== */}
      {activeSection === 'movie-studio' && (
        <div className="fantasy-panel rounded-xl p-5 space-y-5">
          <h3 className="font-display text-base font-bold tracking-wider text-[#f5cf87] flex items-center gap-2">
            <Film className="w-4 h-4 text-sky-400" />
            INFINITY WORKSTATION — SHEET CHAINING, VIDEO SLICER, UV FX &amp; FORMAT CHOOSER
          </h3>
          <p className="text-xs text-[#d6c9b2] leading-relaxed">
            Movie Studio now functions as a full <strong>Infinity Extract Y Workstation</strong>: batch-upload
            multiple sprite sheets at once, strip baked card borders down to the portrait, upscale 6–12 frames into{' '}
            <strong>24–60 optical-flow frames</strong>, extract <code>.mp4</code> / <code>.webm</code> clips, apply{' '}
            <strong>UV &amp; Cinema Shaders</strong>, and export 60fps Video or Animated WebP onto any card.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              {
                num: 1,
                title: 'Batch Sheets, Border Trim & Video',
                body: 'Select multiple sprite sheets in one pick, use Trim Card Border to isolate portraits from mockup frames, or sample up to 60 frames directly from .mp4 / .webm video.',
              },
              {
                num: 2,
                title: 'Optical Motion Upscale (24–60F)',
                body: 'Click 24F / 36F / 48F / 60F to synthesize block-matching motion-compensated in-between frames plus Spill Suppression, Rim Bloom & UV Waves.',
              },
              {
                num: 3,
                title: 'Pick Best Output Format',
                body: 'Choose Animated WebP, WebM Alpha, MP4 Video, 2D RGBA Atlas + JSON manifest (cols × rows), or legacy GIF — previewed live at 60fps.',
              },
              {
                num: 4,
                title: 'Portrait-Locked Install & Arena Test',
                body: 'Keep the card frame locked 1:1 while animating the portrait, install as Strike/Summon/Ability, and jump straight into combat via Test Live in Arena.',
              },
            ].map((step) => (
              <div key={step.num} className="p-3.5 rounded-lg border border-[#4a3723] bg-[#15120f]">
                <div className="font-display text-xs font-bold text-amber-300">
                  {step.num}. {step.title}
                </div>
                <p className="text-[11px] text-[#cbb89a] leading-relaxed mt-1">{step.body}</p>
              </div>
            ))}
          </div>

          {/* Best Format Chooser Reference Table */}
          <div className="rounded-lg border border-[#4b3a25] bg-[#110d0a] overflow-x-auto">
            <table className="w-full text-left text-[11px] text-[#d6c9b2]">
              <thead className="bg-[#1b1510] text-amber-200 font-display">
                <tr>
                  <th className="px-3 py-2 border-b border-[#3a2c1d]">Export Format</th>
                  <th className="px-3 py-2 border-b border-[#3a2c1d]">Best Use Case</th>
                  <th className="px-3 py-2 border-b border-[#3a2c1d]">Engine Advantage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2d2217]">
                {FORMAT_GUIDE_ROWS.map((row) => (
                  <tr key={row.format}>
                    <td className="px-3 py-2 font-semibold text-sky-300">{row.format}</td>
                    <td className="px-3 py-2 font-medium text-[#efe2ca]">{row.bestFor}</td>
                    <td className="px-3 py-2 text-[#b9a78e]">{row.reason}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {onNavigateToArtForge && (
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onNavigateToArtForge('movie');
              }}
              className="btn-bronze-gold px-4 py-2 rounded-lg font-display text-xs font-bold tracking-wider flex items-center gap-1.5 cursor-pointer"
            >
              Launch Infinity Workstation <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      )}

      {/* ===== 4. LVL 2 Fury + WebGL2 morph (reference) ===== */}
      {activeSection === 'next-gen-upgrades' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 fantasy-panel rounded-xl p-5 flex flex-col items-center">
            <h3 className="font-display text-sm font-bold tracking-wider text-sky-300 flex items-center gap-2 self-start mb-3">
              <Layers className="w-4 h-4 text-amber-300" />
              HOLLOW-CENTER WEBGL2 + WEBP MORPH (REFERENCE)
            </h3>
            <div className="relative w-full max-w-[270px] aspect-[3/4] rounded-xl bg-[#090b10] border border-[#5a422a] flex items-center justify-center overflow-visible p-4">
              {terrabaneLv2Card && (
                <div className="relative z-10 scale-90">
                  <GameCard card={terrabaneLv2Card} cachedArtMap={cachedArtMap} socketLayout="none" compact />
                </div>
              )}
              <TransformationWebGLOverlay
                primaryColor="#f59e0b"
                secondaryColor="#38bdf8"
                durationMs={1750}
                loop
                className="z-20"
              />
            </div>
            <p className="mt-3 text-[11px] text-[#c8b99f] leading-relaxed text-center">
              Auto-looping reference of the LV1 → LVL 2 transformation: hollow-interior shader +
              perimeter sparks keep the portrait crisp (no milky center wash).
            </p>
          </div>

          <div className="lg:col-span-7 fantasy-panel rounded-xl p-5 space-y-3 border border-rose-500/35">
            <h3 className="font-display text-sm font-bold tracking-wider text-rose-300 flex items-center gap-2">
              <Flame className="w-4 h-4 text-amber-300" />
              TERRABANE LVL 2 · SLOT 3 FURY (+20% ATK DEFAULT)
            </h3>
            <p className="text-xs text-[#d6c9b2] leading-relaxed">
              LVL 2 preserves Slot 1 Strike and Slot 2 Draw 1 Card, and unlocks{' '}
              <strong>Slot 3 Fury</strong> — a +20% attack surge by default (18 ATK → 22 ATK). The
              percentage is adjustable live in the Abilities tab (Step 5, wheel slot 3), not here.
            </p>
            <p className="text-[11px] text-[#cbb89a] leading-relaxed">
              Strike animation: equip <strong>Attack 1 · Monolith Quake Slam</strong> or{' '}
              <strong>Attack 2 · Basalt Cleave Surge</strong> in ACTION Step 4. Both layer
              Extract Y textures over the Granite Sentinel card without replacing its art.
            </p>
            <p className="text-[11px] text-[#cbb89a] leading-relaxed">
              Every ability change auto-saves to Character Ability Presets and syncs via Cloud Save
              across sessions — configure once on desktop and test seamlessly in Arena.
            </p>
          </div>
        </div>
      )}

      {/* ===== 5. Strike Mode Upgrades & Arena Explore ===== */}
      {activeSection === 'arena-upgrades' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-6 fantasy-panel rounded-xl p-5 space-y-4 border border-amber-500/40">
            <h3 className="font-display text-base font-bold tracking-wider text-[#f5cf87] flex items-center gap-2">
              <Crosshair className="w-4 h-4 text-rose-400" />
              STRIKE MODE UPGRADES (CLEAN TARGETING &amp; LETHAL PREVIEW)
            </h3>
            <p className="text-xs text-[#d6c9b2] leading-relaxed">
              Selecting a unit on Strike Mode now renders sharp tactical cues with zero duplicate floor artifacts:
            </p>
            <ul className="space-y-2 text-[11.5px] text-[#cbb89a]">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#f5d28c]">Zero Duplicate Red Floor Shadow:</strong> Removed the
                  double glowing ring/ground shadow underneath valid target monsters and deduplicated the
                  2D/3D targeting spline when GPU particles are active.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#f5d28c]">Corner Target-Lock Brackets:</strong> Crisp bronze/crimson
                  corner brackets lock onto valid enemy targets without muddy box halos.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#f5d28c]">Live Hover Damage &amp; LETHAL Readout:</strong> Hovering a
                  target computes elemental advantages and immortal status to display exact{' '}
                  <code className="text-amber-300">-HP</code> or <code className="text-rose-300">LETHAL</code>{' '}
                  before confirming the strike.
                </span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-6 fantasy-panel rounded-xl p-5 space-y-4 border border-sky-500/40">
            <h3 className="font-display text-base font-bold tracking-wider text-sky-300 flex items-center gap-2">
              <Sliders className="w-4 h-4 text-sky-300" />
              ARENA EXPLORE · LIVE CAMERA, SHADERS &amp; STAGE LAYERS
            </h3>
            <p className="text-xs text-[#d6c9b2] leading-relaxed">
              Open <strong>ARENA EXPLORE</strong> in the Battle HUD (or inside <strong>Options → Arena Explore</strong>)
              to toggle and adjust every visual layer live without restarting combat:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[11px]">
              <div className="p-3 rounded-lg border border-[#4a3723] bg-[#120e0a]">
                <div className="font-display font-bold text-amber-300 mb-1">Camera &amp; Stage</div>
                <p className="text-[#b8aa93] leading-snug">
                  Distance, Pitch, Yaw, FOV, Parallax intensity, and 4 instant cinema presets
                  (Default Cinema, Tactical Clean, Minimal Fog, Trailer Showcase).
                </p>
              </div>
              <div className="p-3 rounded-lg border border-[#4a3723] bg-[#120e0a]">
                <div className="font-display font-bold text-sky-300 mb-1">Shaders &amp; Shadows</div>
                <p className="text-[#b8aa93] leading-snug">
                  Toggle 3D card floor shadows &amp; opacity, hover zoom, WebGPU UV wave distortion,
                  and rim-glow intensity in real time.
                </p>
              </div>
              <div className="p-3 rounded-lg border border-[#4a3723] bg-[#120e0a]">
                <div className="font-display font-bold text-orange-300 mb-1">Atmosphere</div>
                <p className="text-[#b8aa93] leading-snug">
                  Adjust backdrop brightness, vignette opacity, torch glows, medallion aura halo, center
                  divider visibility, and ambient ember spawn rate.
                </p>
              </div>
              <div className="p-3 rounded-lg border border-[#4a3723] bg-[#120e0a]">
                <div className="font-display font-bold text-emerald-300 mb-1">Foreground Targets &amp; HUD</div>
                <p className="text-[#b8aa93] leading-snug">
                  Targeting brackets, splines, and azure summon locks always render crisp above every card,
                  while persistent matte-grey top-right HUD buttons stay visible at 100% opacity.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

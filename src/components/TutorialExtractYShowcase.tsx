import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Film,
  Flame,
  Layers,
  Monitor,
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
  | 'next-gen-upgrades';

interface TutorialExtractYShowcaseProps {
  cards: CardData[];
  cachedArtMap: Record<string, string>;
  /** Guide-only: accepted for compatibility, never used to mutate cards. */
  onUpdateCard?: (card: CardData) => void;
  onNavigateToArtForge?: (subTab: 'abilities-animations' | 'card-forge' | 'movie') => void;
}

/**
 * Read-only Extract Y guide. This tab explains the systems and shows auto-playing
 * reference demos; choosing/configuring/playing effects lives in the Abilities
 * tab (Steps 1–6) and the Movie Studio WebP builder.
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

  const sectionTabs: { id: ExtractYTutorialSection; label: string; icon: React.ReactNode }[] = [
    { id: 'battlefield-vfx', label: '1. 6 BATTLEFIELD VFX LAYERS', icon: <Sparkles className="w-4 h-4 text-amber-300" /> },
    { id: 'attack-sequences', label: '2. SUMMON, ABILITY & STRIKE CHANNELS', icon: <Video className="w-4 h-4 text-orange-400" /> },
    { id: 'movie-studio', label: '3. MOVIE STUDIO WEBP BUILDER', icon: <Film className="w-4 h-4 text-sky-400" /> },
    { id: 'next-gen-upgrades', label: '4. LVL 2 FURY & WEBGL2 MORPH', icon: <Zap className="w-4 h-4 text-emerald-300" /> },
  ];

  return (
    <div className="space-y-6">
      {/* Header — guide framing + big-screen note */}
      <div className="fantasy-panel rounded-xl p-5 border border-amber-500/40 bg-gradient-to-r from-[#1c140d] via-[#241a12] to-[#16120e] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-amber-500/20 border border-amber-400/50 flex items-center justify-center text-amber-300 shrink-0">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <span className="px-2 py-0.5 rounded text-[10px] font-display font-bold tracking-wider uppercase bg-amber-500/20 border border-amber-400/40 text-amber-200">
                Read-only guide · Extract Y v3
              </span>
              <h2 className="font-display text-lg sm:text-xl font-bold tracking-wider text-[#f5d28c]">
                EXTRACT Y GUIDE: 60FPS WEBP, WEBGL2 MORPH &amp; HERO ABILITIES
              </h2>
            </div>
          </div>
          <span className="px-2.5 py-1 rounded bg-black/40 border border-amber-500/30 text-[10px] font-display font-bold text-amber-200">
            NOTHING HERE EDITS YOUR CARDS
          </span>
        </div>

        <p className="text-xs sm:text-sm text-[#d6c9b2] leading-relaxed">
          This tab only <strong>explains</strong> the systems (demos on this page play automatically
          as reference). To <strong>choose and play</strong> effects, go to the{' '}
          <strong>Abilities</strong> tab and follow Steps 1–6; to <strong>build</strong> a new WebP
          animation, go to <strong>Movie Studio</strong>.
        </p>

        <div className="flex items-start gap-2.5 rounded-lg border border-sky-500/40 bg-sky-950/25 px-3.5 py-2.5">
          <Monitor className="w-4 h-4 text-sky-300 shrink-0 mt-0.5" />
          <p className="text-[11px] sm:text-xs text-[#d6e6f5] leading-relaxed">
            <strong>Computer / big screen recommended.</strong> Abyssal Legends is designed for a
            laptop or desktop at full width — the Abilities and Movie builders need the room. On a
            small window, maximize the browser (or use fullscreen) so panels and previews stay
            readable.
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
              Open Movie Studio (WebP Builder) <ArrowRight className="w-3.5 h-3.5" />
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
              className={`px-4 py-2 rounded-lg font-display text-xs font-bold tracking-wider flex items-center gap-2 cursor-pointer transition-all border ${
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

      {/* ===== 2. Three channels + LVL 2 attacks (reference) ===== */}
      {activeSection === 'attack-sequences' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 fantasy-panel rounded-xl p-5 space-y-4">
            <h3 className="font-display text-base font-bold tracking-wider text-[#f5cf87] flex items-center gap-2">
              <Video className="w-4 h-4 text-orange-400" />
              THREE ACTION CHANNELS — WHERE TO CHOOSE &amp; PLAY THEM
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px]">
              <div className="p-3 rounded bg-[#100d0a] border border-[#4a3622]">
                <span className="font-bold text-emerald-200">Summon-to-Field</span>
                <p className="mt-1 text-[#e0d3be] leading-snug">
                  Arrival animation when a card enters the battlefield (e.g. Terrabane Earth Vortex).
                  Chosen in ACTION Step 5 → Extract Y → Summon.
                </p>
              </div>
              <div className="p-3 rounded bg-[#100d0a] border border-[#4a3622]">
                <span className="font-bold text-sky-200">Ability Activation</span>
                <p className="mt-1 text-[#e0d3be] leading-snug">
                  Wheel-slot cast (e.g. Terrabane Slot 2 Draw 1 Card). Scroll the wheel over a field
                  card to highlight, then click the slot or card to trigger.
                </p>
              </div>
              <div className="p-3 rounded bg-[#100d0a] border border-[#4a3622]">
                <span className="font-bold text-orange-200">Combat Strike</span>
                <p className="mt-1 text-[#e0d3be] leading-snug">
                  Basic attack animation (e.g. Terrabane Hammer Strike). Picked in ACTION Step 4
                  (attack mode) and fine-tuned in Step 5.
                </p>
              </div>
            </div>

            <div className="rounded-lg border border-emerald-500/45 bg-[#0d1710] p-3.5 space-y-2">
              <div className="font-display text-xs font-bold text-emerald-300 flex items-center gap-1.5 uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-emerald-300" />
                Terrabane LVL 1 — Sheet XXV Breakout Strike (new, added — Hammer Strike stays)
              </div>
              <p className="text-[11px] text-[#d6e8d8] leading-relaxed">
                The card <strong>frame never changes</strong>: only the character moves. He raises
                the hammer, swings out <strong>outside the frame in 3D toward you</strong>, slams,
                shockwaves — then settles back inside the card. Built from the Sheet XXV pose sheet
                (pure-black surround → transparent extraction → lossless WebP strip + animated
                WebP). Pick it in <strong>ACTION → Step 4</strong>; verify it in{' '}
                <strong>Card Forge → FIELD preview</strong> and ACTION Step 6.
              </p>
              <p className="text-[10px] font-display font-bold tracking-wider text-emerald-200">
                BEST EXTRACT Y RULES: 1) Pure-black sheet + transparent trick 2) Lossless RGBA
                strip (60fps canvas) + animated WebP 3) Frame preserved — character exits &
                returns 4) Always check the FIELD preview before equipping
              </p>
            </div>

            <div className="rounded-lg border border-amber-500/40 bg-[#171008] p-3.5 space-y-2">
              <div className="font-display text-xs font-bold text-amber-300 flex items-center gap-1.5 uppercase tracking-wider">
                <Flame className="w-3.5 h-3.5 text-orange-400" />
                Terrabane LVL 2 — two attacks, equip one
              </div>
              <p className="text-[11px] text-[#d6c9b2] leading-relaxed">
                LVL 2 has <strong>Attack 1</strong> and <strong>Attack 2</strong>. Choose one in the
                Abilities tab (Step 4) — that equipped attack is what plays in battle. Saved Fury
                Strike cards automatically use Attack 1.
              </p>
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
                      <p className="text-[10px] text-[#a9987e] leading-snug mt-0.5">
                        {spec.subtitle} · {spec.durationMs}ms
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <ol className="list-none space-y-1.5 text-[11.5px] text-[#d6c9b2]">
              <li><strong className="text-amber-200">ACTION flow:</strong> Character → Level → Wheel ability → Attack mode → Tweak (Ability + Ability Animation) → Play on field preview.</li>
              <li><strong className="text-amber-200">New Extract Y ability?</strong> Generate it from a pure-black pose sheet (transparent trick → lossless WebP strip + animated WebP), keep the frame preserved, then verify it in <strong>Card Forge FIELD preview</strong> before equipping in ACTION Step 4/6.</li>
              <li><strong className="text-amber-200">Battle:</strong> scroll over a field card to rotate wheel slots, click the slot/card to cast; basic attacks play the equipped strike.</li>
              <li><strong className="text-amber-200">Speed guide:</strong> 0.25× slow-motion study, 1.0× normal, up to 3.0× blitz (set in Step 5 tweaks).</li>
            </ol>
          </div>

          <div className="lg:col-span-5 flex flex-col items-center fantasy-panel rounded-xl p-6">
            <span className="font-display font-bold tracking-wider text-amber-300 text-xs mb-3 flex items-center gap-1.5 self-start">
              <Flame className="w-3.5 h-3.5 text-orange-400" /> REFERENCE DEMOS
            </span>
            <div className="relative w-full aspect-[3/4] max-w-[280px] rounded-xl overflow-visible flex items-center justify-center bg-[#090b10] border-2 border-[#5a422a] shadow-[0_16px_36px_rgba(0,0,0,0.85)] p-4">
              <div className="relative z-10 w-[184px] h-[256px] flex items-center justify-center">
                <CardAttackSequenceOverlay
                  mode="attack"
                  sequenceId="terrabane-hammer-strike"
                  loop
                  speed={1}
                  smoothness={75}
                />
              </div>
            </div>
            <p className="mt-2 text-center text-[11px] text-[#b8aa93]">Terrabane LVL 1 · Hammer Strike (auto-loop reference)</p>
            <div className="relative w-full max-w-[280px] h-[150px] mt-3 rounded-xl overflow-visible flex items-center justify-center bg-[#090b10] border border-[#5a422a] p-2">
              <CardAttackSequenceOverlay
                mode="attack"
                sequenceId={TERRABANE_LVL2_MONOLITH_QUAKE_ID}
                loop
                speed={1}
                smoothness={75}
              />
            </div>
            <p className="mt-2 text-center text-[11px] text-[#b8aa93]">
              Terrabane LVL 2 · Attack 1 Monolith Quake (auto-loop reference; Attack 2 previews in ACTION Step 4/6)
            </p>
            <div className="relative w-full max-w-[280px] h-[170px] mt-3 rounded-xl overflow-visible flex items-center justify-center bg-[#090b10] border border-emerald-500/40 p-2">
              <CardAttackSequenceOverlay
                mode="attack"
                sequenceId={TERRABANE_XXV_BREAKOUT_ID}
                loop
                speed={1}
                smoothness={85}
              />
            </div>
            <p className="mt-2 text-center text-[11px] text-[#b8aa93]">
              Terrabane LVL 1 · Sheet XXV Breakout (auto-loop reference — character exits the
              frame in 3D and returns; equip it in ACTION Step 4)
            </p>
          </div>
        </div>
      )}

      {/* ===== 3. Movie Studio builder (how-to) ===== */}
      {activeSection === 'movie-studio' && (
        <div className="fantasy-panel rounded-xl p-5 space-y-4">
          <h3 className="font-display text-base font-bold tracking-wider text-[#f5cf87] flex items-center gap-2">
            <Film className="w-4 h-4 text-sky-400" />
            MOVIE STUDIO — THE WEBP BUILDER YOU CAN ALWAYS USE
          </h3>
          <p className="text-xs text-[#d6c9b2] leading-relaxed">
            The builder is the <strong>first surface</strong> in the Movie tab (built-in examples are
            collapsed — open them only for reference). It stacks cleanly on a laptop and the preview
            stays pinned while you tweak, so the whole loop below is usable without horizontal
            scrolling. Big computer screen still gives the best result.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { num: 1, title: 'Slice the sheet', body: 'Add a sheet image or pick a preset, set grid (2×3 / 6×1), HD frame size up to 512px, trims and auto-crop bounds.' },
              { num: 2, title: 'Cut out the background', body: 'Edge-flood black/white removal with feathering keeps armor and weapons intact and kills boxy artifacts.' },
              { num: 3, title: 'Play & export', body: 'Preview on the 60fps canvas (smoothstep blending), then export Animated WebP, a WebP strip, or WebM.' },
              { num: 4, title: 'Install on a card', body: 'Choose card + role (Strike / Summon / Ability), tune speed/smoothness/box, and equip. It then plays in the Abilities field preview and in battle.' },
            ].map((step) => (
              <div key={step.num} className="p-3 rounded-lg border border-[#4a3723] bg-[#15120f]">
                <div className="font-display text-xs font-bold text-amber-300">{step.num}. {step.title}</div>
                <p className="text-[11px] text-[#cbb89a] leading-relaxed mt-1">{step.body}</p>
              </div>
            ))}
          </div>
          <div className="rounded-lg border border-emerald-500/40 bg-emerald-950/20 p-3.5 text-xs text-emerald-100 flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              Time-saver: build once in Movie Studio, equip to the card, then fine-tune speed and
              smoothness in ACTION Step 5. Built-in Terrabane/Malakor examples can be re-sliced
              from their sheets if you ever need a fresh copy.
            </p>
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
              Launch Movie Studio <ArrowRight className="w-3.5 h-3.5" />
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
              Every ability change auto-saves to Character Ability Presets and syncs via Google
              Cloud Save across PCs — set it up once on your big screen, it follows you.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

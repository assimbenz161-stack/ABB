import React, { useEffect, useState } from 'react';
import {
  Cpu,
  Flame,
  Gauge,
  Layers,
  RotateCcw,
  Sparkles,
  Sun,
  Wand2,
  Zap,
} from 'lucide-react';
import type {
  AdvancedGraphicsSettings,
  GraphicsQualityPreset,
  RendererBackendPreference,
  ShadowQualityLevel,
  TargetFpsLimit,
} from '../types/game';
import {
  DEFAULT_ADVANCED_GRAPHICS,
  GRAPHICS_QUALITY_PRESETS,
} from '../game/cardLogic';
import { soundEngine } from '../audio/soundEngine';
import {
  getLastActiveGraphicsReport,
  probeGraphicsCapabilities,
  type GraphicsRuntimeReport,
} from '../graphics/capabilities';

interface AdvancedOptionsPanelProps {
  graphics: AdvancedGraphicsSettings;
  onChange: (next: AdvancedGraphicsSettings) => void;
}

const PRESET_LABELS: { id: GraphicsQualityPreset; label: string; hint: string }[] = [
  { id: 'low', label: 'LOW', hint: '60 FPS · Light VFX' },
  { id: 'medium', label: 'MEDIUM', hint: '60 FPS · Balanced' },
  { id: 'high', label: 'HIGH', hint: 'Max FPS · Shadows + Bloom' },
  { id: 'ultra', label: 'ULTRA', hint: 'Max FPS · High Detail' },
  { id: 'max', label: 'MAX CINEMA', hint: 'Max Everything + Uncapped FPS' },
];

const FPS_OPTIONS: { value: TargetFpsLimit; label: string }[] = [
  { value: 30, label: '30' },
  { value: 60, label: '60' },
  { value: 120, label: '120' },
  { value: 144, label: '144' },
  { value: 0, label: 'MAX FPS' },
];

const BACKEND_OPTIONS: { value: RendererBackendPreference; label: string }[] = [
  { value: 'auto', label: 'AUTO (WEBGPU)' },
  { value: 'webgpu', label: 'WEBGPU' },
  { value: 'webgl2', label: 'WEBGL 2' },
];

const SHADOW_OPTIONS: { value: ShadowQualityLevel; label: string }[] = [
  { value: 'off', label: 'OFF' },
  { value: 'low', label: 'LOW' },
  { value: 'medium', label: 'MED' },
  { value: 'high', label: 'HIGH' },
  { value: 'ultra', label: 'ULTRA' },
];

const DPR_OPTIONS: { value: number; label: string }[] = [
  { value: 1, label: '1.0x' },
  { value: 1.5, label: '1.5x' },
  { value: 2, label: '2.0x' },
  { value: 3, label: '3.0x (4K)' },
];

const ToggleRow: React.FC<{
  label: string;
  description: string;
  checked: boolean;
  onToggle: (next: boolean) => void;
  testId?: string;
}> = ({ label, description, checked, onToggle, testId }) => (
  <div className="flex items-center justify-between gap-2.5 py-2 border-t border-[#3b2d1f]/80 first:border-t-0 first:pt-0">
    <div className="min-w-0">
      <div className="text-[11px] font-semibold tracking-wide text-[#e8dcc6]">{label}</div>
      <div className="text-[9.5px] leading-snug text-[#9e8f77]">{description}</div>
    </div>
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      data-testid={testId}
      onClick={() => {
        const next = !checked;
        soundEngine.playToggle(next);
        onToggle(next);
      }}
      className={`shrink-0 px-3 py-1 rounded text-[10.5px] font-display font-bold tracking-wider border cursor-pointer transition-colors ${
        checked
          ? 'bg-emerald-900/80 border-emerald-400/70 text-emerald-100'
          : 'bg-[#1c1714] border-[#5f4b32] text-[#a99a82] hover:border-[#8e6e43]'
      }`}
    >
      {checked ? 'ON' : 'OFF'}
    </button>
  </div>
);

const PercentSlider: React.FC<{
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  formatValue?: (val: number) => string;
  onChange: (val: number) => void;
  disabled?: boolean;
}> = ({ label, value, min, max, step, formatValue, onChange, disabled = false }) => {
  const pct = Math.max(0, Math.min(100, ((value - min) / Math.max(0.0001, max - min)) * 100));
  return (
    <div className={disabled ? 'opacity-45 pointer-events-none' : ''}>
      <div className="flex items-center justify-between mb-1">
        <span className="text-[10.5px] font-semibold tracking-wide text-[#d9ccb4]">{label}</span>
        <span className="font-mono-nums text-[10.5px] font-bold text-amber-200">
          {formatValue ? formatValue(value) : `${Math.round(value * 100)}%`}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label={label}
        className="fantasy-slider w-full cursor-pointer"
        style={{
          background: `linear-gradient(90deg, #e59a34 ${pct}%, #14100d ${pct}%)`,
        }}
      />
    </div>
  );
};

export const AdvancedOptionsPanel: React.FC<AdvancedOptionsPanelProps> = ({
  graphics,
  onChange,
}) => {
  const [report, setReport] = useState<GraphicsRuntimeReport | null>(() =>
    getLastActiveGraphicsReport()
  );

  useEffect(() => {
    let active = true;
    void probeGraphicsCapabilities().then((res) => {
      if (active) setReport(getLastActiveGraphicsReport() ?? res);
    });
    return () => {
      active = false;
    };
  }, [graphics.rendererBackend]);

  const applyPreset = (presetId: GraphicsQualityPreset) => {
    soundEngine.playClick();
    onChange({
      ...GRAPHICS_QUALITY_PRESETS[presetId],
      rendererBackend: graphics.rendererBackend,
    });
  };

  const applyMaxGraphicsAndFps = () => {
    soundEngine.playToggle(true);
    onChange({
      ...GRAPHICS_QUALITY_PRESETS.max,
      rendererBackend: graphics.rendererBackend,
      targetFps: 0,
    });
  };

  const resetDefaults = () => {
    soundEngine.playToggle(false);
    onChange({ ...DEFAULT_ADVANCED_GRAPHICS });
  };

  const updateField = <K extends keyof AdvancedGraphicsSettings>(
    key: K,
    value: AdvancedGraphicsSettings[K]
  ) => {
    onChange({
      ...graphics,
      [key]: value,
    });
  };

  const detectedBackendLabel = report
    ? report.activeBackend === 'webgpu'
      ? 'WEBGPU ACTIVE'
      : report.activeBackend === 'webgl2'
      ? 'WEBGL 2.0 FALLBACK'
      : '2D SAFE MODE'
    : 'PROBING GPU...';

  return (
    <div className="space-y-3.5" data-testid="advanced-options-panel">
      {/* GPU Pipeline Status + One-Click Max Cinema & Max FPS */}
      <div className="rounded-lg border border-amber-500/45 bg-gradient-to-b from-[#251b11] to-[#15100c] p-3 space-y-2.5">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-1.5">
            <Cpu className="w-4 h-4 text-cyan-300" />
            <span className="font-display text-[11px] font-bold tracking-wider text-amber-200">
              3D RENDER ENGINE
            </span>
          </div>
          <span
            className={`px-2 py-0.5 rounded border text-[9.5px] font-display font-bold tracking-wider ${
              report?.activeBackend === 'webgpu'
                ? 'bg-cyan-950/70 border-cyan-400/70 text-cyan-200'
                : 'bg-amber-950/70 border-amber-400/60 text-amber-200'
            }`}
          >
            {detectedBackendLabel}
          </span>
        </div>

        {report && (
          <div className="text-[9.5px] text-[#b8aa93] leading-snug">
            Adapter: <span className="text-[#f3ead8] font-semibold">{report.adapterLabel}</span>
            {report.isSoftwareGl ? ' (Software GL detected — adaptive caps active)' : ''}
          </div>
        )}

        <div className="grid grid-cols-2 gap-2 pt-0.5">
          <button
            type="button"
            data-testid="max-cinema-fps-btn"
            onClick={applyMaxGraphicsAndFps}
            className="py-2 px-2.5 rounded-md border border-amber-300/80 bg-gradient-to-b from-[#8f571c] to-[#4f2c0b] hover:brightness-110 font-display text-[10px] font-bold tracking-wider text-amber-50 flex items-center justify-center gap-1.5 cursor-pointer shadow-[0_0_14px_rgba(245,158,11,0.35)]"
          >
            <Zap className="w-3.5 h-3.5 text-amber-200" />
            MAX GRAPHICS + MAX FPS
          </button>
          <button
            type="button"
            onClick={resetDefaults}
            className="py-2 px-2.5 rounded-md border border-[#6e563a] bg-[#221b15] hover:border-amber-400 font-display text-[10px] font-bold tracking-wider text-[#e2d4bc] flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            RESET GRAPHICS
          </button>
        </div>
      </div>

      {/* Quality Presets */}
      <div className="rounded-lg border border-[#4c3a27] bg-[#16110d] p-3 space-y-2">
        <div className="flex items-center justify-between">
          <span className="font-display text-[11px] font-bold tracking-wider text-[#f3cf88] flex items-center gap-1.5">
            <Gauge className="w-3.5 h-3.5 text-amber-300" />
            QUALITY PRESET
          </span>
          <span className="text-[9.5px] font-mono-nums text-amber-200 uppercase">
            {graphics.preset}
          </span>
        </div>
        <div className="grid grid-cols-5 gap-1">
          {PRESET_LABELS.map((item) => {
            const active = graphics.preset === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                title={item.hint}
                onClick={() => applyPreset(item.id)}
                className={`py-1.5 px-1 rounded border font-display text-[9px] font-bold tracking-wider cursor-pointer transition-colors ${
                  active
                    ? 'border-amber-300 bg-gradient-to-b from-[#6b4822] to-[#35220e] text-amber-100 shadow-[0_0_10px_rgba(251,191,36,0.28)]'
                    : 'border-[#5a442e] bg-[#1b1511] text-[#a99a82] hover:border-amber-400/70'
                }`}
              >
                {item.id === 'max' ? 'MAX' : item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Pipeline & Performance Controls */}
      <div className="rounded-lg border border-[#4c3a27] bg-[#16110d] p-3 space-y-3">
        <div className="font-display text-[11px] font-bold tracking-wider text-[#f3cf88] flex items-center gap-1.5">
          <Cpu className="w-3.5 h-3.5 text-amber-300" />
          PIPELINE &amp; FRAMERATE
        </div>

        {/* Renderer Backend */}
        <div>
          <div className="text-[10.5px] font-semibold tracking-wide text-[#d9ccb4] mb-1">
            RENDERER API
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {BACKEND_OPTIONS.map((opt) => {
              const active = graphics.rendererBackend === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    soundEngine.playClick();
                    updateField('rendererBackend', opt.value);
                  }}
                  className={`py-1.5 px-1 rounded border font-display text-[9.5px] font-bold tracking-wider cursor-pointer ${
                    active
                      ? 'border-cyan-300 bg-cyan-950/60 text-cyan-100'
                      : 'border-[#5a442e] bg-[#1b1511] text-[#a99a82] hover:border-amber-400/70'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Target FPS */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10.5px] font-semibold tracking-wide text-[#d9ccb4]">
              TARGET FPS LIMIT
            </span>
            <span className="text-[10px] font-mono-nums text-amber-200">
              {graphics.targetFps === 0 ? 'UNCAPPED (MAX)' : `${graphics.targetFps} FPS`}
            </span>
          </div>
          <div className="grid grid-cols-5 gap-1">
            {FPS_OPTIONS.map((opt) => {
              const active = graphics.targetFps === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    soundEngine.playClick();
                    updateField('targetFps', opt.value);
                  }}
                  className={`py-1.5 px-1 rounded border font-display text-[9.5px] font-bold tracking-wider cursor-pointer ${
                    active
                      ? 'border-amber-300 bg-amber-900/70 text-amber-100'
                      : 'border-[#5a442e] bg-[#1b1511] text-[#a99a82] hover:border-amber-400/70'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Max DPI / Pixel Ratio */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10.5px] font-semibold tracking-wide text-[#d9ccb4]">
              ADAPTIVE DPI / PIXEL RATIO
            </span>
            <span className="text-[10px] font-mono-nums text-amber-200">
              {graphics.maxPixelRatio.toFixed(1)}x
            </span>
          </div>
          <div className="grid grid-cols-4 gap-1.5">
            {DPR_OPTIONS.map((opt) => {
              const active = Math.abs(graphics.maxPixelRatio - opt.value) < 0.05;
              return (
                <button
                  key={opt.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    soundEngine.playClick();
                    updateField('maxPixelRatio', opt.value);
                  }}
                  className={`py-1.5 px-1 rounded border font-display text-[9.5px] font-bold tracking-wider cursor-pointer ${
                    active
                      ? 'border-amber-300 bg-amber-900/70 text-amber-100'
                      : 'border-[#5a442e] bg-[#1b1511] text-[#a99a82] hover:border-amber-400/70'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Shadows */}
        <div>
          <div className="text-[10.5px] font-semibold tracking-wide text-[#d9ccb4] mb-1">
            SOFT DIRECTIONAL SHADOWS
          </div>
          <div className="grid grid-cols-5 gap-1">
            {SHADOW_OPTIONS.map((opt) => {
              const active = graphics.shadowQuality === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    soundEngine.playClick();
                    updateField('shadowQuality', opt.value);
                  }}
                  className={`py-1.5 px-1 rounded border font-display text-[9.5px] font-bold tracking-wider cursor-pointer ${
                    active
                      ? 'border-amber-300 bg-amber-900/70 text-amber-100'
                      : 'border-[#5a442e] bg-[#1b1511] text-[#a99a82] hover:border-amber-400/70'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <ToggleRow
          label="ANTI-ALIASING (MSAA)"
          description="Smooths card bevels, targeting splines, and 3D edges."
          checked={graphics.antialias}
          onToggle={(v) => updateField('antialias', v)}
        />
        <ToggleRow
          label="KTX2 / BASIS GPU TEXTURES"
          description="Enables hardware Basis-compressed .ktx2 texture pipeline alongside WebP."
          checked={graphics.ktx2Compression}
          onToggle={(v) => updateField('ktx2Compression', v)}
        />
      </div>

      {/* Lighting, IBL & Post-Processing */}
      <div className="rounded-lg border border-[#4c3a27] bg-[#16110d] p-3 space-y-2.5">
        <div className="font-display text-[11px] font-bold tracking-wider text-[#f3cf88] flex items-center gap-1.5">
          <Sun className="w-3.5 h-3.5 text-amber-300" />
          LIGHTING &amp; HDR POST-PROCESSING
        </div>

        <ToggleRow
          label="3D ARENA ATMOSPHERE"
          description="Flickering torchlights, violet rim lighting, drifting cavern embers & arcane halo."
          checked={graphics.arena3dAtmosphere}
          onToggle={(v) => updateField('arena3dAtmosphere', v)}
        />
        <ToggleRow
          label="STUDIO IBL REFLECTIONS"
          description="Physically-based metallic/clearcoat environment reflections on gold borders."
          checked={graphics.envReflections}
          onToggle={(v) => updateField('envReflections', v)}
        />
        <ToggleRow
          label="SELECTIVE HDR BLOOM"
          description="ACES Filmic HDR bloom glow for spells, runes, and glowing card borders."
          checked={graphics.hdrBloom}
          onToggle={(v) => updateField('hdrBloom', v)}
        />
        <PercentSlider
          label="HDR BLOOM INTENSITY"
          value={graphics.bloomStrength}
          min={0}
          max={2.0}
          step={0.05}
          disabled={!graphics.hdrBloom}
          onChange={(v) => updateField('bloomStrength', v)}
        />
        <PercentSlider
          label="BLOOM LUMINANCE THRESHOLD"
          value={graphics.bloomThreshold}
          min={0.35}
          max={1.15}
          step={0.02}
          formatValue={(v) => v.toFixed(2)}
          disabled={!graphics.hdrBloom}
          onChange={(v) => updateField('bloomThreshold', v)}
        />
        <PercentSlider
          label="ACES FILMIC EXPOSURE"
          value={graphics.toneMappingExposure}
          min={0.7}
          max={1.65}
          step={0.02}
          formatValue={(v) => `${v.toFixed(2)} EV`}
          onChange={(v) => updateField('toneMappingExposure', v)}
        />
      </div>

      {/* AAA 3D Cards & Custom Shaders */}
      <div className="rounded-lg border border-[#4c3a27] bg-[#16110d] p-3 space-y-2.5">
        <div className="font-display text-[11px] font-bold tracking-wider text-[#f3cf88] flex items-center gap-1.5">
          <Layers className="w-3.5 h-3.5 text-amber-300" />
          3D CARDS &amp; CUSTOM SHADERS (TSL / WGSL)
        </div>

        <ToggleRow
          label="3D BEVELED CARD MESHES"
          description="Experimental 3D geometry overlay (disabled by default for crisp 2D cards & Extract Y animations)."
          checked={graphics.card3dMeshes}
          onToggle={(v) => updateField('card3dMeshes', v)}
          testId="toggle-3d-cards"
        />
        <PercentSlider
          label="PARALLAX 3D ART DEPTH"
          value={graphics.cardParallaxDepth}
          min={0}
          max={2.0}
          step={0.05}
          disabled={!graphics.card3dMeshes}
          onChange={(v) => updateField('cardParallaxDepth', v)}
        />
        <ToggleRow
          label="HOLOGRAPHIC / FOIL IRIDESCENCE"
          description="Animated spectral shimmer & diagonal light sweeps on Rare/Epic/Legendary cards."
          checked={graphics.foilIridescence}
          onToggle={(v) => updateField('foilIridescence', v)}
        />
        <PercentSlider
          label="FOIL SHIMMER INTENSITY"
          value={graphics.foilIntensity}
          min={0}
          max={2.0}
          step={0.05}
          disabled={!graphics.foilIridescence || !graphics.card3dMeshes}
          onChange={(v) => updateField('foilIntensity', v)}
        />
        <ToggleRow
          label="DISSOLVE / BURN / SHATTER SHADER"
          description="Molten fracture dissolve when units are destroyed, discarded, or evolve."
          checked={graphics.dissolveShaders}
          onToggle={(v) => updateField('dissolveShaders', v)}
        />
        <ToggleRow
          label="PROCEDURAL EDGE GLOW SHADER"
          description="Dynamic energy rim aura for playable cards, valid targets, buffs & affinity."
          checked={graphics.edgeGlowShaders}
          onToggle={(v) => updateField('edgeGlowShaders', v)}
        />
      </div>

      {/* Tactile Physics & GPU Particles */}
      <div className="rounded-lg border border-[#4c3a27] bg-[#16110d] p-3 space-y-2.5">
        <div className="font-display text-[11px] font-bold tracking-wider text-[#f3cf88] flex items-center gap-1.5">
          <Wand2 className="w-3.5 h-3.5 text-amber-300" />
          TACTILE PHYSICS &amp; GPU PARTICLES
        </div>

        <ToggleRow
          label="3D BEZIER HAND ARC & TARGET SPLINE"
          description="Smooth 3D hand fanning that parts on hover + glowing 3D targeting reticle."
          checked={graphics.handArc3d}
          onToggle={(v) => updateField('handArc3d', v)}
        />
        <ToggleRow
          label="GPU PARTICLE VFX & 3D PROJECTILES"
          description="Instanced GPU particle emitters, shockwave rings, and volumetric spell beams."
          checked={graphics.gpuParticles}
          onToggle={(v) => updateField('gpuParticles', v)}
        />
        <PercentSlider
          label="GPU PARTICLE DENSITY"
          value={graphics.particleDensity}
          min={0.25}
          max={2.0}
          step={0.05}
          disabled={!graphics.gpuParticles}
          onChange={(v) => updateField('particleDensity', v)}
        />
        <PercentSlider
          label="CAMERA MICRO-SHAKE & SLAM CURVE"
          value={graphics.cameraMicroShake}
          min={0}
          max={2.0}
          step={0.05}
          onChange={(v) => updateField('cameraMicroShake', v)}
        />
      </div>
    </div>
  );
};

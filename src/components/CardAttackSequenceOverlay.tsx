import React, { memo, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type {
  CardAbilitySequenceId,
  CardAttackSequenceId,
  CardSummonSequenceId,
  ExtractYUvFxConfig,
} from '../types/game';
import {
  cardAbilitySequenceSpec,
  cardAttackSequenceSpec,
  cardSummonSequenceSpec,
  clampAttackSmoothness,
  clampAttackSpeed,
  FROSTVEIL_SUMMON_RGBA_SHEET_URL,
  MALAKOR_ATTACK_RGBA_SHEET_URL,
  MALAKOR_SUMMON_RGBA_SHEET_URL,
  TERRABANE_ABILITY_DRAW_RGBA_SHEET_URL,
  TERRABANE_ATTACK_RGBA_SHEET_URL,
  TERRABANE_INFINITY_12_ID,
  TERRABANE_INFINITY_12_RGBA_SHEET_URL,
  TERRABANE_SUMMON_RGBA_SHEET_URL,
  VOLTREAVER_SUMMON_RGBA_SHEET_URL,
} from '../game/attackSequences';

const SEQUENCE_IMAGE_CACHE = new Map<string, HTMLImageElement>();

export function preloadSequenceImage(url: string | null | undefined): HTMLImageElement | null {
  if (!url || typeof Image === 'undefined') return null;
  const cached = SEQUENCE_IMAGE_CACHE.get(url);
  if (cached) return cached;
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.src = url;
  SEQUENCE_IMAGE_CACHE.set(url, img);
  return img;
}

if (typeof window !== 'undefined') {
  [
    TERRABANE_ATTACK_RGBA_SHEET_URL,
    TERRABANE_INFINITY_12_RGBA_SHEET_URL,
    TERRABANE_SUMMON_RGBA_SHEET_URL,
    TERRABANE_ABILITY_DRAW_RGBA_SHEET_URL,
    MALAKOR_ATTACK_RGBA_SHEET_URL,
    MALAKOR_SUMMON_RGBA_SHEET_URL,
    FROSTVEIL_SUMMON_RGBA_SHEET_URL,
    VOLTREAVER_SUMMON_RGBA_SHEET_URL,
  ].forEach((url) => {
    preloadSequenceImage(url);
  });
}

export type ExtractYSequenceId =
  | CardAttackSequenceId
  | CardSummonSequenceId
  | CardAbilitySequenceId;

interface CardAttackSequenceOverlayProps {
  sequenceId: ExtractYSequenceId;
  /** 'attack' uses attack sequence catalog; 'summon' uses summon catalog; 'ability' uses ability catalog. */
  mode?: 'attack' | 'summon' | 'ability';
  /** Optional stage 1-6 to freeze on (from the 6-frame sheet). When null/undefined, plays live 60fps video. */
  stageNumber?: number | null;
  paused?: boolean;
  replayKey?: number | string;
  showStageBadge?: boolean;
  /** Scales the overlay relative to the card container (default 1). */
  scale?: number;
  /** Per-card playback speed multiplier (0.25x - 3.0x). */
  speed?: number;
  /** Per-card frame-blending smoothness (0 - 100). */
  smoothness?: number;
  /** Custom horizontal or 2D RGBA/WebP sprite atlas URL (from Movie Studio). */
  customStripUrl?: string | null;
  /** Frame count inside customStripUrl. */
  customFrameCount?: number;
  /** 2D multi-row atlas column count (defaults to customFrameCount for single-row strips). */
  customCols?: number;
  /** 2D multi-row atlas row count (defaults to 1). */
  customRows?: number;
  /** Optional transparent WebM alpha video URL. */
  customWebmUrl?: string | null;
  /** Optional UV & cinema shader FX configuration. */
  uvFx?: ExtractYUvFxConfig | null;
  /** Custom transparent Animated WebP URL (preferred over legacy GIF). */
  customWebpUrl?: string | null;
  /** Legacy fallback animated URL (accepts Animated WebP or GIF data URLs). */
  customGifUrl?: string | null;
  /** Optional custom overlay box width % (overrides sequence default). */
  boxWidthPct?: number;
  /** Optional custom overlay box height % (overrides sequence default). */
  boxHeightPct?: number;
  /** Optional custom horizontal center % (overrides sequence default). */
  centerLeftPct?: string;
  /** Optional custom vertical center % (overrides sequence default). */
  centerTopPct?: string;
  /** Loop continuously (Studio preview) vs play one-shot cycle (battle). */
  loop?: boolean;
  /** Optional callback fired with current play phase (0..1) during one-shot animation. */
  onPhaseChange?: (phase: number) => void;
  /** Viewport bounding rect of the host card for portal alignment over 3D rows. */
  anchorRect?: DOMRect | null;
  usePortal?: boolean;
  /** Lock rendering cleanly inside the stationary card portrait aperture (card border/chrome stay 1:1). */
  portraitOnly?: boolean;
}

function isBuiltInSummonId(
  id: ExtractYSequenceId
): id is
  | 'terrabane-summon-rise'
  | 'malakor-summon-erupt'
  | 'frostveil-summon-rift'
  | 'voltreaver-summon-surge' {
  return (
    id === 'terrabane-summon-rise' ||
    id === 'malakor-summon-erupt' ||
    id === 'frostveil-summon-rift' ||
    id === 'voltreaver-summon-surge'
  );
}

function isBuiltInAbilityId(id: ExtractYSequenceId): id is 'terrabane-ability-draw' {
  return id === 'terrabane-ability-draw';
}

function isBuiltInAttackId(
  id: ExtractYSequenceId
): id is
  | 'terrabane-hammer-strike'
  | 'terrabane-hammer-infinity-12'
  | 'terrabane-lvl1-xxv-breakout-strike'
  | 'terrabane-lvl2-monolith-quake'
  | 'terrabane-lvl2-basalt-cleave'
  | 'terrabane-lvl2-fury-strike'
  | 'malakor-caldera-strike' {
  return (
    id === 'terrabane-hammer-strike' ||
    id === TERRABANE_INFINITY_12_ID ||
    id === 'terrabane-lvl1-xxv-breakout-strike' ||
    id === 'terrabane-lvl2-monolith-quake' ||
    id === 'terrabane-lvl2-basalt-cleave' ||
    id === 'terrabane-lvl2-fury-strike' ||
    id === 'malakor-caldera-strike'
  );
}

/** LVL 2 attacks are CSS composites of Extract Y battlefield textures (no sprite strip to slice). */
function isLvl2CompositeAttackId(id: ExtractYSequenceId): boolean {
  return (
    id === 'terrabane-lvl2-monolith-quake' ||
    id === 'terrabane-lvl2-basalt-cleave' ||
    id === 'terrabane-lvl2-fury-strike'
  );
}

export const CardAttackSequenceOverlay: React.FC<CardAttackSequenceOverlayProps> = memo(function CardAttackSequenceOverlay(props) {
  const {
  sequenceId,
  mode = 'attack',
  stageNumber = null,
  paused = false,
  replayKey,
  showStageBadge = false,
  scale = 1,
  speed,
  smoothness,
  customStripUrl,
  customFrameCount,
  customCols,
  customRows,
  customWebmUrl,
  uvFx,
  customWebpUrl,
  customGifUrl,
  boxWidthPct: propBoxWidthPct,
  boxHeightPct: propBoxHeightPct,
  centerLeftPct: propCenterLeftPct,
  centerTopPct: propCenterTopPct,
  loop = false,
  onPhaseChange,
  anchorRect = null,
  usePortal = false,
  portraitOnly = false,
  } = props;
  const isSummonMode =
    mode === 'summon' || isBuiltInSummonId(sequenceId) || sequenceId === 'custom-movie-summon';
  const isAbilityMode =
    !isSummonMode &&
    (mode === 'ability' || isBuiltInAbilityId(sequenceId) || sequenceId === 'custom-movie-ability');
  const attackSpec = cardAttackSequenceSpec(
    isBuiltInAttackId(sequenceId) || sequenceId === 'custom-movie-gif' ? sequenceId : 'none'
  );
  const summonSpec = cardSummonSequenceSpec(
    isBuiltInSummonId(sequenceId) || sequenceId === 'custom-movie-summon' ? sequenceId : 'none'
  );
  const abilitySpec = cardAbilitySequenceSpec(
    isBuiltInAbilityId(sequenceId) || sequenceId === 'custom-movie-ability' ? sequenceId : 'none'
  );
  const activeSpec = isSummonMode ? summonSpec : isAbilityMode ? abilitySpec : attackSpec;

  const resolvedSpeed = clampAttackSpeed(speed);
  const resolvedSmoothness = clampAttackSmoothness(
    smoothness ?? (isSummonMode ? 88 : isAbilityMode ? 85 : 75)
  );

  const isCustomSequence =
    sequenceId === 'custom-movie-gif' ||
    sequenceId === 'custom-movie-summon' ||
    sequenceId === 'custom-movie-ability';
  const stripUrl = isCustomSequence
    ? customStripUrl ?? null
    : customStripUrl ?? activeSpec.rgbaStripUrl ?? null;
  const resolvedAnimatedFallback = customWebpUrl ?? customGifUrl ?? null;
  const gifUrl = isCustomSequence
    ? resolvedAnimatedFallback
    : resolvedAnimatedFallback ?? activeSpec.gifUrl;
  const frameCount = isCustomSequence
    ? Math.max(1, Math.min(512, customFrameCount ?? 6))
    : customStripUrl && typeof customFrameCount === 'number'
      ? Math.max(1, Math.min(512, customFrameCount))
      : Math.max(1, activeSpec.stages.length || 6);
  const atlasCols = Math.max(
    1,
    customCols ?? (!customStripUrl && 'cols' in activeSpec && activeSpec.cols ? activeSpec.cols : frameCount)
  );
  const atlasRows = Math.max(
    1,
    customRows ?? (!customStripUrl && 'rows' in activeSpec && activeSpec.rows ? activeSpec.rows : Math.ceil(frameCount / atlasCols))
  );
  const baseDurationMs = isCustomSequence
    ? Math.max(640, frameCount * (isSummonMode ? 210 : isAbilityMode ? 210 : 190))
    : activeSpec.durationMs;
  const durationMs = Math.max(360, Math.round(baseDurationMs / resolvedSpeed));

  const activeStage =
    !isCustomSequence &&
    stageNumber &&
    stageNumber >= 1 &&
    stageNumber <= activeSpec.stages.length
      ? activeSpec.stages[stageNumber - 1]
      : null;

  // If paused without an explicit stage, freeze cleanly on Stage 4 (Peak Emergence/Strike) or Stage 1
  const frozenStage =
    !isCustomSequence && paused
      ? activeStage ?? activeSpec.stages[3] ?? activeSpec.stages[0]
      : activeStage;

  const [playPhase, setPlayPhase] = useState(0);
  const [stripImg, setStripImg] = useState<HTMLImageElement | null>(() => {
    const cached = stripUrl ? SEQUENCE_IMAGE_CACHE.get(stripUrl) ?? null : null;
    return cached && cached.complete && cached.naturalWidth > 0 ? cached : null;
  });
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const canvasCtxRef = useRef<CanvasRenderingContext2D | null>(null);
  const onPhaseChangeRef = useRef(onPhaseChange);
  onPhaseChangeRef.current = onPhaseChange;

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoFailed, setVideoFailed] = useState(false);
  const videoSrc = isCustomSequence ? customWebmUrl ?? null : null;
  useEffect(() => {
    setVideoFailed(false);
  }, [videoSrc, replayKey]);
  const useVideoElement = Boolean(videoSrc && !frozenStage && !videoFailed);

  // LVL 2 composite attacks render layered textures (not a sliced sprite strip)
  const useCanvasVideo =
    !useVideoElement &&
    Boolean(stripImg && stripImg.naturalWidth > 0) &&
    !isLvl2CompositeAttackId(sequenceId);

  const liveRenderRef = useRef({
    stripImg,
    frameCount,
    atlasCols,
    atlasRows,
    uvFx,
    frozenStage,
    resolvedSmoothness,
    isSummonMode,
    isAbilityMode,
    sequenceId,
    loop,
    paused,
    portraitOnly,
  });
  liveRenderRef.current = {
    stripImg,
    frameCount,
    atlasCols,
    atlasRows,
    uvFx,
    frozenStage,
    resolvedSmoothness,
    isSummonMode,
    isAbilityMode,
    sequenceId,
    loop,
    paused,
    portraitOnly,
  };

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || !useVideoElement) return;
    vid.playbackRate = resolvedSpeed;
    if (paused) {
      vid.pause();
    } else {
      vid.currentTime = 0;
      void vid.play().catch(() => {});
    }
  }, [useVideoElement, videoSrc, resolvedSpeed, paused, replayKey]);

  // Preload RGBA sprite strip from shared cache for instant frame-0 60-240fps video compositing
  useEffect(() => {
    if (!stripUrl || typeof Image === 'undefined') {
      setStripImg(null);
      return;
    }
    const existing = preloadSequenceImage(stripUrl);
    if (existing && existing.complete && existing.naturalWidth > 0) {
      setStripImg(existing);
      return;
    }
    let cancelled = false;
    const img = existing ?? new Image();
    img.crossOrigin = 'anonymous';
    const onLoad = () => {
      if (!cancelled && img.naturalWidth > 0) setStripImg(img);
    };
    const onError = () => {
      if (!cancelled) setStripImg(null);
    };
    img.addEventListener('load', onLoad);
    img.addEventListener('error', onError);
    if (!img.src) img.src = stripUrl;
    return () => {
      cancelled = true;
      img.removeEventListener('load', onLoad);
      img.removeEventListener('error', onError);
    };
  }, [stripUrl]);

  const drawStripFrameAtPhase = (phaseValue: number) => {
    const canvas = canvasRef.current;
    const {
      stripImg: img,
      frameCount: fCount,
      atlasCols: cols,
      atlasRows: rows,
      uvFx: fx,
      frozenStage: stage,
      resolvedSmoothness: smooth,
      isSummonMode: summonMode,
      isAbilityMode: abilityMode,
      sequenceId: seqId,
      loop: isLoop,
      paused: isPaused,
      portraitOnly: isPortraitLocked,
    } = liveRenderRef.current;
    if (!canvas || !img || !img.naturalWidth || !img.naturalHeight) return;

    let ctx = canvasCtxRef.current;
    if (!ctx || ctx.canvas !== canvas) {
      try {
        ctx = canvas.getContext('2d');
      } catch {
        ctx = null;
      }
      canvasCtxRef.current = ctx;
    }
    if (!ctx) return;

    const safeCols = Math.max(1, cols);
    const safeRows = Math.max(1, rows);
    const srcCellW = img.naturalWidth / safeCols;
    const srcCellH = img.naturalHeight / safeRows;
    const dpr = typeof window !== 'undefined' ? Math.min(2, window.devicePixelRatio || 1) : 1;
    const targetW = Math.max(1, Math.round(canvas.clientWidth * dpr) || Math.round(srcCellW));
    const targetH = Math.max(1, Math.round(canvas.clientHeight * dpr) || Math.round(srcCellH));
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    ctx.clearRect(0, 0, targetW, targetH);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    const drawStage = (frameIdx: number, alpha: number, extraScale = 1, offsetY = 0, offsetX = 0) => {
      if (alpha <= 0.005) return;
      const col = frameIdx % safeCols;
      const row = Math.min(safeRows - 1, Math.floor(frameIdx / safeCols));
      const baseSx = col * srcCellW;
      const baseSy = row * srcCellH;
      let sx = baseSx;
      let sy = baseSy;
      let sw = srcCellW;
      let sh = srcCellH;

      let fitW = targetW;
      let fitH = targetH;
      if (isPortraitLocked && targetW > 0 && targetH > 0) {
        // In portraitOnly mode, crop source cleanly to cover the target portrait aspect without distorting or shrinking
        const targetAspect = targetW / targetH;
        const srcAspect = srcCellW / Math.max(1, srcCellH);
        if (srcAspect > targetAspect) {
          sw = srcCellH * targetAspect;
          sx = baseSx + (srcCellW - sw) * 0.5;
        } else if (srcAspect < targetAspect) {
          sh = srcCellW / targetAspect;
          sy = baseSy + (srcCellH - sh) * 0.5;
        }
      } else if (targetW > 0 && targetH > 0) {
        // In breakout mode, preserve exact sprite proportions (object-contain) while scaling cleanly around card center
        const targetAspect = targetW / targetH;
        const srcAspect = srcCellW / Math.max(1, srcCellH);
        if (srcAspect > targetAspect) {
          fitH = targetW / srcAspect;
        } else if (srcAspect < targetAspect) {
          fitW = targetH * srcAspect;
        }
      }

      ctx!.save();
      ctx!.globalAlpha = Math.max(0, Math.min(1, alpha));
      const dw = fitW * extraScale;
      const dh = fitH * extraScale;
      const dx = (targetW - dw) * 0.5 + offsetX * fitW;
      const dy = (targetH - dh) * 0.5 + offsetY * fitH;
      ctx!.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
      ctx!.restore();
    };

    if (stage) {
      const idx = Math.max(0, Math.min(fCount - 1, stage.stageNumber - 1));
      drawStage(idx, 1, 1, 0);
      if (containerRef.current) containerRef.current.style.opacity = '1';
      return;
    }

    // Blend gently with sine ease-in-out so wind-up, strike peak, and follow-through hold real weight
    const smoothEase = 0.5 - 0.5 * Math.cos(Math.PI * phaseValue);
    const easedPhase = phaseValue * 0.65 + smoothEase * 0.35;
    const span = isLoop ? fCount : Math.max(1, fCount - 1);
    const floatFrame = easedPhase * span;
    const currIdx = Math.min(fCount - 1, Math.floor(floatFrame));
    const nextIdx = isLoop ? (currIdx + 1) % fCount : Math.min(fCount - 1, currIdx + 1);
    const rawFrac = floatFrame - currIdx;

    let blendWeight = 0;
    if (smooth > 0 && currIdx !== nextIdx) {
      const windowRatio = 0.25 + (smooth / 100) * 0.75;
      const startThreshold = 1 - windowRatio;
      if (rawFrac > startThreshold) {
        const t = (rawFrac - startThreshold) / Math.max(0.01, windowRatio);
        blendWeight = t * t * (3 - 2 * t);
      }
    }

    const activeImpactPulse =
      floatFrame >= 1.5 && floatFrame <= Math.max(4.6, fCount * 0.78)
        ? Math.sin(((floatFrame - 1.5) / Math.max(2.0, fCount * 0.78 - 1.5)) * Math.PI)
        : 0;
    const isBreakoutStrike = seqId === 'terrabane-lvl1-xxv-breakout-strike';
    const uvRippleX = fx?.uvWaveIntensity
      ? Math.sin(easedPhase * Math.PI * 6) * fx.uvWaveIntensity * 0.008 * activeImpactPulse
      : 0;
    const kineticScale =
      isPortraitLocked
        ? 1
        : smooth >= 40
          ? summonMode
            ? 0.96 + Math.min(1, easedPhase * 1.15) * 0.04 + activeImpactPulse * 0.025
            : isBreakoutStrike
              ? 1 + activeImpactPulse * 0.13
              : 1 + activeImpactPulse * 0.028
          : 1;
    const kineticOffsetY =
      isPortraitLocked
        ? 0
        : smooth >= 40 && summonMode
          ? (1 - Math.min(1, easedPhase * 1.25)) * 0.022
          : isBreakoutStrike && smooth >= 40
            ? -activeImpactPulse * 0.045
            : 0;

    // Optional optical motion-smear trail ghost from previous frame
    if ((fx?.motionSmear ?? 0) > 0.08 && currIdx > 0) {
      drawStage(currIdx - 1, (fx!.motionSmear ?? 0) * 0.22, kineticScale * 1.01, kineticOffsetY, -uvRippleX);
    }

    if (blendWeight > 0 && currIdx !== nextIdx) {
      const incomingA = Math.pow(blendWeight, 0.72);
      const outgoingA = 1 - Math.pow(blendWeight, 1.8);
      drawStage(currIdx, outgoingA, kineticScale, kineticOffsetY, uvRippleX);
      drawStage(nextIdx, incomingA, kineticScale, kineticOffsetY, uvRippleX);
    } else {
      drawStage(currIdx, 1, kineticScale, kineticOffsetY, uvRippleX);
    }

    // Only apply subtle rim bloom if explicitly dialed above 0.35 in Studio UV FX — never force additive glare on standard impact pulses
    const rimBoost = fx?.rimBloom ?? 0;
    if (rimBoost > 0.35 && activeImpactPulse > 0.15) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = Math.min(0.12, rimBoost * 0.12 * activeImpactPulse);
      const glowFrame = blendWeight > 0.5 ? nextIdx : currIdx;
      drawStage(glowFrame, 1, kineticScale, kineticOffsetY, 0);
      ctx.restore();
    }

    if (containerRef.current) {
      const nextOpacity =
        summonMode && !isLoop && !isPaused && phaseValue > 0.96
          ? Math.max(0, 1 - (phaseValue - 0.96) / 0.04)
          : 1;
      containerRef.current.style.opacity = String(nextOpacity);
    }
  };

  useEffect(() => {
    if (sequenceId === 'none' || frozenStage || paused || !stripUrl || frameCount <= 1) {
      if (!useCanvasVideo) setPlayPhase(0);
      else drawStripFrameAtPhase(0);
      return;
    }

    let rafId = 0;
    const startTs = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTs;
      if (loop) {
        const cyc = (elapsed % durationMs) / durationMs;
        if (useCanvasVideo) {
          drawStripFrameAtPhase(cyc);
        } else {
          setPlayPhase(cyc);
        }
        onPhaseChangeRef.current?.(cyc);
        rafId = requestAnimationFrame(tick);
      } else {
        const clamped = Math.min(1, elapsed / durationMs);
        if (useCanvasVideo) {
          drawStripFrameAtPhase(clamped);
        } else {
          setPlayPhase(clamped);
        }
        onPhaseChangeRef.current?.(clamped);
        if (clamped < 1) {
          rafId = requestAnimationFrame(tick);
        }
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [sequenceId, frozenStage, paused, stripUrl, frameCount, durationMs, loop, replayKey, useCanvasVideo]);

  // Draw immediately whenever canvas stage/smoothness/frozen params update statically
  useEffect(() => {
    if (!useCanvasVideo) return;
    drawStripFrameAtPhase(playPhase);
  }, [useCanvasVideo, stripImg, frameCount, atlasCols, atlasRows, frozenStage, resolvedSmoothness, isSummonMode, isAbilityMode]);

  // Fallback phase calculations used only by CSS strip / LVL2 composite renderers
  const span = loop ? frameCount : Math.max(1, frameCount - 1);
  const floatFrame = playPhase * span;
  const currIdx = Math.min(frameCount - 1, Math.floor(floatFrame));
  const nextIdx = loop
    ? (currIdx + 1) % frameCount
    : Math.min(frameCount - 1, currIdx + 1);
  const rawFrac = floatFrame - currIdx;

  let blendWeight = 0;
  if (resolvedSmoothness > 0 && currIdx !== nextIdx) {
    const windowRatio = 0.25 + (resolvedSmoothness / 100) * 0.75;
    const startThreshold = 1 - windowRatio;
    if (rawFrac > startThreshold) {
      const t = (rawFrac - startThreshold) / Math.max(0.01, windowRatio);
      blendWeight = t * t * (3 - 2 * t);
    }
  }

  if (sequenceId === 'none' || (!stripUrl && !gifUrl && !videoSrc)) {
    return null;
  }

  const boxWidthPct = portraitOnly ? 100 : Math.round((propBoxWidthPct ?? activeSpec.boxWidthPct) * scale);
  const boxHeightPct = portraitOnly ? 100 : Math.round((propBoxHeightPct ?? activeSpec.boxHeightPct) * scale);
  const centerLeftPct = portraitOnly ? '50%' : propCenterLeftPct ?? activeSpec.centerLeftPct;
  const centerTopPct = portraitOnly ? '50%' : propCenterTopPct ?? activeSpec.centerTopPct;

  const posForIndex = (idx: number) => {
    const c = idx % atlasCols;
    const r = Math.min(atlasRows - 1, Math.floor(idx / atlasCols));
    const px = atlasCols <= 1 ? 0 : (c / (atlasCols - 1)) * 100;
    const py = atlasRows <= 1 ? 0 : (r / (atlasRows - 1)) * 100;
    return `${px}% ${py}%`;
  };
  const stripBgSize = `${atlasCols * 100}% ${atlasRows * 100}%`;

  const baseOpacity = blendWeight > 0 ? 1 - Math.pow(blendWeight, 2.2) : 1;
  const topOpacity = blendWeight > 0 ? Math.pow(blendWeight, 0.55) : 0;

  const containerOpacity =
    !useCanvasVideo && isSummonMode && !loop && !frozenStage && !paused && playPhase > 0.96
      ? Math.max(0, 1 - (playPhase - 0.96) / 0.04)
      : 1;

  const gifSrc = gifUrl ?? null;

  const overlayContent = (
    <div
      ref={containerRef}
      aria-hidden="true"
      data-testid="card-attack-sequence-overlay"
      data-sequence-mode={isSummonMode ? 'summon' : isAbilityMode ? 'ability' : 'attack'}
      data-portrait-locked={portraitOnly ? 'true' : 'false'}
      className={`pointer-events-none absolute flex items-center justify-center ${
        portraitOnly ? 'z-[15] inset-0 overflow-hidden' : 'z-50'
      }`}
      style={{
        left: centerLeftPct,
        top: centerTopPct,
        width: `${boxWidthPct}%`,
        height: `${boxHeightPct}%`,
        transform: 'translate(-50%, -50%)',
        opacity: containerOpacity,
        ...(portraitOnly ? {} : { filter: 'drop-shadow(0 8px 18px rgba(0, 0, 0, 0.72))' }),
      }}
    >
      <div className="relative w-full h-full">
        {frozenStage && (
          <span
            data-testid={`attack-seq-stage-${frozenStage.stageNumber}`}
            className="sr-only"
          >
            {frozenStage.stageTitle}
          </span>
        )}

        {useVideoElement && videoSrc ? (
          <video
            key={`${videoSrc}-${String(replayKey ?? '')}`}
            ref={videoRef}
            src={videoSrc}
            autoPlay={!paused}
            loop={loop}
            muted
            playsInline
            onError={() => setVideoFailed(true)}
            className={`w-full h-full block select-none ${
              portraitOnly ? 'object-cover' : 'object-contain'
            }`}
          />
        ) : useCanvasVideo ? (
          <canvas
            ref={canvasRef}
            className="w-full h-full block select-none"
          />
        ) : frozenStage && stripUrl ? (
          <div
            className="w-full h-full bg-no-repeat"
            style={{
              backgroundImage: `url(${stripUrl})`,
              backgroundSize: stripBgSize,
              backgroundPosition: frozenStage.rgbaStripPosition,
            }}
          />
        ) : isLvl2CompositeAttackId(sequenceId) ? (
          sequenceId === 'terrabane-lvl2-basalt-cleave' ? (
            // Attack B — Basalt Cleave Surge: rising vortex pillar + reverse lightning cleave + counter-rotating sparks.
            <div className="absolute inset-0 flex items-center justify-center overflow-visible pointer-events-none">
              <img
                src="/assets/vfx/extract_y/1_summoning_floor_circle.webp"
                alt=""
                className="absolute -bottom-4 w-[150%] max-w-none object-contain"
                style={{
                  filter: 'drop-shadow(0 0 8px rgba(180,83,9,0.7)) saturate(1.25)',
                  opacity: Math.sin(playPhase * Math.PI) * 0.55,
                  transform: `scale(${1.15 - playPhase * 0.25})`,
                }}
              />
              <img
                src="/assets/vfx/extract_y/1_summoning_vortex_pillar.webp"
                alt=""
                className="absolute inset-0 w-full h-full object-contain origin-bottom"
                style={{
                  filter: 'drop-shadow(0 0 10px rgba(217,119,6,0.65))',
                  opacity: Math.sin(playPhase * Math.PI) * 0.8,
                  transform: `scaleY(${0.7 + playPhase * 0.45}) scaleX(${1 - playPhase * 0.15})`,
                }}
              />
              <img
                src="/assets/vfx/extract_y/2_ability_lightning_burst.webp"
                alt=""
                className="absolute inset-0 w-full h-full object-contain"
                style={{
                  filter: 'drop-shadow(0 0 10px rgba(245,158,11,0.7))',
                  opacity: Math.sin(playPhase * Math.PI) * 0.9,
                  transform: `scale(${1 + playPhase * 0.2}) rotate(${24 - playPhase * 48}deg)`,
                }}
              />
              <img
                src="/assets/vfx/extract_y/6_impact_sparks_rim.webp"
                alt=""
                className="absolute inset-0 w-full h-full object-contain"
                style={{
                  filter: 'drop-shadow(0 0 8px rgba(251,191,36,0.65))',
                  opacity: Math.sin(playPhase * Math.PI) * 0.72,
                  transform: `scale(${1 + playPhase * 0.3}) rotate(${-playPhase * 120}deg)`,
                }}
              />
            </div>
          ) : (
            // Attack A — Monolith Quake Slam (legacy Fury Strike recipe): expanding floor ring + plasma slash + sparks + embers.
            <div className="absolute inset-0 flex items-center justify-center overflow-visible pointer-events-none">
              <img
                src="/assets/vfx/extract_y/1_summoning_floor_circle.webp"
                alt=""
                className="absolute -bottom-4 w-[160%] max-w-none object-contain"
                style={{
                  filter: 'drop-shadow(0 0 9px rgba(217,119,6,0.7)) saturate(1.3)',
                  opacity: Math.sin(playPhase * Math.PI) * 0.78,
                  transform: `scale(${0.9 + playPhase * 0.3})`,
                }}
              />
              <img
                src="/assets/vfx/extract_y/6_impact_plasma_slash.webp"
                alt=""
                className="absolute inset-0 w-full h-full object-contain"
                style={{
                  filter: 'drop-shadow(0 0 10px rgba(245,158,11,0.7))',
                  opacity: Math.sin(playPhase * Math.PI) * 0.88,
                  transform: `scale(${1 + playPhase * 0.25}) rotate(${-15 + playPhase * 30}deg)`,
                }}
              />
              <img
                src="/assets/vfx/extract_y/6_impact_sparks_rim.webp"
                alt=""
                className="absolute inset-0 w-full h-full object-contain"
                style={{
                  filter: 'drop-shadow(0 0 8px rgba(251,191,36,0.65))',
                  opacity: Math.sin(playPhase * Math.PI) * 0.75,
                  transform: `scale(${1 + playPhase * 0.4}) rotate(${playPhase * 60}deg)`,
                }}
              />
              {sequenceId === 'terrabane-lvl2-monolith-quake' && (
                <img
                  src="/assets/vfx/extract_y/3_death_shatter_embers.webp"
                  alt=""
                  className="absolute inset-0 w-full h-full object-contain"
                  style={{
                    filter: 'drop-shadow(0 0 8px rgba(249,115,22,0.65))',
                    opacity: Math.sin(playPhase * Math.PI) * 0.68 * (1 - playPhase * 0.4),
                    transform: `translateY(${-playPhase * 18}%) scale(${1 + playPhase * 0.15})`,
                  }}
                />
              )}
            </div>
          )
        ) : frozenStage && activeSpec.sheetUrl ? (
          <div
            className="w-full h-full bg-no-repeat"
            style={{
              backgroundImage: `url(${activeSpec.sheetUrl})`,
              backgroundSize: frozenStage.bgSize,
              backgroundPosition: frozenStage.bgPosition,
            }}
          />
        ) : stripUrl ? (
          <>
            <div
              className="absolute inset-0 bg-no-repeat"
              style={{
                backgroundImage: `url(${stripUrl})`,
                backgroundSize: stripBgSize,
                backgroundPosition: posForIndex(currIdx),
                opacity: baseOpacity,
              }}
            />
            {topOpacity > 0.01 && (
              <div
                className="absolute inset-0 bg-no-repeat"
                style={{
                  backgroundImage: `url(${stripUrl})`,
                  backgroundSize: stripBgSize,
                  backgroundPosition: posForIndex(nextIdx),
                  opacity: topOpacity,
                }}
              />
            )}
          </>
        ) : gifSrc ? (
          <img
            key={String(replayKey ?? 'loop')}
            src={gifSrc}
            alt=""
            draggable={false}
            className="w-full h-full object-contain select-none"
          />
        ) : null}
      </div>

      {showStageBadge && frozenStage && (
        <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded bg-black/90 border border-amber-400/70 font-display text-[9px] font-bold tracking-wider text-amber-200 whitespace-nowrap shadow-[0_4px_14px_rgba(0,0,0,0.9)]">
          STAGE {frozenStage.stageNumber}: {frozenStage.stageTitle}
        </div>
      )}
    </div>
  );

  if (usePortal && anchorRect && typeof document !== 'undefined') {
    return createPortal(
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          left: `${anchorRect.left}px`,
          top: `${anchorRect.top}px`,
          width: `${anchorRect.width}px`,
          height: `${anchorRect.height}px`,
          pointerEvents: 'none',
          zIndex: 9998,
        }}
      >
        {overlayContent}
      </div>,
      document.body
    );
  }

  return overlayContent;
});

interface AttackSequenceFrameThumbProps {
  stageNumber: number;
  sequenceId?: ExtractYSequenceId;
  className?: string;
}

export const AttackSequenceFrameThumb: React.FC<AttackSequenceFrameThumbProps> = ({
  stageNumber,
  sequenceId = 'terrabane-hammer-strike',
  className = '',
}) => {
  const isSummon = isBuiltInSummonId(sequenceId);
  const isAbility = isBuiltInAbilityId(sequenceId);
  const spec = isSummon
    ? cardSummonSequenceSpec(sequenceId)
    : isAbility
      ? cardAbilitySequenceSpec(sequenceId)
      : cardAttackSequenceSpec(
          sequenceId === 'none' ||
            sequenceId === 'custom-movie-gif' ||
            sequenceId === 'custom-movie-summon' ||
            sequenceId === 'custom-movie-ability'
            ? 'terrabane-hammer-strike'
            : sequenceId
        );
  const stage = spec.stages[stageNumber - 1] ?? spec.stages[0];
  const stripUrl = spec.rgbaStripUrl ?? '';

  return (
    <div
      className={`relative overflow-hidden bg-[#14110f] bg-no-repeat ${className}`}
      style={{
        backgroundImage: stripUrl ? `url(${stripUrl})` : undefined,
        backgroundSize: `${Math.max(1, spec.stages.length || 6) * 100}% 100%`,
        backgroundPosition: stage?.rgbaStripPosition ?? '0% 0%',
      }}
    />
  );
};

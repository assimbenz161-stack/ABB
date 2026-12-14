import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  Check,
  Download,
  Film,
  Flame,
  Grid,
  Layers,
  Pause,
  Play,
  RotateCcw,
  Scissors,
  Sparkles,
  Sword,
  Upload,
  Video,
} from 'lucide-react';
import type {
  CardAbilitySequenceId,
  CardAttackSequenceId,
  CardData,
  CardSummonSequenceId,
} from '../types/game';
import { BattleCardTile } from './BattleCardTile';
import { CardAttackSequenceOverlay } from './CardAttackSequenceOverlay';
import { BUNDLED_ART_URLS } from '../data/artRegistry';
import {
  ABILITY_EXTRACT_Y_PRESETS,
  DEFAULT_CARD_ABILITY_SMOOTHNESS,
  DEFAULT_CARD_ATTACK_SMOOTHNESS,
  DEFAULT_CARD_ATTACK_SPEED,
  DEFAULT_CARD_SUMMON_SMOOTHNESS,
  MALAKOR_ATTACK_EXAMPLES,
  SUMMON_EXTRACT_Y_PRESETS,
  TERRABANE_ATTACK_SHEET_URL,
  type ActionMovieHandoff,
  type ExtractYAbilityExamplePreset,
  type ExtractYSummonExamplePreset,
  type MalakorAttackExamplePreset,
  type MovieEditorPresetSeed,
  buildMalakorDefaultExtractYCard,
  buildTerrabaneDefaultExtractYCard,
  cardAbilitySequenceSpec,
  cardAttackSequenceSpec,
  cardSummonSequenceSpec,
  clampAttackSmoothness,
  clampAttackSpeed,
  resolveCardAbilityPlayback,
  resolveCardAbilitySequenceId,
  resolveCardAttackPlayback,
  resolveCardSummonPlayback,
  resolveCardSummonSequenceId,
  resolveMovieEditorPresetForSequence,
} from '../game/attackSequences';
import {
  DEFAULT_CUTOUT_OPTIONS,
  encodeExtractYWebpPackage,
  framesToHorizontalStripDataUrl,
  sliceImageToTransparentFrames,
  type CutoutOptions,
  type SlicedSheetFrame,
} from '../game/spriteSheetToGif';
import {
  saveNamedCharacterAbilityPreset,
  upsertAutoSavedCharacterPreset,
} from '../game/cardLogic';
import { soundEngine } from '../audio/soundEngine';

interface LibraryMovieStudioProps {
  cards: CardData[];
  cachedArtMap: Record<string, string>;
  onUpdateCard?: (card: CardData) => void;
  onPresetsChanged?: () => void;
  handoff?: ActionMovieHandoff | null;
  onBackToAction?: () => void;
}

const GRID_PRESETS: { label: string; cols: number; rows: number }[] = [
  { label: '2 × 3', cols: 2, rows: 3 },
  { label: '3 × 2', cols: 3, rows: 2 },
  { label: '4 × 2', cols: 4, rows: 2 },
  { label: '6 × 1', cols: 6, rows: 1 },
];

const HD_RESOLUTION_OPTIONS: { label: string; dim: number }[] = [
  { label: '260px SD', dim: 260 },
  { label: '440px HD', dim: 440 },
  { label: '512px ULTRA', dim: 512 },
];

export const LibraryMovieStudio: React.FC<LibraryMovieStudioProps> = ({
  cards,
  cachedArtMap,
  onUpdateCard,
  onPresetsChanged,
  handoff = null,
  onBackToAction,
}) => {
  // ---------------- Part A: HD Sprite Sheet Slicer, 60fps Video Preview & WebP Converter ----------------
  const [sheetSrc, setSheetSrc] = useState<string>(SUMMON_EXTRACT_Y_PRESETS[0].sheetUrl);
  const [sheetName, setSheetName] = useState<string>('Malakor v1 — Caldera Portal Summon (HD)');
  const [sheetNaturalRatio, setSheetNaturalRatio] = useState<number>(0.75);
  const [cols, setCols] = useState<number>(SUMMON_EXTRACT_Y_PRESETS[0].slicerPreset.cols);
  const [rows, setRows] = useState<number>(SUMMON_EXTRACT_Y_PRESETS[0].slicerPreset.rows);
  const [maxFrameDim, setMaxFrameDim] = useState<number>(440);
  const [sheetTopPct, setSheetTopPct] = useState<number>(
    SUMMON_EXTRACT_Y_PRESETS[0].slicerPreset.sheetTopPct ?? 1.5
  );
  const [sheetBottomPct, setSheetBottomPct] = useState<number>(
    SUMMON_EXTRACT_Y_PRESETS[0].slicerPreset.sheetBottomPct ?? 3.5
  );
  const [sheetLeftPct, setSheetLeftPct] = useState<number>(
    SUMMON_EXTRACT_Y_PRESETS[0].slicerPreset.sheetLeftPct ?? 0
  );
  const [sheetRightPct, setSheetRightPct] = useState<number>(
    SUMMON_EXTRACT_Y_PRESETS[0].slicerPreset.sheetRightPct ?? 0
  );
  const [topTrimPct, setTopTrimPct] = useState<number>(
    SUMMON_EXTRACT_Y_PRESETS[0].slicerPreset.topTrimPct ?? 2
  );
  const [bottomTrimPct, setBottomTrimPct] = useState<number>(
    SUMMON_EXTRACT_Y_PRESETS[0].slicerPreset.bottomTrimPct ?? 0
  );
  const [leftTrimPct, setLeftTrimPct] = useState<number>(
    SUMMON_EXTRACT_Y_PRESETS[0].slicerPreset.leftTrimPct ??
      SUMMON_EXTRACT_Y_PRESETS[0].slicerPreset.sideTrimPct ??
      2
  );
  const [rightTrimPct, setRightTrimPct] = useState<number>(
    SUMMON_EXTRACT_Y_PRESETS[0].slicerPreset.rightTrimPct ??
      SUMMON_EXTRACT_Y_PRESETS[0].slicerPreset.sideTrimPct ??
      2
  );
  const [autoCropBounds, setAutoCropBounds] = useState<boolean>(true);
  const [cutout, setCutout] = useState<CutoutOptions>(
    SUMMON_EXTRACT_Y_PRESETS[0].slicerPreset.cutout
  );
  const [showSliceGridOverlay, setShowSliceGridOverlay] = useState<boolean>(false);
  const [sheetModified, setSheetModified] = useState<boolean>(false);

  const [slicedFrames, setSlicedFrames] = useState<SlicedSheetFrame[]>([]);
  const [enabledIndices, setEnabledIndices] = useState<number[]>([]);
  const [slicingBusy, setSlicingBusy] = useState(false);

  // Unified speed, smoothness & target role synchronized across Panels 1, 2, and 3
  const [gifSpeed, setGifSpeed] = useState<number>(1.0);
  const [gifSmoothness, setGifSmoothness] = useState<number>(DEFAULT_CARD_SUMMON_SMOOTHNESS);
  const [gifPlaying, setGifPlaying] = useState<boolean>(true);
  const [previewRenderMode, setPreviewRenderMode] = useState<'video' | 'webp'>('video');

  // Extract Y card-replacement & alignment options (live-synced between Panel 2 and Panel 3)
  const [installRole, setInstallRole] = useState<'summon' | 'attack' | 'ability'>('summon');
  const [customReplacesCard, setCustomReplacesCard] = useState<boolean>(true);
  const [customBoxWidthPct, setCustomBoxWidthPct] = useState<number>(
    SUMMON_EXTRACT_Y_PRESETS[0].boxWidthPct
  );
  const [customBoxHeightPct, setCustomBoxHeightPct] = useState<number>(
    SUMMON_EXTRACT_Y_PRESETS[0].boxHeightPct
  );
  const [customCenterLeftPct, setCustomCenterLeftPct] = useState<number>(
    SUMMON_EXTRACT_Y_PRESETS[0].centerLeftPct
  );
  const [customCenterTopPct, setCustomCenterTopPct] = useState<number>(
    SUMMON_EXTRACT_Y_PRESETS[0].centerTopPct
  );

  const [convertedWebpUrl, setConvertedWebpUrl] = useState<string | null>(null);
  const [convertedStripUrl, setConvertedStripUrl] = useState<string | null>(null);
  const [convertedWebmUrl, setConvertedWebmUrl] = useState<string | null>(null);
  const [convertedFrameCount, setConvertedFrameCount] = useState<number>(0);
  const [convertedWebpByteSize, setConvertedWebpByteSize] = useState<number>(0);
  const [convertingBusy, setConvertingBusy] = useState<boolean>(false);
  const [recordingWebmBusy, setRecordingWebmBusy] = useState<boolean>(false);
  const [movieNotice, setMovieNotice] = useState<string | null>(null);
  const [movieError, setMovieError] = useState<string | null>(null);

  const [exampleStageBg, setExampleStageBg] = useState<'arena' | 'checker'>('arena');
  const [exampleRenderMode, setExampleRenderMode] = useState<'video' | 'webp'>('video');
  const [showcaseTab, setShowcaseTab] = useState<'summon' | 'ability' | 'strike'>('summon');
  // Laptop-first layout: builder is primary; built-in examples stay collapsed until needed.
  const [showExamples, setShowExamples] = useState<boolean>(false);
  const [transformDemoKey, setTransformDemoKey] = useState<number>(1);
  const [transformDemoPhase, setTransformDemoPhase] = useState<'lv1' | 'evolving' | 'lv2'>('lv2');

  const loadedImgRef = useRef<HTMLImageElement | null>(null);
  const videoPreviewCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const cachedFrameCanvasesRef = useRef<HTMLCanvasElement[]>([]);
  const sheetEditedRef = useRef<boolean>(false);
  const hasFreshBakeRef = useRef<boolean>(false);

  const markSheetModified = () => {
    sheetEditedRef.current = true;
    hasFreshBakeRef.current = false;
    setSheetModified(true);
    setConvertedWebpUrl(null);
    setConvertedStripUrl(null);
    setConvertedWebmUrl(null);
    setConvertedWebpByteSize(0);
    setPreviewRenderMode('video');
    setCardSaveNotice(null);
  };

  const resliceImage = (
    img: HTMLImageElement,
    nextCols = cols,
    nextRows = rows,
    nextMaxDim = maxFrameDim,
    nextSheetTop = sheetTopPct,
    nextSheetBottom = sheetBottomPct,
    nextSheetLeft = sheetLeftPct,
    nextSheetRight = sheetRightPct,
    nextTopTrim = topTrimPct,
    nextBottomTrim = bottomTrimPct,
    nextLeftTrim = leftTrimPct,
    nextRightTrim = rightTrimPct,
    nextAutoCrop = autoCropBounds,
    nextCutout = cutout
  ) => {
    setSlicingBusy(true);
    try {
      const frames = sliceImageToTransparentFrames(img, {
        cols: nextCols,
        rows: nextRows,
        maxFrameDim: nextMaxDim,
        sheetTopPct: nextSheetTop,
        sheetBottomPct: nextSheetBottom,
        sheetLeftPct: nextSheetLeft,
        sheetRightPct: nextSheetRight,
        topTrimPct: nextTopTrim,
        bottomTrimPct: nextBottomTrim,
        leftTrimPct: nextLeftTrim,
        rightTrimPct: nextRightTrim,
        autoCropBounds: nextAutoCrop,
        cutout: nextCutout,
      });
      setSlicedFrames(frames);
      setEnabledIndices(frames.map((f) => f.index));
      setMovieError(null);
    } catch {
      setMovieError('Could not slice sheet image. Check dimensions or image format.');
    } finally {
      setSlicingBusy(false);
    }
  };

  useEffect(() => {
    if (!sheetSrc) {
      loadedImgRef.current = null;
      setSlicedFrames([]);
      setEnabledIndices([]);
      return;
    }
    let cancelled = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (cancelled) return;
      loadedImgRef.current = img;
      setSheetNaturalRatio(
        (img.naturalWidth || img.width || 3) / Math.max(1, img.naturalHeight || img.height || 4)
      );
      resliceImage(
        img,
        cols,
        rows,
        maxFrameDim,
        sheetTopPct,
        sheetBottomPct,
        sheetLeftPct,
        sheetRightPct,
        topTrimPct,
        bottomTrimPct,
        leftTrimPct,
        rightTrimPct,
        autoCropBounds,
        cutout
      );
    };
    img.onerror = () => {
      if (cancelled) return;
      setMovieError('Failed to load sheet image.');
    };
    img.src = sheetSrc;
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sheetSrc]);

  useEffect(() => {
    if (!loadedImgRef.current) return;
    resliceImage(
      loadedImgRef.current,
      cols,
      rows,
      maxFrameDim,
      sheetTopPct,
      sheetBottomPct,
      sheetLeftPct,
      sheetRightPct,
      topTrimPct,
      bottomTrimPct,
      leftTrimPct,
      rightTrimPct,
      autoCropBounds,
      cutout
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    cols,
    rows,
    maxFrameDim,
    sheetTopPct,
    sheetBottomPct,
    sheetLeftPct,
    sheetRightPct,
    topTrimPct,
    bottomTrimPct,
    leftTrimPct,
    rightTrimPct,
    autoCropBounds,
    cutout,
  ]);

  const activeFrames = useMemo(
    () => slicedFrames.filter((f) => enabledIndices.includes(f.index)),
    [slicedFrames, enabledIndices]
  );

  const liveCroppedStripUrl = useMemo(() => {
    if (!sheetModified || activeFrames.length === 0 || typeof document === 'undefined') {
      return null;
    }
    return framesToHorizontalStripDataUrl(activeFrames, 'image/webp', 0.9) || null;
  }, [sheetModified, activeFrames]);

  // Build reusable offscreen canvases for zero-alloc 60fps smoothstep preview & WebM recording
  useEffect(() => {
    if (typeof document === 'undefined' || activeFrames.length === 0) {
      cachedFrameCanvasesRef.current = [];
      return;
    }
    const built: HTMLCanvasElement[] = [];
    for (const f of activeFrames) {
      const c = document.createElement('canvas');
      c.width = f.width;
      c.height = f.height;
      const ctx = c.getContext('2d');
      if (ctx) {
        const imgData = ctx.createImageData(f.width, f.height);
        imgData.data.set(f.rgba);
        ctx.putImageData(imgData, 0, 0);
      }
      built.push(c);
    }
    cachedFrameCanvasesRef.current = built;
  }, [activeFrames]);

  // Real-time 60fps Video-Smooth Canvas Preview in Column 2
  useEffect(() => {
    if (previewRenderMode === 'webp' && convertedWebpUrl) {
      return;
    }
    const canvas = videoPreviewCanvasRef.current;
    const frames = cachedFrameCanvasesRef.current;
    if (!canvas || frames.length === 0) return;

    let ctx: CanvasRenderingContext2D | null = null;
    try {
      ctx = canvas.getContext('2d');
    } catch {
      ctx = null;
    }
    if (!ctx) return;

    const fw = activeFrames[0]?.width ?? 320;
    const fh = activeFrames[0]?.height ?? 320;
    if (canvas.width !== fw || canvas.height !== fh) {
      canvas.width = fw;
      canvas.height = fh;
    }

    const durationMs = Math.max(420, Math.round((frames.length * 245) / Math.max(0.25, gifSpeed)));
    let rafId = 0;
    const startTs = performance.now();

    const drawAt = (phase: number) => {
      if (!ctx) return;
      ctx.clearRect(0, 0, fw, fh);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';

      if (frames.length === 1) {
        ctx.drawImage(frames[0], 0, 0, fw, fh);
        return;
      }

      const floatFrame = phase * frames.length;
      const currIdx = Math.floor(floatFrame) % frames.length;
      const nextIdx = (currIdx + 1) % frames.length;
      const rawFrac = floatFrame - Math.floor(floatFrame);

      let blend = 0;
      if (gifSmoothness > 0) {
        const win = 0.25 + (gifSmoothness / 100) * 0.75;
        const startT = 1 - win;
        if (rawFrac > startT) {
          const t = (rawFrac - startT) / Math.max(0.01, win);
          blend = t * t * (3 - 2 * t);
        }
      }

      const impactPulse =
        frames.length >= 4 && floatFrame >= 1.5 && floatFrame <= 4.5
          ? Math.sin(((floatFrame - 1.5) / 3.0) * Math.PI)
          : 0;
      const scale = gifSmoothness >= 40 ? 1 + impactPulse * 0.022 : 1;
      const dw = fw * scale;
      const dh = fh * scale;
      const dx = (fw - dw) * 0.5;
      const dy = (fh - dh) * 0.5;

      if (blend > 0) {
        ctx.save();
        ctx.globalAlpha = 1 - Math.pow(blend, 1.8);
        ctx.drawImage(frames[currIdx], dx, dy, dw, dh);
        ctx.restore();

        ctx.save();
        ctx.globalAlpha = Math.pow(blend, 0.72);
        ctx.drawImage(frames[nextIdx], dx, dy, dw, dh);
        ctx.restore();
      } else {
        ctx.drawImage(frames[currIdx], dx, dy, dw, dh);
      }
    };

    if (!gifPlaying) {
      drawAt(0.58);
      return;
    }

    const tick = (now: number) => {
      const cyc = ((now - startTs) % durationMs) / durationMs;
      drawAt(cyc);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [activeFrames, gifPlaying, gifSpeed, gifSmoothness, previewRenderMode, convertedWebpUrl]);

  const handleUploadSheet = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        soundEngine.playCardOverlay();
        markSheetModified();
        setSheetName(file.name.replace(/\.[^.]+$/, '') || 'Custom Sheet');
        setSheetSrc(reader.result);
        setMovieNotice(`Loaded "${file.name}" into HD sheet slicer.`);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleLoadMalakorSheet = (example: MalakorAttackExamplePreset) => {
    soundEngine.playClick();
    const p = example.slicerPreset;
    markSheetModified();
    setSheetName(`Malakor v1 #${example.exampleNumber} — ${example.title}`);
    setInstallRole('attack');
    setCols(p.cols);
    setRows(p.rows);
    setMaxFrameDim(440);
    setSheetTopPct(p.sheetTopPct ?? 0);
    setSheetBottomPct(p.sheetBottomPct ?? 0);
    setSheetLeftPct(p.sheetLeftPct ?? 0);
    setSheetRightPct(p.sheetRightPct ?? 0);
    setTopTrimPct(p.topTrimPct ?? 0);
    setBottomTrimPct(p.bottomTrimPct ?? 0);
    setLeftTrimPct(p.leftTrimPct ?? p.sideTrimPct ?? 2);
    setRightTrimPct(p.rightTrimPct ?? p.sideTrimPct ?? 2);
    setAutoCropBounds(Boolean(p.autoCropBounds));
    setCutout({ ...p.cutout });
    setGifSpeed(example.recommendedSpeed);
    setGifSmoothness(example.recommendedSmoothness);
    setCustomReplacesCard(true);
    setCustomBoxWidthPct(example.boxWidthPct);
    setCustomBoxHeightPct(example.boxHeightPct);
    setCustomCenterLeftPct(example.centerLeftPct);
    setCustomCenterTopPct(example.centerTopPct);
    setSheetSrc(example.sheetUrl);
    setMovieNotice(`Loaded Malakor Strike #${example.exampleNumber} into 440px HD slicer.`);
  };

  const handleLoadSummonSheet = (preset: ExtractYSummonExamplePreset) => {
    soundEngine.playClick();
    const p = preset.slicerPreset;
    markSheetModified();
    setSheetName(`${preset.title} (HD Video)`);
    setInstallRole('summon');
    setCols(p.cols);
    setRows(p.rows);
    setMaxFrameDim(p.maxFrameDim ?? 440);
    setSheetTopPct(p.sheetTopPct ?? 1.5);
    setSheetBottomPct(p.sheetBottomPct ?? 3.5);
    setSheetLeftPct(p.sheetLeftPct ?? 0);
    setSheetRightPct(p.sheetRightPct ?? 0);
    setTopTrimPct(p.topTrimPct ?? 1);
    setBottomTrimPct(p.bottomTrimPct ?? 0);
    setLeftTrimPct(p.leftTrimPct ?? p.sideTrimPct ?? 2);
    setRightTrimPct(p.rightTrimPct ?? p.sideTrimPct ?? 2);
    setAutoCropBounds(Boolean(p.autoCropBounds));
    setCutout({ ...p.cutout });
    setGifSpeed(preset.recommendedSpeed);
    setGifSmoothness(preset.recommendedSmoothness);
    setCustomReplacesCard(true);
    setCustomBoxWidthPct(preset.boxWidthPct);
    setCustomBoxHeightPct(preset.boxHeightPct);
    setCustomCenterLeftPct(preset.centerLeftPct);
    setCustomCenterTopPct(preset.centerTopPct);
    setSheetSrc(preset.sheetUrl);
    setMovieNotice(`Loaded "${preset.title}" into 440px HD slicer.`);
  };

  const handleLoadAbilitySheet = (preset: ExtractYAbilityExamplePreset) => {
    soundEngine.playClick();
    const p = preset.slicerPreset;
    markSheetModified();
    setSheetName(`${preset.title} (Prepare & Draw HD)`);
    setInstallRole('ability');
    setCols(p.cols);
    setRows(p.rows);
    setMaxFrameDim(p.maxFrameDim ?? 448);
    setSheetTopPct(p.sheetTopPct ?? 0);
    setSheetBottomPct(p.sheetBottomPct ?? 0);
    setSheetLeftPct(p.sheetLeftPct ?? 0);
    setSheetRightPct(p.sheetRightPct ?? 0);
    setTopTrimPct(p.topTrimPct ?? 0);
    setBottomTrimPct(p.bottomTrimPct ?? 0);
    setLeftTrimPct(p.leftTrimPct ?? p.sideTrimPct ?? 0);
    setRightTrimPct(p.rightTrimPct ?? p.sideTrimPct ?? 0);
    setAutoCropBounds(Boolean(p.autoCropBounds));
    setCutout({ ...p.cutout });
    setGifSpeed(preset.recommendedSpeed);
    setGifSmoothness(preset.recommendedSmoothness);
    setCustomReplacesCard(true);
    setCustomBoxWidthPct(preset.boxWidthPct);
    setCustomBoxHeightPct(preset.boxHeightPct);
    setCustomCenterLeftPct(preset.centerLeftPct);
    setCustomCenterTopPct(preset.centerTopPct);
    setSheetSrc(preset.sheetUrl);
    setMovieNotice(`Loaded "${preset.title}" into 440px HD slicer.`);
  };

  const handleLoadTerrabaneSheet = () => {
    soundEngine.playClick();
    markSheetModified();
    setSheetName('Terrabane 6-Stage Strike Sheet');
    setInstallRole('attack');
    setCols(2);
    setRows(3);
    setMaxFrameDim(440);
    setSheetTopPct(0);
    setSheetBottomPct(0);
    setSheetLeftPct(0);
    setSheetRightPct(0);
    setTopTrimPct(8);
    setBottomTrimPct(4);
    setLeftTrimPct(2);
    setRightTrimPct(2);
    setAutoCropBounds(false);
    setCutout(DEFAULT_CUTOUT_OPTIONS);
    setCustomReplacesCard(true);
    setCustomBoxWidthPct(231);
    setCustomBoxHeightPct(116);
    setCustomCenterLeftPct(50.1);
    setCustomCenterTopPct(47.8);
    setSheetSrc(TERRABANE_ATTACK_SHEET_URL);
    setMovieNotice('Loaded Terrabane Strike Sheet into 440px HD slicer.');
  };

  const handleToggleFrame = (frameIndex: number) => {
    soundEngine.playClick();
    sheetEditedRef.current = true;
    hasFreshBakeRef.current = false;
    setSheetModified(true);
    setEnabledIndices((prev) => {
      if (prev.includes(frameIndex)) {
        if (prev.length <= 1) return prev;
        return prev.filter((id) => id !== frameIndex);
      }
      return [...prev, frameIndex].sort((a, b) => a - b);
    });
    setConvertedWebpUrl(null);
    setConvertedStripUrl(null);
    setConvertedWebmUrl(null);
    setPreviewRenderMode('video');
    setCardSaveNotice(null);
  };

  const handleBuildExtractYWebpPackage = () => {
    if (activeFrames.length === 0) return;
    soundEngine.playClick();
    setConvertingBusy(true);
    setMovieError(null);

    window.setTimeout(() => {
      try {
        const frameDurationMs = Math.max(40, Math.round(245 / Math.max(0.25, gifSpeed)));
        const pkg = encodeExtractYWebpPackage({
          frames: activeFrames,
          frameDurationMs,
          smoothness: gifSmoothness,
          quality: 0.92,
          loop: true,
        });

        if (!pkg) {
          throw new Error('No animation frames available to package into WebP.');
        }

        hasFreshBakeRef.current = true;
        sheetEditedRef.current = false;
        setSheetModified(false);
        setConvertedWebpUrl(pkg.animatedWebpUrl);
        setConvertedStripUrl(pkg.webpStripUrl);
        setConvertedFrameCount(pkg.frameCount);
        setConvertedWebpByteSize(pkg.animatedWebpBytes?.byteLength ?? 0);
        if (pkg.animatedWebpUrl) {
          setPreviewRenderMode('webp');
        }
        soundEngine.playCardOverlay();
        const webpNote = pkg.animatedWebpBytes
          ? `${Math.round(pkg.animatedWebpBytes.byteLength / 1024)} KB 24-bit Animated WebP + `
          : '';
        setMovieNotice(
          `Built ${activeFrames[0].width}×${activeFrames[0].height} ${webpNote}60fps WebP RGBA Strip (${pkg.tweenedCount} tween frames).`
        );
      } catch (err) {
        setMovieError(err instanceof Error ? err.message : 'Failed to encode Extract Y WebP assets.');
      } finally {
        setConvertingBusy(false);
      }
    }, 10);
  };

  const handleExportWebmVideo = () => {
    const canvas = videoPreviewCanvasRef.current;
    if (!canvas || activeFrames.length === 0) return;
    if (typeof MediaRecorder === 'undefined' || typeof canvas.captureStream !== 'function') {
      setMovieError('WebM recording is not supported in this browser; download Animated WebP or the WebP Strip instead.');
      return;
    }
    soundEngine.playClick();
    setRecordingWebmBusy(true);
    setPreviewRenderMode('video');
    setGifPlaying(true);

    try {
      const stream = canvas.captureStream(60);
      const mimeType = MediaRecorder.isTypeSupported('video/webm;codecs=vp9')
        ? 'video/webm;codecs=vp9'
        : 'video/webm';
      const recorder = new MediaRecorder(stream, { mimeType, videoBitsPerSecond: 4_500_000 });
      const chunks: BlobPart[] = [];
      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) chunks.push(ev.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: mimeType });
        const url = URL.createObjectURL(blob);
        setConvertedWebmUrl((prev) => {
          if (prev) URL.revokeObjectURL(prev);
          return url;
        });
        setRecordingWebmBusy(false);
        soundEngine.playCardOverlay();
        setMovieNotice(`Recorded crisp 60fps HD WebM Video (${Math.round(blob.size / 1024)} KB).`);
      };
      const loopMs = Math.max(
        600,
        Math.round((activeFrames.length * 245) / Math.max(0.25, gifSpeed))
      );
      recorder.start();
      window.setTimeout(() => {
        if (recorder.state !== 'inactive') recorder.stop();
      }, loopMs * 2 + 120);
    } catch {
      setRecordingWebmBusy(false);
      setMovieError('Could not capture WebM video stream in this browser.');
    }
  };

  // ---------------- Part B: Per-Card Strike & Summon Timing / Smoothness ----------------
  const malakorV1Card = useMemo(
    () =>
      cards.find((c) => c.id === 'card-malakor-lvl1' || c.artKey === 'malakor-lvl1') ?? null,
    [cards]
  );
  const terrabaneV1Card = useMemo(
    () =>
      cards.find((c) => c.id === 'card-terrabane-lvl1' || c.artKey === 'terrabane-lvl1') ?? null,
    [cards]
  );

  // Movie tab remembers its last active card/channel (updated seamlessly via ACTION -> MOVIE handoff).
  const [selectedCardId, setSelectedCardId] = useState<string>(() => {
    try {
      const saved = localStorage.getItem('abyssal_movie_last_card_v1');
      if (saved && cards.some((c) => c.id === saved)) return saved;
    } catch {}
    return (
      cards.find((c) => c.id === 'card-malakor-lvl1' || c.artKey === 'malakor-lvl1')?.id ??
      cards.find((c) => c.id.startsWith('card-terrabane-'))?.id ??
      cards[0]?.id ??
      ''
    );
  });
  const selectedCard = useMemo(
    () => cards.find((c) => c.id === selectedCardId) ?? cards[0] ?? null,
    [cards, selectedCardId]
  );
  useEffect(() => {
    if (!selectedCard?.id) return;
    try {
      localStorage.setItem('abyssal_movie_last_card_v1', selectedCard.id);
    } catch {}
  }, [selectedCard?.id]);

  // Synchronize Panel 2 and Panel 3 via unified speed, smoothness & target role
  const cardTuneRole = installRole;
  const setCardTuneRole = setInstallRole;
  const cardSpeed = gifSpeed;
  const setCardSpeed = setGifSpeed;
  const cardSmoothness = gifSmoothness;
  const setCardSmoothness = setGifSmoothness;

  const [cardSeqId, setCardSeqId] = useState<CardAttackSequenceId>('none');
  const [cardSummonSeqId, setCardSummonSeqId] = useState<CardSummonSequenceId>('none');
  const [cardAbilitySeqId, setCardAbilitySeqId] = useState<CardAbilitySequenceId>('none');
  const [cardStagePlaying, setCardStagePlaying] = useState<boolean>(true);
  const [cardStageLoop, setCardStageLoop] = useState<boolean>(true);
  const [cardReplayKey, setCardReplayKey] = useState<number>(1);
  const [cardBgMode, setCardBgMode] = useState<'arena' | 'checker'>('arena');
  const [cardSaveNotice, setCardSaveNotice] = useState<string | null>(null);
  const [presetNameDraft, setPresetNameDraft] = useState<string>('');
  const lastHandledHandoffIdRef = useRef<number | null>(null);
  const hasInitializedFromCardRef = useRef<boolean>(false);

  const terrabaneV2Card = useMemo(
    () =>
      cards.find((c) => c.id === 'card-terrabane-lvl2' || c.artKey === 'terrabane-lvl2') ?? null,
    [cards]
  );

  const applyPresetSeedToAllPanels = (
    targetCard: CardData,
    seed: MovieEditorPresetSeed,
    overrides?: { speed?: number; smoothness?: number; notice?: string }
  ) => {
    sheetEditedRef.current = false;
    hasFreshBakeRef.current = false;
    setSheetModified(false);

    setSelectedCardId(targetCard.id);
    setInstallRole(seed.channel);

    const resolveAtk =
      seed.channel === 'attack'
        ? (seed.sequenceId as CardAttackSequenceId)
        : (targetCard.attackSequence ?? 'none');
    const resolveSum =
      seed.channel === 'summon'
        ? (seed.sequenceId as CardSummonSequenceId)
        : (targetCard.summonSequence ?? 'none');
    const resolveAbi =
      seed.channel === 'ability'
        ? (seed.sequenceId as CardAbilitySequenceId)
        : (targetCard.abilitySequence ?? 'none');

    setCardSeqId(resolveAtk);
    setCardSummonSeqId(resolveSum);
    setCardAbilitySeqId(resolveAbi);

    const nextSpeed = clampAttackSpeed(overrides?.speed ?? seed.speed);
    const nextSmooth = clampAttackSmoothness(overrides?.smoothness ?? seed.smoothness);
    setGifSpeed(nextSpeed);
    setGifSmoothness(nextSmooth);

    setCustomReplacesCard(seed.replacesCard);
    setCustomBoxWidthPct(seed.boxWidthPct);
    setCustomBoxHeightPct(seed.boxHeightPct);
    setCustomCenterLeftPct(seed.centerLeftPct);
    setCustomCenterTopPct(seed.centerTopPct);

    const sp = seed.slicerParams;
    setCols(sp.cols);
    setRows(sp.rows);
    setMaxFrameDim(sp.maxFrameDim ?? 448);
    setSheetTopPct(sp.sheetTopPct ?? 0);
    setSheetBottomPct(sp.sheetBottomPct ?? 0);
    setSheetLeftPct(sp.sheetLeftPct ?? 0);
    setSheetRightPct(sp.sheetRightPct ?? 0);
    setTopTrimPct(sp.topTrimPct ?? 0);
    setBottomTrimPct(sp.bottomTrimPct ?? 0);
    setLeftTrimPct(sp.leftTrimPct ?? sp.sideTrimPct ?? 0);
    setRightTrimPct(sp.rightTrimPct ?? sp.sideTrimPct ?? 0);
    setAutoCropBounds(Boolean(sp.autoCropBounds));
    setCutout({ ...sp.cutout });

    setConvertedWebpUrl(seed.gifUrl);
    setConvertedStripUrl(seed.stripUrl);
    setConvertedFrameCount(seed.frameCount);
    setConvertedWebmUrl(null);
    setConvertedWebpByteSize(0);
    setPreviewRenderMode(seed.sheetUrl ? 'video' : seed.gifUrl ? 'webp' : 'video');

    if (seed.sheetUrl) {
      setSheetName(`${targetCard.name} · ${seed.sequenceLabel}`);
      setSheetSrc(seed.sheetUrl);
    } else {
      setSheetName(`${targetCard.name} · ${seed.sequenceLabel}`);
      setSheetSrc('');
      loadedImgRef.current = null;
      setSlicedFrames([]);
      setEnabledIndices([]);
    }

    if (overrides?.notice) {
      setMovieNotice(overrides.notice);
    }
    setCardStagePlaying(true);
    setCardReplayKey((k) => k + 1);
    setCardSaveNotice(null);
  };

  // Workstation Handoff: when ACTION sends an animation to MOVIE, spread all settings into all 3 panels
  useEffect(() => {
    if (!handoff || lastHandledHandoffIdRef.current === handoff.requestId) return;
    const targetCard = cards.find((c) => c.id === handoff.cardId);
    if (!targetCard) return;
    lastHandledHandoffIdRef.current = handoff.requestId;
    hasInitializedFromCardRef.current = true;

    const seed = resolveMovieEditorPresetForSequence(
      targetCard,
      handoff.channel,
      handoff.sequenceId
    );
    const notice = seed.sheetUrl
      ? `Loaded ${targetCard.name} (${handoff.channel.toUpperCase()} · ${seed.sequenceLabel}) across all 3 Movie panels.`
      : seed.isCompositeVfxOnly
        ? `Loaded ${targetCard.name} (${seed.sequenceLabel}). Tune Speed/Smoothness/Framing or upload a sheet to build a new WebP.`
        : `Loaded ${targetCard.name} (${handoff.channel.toUpperCase()}) in Movie Workstation.`;

    applyPresetSeedToAllPanels(targetCard, seed, {
      speed: handoff.speed,
      smoothness: handoff.smoothness,
      notice,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [handoff, cards]);

  // Direct visit to Movie tab without handoff: seed all 3 panels from the remembered card
  useEffect(() => {
    if (handoff || hasInitializedFromCardRef.current || !selectedCard) return;
    hasInitializedFromCardRef.current = true;
    const initialRole =
      selectedCard.abilitySequence && selectedCard.abilitySequence !== 'none'
        ? 'ability'
        : selectedCard.summonSequence && selectedCard.summonSequence !== 'none'
          ? 'summon'
          : selectedCard.attackSequence && selectedCard.attackSequence !== 'none'
            ? 'attack'
            : 'summon';
    const seed = resolveMovieEditorPresetForSequence(selectedCard, initialRole);
    applyPresetSeedToAllPanels(selectedCard, seed);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [handoff, selectedCard]);

  const activeMalakorExampleId = useMemo(() => {
    if (!malakorV1Card) return null;
    const seqId = malakorV1Card.attackSequence ?? 'none';
    if (seqId === 'malakor-caldera-strike') {
      return 'malakor-twin-maul';
    }
    if (seqId === 'custom-movie-gif') {
      const matched = MALAKOR_ATTACK_EXAMPLES.find(
        (ex) =>
          malakorV1Card.customAttackGifUrl === ex.gifUrl ||
          malakorV1Card.customAttackStripUrl === ex.rgbaStripUrl
      );
      return matched?.id ?? null;
    }
    return null;
  }, [malakorV1Card]);

  const handleApplyMalakorExample = (example: MalakorAttackExamplePreset) => {
    const targetCard = malakorV1Card ?? selectedCard;
    if (!targetCard) return;
    soundEngine.playCardOverlay();

    const useBuiltInTwinMaul = example.exampleNumber === 1;
    const nextSeq: CardAttackSequenceId = useBuiltInTwinMaul
      ? 'malakor-caldera-strike'
      : 'custom-movie-gif';

    const updated: CardData = {
      ...targetCard,
      attackSequence: nextSeq,
      attackSpeed: clampAttackSpeed(example.recommendedSpeed),
      attackSmoothness: clampAttackSmoothness(example.recommendedSmoothness),
      customAttackGifUrl: useBuiltInTwinMaul ? undefined : example.gifUrl,
      customAttackStripUrl: useBuiltInTwinMaul ? undefined : example.rgbaStripUrl,
      customAttackFrameCount: useBuiltInTwinMaul ? undefined : 6,
      customAttackReplacesCard: useBuiltInTwinMaul ? undefined : true,
      customAttackBoxWidthPct: useBuiltInTwinMaul ? undefined : example.boxWidthPct,
      customAttackBoxHeightPct: useBuiltInTwinMaul ? undefined : example.boxHeightPct,
      customAttackCenterLeftPct: useBuiltInTwinMaul ? undefined : example.centerLeftPct,
      customAttackCenterTopPct: useBuiltInTwinMaul ? undefined : example.centerTopPct,
    };

    onUpdateCard?.(updated);
    upsertAutoSavedCharacterPreset(updated);
    onPresetsChanged?.();
    setSelectedCardId(targetCard.id);
    setCardTuneRole('attack');
    setCardSeqId(nextSeq);
    setCardSpeed(updated.attackSpeed ?? 1.0);
    setCardSmoothness(updated.attackSmoothness ?? 75);
    setCustomReplacesCard(true);
    setCustomBoxWidthPct(example.boxWidthPct);
    setCustomBoxHeightPct(example.boxHeightPct);
    setCustomCenterLeftPct(example.centerLeftPct);
    setCustomCenterTopPct(example.centerTopPct);
    setCardStagePlaying(true);
    setCardReplayKey((k) => k + 1);
    setCardSaveNotice(
      `Applied Malakor Strike #${example.exampleNumber} ("${example.title}") to ${targetCard.name}!`
    );
    setMovieNotice(
      `Set Strike #${example.exampleNumber} (${example.title}) onto ${targetCard.name}.`
    );
  };

  const handleEquipSummonPreset = (preset: ExtractYSummonExamplePreset) => {
    const targetCard =
      preset.characterKey === 'malakor'
        ? malakorV1Card ?? selectedCard
        : terrabaneV1Card ?? selectedCard;
    if (!targetCard) return;
    soundEngine.playCardOverlay();
    const updated: CardData = {
      ...targetCard,
      summonSequence: preset.id,
      summonSpeed: clampAttackSpeed(preset.recommendedSpeed),
      summonSmoothness: clampAttackSmoothness(preset.recommendedSmoothness),
      customSummonGifUrl: undefined,
      customSummonStripUrl: undefined,
      customSummonFrameCount: undefined,
      customSummonReplacesCard: undefined,
      customSummonBoxWidthPct: undefined,
      customSummonBoxHeightPct: undefined,
      customSummonCenterLeftPct: undefined,
      customSummonCenterTopPct: undefined,
    };
    onUpdateCard?.(updated);
    upsertAutoSavedCharacterPreset(updated);
    onPresetsChanged?.();
    setSelectedCardId(targetCard.id);
    setCardTuneRole('summon');
    setCardSummonSeqId(preset.id);
    setCardSpeed(updated.summonSpeed ?? 1.0);
    setCardSmoothness(updated.summonSmoothness ?? DEFAULT_CARD_SUMMON_SMOOTHNESS);
    setCardStagePlaying(true);
    setCardReplayKey((k) => k + 1);
    setCardSaveNotice(`Equipped HD Summon "${preset.title}" onto ${targetCard.name}!`);
    setMovieNotice(`Equipped "${preset.title}" onto ${targetCard.name}'s battlefield summoning!`);
  };

  const handleEquipAbilityPreset = (preset: ExtractYAbilityExamplePreset) => {
    const targetCard = terrabaneV1Card ?? selectedCard;
    if (!targetCard) return;
    soundEngine.playCardOverlay();
    const updated: CardData = {
      ...targetCard,
      abilitySequence: preset.id,
      abilitySpeed: clampAttackSpeed(preset.recommendedSpeed),
      abilitySmoothness: clampAttackSmoothness(preset.recommendedSmoothness),
      customAbilityGifUrl: undefined,
      customAbilityStripUrl: undefined,
      customAbilityFrameCount: undefined,
      customAbilityReplacesCard: undefined,
      customAbilityBoxWidthPct: undefined,
      customAbilityBoxHeightPct: undefined,
      customAbilityCenterLeftPct: undefined,
      customAbilityCenterTopPct: undefined,
    };
    onUpdateCard?.(updated);
    upsertAutoSavedCharacterPreset(updated);
    onPresetsChanged?.();
    setSelectedCardId(targetCard.id);
    setCardTuneRole('ability');
    setCardAbilitySeqId(preset.id);
    setCardSpeed(updated.abilitySpeed ?? 1.0);
    setCardSmoothness(updated.abilitySmoothness ?? DEFAULT_CARD_ABILITY_SMOOTHNESS);
    setCardStagePlaying(true);
    setCardReplayKey((k) => k + 1);
    setCardSaveNotice(`Equipped HD Ability "${preset.title}" onto ${targetCard.name}!`);
    setMovieNotice(`Equipped "${preset.title}" onto ${targetCard.name}'s Ability slot!`);
  };

  const effectiveAttackSeqId: CardAttackSequenceId = useMemo(() => {
    if (
      cardTuneRole === 'attack' &&
      (sheetModified ||
        hasFreshBakeRef.current ||
        (cardSeqId === 'none' && Boolean(convertedStripUrl || convertedWebpUrl || liveCroppedStripUrl)))
    ) {
      return 'custom-movie-gif';
    }
    return cardSeqId;
  }, [cardTuneRole, sheetModified, cardSeqId, convertedStripUrl, convertedWebpUrl, liveCroppedStripUrl]);

  const effectiveSummonSeqId: CardSummonSequenceId = useMemo(() => {
    if (
      cardTuneRole === 'summon' &&
      (sheetModified ||
        hasFreshBakeRef.current ||
        (cardSummonSeqId === 'none' &&
          Boolean(convertedStripUrl || convertedWebpUrl || liveCroppedStripUrl)))
    ) {
      return 'custom-movie-summon';
    }
    return cardSummonSeqId;
  }, [
    cardTuneRole,
    sheetModified,
    cardSummonSeqId,
    convertedStripUrl,
    convertedWebpUrl,
    liveCroppedStripUrl,
  ]);

  const effectiveAbilitySeqId: CardAbilitySequenceId = useMemo(() => {
    if (
      cardTuneRole === 'ability' &&
      (sheetModified ||
        hasFreshBakeRef.current ||
        (cardAbilitySeqId === 'none' &&
          Boolean(convertedStripUrl || convertedWebpUrl || liveCroppedStripUrl)))
    ) {
      return 'custom-movie-ability';
    }
    return cardAbilitySeqId;
  }, [
    cardTuneRole,
    sheetModified,
    cardAbilitySeqId,
    convertedStripUrl,
    convertedWebpUrl,
    liveCroppedStripUrl,
  ]);

  const activeSequenceLabel = useMemo(() => {
    if (cardTuneRole === 'summon') {
      return sheetModified
        ? `${cardSummonSequenceSpec(effectiveSummonSeqId).label} (Edited)`
        : cardSummonSequenceSpec(effectiveSummonSeqId).label;
    }
    if (cardTuneRole === 'ability') {
      return sheetModified
        ? `${cardAbilitySequenceSpec(effectiveAbilitySeqId).label} (Edited)`
        : cardAbilitySequenceSpec(effectiveAbilitySeqId).label;
    }
    return sheetModified
      ? `${cardAttackSequenceSpec(effectiveAttackSeqId).label} (Edited)`
      : cardAttackSequenceSpec(effectiveAttackSeqId).label;
  }, [
    cardTuneRole,
    sheetModified,
    effectiveSummonSeqId,
    effectiveAbilitySeqId,
    effectiveAttackSeqId,
  ]);

  const previewCardModel: CardData | null = useMemo(() => {
    if (!selectedCard) return null;
    const liveStrip = convertedStripUrl || liveCroppedStripUrl;
    const liveFrameCnt =
      liveStrip && activeFrames.length > 0
        ? activeFrames.length
        : convertedFrameCount || undefined;
    const hasCustomEditedOrBaked = Boolean(
      sheetModified || hasFreshBakeRef.current || liveCroppedStripUrl
    );

    return {
      ...selectedCard,
      attackSequence: effectiveAttackSeqId,
      attackSpeed: cardTuneRole === 'attack' ? cardSpeed : selectedCard.attackSpeed,
      attackSmoothness: cardTuneRole === 'attack' ? cardSmoothness : selectedCard.attackSmoothness,
      summonSequence: effectiveSummonSeqId,
      summonSpeed: cardTuneRole === 'summon' ? cardSpeed : selectedCard.summonSpeed,
      summonSmoothness: cardTuneRole === 'summon' ? cardSmoothness : selectedCard.summonSmoothness,
      abilitySequence: effectiveAbilitySeqId,
      abilitySpeed: cardTuneRole === 'ability' ? cardSpeed : selectedCard.abilitySpeed,
      abilitySmoothness: cardTuneRole === 'ability' ? cardSmoothness : selectedCard.abilitySmoothness,

      customAttackGifUrl:
        cardTuneRole === 'attack'
          ? hasCustomEditedOrBaked || effectiveAttackSeqId === 'custom-movie-gif'
            ? convertedWebpUrl ?? (sheetModified ? undefined : selectedCard.customAttackGifUrl)
            : selectedCard.customAttackGifUrl
          : selectedCard.customAttackGifUrl,
      customAttackStripUrl:
        cardTuneRole === 'attack'
          ? hasCustomEditedOrBaked || effectiveAttackSeqId === 'custom-movie-gif'
            ? liveStrip ?? (sheetModified ? undefined : selectedCard.customAttackStripUrl)
            : selectedCard.customAttackStripUrl
          : selectedCard.customAttackStripUrl,
      customAttackFrameCount:
        cardTuneRole === 'attack'
          ? hasCustomEditedOrBaked || effectiveAttackSeqId === 'custom-movie-gif'
            ? liveFrameCnt ?? selectedCard.customAttackFrameCount
            : selectedCard.customAttackFrameCount
          : selectedCard.customAttackFrameCount,
      customAttackReplacesCard:
        cardTuneRole === 'attack' ? customReplacesCard : selectedCard.customAttackReplacesCard,
      customAttackBoxWidthPct:
        cardTuneRole === 'attack' ? customBoxWidthPct : selectedCard.customAttackBoxWidthPct,
      customAttackBoxHeightPct:
        cardTuneRole === 'attack' ? customBoxHeightPct : selectedCard.customAttackBoxHeightPct,
      customAttackCenterLeftPct:
        cardTuneRole === 'attack' ? customCenterLeftPct : selectedCard.customAttackCenterLeftPct,
      customAttackCenterTopPct:
        cardTuneRole === 'attack' ? customCenterTopPct : selectedCard.customAttackCenterTopPct,

      customSummonGifUrl:
        cardTuneRole === 'summon'
          ? hasCustomEditedOrBaked || effectiveSummonSeqId === 'custom-movie-summon'
            ? convertedWebpUrl ?? (sheetModified ? undefined : selectedCard.customSummonGifUrl)
            : selectedCard.customSummonGifUrl
          : selectedCard.customSummonGifUrl,
      customSummonStripUrl:
        cardTuneRole === 'summon'
          ? hasCustomEditedOrBaked || effectiveSummonSeqId === 'custom-movie-summon'
            ? liveStrip ?? (sheetModified ? undefined : selectedCard.customSummonStripUrl)
            : selectedCard.customSummonStripUrl
          : selectedCard.customSummonStripUrl,
      customSummonFrameCount:
        cardTuneRole === 'summon'
          ? hasCustomEditedOrBaked || effectiveSummonSeqId === 'custom-movie-summon'
            ? liveFrameCnt ?? selectedCard.customSummonFrameCount
            : selectedCard.customSummonFrameCount
          : selectedCard.customSummonFrameCount,
      customSummonReplacesCard:
        cardTuneRole === 'summon' ? customReplacesCard : selectedCard.customSummonReplacesCard,
      customSummonBoxWidthPct:
        cardTuneRole === 'summon' ? customBoxWidthPct : selectedCard.customSummonBoxWidthPct,
      customSummonBoxHeightPct:
        cardTuneRole === 'summon' ? customBoxHeightPct : selectedCard.customSummonBoxHeightPct,
      customSummonCenterLeftPct:
        cardTuneRole === 'summon' ? customCenterLeftPct : selectedCard.customSummonCenterLeftPct,
      customSummonCenterTopPct:
        cardTuneRole === 'summon' ? customCenterTopPct : selectedCard.customSummonCenterTopPct,

      customAbilityGifUrl:
        cardTuneRole === 'ability'
          ? hasCustomEditedOrBaked || effectiveAbilitySeqId === 'custom-movie-ability'
            ? convertedWebpUrl ?? (sheetModified ? undefined : selectedCard.customAbilityGifUrl)
            : selectedCard.customAbilityGifUrl
          : selectedCard.customAbilityGifUrl,
      customAbilityStripUrl:
        cardTuneRole === 'ability'
          ? hasCustomEditedOrBaked || effectiveAbilitySeqId === 'custom-movie-ability'
            ? liveStrip ?? (sheetModified ? undefined : selectedCard.customAbilityStripUrl)
            : selectedCard.customAbilityStripUrl
          : selectedCard.customAbilityStripUrl,
      customAbilityFrameCount:
        cardTuneRole === 'ability'
          ? hasCustomEditedOrBaked || effectiveAbilitySeqId === 'custom-movie-ability'
            ? liveFrameCnt ?? selectedCard.customAbilityFrameCount
            : selectedCard.customAbilityFrameCount
          : selectedCard.customAbilityFrameCount,
      customAbilityReplacesCard:
        cardTuneRole === 'ability' ? customReplacesCard : selectedCard.customAbilityReplacesCard,
      customAbilityBoxWidthPct:
        cardTuneRole === 'ability' ? customBoxWidthPct : selectedCard.customAbilityBoxWidthPct,
      customAbilityBoxHeightPct:
        cardTuneRole === 'ability' ? customBoxHeightPct : selectedCard.customAbilityBoxHeightPct,
      customAbilityCenterLeftPct:
        cardTuneRole === 'ability' ? customCenterLeftPct : selectedCard.customAbilityCenterLeftPct,
      customAbilityCenterTopPct:
        cardTuneRole === 'ability' ? customCenterTopPct : selectedCard.customAbilityCenterTopPct,
    };
  }, [
    selectedCard,
    cardTuneRole,
    effectiveAttackSeqId,
    effectiveSummonSeqId,
    effectiveAbilitySeqId,
    cardSpeed,
    cardSmoothness,
    convertedWebpUrl,
    convertedStripUrl,
    liveCroppedStripUrl,
    convertedFrameCount,
    activeFrames.length,
    sheetModified,
    customReplacesCard,
    customBoxWidthPct,
    customBoxHeightPct,
    customCenterLeftPct,
    customCenterTopPct,
  ]);

  const attackPlaybackSpec = useMemo(
    () => resolveCardAttackPlayback(previewCardModel),
    [previewCardModel]
  );
  const summonPlaybackSpec = useMemo(
    () => resolveCardSummonPlayback(previewCardModel),
    [previewCardModel]
  );
  const abilityPlaybackSpec = useMemo(
    () => resolveCardAbilityPlayback(previewCardModel),
    [previewCardModel]
  );
  const activeDurationMs =
    cardTuneRole === 'summon'
      ? summonPlaybackSpec.durationMs
      : cardTuneRole === 'ability'
        ? abilityPlaybackSpec.durationMs
        : attackPlaybackSpec.durationMs;

  const commitCardChanges = (options?: {
    forceCustomMovie?: boolean;
    saveNamedPreset?: boolean;
    returnToAction?: boolean;
  }) => {
    if (!selectedCard) return;
    soundEngine.playCardOverlay();
    const nextSpeed = clampAttackSpeed(cardSpeed);
    const nextSmooth = clampAttackSmoothness(cardSmoothness);

    let finalWebpUrl = convertedWebpUrl;
    let finalStripUrl = convertedStripUrl;
    let finalFrameCount = convertedFrameCount || activeFrames.length;
    const needsAutoBake =
      Boolean(options?.forceCustomMovie || sheetEditedRef.current || activeSeqIsNone()) &&
      activeFrames.length > 0 &&
      !hasFreshBakeRef.current;

    function activeSeqIsNone(): boolean {
      if (cardTuneRole === 'summon') return cardSummonSeqId === 'none';
      if (cardTuneRole === 'ability') return cardAbilitySeqId === 'none';
      return cardSeqId === 'none';
    }

    if (needsAutoBake) {
      try {
        const frameDurationMs = Math.max(40, Math.round(245 / Math.max(0.25, nextSpeed)));
        const pkg = encodeExtractYWebpPackage({
          frames: activeFrames,
          frameDurationMs,
          smoothness: nextSmooth,
          quality: 0.92,
          loop: true,
        });
        if (pkg) {
          finalWebpUrl = pkg.animatedWebpUrl;
          finalStripUrl = pkg.webpStripUrl;
          finalFrameCount = pkg.frameCount;
          hasFreshBakeRef.current = true;
          sheetEditedRef.current = false;
          setSheetModified(false);
          setConvertedWebpUrl(pkg.animatedWebpUrl);
          setConvertedStripUrl(pkg.webpStripUrl);
          setConvertedFrameCount(pkg.frameCount);
          setConvertedWebpByteSize(pkg.animatedWebpBytes?.byteLength ?? 0);
        }
      } catch {
        if (liveCroppedStripUrl) {
          finalStripUrl = liveCroppedStripUrl;
          finalFrameCount = activeFrames.length;
        }
      }
    }

    const useCustomMovieAssets = Boolean(
      options?.forceCustomMovie ||
        hasFreshBakeRef.current ||
        (cardTuneRole === 'summon'
          ? effectiveSummonSeqId === 'custom-movie-summon'
          : cardTuneRole === 'ability'
            ? effectiveAbilitySeqId === 'custom-movie-ability'
            : effectiveAttackSeqId === 'custom-movie-gif')
    );

    const updated: CardData =
      cardTuneRole === 'summon'
        ? {
            ...selectedCard,
            summonSequence: useCustomMovieAssets ? 'custom-movie-summon' : effectiveSummonSeqId,
            summonSpeed: nextSpeed,
            summonSmoothness: nextSmooth,
            customSummonReplacesCard: customReplacesCard,
            customSummonBoxWidthPct: customBoxWidthPct,
            customSummonBoxHeightPct: customBoxHeightPct,
            customSummonCenterLeftPct: customCenterLeftPct,
            customSummonCenterTopPct: customCenterTopPct,
            ...(useCustomMovieAssets && (finalWebpUrl || finalStripUrl)
              ? {
                  customSummonGifUrl: finalWebpUrl ?? undefined,
                  customSummonStripUrl: finalStripUrl ?? undefined,
                  customSummonFrameCount: finalFrameCount,
                }
              : {}),
          }
        : cardTuneRole === 'ability'
          ? {
              ...selectedCard,
              abilitySequence: useCustomMovieAssets ? 'custom-movie-ability' : effectiveAbilitySeqId,
              abilitySpeed: nextSpeed,
              abilitySmoothness: nextSmooth,
              customAbilityReplacesCard: customReplacesCard,
              customAbilityBoxWidthPct: customBoxWidthPct,
              customAbilityBoxHeightPct: customBoxHeightPct,
              customAbilityCenterLeftPct: customCenterLeftPct,
              customAbilityCenterTopPct: customCenterTopPct,
              ...(useCustomMovieAssets && (finalWebpUrl || finalStripUrl)
                ? {
                    customAbilityGifUrl: finalWebpUrl ?? undefined,
                    customAbilityStripUrl: finalStripUrl ?? undefined,
                    customAbilityFrameCount: finalFrameCount,
                  }
                : {}),
            }
          : {
              ...selectedCard,
              attackSequence: useCustomMovieAssets ? 'custom-movie-gif' : effectiveAttackSeqId,
              attackSpeed: nextSpeed,
              attackSmoothness: nextSmooth,
              customAttackReplacesCard: customReplacesCard,
              customAttackBoxWidthPct: customBoxWidthPct,
              customAttackBoxHeightPct: customBoxHeightPct,
              customAttackCenterLeftPct: customCenterLeftPct,
              customAttackCenterTopPct: customCenterTopPct,
              ...(useCustomMovieAssets && (finalWebpUrl || finalStripUrl)
                ? {
                    customAttackGifUrl: finalWebpUrl ?? undefined,
                    customAttackStripUrl: finalStripUrl ?? undefined,
                    customAttackFrameCount: finalFrameCount,
                  }
                : {}),
            };

    if (useCustomMovieAssets) {
      if (cardTuneRole === 'summon') setCardSummonSeqId('custom-movie-summon');
      else if (cardTuneRole === 'ability') setCardAbilitySeqId('custom-movie-ability');
      else setCardSeqId('custom-movie-gif');
    }

    onUpdateCard?.(updated);
    upsertAutoSavedCharacterPreset(updated);

    if (options?.saveNamedPreset) {
      const presetTitle =
        presetNameDraft.trim() ||
        `${selectedCard.name} · ${
          cardTuneRole === 'summon' ? 'Summon' : cardTuneRole === 'ability' ? 'Ability' : 'Strike'
        } Preset`;
      saveNamedCharacterAbilityPreset(presetTitle, updated);
      setPresetNameDraft('');
      setCardSaveNotice(`Saved Hero Preset "${presetTitle}" onto ${selectedCard.name}!`);
      setMovieNotice(`Saved Hero Preset "${presetTitle}" to ${selectedCard.name} & Action tab.`);
    } else {
      const roleLabel =
        cardTuneRole === 'summon' ? 'Summon' : cardTuneRole === 'ability' ? 'Ability' : 'Strike';
      setCardSaveNotice(
        `Saved ${roleLabel} (${nextSpeed.toFixed(2)}x · ${nextSmooth}% video smooth) to ${selectedCard.name}.`
      );
      setMovieNotice(`Saved ${roleLabel} adjustments onto ${selectedCard.name}.`);
    }

    onPresetsChanged?.();
    setCardStagePlaying(true);
    setCardReplayKey((k) => k + 1);

    if (options?.returnToAction) {
      onBackToAction?.();
    }
  };

  const handleInstallBuiltAssetsOnSelectedCard = () => {
    if (!selectedCard || (!convertedWebpUrl && !convertedStripUrl && !liveCroppedStripUrl)) return;
    commitCardChanges({ forceCustomMovie: true });
  };

  const handleSaveCardAnimationSettings = () => {
    commitCardChanges({ saveNamedPreset: false });
  };

  const handleResetSelectedCardDefaults = () => {
    if (!selectedCard) return;
    soundEngine.playCardOverlay();
    const isMalakor =
      selectedCard.id === 'card-malakor-lvl1' || selectedCard.artKey === 'malakor-lvl1';
    const isTerrabane =
      selectedCard.id.startsWith('card-terrabane-') || selectedCard.artKey?.startsWith('terrabane-');
    if (isMalakor) {
      const restored = buildMalakorDefaultExtractYCard(selectedCard);
      onUpdateCard?.(restored);
      setCardSaveNotice('Restored Malakor LVL 1 default Strike & HD Summon settings!');
    } else if (isTerrabane) {
      const restored = buildTerrabaneDefaultExtractYCard(selectedCard);
      onUpdateCard?.(restored);
      setCardSaveNotice(`Restored ${selectedCard.name} default Strike & HD Summon settings!`);
    } else {
      setCardSpeed(DEFAULT_CARD_ATTACK_SPEED);
      setCardSmoothness(
        cardTuneRole === 'summon' ? DEFAULT_CARD_SUMMON_SMOOTHNESS : DEFAULT_CARD_ATTACK_SMOOTHNESS
      );
    }
  };

  const triggerCardTest = () => {
    soundEngine.playClick();
    setCardStagePlaying(true);
    setCardReplayKey((k) => k + 1);
    if (!cardStageLoop) {
      window.setTimeout(() => {
        setCardStagePlaying(false);
      }, activeDurationMs);
    }
  };

  const arenaBg = cachedArtMap['bg-arena'] || BUNDLED_ART_URLS.arenaBg;

  return (
    <div className="space-y-5" data-testid="library-movie-studio">
      {/* Section Header + Action <-> Movie Workstation Bar */}
      <div className="fantasy-panel rounded-xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <Video className="w-6 h-6 text-amber-300 shrink-0" />
          <div className="min-w-0">
            <h2 className="font-display text-lg sm:text-xl font-bold tracking-wider text-[#f5d28c]">
              MOVIE STUDIO · EXTRACT Y FIX WORKSTATION
            </h2>
            <p className="text-xs sm:text-sm text-[#c8b99f]">
              Choose cards &amp; abilities in <strong>ACTION</strong>, then fix sprite cutouts, framing, speed, and smoothness here.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2.5 flex-wrap">
          {movieNotice && (
            <div className="text-xs text-emerald-300 font-semibold flex items-center gap-1.5">
              <Check className="w-4 h-4 shrink-0" />
              <span>{movieNotice}</span>
            </div>
          )}
          {onBackToAction && (
            <button
              type="button"
              data-testid="movie-back-to-action-btn"
              onClick={() => {
                soundEngine.playClick();
                onBackToAction();
              }}
              className="btn-bronze-stone px-3 py-1.5 rounded-lg font-display text-[10.5px] font-bold tracking-wider inline-flex items-center gap-1.5 text-amber-200 border border-amber-400/50 hover:border-amber-300 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              BACK TO ACTION
            </button>
          )}
        </div>
      </div>

      {/* Laptop quick nav: jump straight to a builder step (examples are collapsed below) */}
      <nav
        aria-label="Movie Studio builder steps"
        className="sticky top-2 z-30 fantasy-panel rounded-xl px-3 py-2 border border-[#7c5d36] flex flex-wrap items-center gap-1.5"
      >
        <span className="font-display text-[10px] font-bold tracking-widest text-amber-200 mr-1">
          WEBP BUILDER:
        </span>
        {(
          [
            ['#movie-slicer', '1 · SLICE SHEET'],
            ['#movie-preview', '2 · PREVIEW & EXPORT'],
            ['#movie-install', '3 · INSTALL ON CARD'],
          ] as const
        ).map(([href, label]) => (
          <a
            key={href}
            href={href}
            className="px-2.5 py-1 rounded-md border border-[#5a4630] bg-[#1a1510] font-display text-[10px] font-bold tracking-wider text-[#e8dcc2] hover:border-amber-400"
          >
            {label}
          </a>
        ))}
        <button
          type="button"
          aria-expanded={showExamples}
          onClick={() => {
            soundEngine.playClick();
            setShowExamples((v) => !v);
          }}
          className="ml-auto px-2.5 py-1 rounded-md border border-[#5a4630] bg-[#1a1510] font-display text-[10px] font-bold tracking-wider text-[#e8dcc2] hover:border-amber-400 cursor-pointer"
        >
          {showExamples ? 'HIDE EXAMPLES' : 'BUILT-IN EXAMPLES'}
        </button>
        <span className="w-full text-[10px] text-[#a9987e]">
          Best on a laptop/computer screen. Workflow: slice a sheet (or pick a preset) → play &
          export WebP → install on the chosen card. Examples are reference only.
        </span>
      </nav>

      {movieError && (
        <div className="rounded-lg border border-rose-500/50 bg-rose-950/50 px-4 py-2 text-xs text-rose-200">
          {movieError}
        </div>
      )}

      {/* ============ EXTRACT Y SHOWCASE (collapsed by default on laptop: builder first) ============ */}
      {showExamples && (
      <section
        data-testid="malakor-examples-showcase"
        className="fantasy-panel rounded-xl p-4 sm:p-5 border border-amber-500/40 space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#443523] pb-3">
          <div className="flex items-center gap-2.5">
            <Flame className="w-5 h-5 text-orange-400 shrink-0" />
            <div>
              <h3 className="font-display text-sm sm:text-base font-bold tracking-wider text-[#f5cf87]">
                EXTRACT Y WEBP SHOWCASE · SUMMON, HOLLOW WEBGL2 &amp; STRIKES
              </h3>
              <p className="text-[11px] sm:text-xs text-[#c8b99f]">
                All built-in assets now run in native <strong className="text-emerald-300">24-bit Lossless WebP Strips &amp; Animated WebP</strong> alongside our <strong className="text-amber-300">Hollow-Center WebGL2 Transform</strong>—equip directly or slice custom sheets below.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setShowcaseTab('summon');
              }}
              className={`px-3 py-1.5 rounded font-display text-[11px] font-bold tracking-wider border cursor-pointer ${
                showcaseTab === 'summon'
                  ? 'border-emerald-400 bg-[#172e24] text-emerald-100'
                  : 'border-[#4a3a27] bg-[#14100d] text-[#bba88e]'
              }`}
            >
              SUMMON INTO FIELD (2 HD)
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setShowcaseTab('ability');
                setTransformDemoKey((k) => k + 1);
              }}
              className={`px-3 py-1.5 rounded font-display text-[11px] font-bold tracking-wider border cursor-pointer ${
                showcaseTab === 'ability'
                  ? 'border-sky-400 bg-[#122638] text-sky-100'
                  : 'border-[#4a3a27] bg-[#14100d] text-[#bba88e]'
              }`}
            >
              TERRABANE PREPARE &amp; TRANSFORM
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setShowcaseTab('strike');
              }}
              className={`px-3 py-1.5 rounded font-display text-[11px] font-bold tracking-wider border cursor-pointer ${
                showcaseTab === 'strike'
                  ? 'border-orange-400 bg-[#361e12] text-orange-100'
                  : 'border-[#4a3a27] bg-[#14100d] text-[#bba88e]'
              }`}
            >
              MALAKOR STRIKE (3 EXAMPLES)
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setExampleRenderMode((m) => (m === 'video' ? 'webp' : 'video'));
              }}
              className={`px-3 py-1.5 rounded font-display text-[11px] font-bold tracking-wider border cursor-pointer ${
                exampleRenderMode === 'video'
                  ? 'border-sky-400 bg-sky-950/60 text-sky-100'
                  : 'border-emerald-400 bg-emerald-950/60 text-emerald-100'
              }`}
            >
              {exampleRenderMode === 'video' ? '60FPS HD CANVAS' : 'WEBP STRIP VIEW'}
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setExampleStageBg((m) => (m === 'arena' ? 'checker' : 'arena'));
              }}
              className="btn-bronze-stone px-3 py-1.5 rounded font-display text-[11px] font-bold tracking-wider cursor-pointer whitespace-nowrap"
            >
              {exampleStageBg === 'arena' ? 'ARENA BG' : 'ALPHA GRID'}
            </button>
          </div>
        </div>

        {/* HD SUMMONING INTO THE FIELD GALLERY (MALAKOR & TERRABANE) */}
        {showcaseTab === 'summon' && (
          <div data-testid="summon-examples-showcase" className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {SUMMON_EXTRACT_Y_PRESETS.map((ex) => {
              const targetCard =
                ex.characterKey === 'malakor' ? malakorV1Card : terrabaneV1Card;
              const isEquipped =
                targetCard && resolveCardSummonSequenceId(targetCard) === ex.id;
              return (
                <div
                  key={ex.id}
                  data-testid={`summon-example-${ex.characterKey}`}
                  className={`rounded-xl border p-3.5 flex flex-col gap-3 transition-all ${
                    isEquipped
                      ? 'border-emerald-400 bg-gradient-to-b from-[#16271f] to-[#110e0b] shadow-[0_0_20px_rgba(16,185,129,0.2)]'
                      : 'border-[#5a442e] bg-[#120e0b]/90 hover:border-[#8a6a44]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="font-display text-[10px] font-bold tracking-widest text-emerald-300">
                        {ex.badge}
                      </div>
                      <h4 className="font-display text-xs sm:text-sm font-bold tracking-wider text-[#f7ebd3] mt-0.5">
                        {ex.title}
                      </h4>
                    </div>
                    {isEquipped && (
                      <span className="px-2 py-0.5 rounded bg-emerald-500/20 border border-emerald-400/60 font-display text-[9px] font-bold tracking-wider text-emerald-200 shrink-0">
                        EQUIPPED ON FIELD
                      </span>
                    )}
                  </div>

                  {/* HD 60fps Video or GIF Stage */}
                  <div
                    className="relative h-[220px] rounded-lg border border-[#4a3926] overflow-hidden flex items-center justify-center p-2"
                    style={
                      exampleStageBg === 'checker'
                        ? {
                            backgroundImage:
                              'repeating-conic-gradient(#24201b 0% 25%, #161310 0% 50%)',
                            backgroundSize: '16px 16px',
                          }
                        : undefined
                    }
                  >
                    {exampleStageBg === 'arena' && (
                      <>
                        <img
                          src={arenaBg}
                          alt=""
                          aria-hidden="true"
                          className="absolute inset-0 w-full h-full object-cover opacity-80"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/70"
                        />
                      </>
                    )}

                    {exampleRenderMode === 'video' ? (
                      <div className="relative z-10 w-[108px] h-[146px]">
                        <CardAttackSequenceOverlay
                          mode="summon"
                          sequenceId={ex.id}
                          speed={ex.recommendedSpeed}
                          smoothness={ex.recommendedSmoothness}
                          loop
                        />
                      </div>
                    ) : (
                      <img
                        src={ex.rgbaStripUrl}
                        alt={ex.title}
                        draggable={false}
                        className="relative z-10 max-h-full max-w-full object-contain select-none"
                      />
                    )}

                    <span className="absolute bottom-1.5 right-2 z-20 px-1.5 py-0.5 rounded bg-black/80 border border-[#5a442e] font-mono-nums text-[9px] text-emerald-200">
                      {exampleRenderMode === 'video' ? '60FPS HD CANVAS' : '6-STAGE RGBA STRIP'}
                    </span>
                  </div>

                  {/* 6-Frame Clean HD Strip */}
                  <div className="rounded border border-[#3e3020] bg-[#0c0907] p-1">
                    <img
                      src={ex.rgbaStripUrl}
                      alt={`${ex.title} 6-frame HD RGBA strip`}
                      draggable={false}
                      className="w-full h-10 object-contain"
                    />
                  </div>

                  <p className="text-[11px] text-[#baa78b] leading-snug flex-1">{ex.subtitle}</p>

                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => handleLoadSummonSheet(ex)}
                      className="btn-bronze-stone py-2 px-2 rounded-lg font-display text-[10px] font-bold tracking-wider flex items-center justify-center gap-1 cursor-pointer whitespace-nowrap"
                    >
                      <Scissors className="w-3 h-3 text-amber-300" />
                      LOAD IN SLICER
                    </button>
                    <button
                      type="button"
                      onClick={() => handleEquipSummonPreset(ex)}
                      className={`py-2 px-2 rounded-lg font-display text-[10px] font-bold tracking-wider flex items-center justify-center gap-1 cursor-pointer whitespace-nowrap ${
                        isEquipped ? 'btn-bronze-purple' : 'btn-bronze-gold'
                      }`}
                    >
                      <Video className="w-3 h-3 text-amber-200" />
                      {isEquipped ? 'TEST SUMMON' : 'EQUIP SUMMON'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* TERRABANE PREPARE/DRAW & DUAL-CARD EXTRACT Y TRANSFORMATION */}
        {showcaseTab === 'ability' && (
          <div data-testid="ability-transform-showcase" className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ABILITY_EXTRACT_Y_PRESETS.map((ex) => {
              const isEquipped =
                terrabaneV1Card && resolveCardAbilitySequenceId(terrabaneV1Card) === ex.id;
              return (
                <div
                  key={ex.id}
                  data-testid={`ability-example-${ex.id}`}
                  className={`rounded-xl border p-3.5 flex flex-col gap-3 transition-all ${
                    isEquipped
                      ? 'border-sky-400 bg-gradient-to-b from-[#132231] to-[#0f0e13] shadow-[0_0_20px_rgba(56,189,248,0.22)]'
                      : 'border-[#5a442e] bg-[#120e0b]/90 hover:border-[#8a6a44]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="font-display text-[10px] font-bold tracking-widest text-sky-300">
                        {ex.badge}
                      </div>
                      <h4 className="font-display text-xs sm:text-sm font-bold tracking-wider text-[#f7ebd3] mt-0.5">
                        {ex.title}
                      </h4>
                    </div>
                    {isEquipped && (
                      <span className="px-2 py-0.5 rounded bg-sky-500/20 border border-sky-400/60 font-display text-[9px] font-bold tracking-wider text-sky-200 shrink-0">
                        EQUIPPED ON TERRABANE
                      </span>
                    )}
                  </div>

                  <div
                    className="relative h-[220px] rounded-lg border border-[#4a3926] overflow-hidden flex items-center justify-center p-2"
                    style={
                      exampleStageBg === 'checker'
                        ? {
                            backgroundImage:
                              'repeating-conic-gradient(#24201b 0% 25%, #161310 0% 50%)',
                            backgroundSize: '16px 16px',
                          }
                        : undefined
                    }
                  >
                    {exampleStageBg === 'arena' && (
                      <>
                        <img
                          src={arenaBg}
                          alt=""
                          aria-hidden="true"
                          className="absolute inset-0 w-full h-full object-cover opacity-80"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/70"
                        />
                      </>
                    )}

                    {exampleRenderMode === 'video' ? (
                      <div className="relative z-10 w-[114px] h-[152px]">
                        <CardAttackSequenceOverlay
                          mode="ability"
                          sequenceId={ex.id}
                          speed={ex.recommendedSpeed}
                          smoothness={ex.recommendedSmoothness}
                          loop
                        />
                      </div>
                    ) : (
                      <img
                        src={ex.rgbaStripUrl}
                        alt={ex.title}
                        draggable={false}
                        className="relative z-10 max-h-full max-w-full object-contain select-none"
                      />
                    )}

                    <span className="absolute bottom-1.5 right-2 z-20 px-1.5 py-0.5 rounded bg-black/80 border border-[#5a442e] font-mono-nums text-[9px] text-sky-200">
                      {exampleRenderMode === 'video' ? '60FPS HD CANVAS' : '6-STAGE RGBA STRIP'}
                    </span>
                  </div>

                  <div className="rounded border border-[#3e3020] bg-[#0c0907] p-1">
                    <img
                      src={ex.rgbaStripUrl}
                      alt={`${ex.title} 6-frame HD RGBA strip`}
                      draggable={false}
                      className="w-full h-10 object-contain"
                    />
                  </div>

                  <p className="text-[11px] text-[#baa78b] leading-snug flex-1">{ex.subtitle}</p>

                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => handleLoadAbilitySheet(ex)}
                      className="btn-bronze-stone py-2 px-2 rounded-lg font-display text-[10px] font-bold tracking-wider flex items-center justify-center gap-1 cursor-pointer whitespace-nowrap"
                    >
                      <Scissors className="w-3 h-3 text-amber-300" />
                      LOAD IN SLICER
                    </button>
                    <button
                      type="button"
                      onClick={() => handleEquipAbilityPreset(ex)}
                      className={`py-2 px-2 rounded-lg font-display text-[10px] font-bold tracking-wider flex items-center justify-center gap-1 cursor-pointer whitespace-nowrap ${
                        isEquipped ? 'btn-bronze-purple' : 'btn-bronze-gold'
                      }`}
                    >
                      <Sparkles className="w-3 h-3 text-sky-200" />
                      {isEquipped ? 'REPLAY ABILITY' : 'EQUIP ABILITY'}
                    </button>
                  </div>
                </div>
              );
            })}

            {/* Single-Slot In-Place Transformation Showcase (Terrabane LVL 1 -> LVL 2) */}
            {terrabaneV1Card && terrabaneV2Card && (
              <div
                data-testid="terrabane-transform-showcase"
                className="rounded-xl border border-amber-400/60 bg-gradient-to-b from-[#1e1811] to-[#0f0c0a] p-3.5 flex flex-col gap-3 shadow-[0_0_22px_rgba(251,191,36,0.18)]"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="font-display text-[10px] font-bold tracking-widest text-amber-300">
                      WEBGL2 + CANVAS EVOLUTION · SURVIVE 2 TURNS → TURN 3
                    </div>
                    <h4 className="font-display text-xs sm:text-sm font-bold tracking-wider text-[#f7ebd3] mt-0.5">
                      In-Place WebGL2 Evolution (LVL 1 → LVL 2 +20% ATK)
                    </h4>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-amber-500/20 border border-amber-400/60 font-display text-[9px] font-bold tracking-wider text-amber-200 shrink-0">
                    WEBGL2 SHADER
                  </span>
                </div>

                <div
                  className="relative h-[220px] rounded-lg border border-[#4a3926] overflow-hidden flex items-center justify-center p-2"
                  style={
                    exampleStageBg === 'checker'
                      ? {
                          backgroundImage:
                            'repeating-conic-gradient(#24201b 0% 25%, #161310 0% 50%)',
                          backgroundSize: '16px 16px',
                        }
                      : undefined
                  }
                >
                  {exampleStageBg === 'arena' && (
                    <>
                      <img
                        src={arenaBg}
                        alt=""
                        aria-hidden="true"
                        className="absolute inset-0 w-full h-full object-cover opacity-80"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/25 to-black/75"
                      />
                    </>
                  )}
                  <div key={transformDemoKey} className="relative z-10">
                    <BattleCardTile
                      card={transformDemoPhase === 'lv1' ? terrabaneV1Card : terrabaneV2Card}
                      cachedArtMap={cachedArtMap}
                      variant="board"
                      cardScale={1.06}
                      currentHealth={
                        transformDemoPhase === 'lv1'
                          ? terrabaneV1Card.health
                          : terrabaneV2Card.health
                      }
                      maxHealth={
                        transformDemoPhase === 'lv1'
                          ? terrabaneV1Card.health
                          : terrabaneV2Card.health
                      }
                      animState={transformDemoPhase === 'evolving' ? 'transform' : 'idle'}
                      ariaLabel="Terrabane in-place transformation demo"
                    />
                  </div>
                </div>

                <p className="text-[11px] text-[#baa78b] leading-snug flex-1">
                  Uses the rebuilt WebGL2 runic shader + 2D Canvas radial shockwave (alpha-faded edges, zero red box artifacts) and unlocks Terrabane LVL 2&apos;s adjustable <strong className="text-amber-300">+20% Fury ATK</strong> slot.
                </p>

                <div className="flex justify-end pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playCardOverlay();
                      setTransformDemoPhase('lv1');
                      setTransformDemoKey((k) => k + 1);
                      window.setTimeout(() => {
                        setTransformDemoPhase('evolving');
                      }, 320);
                      window.setTimeout(() => {
                        setTransformDemoPhase('lv2');
                      }, 1500);
                    }}
                    className="btn-bronze-gold py-2 px-4 rounded-lg font-display text-[10px] font-bold tracking-wider inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    REPLAY WEBGL2 MORPH
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* MALAKOR LVL 1 — 3 EXTRACT Y ATTACK EXAMPLES */}
        {showcaseTab === 'strike' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {MALAKOR_ATTACK_EXAMPLES.map((ex) => {
              const isEquipped = activeMalakorExampleId === ex.id;
              return (
                <div
                  key={ex.id}
                  data-testid={`malakor-example-${ex.exampleNumber}`}
                  className={`rounded-xl border p-3.5 flex flex-col gap-3 transition-all ${
                    isEquipped
                      ? 'border-amber-400 bg-gradient-to-b from-[#2b1f13] to-[#140f0b] shadow-[0_0_20px_rgba(251,191,36,0.22)]'
                      : 'border-[#5a442e] bg-[#120e0b]/90 hover:border-[#8a6a44]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="font-display text-[10px] font-bold tracking-widest text-orange-300">
                        EXAMPLE {ex.exampleNumber} · {ex.badge}
                      </div>
                      <h4 className="font-display text-xs sm:text-sm font-bold tracking-wider text-[#f7ebd3] mt-0.5">
                        {ex.title}
                      </h4>
                    </div>
                    {isEquipped && (
                      <span className="px-2 py-0.5 rounded bg-emerald-500/20 border border-emerald-400/60 font-display text-[9px] font-bold tracking-wider text-emerald-200 shrink-0">
                        EQUIPPED
                      </span>
                    )}
                  </div>

                  {/* Live Stage */}
                  <div
                    className="relative h-[196px] rounded-lg border border-[#4a3926] overflow-hidden flex items-center justify-center p-2"
                    style={
                      exampleStageBg === 'checker'
                        ? {
                            backgroundImage:
                              'repeating-conic-gradient(#24201b 0% 25%, #161310 0% 50%)',
                            backgroundSize: '16px 16px',
                          }
                        : undefined
                    }
                  >
                    {exampleStageBg === 'arena' && (
                      <>
                        <img
                          src={arenaBg}
                          alt=""
                          aria-hidden="true"
                          className="absolute inset-0 w-full h-full object-cover opacity-80"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/70"
                        />
                      </>
                    )}
                    {exampleRenderMode === 'video' ? (
                      <div className="relative z-10 w-[100px] h-[136px]">
                        <CardAttackSequenceOverlay
                          mode="attack"
                          sequenceId={
                            ex.exampleNumber === 1 ? 'malakor-caldera-strike' : 'custom-movie-gif'
                          }
                          customStripUrl={ex.rgbaStripUrl}
                          customWebpUrl={ex.gifUrl}
                          customFrameCount={6}
                          boxWidthPct={ex.boxWidthPct}
                          boxHeightPct={ex.boxHeightPct}
                          centerLeftPct={`${ex.centerLeftPct}%`}
                          centerTopPct={`${ex.centerTopPct}%`}
                          speed={ex.recommendedSpeed}
                          smoothness={ex.recommendedSmoothness}
                          loop
                        />
                      </div>
                    ) : (
                      <img
                        src={ex.rgbaStripUrl}
                        alt={`Malakor LVL 1 Extract Y Example ${ex.exampleNumber}: ${ex.title}`}
                        draggable={false}
                        className="relative z-10 max-h-full max-w-full object-contain select-none drop-shadow-[0_8px_18px_rgba(0,0,0,0.75)]"
                      />
                    )}
                    <span className="absolute bottom-1.5 right-2 z-20 px-1.5 py-0.5 rounded bg-black/80 border border-[#5a442e] font-mono-nums text-[9px] text-amber-200">
                      {exampleRenderMode === 'video' ? '60FPS HD CANVAS' : '6 FRAMES · RGBA STRIP'}
                    </span>
                  </div>

                  {/* 6-Frame Clean RGBA Strip */}
                  <div className="rounded border border-[#3e3020] bg-[#0c0907] p-1">
                    <img
                      src={ex.rgbaStripUrl}
                      alt={`${ex.title} 6-frame transparent RGBA strip`}
                      draggable={false}
                      className="w-full h-9 object-contain"
                    />
                  </div>

                  <p className="text-[11px] text-[#baa78b] leading-snug flex-1">{ex.subtitle}</p>

                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => handleLoadMalakorSheet(ex)}
                      className="btn-bronze-stone py-2 px-2 rounded-lg font-display text-[10px] font-bold tracking-wider flex items-center justify-center gap-1 cursor-pointer whitespace-nowrap"
                    >
                      <Scissors className="w-3 h-3 text-amber-300" />
                      LOAD IN SLICER
                    </button>
                    <button
                      type="button"
                      onClick={() => handleApplyMalakorExample(ex)}
                      className={`py-2 px-2 rounded-lg font-display text-[10px] font-bold tracking-wider flex items-center justify-center gap-1 cursor-pointer whitespace-nowrap ${
                        isEquipped ? 'btn-bronze-purple' : 'btn-bronze-gold'
                      }`}
                    >
                      <Sword className="w-3 h-3 text-amber-200" />
                      {isEquipped ? 'REPLAY STRIKE' : 'USE FOR MALAKOR'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
      )}

      {/* WebP Builder workbench — primary surface (stacks on smaller laptop widths, preview sticks) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        {/* ============ COL 1: HD SHEET SLICER & BACKGROUND CUTOUT ============ */}
        <section id="movie-slicer" className="xl:col-span-4 xl:sticky xl:top-24 xl:max-h-[calc(100vh-7rem)] xl:overflow-y-auto scroll-mt-24 fantasy-panel rounded-xl p-4 space-y-4">
          <div className="flex items-center justify-between gap-2 border-b border-[#443523] pb-2">
            <h3 className="font-display text-sm font-bold tracking-wider text-[#f3cf88] flex items-center gap-1.5">
              <Scissors className="w-4 h-4 text-amber-300" />
              1. HD SHEET &amp; CUTOUT
            </h3>
            <span className="font-mono-nums text-[11px] text-[#cbb89a]">
              {activeFrames.length}/{slicedFrames.length} · {maxFrameDim}px
            </span>
          </div>

          {/* Import / Preset Sheet Controls */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <label className="btn-bronze-gold px-2.5 py-1.5 rounded font-display text-[11px] font-bold tracking-wider inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap">
                <Upload className="w-3.5 h-3.5" />
                ADD SHEET
                <input
                  type="file"
                  accept="image/*"
                  aria-label="Upload sprite sheet image"
                  onChange={handleUploadSheet}
                  className="sr-only"
                />
              </label>
              <button
                type="button"
                onClick={handleLoadTerrabaneSheet}
                className="btn-bronze-stone px-2.5 py-1.5 rounded font-display text-[11px] font-bold tracking-wider cursor-pointer whitespace-nowrap"
              >
                TERRABANE STRIKE
              </button>
              <button
                type="button"
                onClick={() => {
                  if (ABILITY_EXTRACT_Y_PRESETS[0]) handleLoadAbilitySheet(ABILITY_EXTRACT_Y_PRESETS[0]);
                }}
                className="btn-bronze-stone px-2.5 py-1.5 rounded font-display text-[11px] font-bold tracking-wider cursor-pointer whitespace-nowrap text-sky-200"
              >
                TERRABANE PREPARE
              </button>
              <button
                type="button"
                aria-pressed={showSliceGridOverlay}
                onClick={() => {
                  soundEngine.playClick();
                  setShowSliceGridOverlay((v) => !v);
                }}
                className={`px-2.5 py-1.5 rounded border font-display text-[10.5px] font-bold tracking-wider inline-flex items-center gap-1 cursor-pointer whitespace-nowrap ${
                  showSliceGridOverlay
                    ? 'border-cyan-400 bg-cyan-950/50 text-cyan-200'
                    : 'border-[#4a3a27] bg-[#14100d] text-[#b9a88e] hover:border-[#856742]'
                }`}
              >
                <Grid className="w-3 h-3" />
                GRID
              </button>
            </div>

            {/* Summon Presets Quick Row */}
            <div className="grid grid-cols-2 gap-1.5">
              {SUMMON_EXTRACT_Y_PRESETS.map((sp) => (
                <button
                  key={sp.id}
                  type="button"
                  onClick={() => handleLoadSummonSheet(sp)}
                  className={`px-2 py-1 rounded border font-display text-[10px] font-bold tracking-wider cursor-pointer transition-colors truncate ${
                    sheetSrc === sp.sheetUrl
                      ? 'border-emerald-400 bg-[#172b22] text-emerald-100'
                      : 'border-[#4a3a27] bg-[#14100d] text-[#cbb89a] hover:border-emerald-400/60'
                  }`}
                >
                  {sp.characterKey === 'malakor' ? 'MALAKOR SUMMON' : 'TERRABANE SUMMON'}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-1.5">
              {MALAKOR_ATTACK_EXAMPLES.map((ex) => (
                <button
                  key={ex.id}
                  type="button"
                  onClick={() => handleLoadMalakorSheet(ex)}
                  className={`px-2 py-1 rounded border font-display text-[10px] font-bold tracking-wider cursor-pointer transition-colors truncate ${
                    sheetSrc === ex.sheetUrl
                      ? 'border-orange-400 bg-[#3a2212] text-orange-100'
                      : 'border-[#4a3a27] bg-[#14100d] text-[#cbb89a] hover:border-orange-400/60'
                  }`}
                >
                  MALAKOR #{ex.exampleNumber}
                </button>
              ))}
            </div>
          </div>

          {/* Visual Sheet Slice Grid Overlay */}
          {showSliceGridOverlay && sheetSrc && (
            <div className="fantasy-inset rounded-lg p-2 space-y-1.5">
              <div className="flex items-center justify-between gap-2 text-[10px] text-cyan-200 font-display font-bold tracking-wider">
                <span>RAW SHEET SLICE GUIDE ({cols}×{rows})</span>
                <span className="font-mono-nums text-[#baa78b]">
                  T{sheetTopPct} B{sheetBottomPct} L{sheetLeftPct} R{sheetRightPct}%
                </span>
              </div>
              <div
                className="relative w-full max-h-[260px] mx-auto rounded overflow-hidden border border-[#5a442e] bg-black"
                style={{ aspectRatio: String(sheetNaturalRatio || 0.75) }}
              >
                <img src={sheetSrc} alt={sheetName} className="w-full h-full object-fill" />
                {sheetTopPct > 0 && (
                  <div
                    className="pointer-events-none absolute inset-x-0 top-0 bg-rose-950/65 border-b border-rose-400/80"
                    style={{ height: `${sheetTopPct}%` }}
                  />
                )}
                {sheetBottomPct > 0 && (
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 bg-rose-950/65 border-t border-rose-400/80"
                    style={{ height: `${sheetBottomPct}%` }}
                  />
                )}
                {sheetLeftPct > 0 && (
                  <div
                    className="pointer-events-none absolute inset-y-0 left-0 bg-rose-950/65 border-r border-rose-400/80"
                    style={{ width: `${sheetLeftPct}%` }}
                  />
                )}
                {sheetRightPct > 0 && (
                  <div
                    className="pointer-events-none absolute inset-y-0 right-0 bg-rose-950/65 border-l border-rose-400/80"
                    style={{ width: `${sheetRightPct}%` }}
                  />
                )}
                <div
                  className="pointer-events-none absolute grid"
                  style={{
                    top: `${sheetTopPct}%`,
                    bottom: `${sheetBottomPct}%`,
                    left: `${sheetLeftPct}%`,
                    right: `${sheetRightPct}%`,
                    gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
                    gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`,
                  }}
                >
                  {Array.from({ length: cols * rows }).map((_, i) => (
                    <div key={i} className="relative border border-cyan-400/70 flex items-center justify-center">
                      <div
                        className="absolute inset-0 border border-dashed border-amber-300/75"
                        style={{
                          top: `${topTrimPct}%`,
                          bottom: `${bottomTrimPct}%`,
                          left: `${leftTrimPct}%`,
                          right: `${rightTrimPct}%`,
                        }}
                      />
                      <span className="px-1 rounded bg-black/75 font-mono-nums text-[9px] font-bold text-cyan-200">
                        #{i + 1}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* HD Resolution & Grid Layout */}
          <div className="fantasy-inset rounded-lg p-3 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-display text-[10.5px] font-bold tracking-wider text-sky-200">
                OUTPUT RESOLUTION
              </span>
              <div className="flex gap-1">
                {HD_RESOLUTION_OPTIONS.map((resOpt) => (
                  <button
                    key={resOpt.dim}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      markSheetModified();
                      setMaxFrameDim(resOpt.dim);
                    }}
                    className={`px-2 py-0.5 rounded border font-mono-nums text-[10px] font-bold cursor-pointer ${
                      maxFrameDim === resOpt.dim
                        ? 'border-sky-400 bg-sky-950/60 text-sky-100'
                        : 'border-[#4a3a27] bg-[#14100d] text-[#b9a88e]'
                    }`}
                  >
                    {resOpt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className="font-display text-[11px] font-bold tracking-wider text-amber-200">
                GRID LAYOUT &amp; CROP
              </span>
              <div className="flex flex-wrap gap-1">
                {GRID_PRESETS.map((gp) => (
                  <button
                    key={gp.label}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      markSheetModified();
                      setCols(gp.cols);
                      setRows(gp.rows);
                    }}
                    className={`px-2 py-0.5 rounded border font-mono-nums text-[10.5px] font-bold cursor-pointer ${
                      cols === gp.cols && rows === gp.rows
                        ? 'border-amber-400 bg-[#3a2a17] text-amber-200'
                        : 'border-[#4a3a27] bg-[#14100d] text-[#b9a88e] hover:border-[#856742]'
                    }`}
                  >
                    {gp.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <label className="text-[11px] text-[#cbb89a] flex flex-col gap-1">
                Columns
                <input
                  type="number"
                  min={1}
                  max={12}
                  value={cols}
                  onChange={(e) => {
                    markSheetModified();
                    setCols(Math.max(1, Math.min(12, Number(e.target.value) || 1)));
                  }}
                  className="bg-[#0e0b09] border border-[#5a442e] rounded px-2 py-1 text-xs font-mono-nums text-[#f3ead8]"
                />
              </label>
              <label className="text-[11px] text-[#cbb89a] flex flex-col gap-1">
                Rows
                <input
                  type="number"
                  min={1}
                  max={12}
                  value={rows}
                  onChange={(e) => {
                    markSheetModified();
                    setRows(Math.max(1, Math.min(12, Number(e.target.value) || 1)));
                  }}
                  className="bg-[#0e0b09] border border-[#5a442e] rounded px-2 py-1 text-xs font-mono-nums text-[#f3ead8]"
                />
              </label>
            </div>

            {/* Outer Sheet Margins (Top, Bottom, Left, Right) */}
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <div className="flex justify-between text-[10.5px] text-[#cbb89a] mb-1">
                  <span>Sheet Top</span>
                  <span className="font-mono-nums text-amber-200">{sheetTopPct}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={30}
                  step={0.5}
                  value={sheetTopPct}
                  onChange={(e) => {
                    markSheetModified();
                    setSheetTopPct(Number(e.target.value));
                  }}
                  aria-label="Sheet top crop margin"
                  className="w-full fantasy-slider"
                />
              </div>
              <div>
                <div className="flex justify-between text-[10.5px] text-[#cbb89a] mb-1">
                  <span>Sheet Bottom</span>
                  <span className="font-mono-nums text-amber-200">{sheetBottomPct}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={30}
                  step={0.5}
                  value={sheetBottomPct}
                  onChange={(e) => {
                    markSheetModified();
                    setSheetBottomPct(Number(e.target.value));
                  }}
                  aria-label="Sheet bottom crop margin"
                  className="w-full fantasy-slider"
                />
              </div>
              <div>
                <div className="flex justify-between text-[10.5px] text-[#cbb89a] mb-1">
                  <span>Sheet Left</span>
                  <span className="font-mono-nums text-amber-200">{sheetLeftPct}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={30}
                  step={0.5}
                  value={sheetLeftPct}
                  onChange={(e) => {
                    markSheetModified();
                    setSheetLeftPct(Number(e.target.value));
                  }}
                  aria-label="Sheet left crop margin"
                  className="w-full fantasy-slider"
                />
              </div>
              <div>
                <div className="flex justify-between text-[10.5px] text-[#cbb89a] mb-1">
                  <span>Sheet Right</span>
                  <span className="font-mono-nums text-amber-200">{sheetRightPct}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={30}
                  step={0.5}
                  value={sheetRightPct}
                  onChange={(e) => {
                    markSheetModified();
                    setSheetRightPct(Number(e.target.value));
                  }}
                  aria-label="Sheet right crop margin"
                  className="w-full fantasy-slider"
                />
              </div>
            </div>

            {/* Per-Cell Crop Trim (Top, Bottom, Left, Right) */}
            <div className="grid grid-cols-2 gap-2.5 pt-1 border-t border-[#3b2e20]">
              <div>
                <div className="flex justify-between text-[10px] text-[#cbb89a] mb-1">
                  <span>Cell Top</span>
                  <span className="font-mono-nums text-amber-200">{topTrimPct}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={35}
                  step={0.5}
                  value={topTrimPct}
                  onChange={(e) => {
                    markSheetModified();
                    setTopTrimPct(Number(e.target.value));
                  }}
                  aria-label="Cell top trim"
                  className="w-full fantasy-slider"
                />
              </div>
              <div>
                <div className="flex justify-between text-[10px] text-[#cbb89a] mb-1">
                  <span>Cell Bot</span>
                  <span className="font-mono-nums text-amber-200">{bottomTrimPct}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={35}
                  step={0.5}
                  value={bottomTrimPct}
                  onChange={(e) => {
                    markSheetModified();
                    setBottomTrimPct(Number(e.target.value));
                  }}
                  aria-label="Cell bottom trim"
                  className="w-full fantasy-slider"
                />
              </div>
              <div>
                <div className="flex justify-between text-[10px] text-[#cbb89a] mb-1">
                  <span>Cell Left</span>
                  <span className="font-mono-nums text-amber-200">{leftTrimPct}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={30}
                  step={0.5}
                  value={leftTrimPct}
                  onChange={(e) => {
                    markSheetModified();
                    setLeftTrimPct(Number(e.target.value));
                  }}
                  aria-label="Cell left trim"
                  className="w-full fantasy-slider"
                />
              </div>
              <div>
                <div className="flex justify-between text-[10px] text-[#cbb89a] mb-1">
                  <span>Cell Right</span>
                  <span className="font-mono-nums text-amber-200">{rightTrimPct}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={30}
                  step={0.5}
                  value={rightTrimPct}
                  onChange={(e) => {
                    markSheetModified();
                    setRightTrimPct(Number(e.target.value));
                  }}
                  aria-label="Cell right trim"
                  className="w-full fantasy-slider"
                />
              </div>
            </div>
          </div>

          {/* Background Cutout Controls */}
          <div className="fantasy-inset rounded-lg p-3 space-y-2.5">
            <div className="font-display text-[11px] font-bold tracking-wider text-amber-200">
              BACKGROUND CUTOUT (TRANSPARENT ALPHA)
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                aria-pressed={cutout.cutBlack}
                onClick={() => {
                  soundEngine.playClick();
                  markSheetModified();
                  setCutout((c) => ({ ...c, cutBlack: !c.cutBlack }));
                }}
                className={`px-2.5 py-1.5 rounded border text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap ${
                  cutout.cutBlack
                    ? 'border-amber-400 bg-[#2d2114] text-amber-100'
                    : 'border-[#443523] bg-[#120e0b] text-[#9b8c76]'
                }`}
              >
                {cutout.cutBlack ? '✓ Cut Black' : 'Cut Black'}
              </button>
              <button
                type="button"
                aria-pressed={cutout.cutWhite}
                onClick={() => {
                  soundEngine.playClick();
                  markSheetModified();
                  setCutout((c) => ({ ...c, cutWhite: !c.cutWhite }));
                }}
                className={`px-2.5 py-1.5 rounded border text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap ${
                  cutout.cutWhite
                    ? 'border-amber-400 bg-[#2d2114] text-amber-100'
                    : 'border-[#443523] bg-[#120e0b] text-[#9b8c76]'
                }`}
              >
                {cutout.cutWhite ? '✓ Cut White' : 'Cut White'}
              </button>
              <button
                type="button"
                aria-pressed={Boolean(cutout.cleanupSpeckles)}
                onClick={() => {
                  soundEngine.playClick();
                  markSheetModified();
                  setCutout((c) => ({ ...c, cleanupSpeckles: !c.cleanupSpeckles }));
                }}
                className={`px-2 py-1 rounded border text-[11px] font-semibold cursor-pointer transition-colors whitespace-nowrap ${
                  cutout.cleanupSpeckles
                    ? 'border-emerald-400/70 bg-[#17261c] text-emerald-100'
                    : 'border-[#443523] bg-[#120e0b] text-[#9b8c76]'
                }`}
              >
                {cutout.cleanupSpeckles ? '✓ Clean Plaques' : 'Clean Plaques'}
              </button>
              <button
                type="button"
                aria-pressed={autoCropBounds}
                onClick={() => {
                  soundEngine.playClick();
                  markSheetModified();
                  setAutoCropBounds((v) => !v);
                }}
                className={`px-2 py-1 rounded border text-[11px] font-semibold cursor-pointer transition-colors whitespace-nowrap ${
                  autoCropBounds
                    ? 'border-emerald-400/70 bg-[#17261c] text-emerald-100'
                    : 'border-[#443523] bg-[#120e0b] text-[#9b8c76]'
                }`}
              >
                {autoCropBounds ? '✓ Tight Crop' : 'Tight Crop'}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <div>
                <div className="flex justify-between text-[10.5px] text-[#cbb89a] mb-1">
                  <span>Tolerance</span>
                  <span className="font-mono-nums text-amber-200">{cutout.tolerance}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={cutout.tolerance}
                  onChange={(e) => {
                    markSheetModified();
                    setCutout((c) => ({ ...c, tolerance: Number(e.target.value) }));
                  }}
                  className="w-full fantasy-slider"
                />
              </div>
              <div>
                <div className="flex justify-between text-[10.5px] text-[#cbb89a] mb-1">
                  <span>Edge Feather</span>
                  <span className="font-mono-nums text-amber-200">{cutout.feather}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={cutout.feather}
                  onChange={(e) => {
                    markSheetModified();
                    setCutout((c) => ({ ...c, feather: Number(e.target.value) }));
                  }}
                  className="w-full fantasy-slider"
                />
              </div>
            </div>
          </div>

          {/* Sliced Frames Picker */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[11px] text-[#cbb89a]">
              <span>Click frames to include/exclude</span>
              {slicingBusy && <span className="text-amber-300">Slicing HD...</span>}
            </div>
            <div className="grid grid-cols-3 gap-2 max-h-[220px] overflow-y-auto forge-gallery-scroll pr-1">
              {slicedFrames.map((frame) => {
                const isOn = enabledIndices.includes(frame.index);
                return (
                  <button
                    key={frame.index}
                    type="button"
                    onClick={() => handleToggleFrame(frame.index)}
                    className={`relative rounded-lg border overflow-hidden cursor-pointer transition-all ${
                      isOn
                        ? 'border-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.3)]'
                        : 'border-[#3a2d20] opacity-40'
                    }`}
                    style={{
                      backgroundImage: 'repeating-conic-gradient(#1f1c18 0% 25%, #13110e 0% 50%)',
                      backgroundSize: '14px 14px',
                    }}
                  >
                    <img
                      src={frame.previewDataUrl}
                      alt={`Frame ${frame.index + 1}`}
                      className="w-full h-20 object-contain"
                    />
                    <span className="absolute top-1 left-1 px-1 rounded bg-black/80 font-mono-nums text-[9px] font-bold text-amber-200">
                      #{frame.index + 1}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* ============ COL 2: 60FPS CANVAS, ANIMATED WEBP & STRIP EXPORT (sticky preview) ============ */}
        <section id="movie-preview" className="xl:col-span-4 xl:sticky xl:top-24 scroll-mt-24 fantasy-panel rounded-xl p-4 space-y-4">
          <div className="flex items-center justify-between gap-2 border-b border-[#443523] pb-2">
            <h3 className="font-display text-sm font-bold tracking-wider text-[#f3cf88]">
              2. 60FPS CANVAS &amp; ANIMATED WEBP
            </h3>
            <div className="flex items-center gap-1">
              {convertedWebpUrl && (
                <button
                  type="button"
                  onClick={() =>
                    setPreviewRenderMode((m) => (m === 'video' ? 'webp' : 'video'))
                  }
                  className="px-2 py-1 rounded border border-sky-400/60 bg-sky-950/60 text-[10px] font-display font-bold text-sky-200 cursor-pointer"
                >
                  {previewRenderMode === 'video' ? '60FPS CANVAS' : 'ANIM WEBP'}
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setGifPlaying((v) => !v);
                }}
                className="px-2.5 py-1 rounded border border-[#5a442e] bg-[#181310] text-xs font-display font-bold text-amber-200 inline-flex items-center gap-1 cursor-pointer"
              >
                {gifPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                {gifPlaying ? 'PAUSE' : 'PLAY'}
              </button>
            </div>
          </div>

          {/* 60fps Video-Smooth Canvas / Animated WebP Checkerboard Stage */}
          <div
            data-testid="movie-gif-preview-stage"
            className="relative h-[240px] rounded-xl border border-[#5a442e] flex items-center justify-center overflow-hidden p-3"
            style={{
              backgroundImage: 'repeating-conic-gradient(#24201b 0% 25%, #161310 0% 50%)',
              backgroundSize: '18px 18px',
            }}
          >
            {previewRenderMode === 'webp' && convertedWebpUrl ? (
              <img
                src={convertedWebpUrl}
                alt="Converted transparent animated WebP"
                className="max-w-full max-h-full object-contain select-none"
              />
            ) : activeFrames.length > 0 ? (
              <canvas
                ref={videoPreviewCanvasRef}
                className="max-w-full max-h-full object-contain select-none"
              />
            ) : (
              <span className="text-xs text-[#8f806b]">Upload or pick a sheet to preview</span>
            )}

            <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/80 border border-[#5a442e] font-mono-nums text-[10px] text-amber-200">
              {previewRenderMode === 'webp' && convertedWebpUrl
                ? `ANIM WEBP · ${(convertedWebpByteSize / 1024).toFixed(1)} KB`
                : activeFrames.length > 0
                  ? `60FPS STRIP · ${activeFrames[0].width}×${activeFrames[0].height}`
                  : 'EMPTY'}
            </div>
          </div>

          {/* Speed & Smoothness */}
          <div className="fantasy-inset rounded-lg p-3 space-y-2.5">
            <div>
              <div className="flex justify-between text-xs text-[#cbb89a] mb-1">
                <span>Playback Speed</span>
                <span className="font-mono-nums font-bold text-amber-200">
                  {gifSpeed.toFixed(2)}x
                </span>
              </div>
              <input
                type="range"
                min={0.25}
                max={3.0}
                step={0.05}
                value={gifSpeed}
                onChange={(e) => {
                  setGifSpeed(clampAttackSpeed(Number(e.target.value)));
                  setConvertedWebpUrl(null);
                }}
                aria-label="WebP playback speed"
                className="w-full fantasy-slider"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs text-[#cbb89a] mb-1">
                <span>Video Smoothness (Optical Tween)</span>
                <span className="font-mono-nums font-bold text-amber-200">
                  {gifSmoothness}%
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                step={5}
                value={gifSmoothness}
                onChange={(e) => {
                  setGifSmoothness(clampAttackSmoothness(Number(e.target.value)));
                  setConvertedWebpUrl(null);
                }}
                aria-label="WebP smoothness tweening"
                className="w-full fantasy-slider"
              />
            </div>
          </div>

          {/* Extract Y Role & Card Alignment */}
          <div className="fantasy-inset rounded-lg p-3 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-display text-[10.5px] font-bold tracking-wider text-amber-200 flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-amber-300" />
                EXTRACT Y FIT &amp; TARGET ROLE
              </span>
              <button
                type="button"
                aria-pressed={customReplacesCard}
                onClick={() => {
                  soundEngine.playClick();
                  setCustomReplacesCard((v) => !v);
                }}
                className={`px-2 py-0.5 rounded border font-display text-[9.5px] font-bold tracking-wider cursor-pointer ${
                  customReplacesCard
                    ? 'border-emerald-400 bg-emerald-950/60 text-emerald-200'
                    : 'border-[#4a3a27] bg-[#120e0b] text-[#b9a88e]'
                }`}
              >
                {customReplacesCard ? '✓ HIDE STATIC CARD' : 'OVERLAY ONLY'}
              </button>
            </div>

            <div className="grid grid-cols-3 gap-1.5">
              <button
                type="button"
                onClick={() => setInstallRole('summon')}
                className={`py-1 px-1.5 rounded border font-display text-[9.5px] font-bold cursor-pointer truncate ${
                  installRole === 'summon'
                    ? 'border-emerald-400 bg-[#172e24] text-emerald-100'
                    : 'border-[#4a3a27] bg-[#120e0b] text-[#a9987e]'
                }`}
              >
                SUMMON
              </button>
              <button
                type="button"
                onClick={() => setInstallRole('ability')}
                className={`py-1 px-1.5 rounded border font-display text-[9.5px] font-bold cursor-pointer truncate ${
                  installRole === 'ability'
                    ? 'border-sky-400 bg-[#122638] text-sky-100'
                    : 'border-[#4a3a27] bg-[#120e0b] text-[#a9987e]'
                }`}
              >
                ABILITY
              </button>
              <button
                type="button"
                onClick={() => setInstallRole('attack')}
                className={`py-1 px-1.5 rounded border font-display text-[9.5px] font-bold cursor-pointer truncate ${
                  installRole === 'attack'
                    ? 'border-orange-400 bg-[#361e12] text-orange-100'
                    : 'border-[#4a3a27] bg-[#120e0b] text-[#a9987e]'
                }`}
              >
                STRIKE
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <div className="flex justify-between text-[10px] text-[#cbb89a] mb-0.5">
                  <span>Box Width</span>
                  <span className="font-mono-nums text-amber-200">{customBoxWidthPct}%</span>
                </div>
                <input
                  type="range"
                  min={90}
                  max={280}
                  value={customBoxWidthPct}
                  onChange={(e) => setCustomBoxWidthPct(Number(e.target.value))}
                  className="w-full fantasy-slider"
                />
              </div>
              <div>
                <div className="flex justify-between text-[10px] text-[#cbb89a] mb-0.5">
                  <span>Box Height</span>
                  <span className="font-mono-nums text-amber-200">{customBoxHeightPct}%</span>
                </div>
                <input
                  type="range"
                  min={90}
                  max={220}
                  value={customBoxHeightPct}
                  onChange={(e) => setCustomBoxHeightPct(Number(e.target.value))}
                  className="w-full fantasy-slider"
                />
              </div>
              <div>
                <div className="flex justify-between text-[10px] text-[#cbb89a] mb-0.5">
                  <span>Center X</span>
                  <span className="font-mono-nums text-amber-200">{customCenterLeftPct}%</span>
                </div>
                <input
                  type="range"
                  min={25}
                  max={75}
                  step={0.5}
                  value={customCenterLeftPct}
                  onChange={(e) => setCustomCenterLeftPct(Number(e.target.value))}
                  className="w-full fantasy-slider"
                />
              </div>
              <div>
                <div className="flex justify-between text-[10px] text-[#cbb89a] mb-0.5">
                  <span>Center Y</span>
                  <span className="font-mono-nums text-amber-200">{customCenterTopPct}%</span>
                </div>
                <input
                  type="range"
                  min={20}
                  max={75}
                  step={0.5}
                  value={customCenterTopPct}
                  onChange={(e) => setCustomCenterTopPct(Number(e.target.value))}
                  className="w-full fantasy-slider"
                />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="text-[10.5px] text-[#baa78b] leading-snug rounded border border-[#3e3020] bg-[#110d0a] px-2.5 py-1.5">
              <strong className="text-emerald-300">Pure Extract Y WebP:</strong> 24-bit RGBA <strong className="text-amber-200">Animated WebP</strong> + compact <strong className="text-cyan-200">WebP Strip</strong> for 60fps Canvas battle compositing (zero GIF palette loss).
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                disabled={convertingBusy || activeFrames.length === 0}
                onClick={handleBuildExtractYWebpPackage}
                className="btn-bronze-gold py-2.5 px-2 rounded-lg font-display text-[10.5px] font-bold tracking-wider flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-200" />
                {convertingBusy ? 'BUILDING...' : 'BAKE WEBP + STRIP'}
              </button>
              <button
                type="button"
                disabled={recordingWebmBusy || activeFrames.length === 0}
                onClick={handleExportWebmVideo}
                className="btn-bronze-stone py-2.5 px-2 rounded-lg font-display text-[10.5px] font-bold tracking-wider flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50 border-sky-400/40"
              >
                <Video className="w-3.5 h-3.5 text-sky-300" />
                {recordingWebmBusy ? 'RECORDING...' : 'RECORD WEBM'}
              </button>
            </div>

            <div className="grid grid-cols-3 gap-1.5">
              {convertedWebpUrl ? (
                <a
                  href={convertedWebpUrl}
                  download={`${sheetName.toLowerCase().replace(/[^a-z0-9]+/g, '_')}.webp`}
                  className="btn-bronze-stone py-2 rounded-lg font-display text-[9.5px] font-bold tracking-wider flex items-center justify-center gap-1 cursor-pointer whitespace-nowrap border-emerald-400/50"
                >
                  <Download className="w-3 h-3 text-emerald-300" />
                  ANIM WEBP
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  className="btn-bronze-stone py-2 rounded-lg font-display text-[9.5px] font-bold tracking-wider flex items-center justify-center gap-1 opacity-45 cursor-not-allowed whitespace-nowrap"
                >
                  <Download className="w-3 h-3" />
                  ANIM WEBP
                </button>
              )}

              {convertedWebmUrl ? (
                <a
                  href={convertedWebmUrl}
                  download={`${sheetName.toLowerCase().replace(/[^a-z0-9]+/g, '_')}_60fps.webm`}
                  className="btn-bronze-stone py-2 rounded-lg font-display text-[9.5px] font-bold tracking-wider flex items-center justify-center gap-1 cursor-pointer whitespace-nowrap"
                >
                  <Download className="w-3 h-3 text-sky-300" />
                  60FPS WEBM
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  className="btn-bronze-stone py-2 rounded-lg font-display text-[9.5px] font-bold tracking-wider flex items-center justify-center gap-1 opacity-45 cursor-not-allowed whitespace-nowrap"
                >
                  <Download className="w-3 h-3" />
                  60FPS WEBM
                </button>
              )}

              {convertedStripUrl ? (
                <a
                  href={convertedStripUrl}
                  download={`${sheetName.toLowerCase().replace(/[^a-z0-9]+/g, '_')}_hd_strip.${convertedStripUrl.startsWith('data:image/webp') ? 'webp' : 'png'}`}
                  className="btn-bronze-stone py-2 rounded-lg font-display text-[9.5px] font-bold tracking-wider flex items-center justify-center gap-1 cursor-pointer whitespace-nowrap"
                >
                  <Download className="w-3 h-3 text-cyan-300" />
                  WEBP STRIP
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  className="btn-bronze-stone py-2 rounded-lg font-display text-[9.5px] font-bold tracking-wider flex items-center justify-center gap-1 opacity-45 cursor-not-allowed whitespace-nowrap"
                >
                  <Download className="w-3 h-3" />
                  WEBP STRIP
                </button>
              )}
            </div>

            <button
              type="button"
              disabled={(!convertedWebpUrl && !convertedStripUrl && !liveCroppedStripUrl) || !selectedCard}
              onClick={handleInstallBuiltAssetsOnSelectedCard}
              className="w-full btn-bronze-purple py-2.5 rounded-lg font-display text-[10.5px] font-bold tracking-wider flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-45 whitespace-nowrap"
            >
              <Sword className="w-3.5 h-3.5 text-amber-200" />
              {installRole === 'summon'
                ? 'SET SUMMON ON SELECTED CARD'
                : installRole === 'ability'
                  ? 'SET ABILITY ON SELECTED CARD'
                  : 'SET STRIKE ON SELECTED CARD'}
            </button>
          </div>
        </section>

        {/* ============ COL 3: SIMPLIFIED CARD PREVIEW, SPEED & SMOOTHNESS ============ */}
        <section id="movie-install" className="xl:col-span-4 xl:sticky xl:top-24 xl:max-h-[calc(100vh-7rem)] xl:overflow-y-auto scroll-mt-24 fantasy-panel rounded-xl p-4 space-y-4">
          <div className="flex items-center justify-between gap-2 border-b border-[#443523] pb-2">
            <h3 className="font-display text-sm font-bold tracking-wider text-[#f3cf88]">
              3. CARD PREVIEW &amp; TIMING
            </h3>
            {selectedCard && (
              <span className="font-mono-nums text-[10.5px] text-amber-200">
                {activeDurationMs}ms
              </span>
            )}
          </div>

          {selectedCard && previewCardModel && (
            <>
              {/* Active Workstation Target Summary (Chosen in ACTION tab) */}
              <div className="rounded-lg border border-[#4a3a27] bg-[#14100d] px-3 py-2 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="font-display text-[11px] font-bold text-[#f5e7ca] truncate">
                    {selectedCard.name}
                  </div>
                  <div className="text-[10px] text-[#b4a48a] truncate">
                    {activeSequenceLabel}
                  </div>
                </div>
                <span
                  className={`shrink-0 px-2 py-0.5 rounded border font-display text-[9px] font-bold tracking-wider uppercase ${
                    cardTuneRole === 'summon'
                      ? 'border-emerald-400/60 bg-emerald-950/60 text-emerald-200'
                      : cardTuneRole === 'ability'
                        ? 'border-sky-400/60 bg-sky-950/60 text-sky-200'
                        : 'border-orange-400/60 bg-orange-950/60 text-orange-200'
                  }`}
                >
                  {cardTuneRole === 'summon' ? 'SUMMON' : cardTuneRole === 'ability' ? 'ABILITY' : 'STRIKE'}
                </span>
              </div>

              {/* Speed & Smoothness Sliders */}
              <div className="fantasy-inset rounded-lg p-3 space-y-2.5">
                <div>
                  <div className="flex justify-between text-xs text-[#cbb89a] mb-1">
                    <span>
                      {cardTuneRole === 'summon'
                        ? 'Summon Speed'
                        : cardTuneRole === 'ability'
                          ? 'Ability Speed'
                          : 'Strike Speed'}
                    </span>
                    <span className="font-mono-nums font-bold text-amber-200">
                      {cardSpeed.toFixed(2)}x ({activeDurationMs}ms)
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0.25}
                    max={3.0}
                    step={0.05}
                    value={cardSpeed}
                    onChange={(e) => {
                      setCardSpeed(clampAttackSpeed(Number(e.target.value)));
                      setCardSaveNotice(null);
                    }}
                    aria-label="Selected card animation speed"
                    className="w-full fantasy-slider"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs text-[#cbb89a] mb-1">
                    <span>
                      {cardTuneRole === 'summon'
                        ? 'Summon Smoothness'
                        : cardTuneRole === 'ability'
                          ? 'Ability Smoothness'
                          : 'Strike Smoothness'}
                    </span>
                    <span className="font-mono-nums font-bold text-amber-200">
                      {cardSmoothness}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={5}
                    value={cardSmoothness}
                    onChange={(e) => {
                      setCardSmoothness(clampAttackSmoothness(Number(e.target.value)));
                      setCardSaveNotice(null);
                    }}
                    aria-label="Selected card animation smoothness"
                    className="w-full fantasy-slider"
                  />
                </div>
              </div>

              {/* Live Card Stage */}
              <div
                className="relative h-[230px] rounded-xl border border-[#5a442e] overflow-hidden flex items-center justify-center"
                style={
                  cardBgMode === 'checker'
                    ? {
                        backgroundImage:
                          'repeating-conic-gradient(#24201b 0% 25%, #161310 0% 50%)',
                        backgroundSize: '18px 18px',
                      }
                    : undefined
                }
              >
                {cardBgMode === 'arena' && (
                  <>
                    <img
                      src={arenaBg}
                      alt=""
                      className="absolute inset-0 w-full h-full object-cover opacity-80"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/65" />
                  </>
                )}

                <div className="relative z-10">
                  <BattleCardTile
                    card={previewCardModel}
                    cachedArtMap={cachedArtMap}
                    variant="board"
                    cardScale={0.9}
                    currentHealth={selectedCard.health}
                    maxHealth={selectedCard.health}
                    animState={
                      cardStagePlaying && cardTuneRole === 'attack' && effectiveAttackSeqId === 'none'
                        ? 'lunge-up'
                        : cardStagePlaying && cardTuneRole === 'summon' && effectiveSummonSeqId === 'none'
                          ? 'summon'
                          : 'idle'
                    }
                    attackSequenceActive={
                      cardStagePlaying && cardTuneRole === 'attack' && effectiveAttackSeqId !== 'none'
                    }
                    attackSequenceReplayKey={cardReplayKey}
                    attackSequenceLoop={cardStageLoop}
                    summonSequenceActive={
                      cardStagePlaying && cardTuneRole === 'summon' && effectiveSummonSeqId !== 'none'
                    }
                    summonSequenceReplayKey={cardReplayKey}
                    summonSequenceLoop={cardStageLoop}
                    abilitySequenceActive={
                      cardStagePlaying && cardTuneRole === 'ability' && effectiveAbilitySeqId !== 'none'
                    }
                    abilitySequenceReplayKey={cardReplayKey}
                    abilitySequenceLoop={cardStageLoop}
                    ariaLabel={`Movie preview for ${selectedCard.name}`}
                  />
                </div>

                <div className="absolute top-2 right-2 z-20 flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setCardBgMode((m) => (m === 'arena' ? 'checker' : 'arena'))}
                    className="px-2 py-0.5 rounded bg-black/80 border border-[#5a442e] font-display text-[9px] font-bold text-[#e7dac1] cursor-pointer"
                  >
                    {cardBgMode === 'arena' ? 'ARENA BG' : 'ALPHA GRID'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setCardStageLoop((v) => !v)}
                    className={`px-2 py-0.5 rounded border font-display text-[9px] font-bold cursor-pointer ${
                      cardStageLoop
                        ? 'bg-amber-950/80 border-amber-400 text-amber-200'
                        : 'bg-black/80 border-[#5a442e] text-[#b9a88e]'
                    }`}
                  >
                    {cardStageLoop ? 'LOOP ON' : '1-SHOT'}
                  </button>
                </div>
              </div>

              {/* Action Footer + Save as Preset to Hero */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={triggerCardTest}
                    className="btn-bronze-stone px-3 py-2 rounded-lg font-display text-xs font-bold tracking-wider inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                  >
                    <Play className="w-3.5 h-3.5 text-amber-300" />
                    TEST
                  </button>
                  <button
                    type="button"
                    onClick={handleResetSelectedCardDefaults}
                    aria-label="Reset card to Extract Y default settings"
                    title="Reset Extract Y Defaults"
                    className="btn-bronze-stone px-2.5 py-2 rounded-lg text-xs cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5 text-[#d8c7ab]" />
                  </button>
                  <button
                    type="button"
                    onClick={handleSaveCardAnimationSettings}
                    className="flex-1 btn-bronze-gold py-2 rounded-lg font-display text-xs font-bold tracking-wider cursor-pointer whitespace-nowrap"
                  >
                    SAVE {cardTuneRole === 'summon' ? 'SUMMON' : cardTuneRole === 'ability' ? 'ABILITY' : 'STRIKE'}
                  </button>
                </div>

                {/* Save as Reusable Preset to Hero */}
                <div className="fantasy-inset rounded-lg p-2.5 space-y-1.5 border border-emerald-500/30">
                  <div className="font-display text-[10px] font-bold tracking-wider text-emerald-300 flex items-center gap-1.5">
                    <Bookmark className="w-3 h-3" />
                    SAVE AS PRESET TO {selectedCard.name}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <input
                      type="text"
                      value={presetNameDraft}
                      onChange={(e) => setPresetNameDraft(e.target.value)}
                      placeholder={`${selectedCard.name} · Custom Preset`}
                      aria-label="Hero preset name"
                      className="flex-1 min-w-0 bg-[#0e0b09] border border-[#5a442e] rounded px-2 py-1.5 text-[11px] text-[#f3ead8] placeholder-[#7f705c]"
                    />
                    <button
                      type="button"
                      data-testid="movie-save-hero-preset-btn"
                      onClick={() => commitCardChanges({ saveNamedPreset: true })}
                      className="px-2.5 py-1.5 rounded-lg border border-emerald-400/70 bg-emerald-950/70 hover:bg-emerald-900/70 font-display text-[10px] font-bold tracking-wider text-emerald-100 cursor-pointer whitespace-nowrap inline-flex items-center gap-1"
                    >
                      <Bookmark className="w-3 h-3 text-emerald-300" />
                      SAVE PRESET
                    </button>
                  </div>
                </div>

                {onBackToAction && (
                  <button
                    type="button"
                    onClick={() => commitCardChanges({ saveNamedPreset: false, returnToAction: true })}
                    className="w-full btn-bronze-purple py-2 rounded-lg font-display text-[11px] font-bold tracking-wider inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5 text-amber-200" />
                    SAVE &amp; RETURN TO ACTION
                  </button>
                )}
              </div>

              {cardSaveNotice && (
                <div className="text-[11px] text-emerald-300 font-semibold flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 shrink-0" />
                  <span>{cardSaveNotice}</span>
                </div>
              )}
            </>
          )}
        </section>
      </div>
    </div>
  );
};

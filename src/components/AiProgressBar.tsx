import React, { useCallback, useEffect, useRef, useState } from 'react';
import { CheckCircle2, Sparkles } from 'lucide-react';
import {
  type AiProgressStage,
  DEFAULT_AI_GENERATE_STAGES,
  computeSmoothAiProgress,
  resolveAiProgressStageLabel,
} from '../utils/aiProgress';

export interface SmoothAiProgressController {
  active: boolean;
  completed: boolean;
  progress: number;
  elapsedSec: number;
  stageLabel: string;
  start: (stages?: AiProgressStage[]) => void;
  updateStages: (stages: AiProgressStage[]) => void;
  finish: () => Promise<void>;
  reset: () => void;
}

export function useSmoothAiProgress(
  defaultStages: AiProgressStage[] = DEFAULT_AI_GENERATE_STAGES
): SmoothAiProgressController {
  const [active, setActive] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [stages, setStages] = useState<AiProgressStage[]>(defaultStages);

  const rafRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);
  const progressRef = useRef<number>(0);
  const finishTimerRef = useRef<number | null>(null);

  const stopLoops = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (finishTimerRef.current !== null) {
      window.clearTimeout(finishTimerRef.current);
      finishTimerRef.current = null;
    }
  }, []);

  useEffect(() => stopLoops, [stopLoops]);

  const start = useCallback(
    (customStages?: AiProgressStage[]) => {
      stopLoops();
      if (customStages && customStages.length > 0) {
        setStages(customStages);
      } else {
        setStages(defaultStages);
      }
      startTimeRef.current = performance.now();
      progressRef.current = 2;
      setProgress(2);
      setElapsedSec(0);
      setCompleted(false);
      setActive(true);

      const tick = () => {
        const elapsedMs = performance.now() - startTimeRef.current;
        const nextPct = computeSmoothAiProgress(elapsedMs);
        progressRef.current = nextPct;
        setProgress(nextPct);
        setElapsedSec(elapsedMs / 1000);
        rafRef.current = requestAnimationFrame(tick);
      };
      rafRef.current = requestAnimationFrame(tick);
    },
    [defaultStages, stopLoops]
  );

  const updateStages = useCallback((nextStages: AiProgressStage[]) => {
    if (nextStages && nextStages.length > 0) {
      setStages(nextStages);
    }
  }, []);

  const finish = useCallback(() => {
    stopLoops();
    const fromPct = progressRef.current;
    const animStart = performance.now();
    const duration = 320;

    return new Promise<void>((resolve) => {
      const step = () => {
        const t = Math.min(1, (performance.now() - animStart) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        const nextPct = fromPct + (100 - fromPct) * eased;
        progressRef.current = nextPct;
        setProgress(nextPct);
        if (t < 1) {
          rafRef.current = requestAnimationFrame(step);
        } else {
          progressRef.current = 100;
          setProgress(100);
          setCompleted(true);
          setActive(false);
          finishTimerRef.current = window.setTimeout(() => {
            resolve();
          }, 120);
        }
      };
      rafRef.current = requestAnimationFrame(step);
    });
  }, [stopLoops]);

  const reset = useCallback(() => {
    stopLoops();
    progressRef.current = 0;
    setActive(false);
    setCompleted(false);
    setProgress(0);
    setElapsedSec(0);
  }, [stopLoops]);

  const stageLabel = completed
    ? 'Complete! Applying AI artwork...'
    : resolveAiProgressStageLabel(progress, stages);

  return {
    active,
    completed,
    progress,
    elapsedSec,
    stageLabel,
    start,
    updateStages,
    finish,
    reset,
  };
}

interface AiProgressBarProps {
  active: boolean;
  completed?: boolean;
  progress: number;
  elapsedSec?: number;
  stageLabel: string;
  className?: string;
}

export const AiProgressBar: React.FC<AiProgressBarProps> = ({
  active,
  completed = false,
  progress,
  elapsedSec = 0,
  stageLabel,
  className = '',
}) => {
  if (!active && !completed) return null;
  const clamped = Math.min(100, Math.max(0, progress));
  const displayPct = Math.round(clamped);

  return (
    <div
      role="status"
      aria-live="polite"
      className={`rounded-lg border px-3 py-2.5 space-y-1.5 transition-colors ${
        completed
          ? 'border-emerald-500/60 bg-emerald-950/45'
          : 'border-amber-500/55 bg-[#14100b]/95 shadow-[0_0_18px_rgba(245,158,11,0.12)]'
      } ${className}`}
    >
      <div className="flex items-center justify-between gap-2 text-[10.5px]">
        <span
          className={`inline-flex items-center gap-1.5 font-semibold truncate ${
            completed ? 'text-emerald-200' : 'text-amber-100'
          }`}
        >
          {completed ? (
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
          ) : (
            <Sparkles className="w-3.5 h-3.5 text-amber-300 shrink-0 animate-pulse" />
          )}
          <span className="truncate">{stageLabel}</span>
        </span>
        <span
          className={`font-mono-nums font-bold shrink-0 ${
            completed ? 'text-emerald-300' : 'text-amber-300'
          }`}
        >
          {displayPct}%
          {!completed && elapsedSec > 0.2 ? ` · ${elapsedSec.toFixed(1)}s` : ''}
        </span>
      </div>

      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={displayPct}
        className="relative h-2.5 w-full overflow-hidden rounded-full bg-[#090705] border border-[#4a3925]"
      >
        <div
          className={`relative h-full rounded-full transition-none ${
            completed
              ? 'bg-gradient-to-r from-emerald-600 via-emerald-400 to-teal-300'
              : 'bg-gradient-to-r from-amber-700 via-amber-400 to-yellow-200 shadow-[0_0_10px_rgba(251,191,36,0.65)]'
          }`}
          style={{ width: `${clamped.toFixed(2)}%` }}
        >
          {!completed && (
            <span
              aria-hidden="true"
              className="absolute inset-y-0 right-0 w-6 bg-gradient-to-r from-transparent to-white/60 blur-[1px]"
            />
          )}
        </div>
      </div>
    </div>
  );
};

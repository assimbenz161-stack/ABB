export interface AiProgressStage {
  minPct: number;
  label: string;
}

export const DEFAULT_AI_REMOVE_STAGES: AiProgressStage[] = [
  { minPct: 0, label: 'Scanning portrait & foreground subject...' },
  { minPct: 22, label: 'Isolating character silhouette & armor...' },
  { minPct: 48, label: 'Removing character & painting background...' },
  { minPct: 74, label: 'Reconstructing stone, mist & lighting...' },
  { minPct: 90, label: 'Refining edges & finalizing artwork...' },
];

export const DEFAULT_AI_GENERATE_STAGES: AiProgressStage[] = [
  { minPct: 0, label: 'Preparing dark-fantasy canvas...' },
  { minPct: 22, label: 'Composing scene & silhouette...' },
  { minPct: 50, label: 'Painting lighting & atmosphere...' },
  { minPct: 76, label: 'Adding fine brushwork & details...' },
  { minPct: 90, label: 'Finalizing high-res artwork...' },
];

export const DEFAULT_VISION_INPAINT_STAGES: AiProgressStage[] = [
  { minPct: 0, label: 'Detecting character outline with Vision AI...' },
  { minPct: 26, label: 'Isolating armor, limbs & weapon mask...' },
  { minPct: 52, label: 'Sampling surrounding stone & mist textures...' },
  { minPct: 76, label: 'Reconstructing clean background patches...' },
  { minPct: 90, label: 'Feathering seams & finalizing artwork...' },
];

export const DEFAULT_LOCAL_ERASE_STAGES: AiProgressStage[] = [
  { minPct: 0, label: 'Analyzing foreground subject & depth...' },
  { minPct: 25, label: 'Building character & weapon mask...' },
  { minPct: 52, label: 'Matching nearby background texture patches...' },
  { minPct: 78, label: 'Inpainting occluded dungeon scenery...' },
  { minPct: 92, label: 'Blending seams & restoring full resolution...' },
];

export const DEFAULT_ADD_MORE_ERASE_STAGES: AiProgressStage[] = [
  { minPct: 0, label: 'Scanning leftover fragments & glow...' },
  { minPct: 26, label: 'Expanding cleanup ring outward...' },
  { minPct: 54, label: 'Sampling verified clean background edges...' },
  { minPct: 78, label: 'Refining stonework & lighting continuity...' },
  { minPct: 92, label: 'Compositing upgraded location artwork...' },
];

/**
 * Smooth, strictly monotonic asymptotic progress curve (0 -> ~99.2%) that
 * starts briskly so the user sees immediate feedback, glides smoothly through
 * the middle stages, and continues creeping forward even during longer calls
 * without ever stalling motionless.
 */
export function computeSmoothAiProgress(elapsedMs: number): number {
  const t = Math.max(0, elapsedMs) / 1000;
  // Blend two exponential eases: fast initial ramp + gentle long tail approaching 99.2%.
  const fastPhase = 1 - Math.exp(-t / 3.4);
  const slowTail = 1 - Math.exp(-t / 14.0);
  const combined = 0.62 * fastPhase + 0.38 * slowTail;
  const pct = combined * 99.2;
  return Math.min(99.2, Math.max(2, pct));
}

/** Pick the active human-readable stage label for a given progress percent. */
export function resolveAiProgressStageLabel(
  progressPct: number,
  stages: AiProgressStage[]
): string {
  if (!stages.length) return 'Generating with AI...';
  let current = stages[0].label;
  for (const stage of stages) {
    if (progressPct >= stage.minPct) {
      current = stage.label;
    }
  }
  return current;
}

import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_AI_REMOVE_STAGES,
  computeSmoothAiProgress,
  resolveAiProgressStageLabel,
} from './aiProgress.ts';

test('computeSmoothAiProgress is strictly monotonic and bounded under 100%', () => {
  let prev = 0;
  for (const ms of [0, 150, 500, 1200, 3000, 6000, 12000, 25000, 60000]) {
    const val = computeSmoothAiProgress(ms);
    assert.ok(val >= 2 && val < 99.5, `expected bounded progress at ${ms}ms, got ${val}`);
    assert.ok(val > prev, `expected progress at ${ms}ms (${val}) > ${prev}`);
    prev = val;
  }
});

test('resolveAiProgressStageLabel advances cleanly across stages', () => {
  assert.equal(
    resolveAiProgressStageLabel(5, DEFAULT_AI_REMOVE_STAGES),
    DEFAULT_AI_REMOVE_STAGES[0].label
  );
  assert.equal(
    resolveAiProgressStageLabel(55, DEFAULT_AI_REMOVE_STAGES),
    DEFAULT_AI_REMOVE_STAGES[2].label
  );
  assert.equal(
    resolveAiProgressStageLabel(94, DEFAULT_AI_REMOVE_STAGES),
    DEFAULT_AI_REMOVE_STAGES[4].label
  );
});

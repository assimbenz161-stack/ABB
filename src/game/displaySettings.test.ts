import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_CARD_DISPLAY_SETTINGS,
  cardDisplaySettingsFromSettings,
  isRarityEffectButtonDisabled,
  shouldShowCardSubtitle,
} from './displaySettings';
import { DEFAULT_SETTINGS, sanitizeSettings } from './cardLogic';

test('cardDisplaySettingsFromSettings defaults to showing subtitles with rarity button enabled', () => {
  assert.deepEqual(cardDisplaySettingsFromSettings(undefined), DEFAULT_CARD_DISPLAY_SETTINGS);
  assert.deepEqual(cardDisplaySettingsFromSettings({}), DEFAULT_CARD_DISPLAY_SETTINGS);
  assert.deepEqual(
    cardDisplaySettingsFromSettings({
      disableSubtitleInHand: true,
      disableSubtitleInField: true,
      disableRarityEffectButton: true,
    }),
    { disableSubtitleInHand: true, disableSubtitleInField: true, disableRarityEffectButton: true }
  );
});

test('shouldShowCardSubtitle honors hand/field toggles independently; previews hide only when both disabled', () => {
  const handOnly = { disableSubtitleInHand: true, disableSubtitleInField: false };
  assert.equal(shouldShowCardSubtitle(handOnly, 'hand'), false);
  assert.equal(shouldShowCardSubtitle(handOnly, 'field'), true);
  assert.equal(shouldShowCardSubtitle(handOnly, 'preview'), true);

  const fieldOnly = { disableSubtitleInHand: false, disableSubtitleInField: true };
  assert.equal(shouldShowCardSubtitle(fieldOnly, 'hand'), true);
  assert.equal(shouldShowCardSubtitle(fieldOnly, 'field'), false);
  assert.equal(shouldShowCardSubtitle(fieldOnly, 'preview'), true);

  const both = { disableSubtitleInHand: true, disableSubtitleInField: true };
  assert.equal(shouldShowCardSubtitle(both, 'preview'), false);
  assert.equal(shouldShowCardSubtitle(undefined, 'hand'), true);
  assert.equal(shouldShowCardSubtitle(undefined, 'field'), true);
  assert.equal(shouldShowCardSubtitle(undefined, 'preview'), true);
});

test('isRarityEffectButtonDisabled reflects the toggle', () => {
  assert.equal(isRarityEffectButtonDisabled({ disableRarityEffectButton: true }), true);
  assert.equal(isRarityEffectButtonDisabled({ disableRarityEffectButton: false }), false);
  assert.equal(isRarityEffectButtonDisabled(undefined), false);
});

test('sanitizeSettings defaults and preserves the new display toggles; card-display section starts open', () => {
  const fresh = sanitizeSettings({});
  assert.equal(fresh.disableSubtitleInHand, false);
  assert.equal(fresh.disableSubtitleInField, false);
  assert.equal(fresh.disableRarityEffectButton, false);
  assert.equal(DEFAULT_SETTINGS.disableSubtitleInHand, false);
  assert.equal(DEFAULT_SETTINGS.optionsSectionsOpen['card-display'], true);

  const restored = sanitizeSettings({
    disableSubtitleInHand: true,
    disableRarityEffectButton: true,
  });
  assert.equal(restored.disableSubtitleInHand, true);
  assert.equal(restored.disableSubtitleInField, false);
  assert.equal(restored.disableRarityEffectButton, true);
});

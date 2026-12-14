import type { GameSettings } from '../types/game';

/**
 * Card-display toggles derived from GameSettings (Options → Card Text & Effect Button).
 * - disableSubtitleInHand: hide subtitle text on cards in hand
 * - disableSubtitleInField: hide subtitle text on cards on the field
 * - disableRarityEffectButton: rarity/crest button no longer toggles the effect
 *   overlay anywhere (hand, field, small/normal/big previews)
 */
export interface CardDisplaySettings {
  disableSubtitleInHand: boolean;
  disableSubtitleInField: boolean;
  disableRarityEffectButton: boolean;
}

export const DEFAULT_CARD_DISPLAY_SETTINGS: CardDisplaySettings = {
  disableSubtitleInHand: false,
  disableSubtitleInField: false,
  disableRarityEffectButton: false,
};

export function cardDisplaySettingsFromSettings(
  settings: Partial<GameSettings> | null | undefined
): CardDisplaySettings {
  return {
    disableSubtitleInHand: Boolean(settings?.disableSubtitleInHand),
    disableSubtitleInField: Boolean(settings?.disableSubtitleInField),
    disableRarityEffectButton: Boolean(settings?.disableRarityEffectButton),
  };
}

/**
 * Where a rendered card sits:
 * - 'hand': in-hand cards (+ hand-origin previews)
 * - 'field': battlefield cards (+ field-origin previews, heroes)
 * - 'preview': standalone previews with no hand/field origin (library, forge,
 *   tutorial, inspect popovers) — hidden only when disabled in BOTH places.
 */
export type CardSubtitleContext = 'hand' | 'field' | 'preview';

export function shouldShowCardSubtitle(
  settings: Partial<CardDisplaySettings> | null | undefined,
  context: CardSubtitleContext
): boolean {
  if (context === 'hand') return !settings?.disableSubtitleInHand;
  if (context === 'field') return !settings?.disableSubtitleInField;
  return !(settings?.disableSubtitleInHand && settings?.disableSubtitleInField);
}

export function isRarityEffectButtonDisabled(
  settings: Partial<CardDisplaySettings> | null | undefined
): boolean {
  return Boolean(settings?.disableRarityEffectButton);
}

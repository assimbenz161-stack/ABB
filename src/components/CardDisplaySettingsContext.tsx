import React, { createContext, useContext, useMemo } from 'react';
import type { GameSettings } from '../types/game';
import {
  DEFAULT_CARD_DISPLAY_SETTINGS,
  cardDisplaySettingsFromSettings,
  type CardDisplaySettings,
} from '../game/displaySettings';

export const CardDisplaySettingsContext = createContext<CardDisplaySettings>(
  DEFAULT_CARD_DISPLAY_SETTINGS
);

export const CardDisplaySettingsProvider: React.FC<{
  settings: Partial<GameSettings> | null | undefined;
  children: React.ReactNode;
}> = ({ settings, children }) => {
  const value = useMemo(() => cardDisplaySettingsFromSettings(settings), [settings]);
  return (
    <CardDisplaySettingsContext.Provider value={value}>
      {children}
    </CardDisplaySettingsContext.Provider>
  );
};

/** Defaults to "show subtitles, rarity button enabled" outside the provider (tests/tools). */
export function useCardDisplaySettings(): CardDisplaySettings {
  return useContext(CardDisplaySettingsContext);
}

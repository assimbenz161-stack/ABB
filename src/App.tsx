import { useCallback, useEffect, useState } from 'react';
import type {
  AppScreen,
  BackupCategoryId,
  BattleDecksState,
  CardData,
  DeletedArchiveItem,
  ForgePreset,
  FullGameBackupFile,
  GameSettings,
  TargetImpactsMap,
} from './types/game';
import {
  MAX_BATTLE_DECK_COPIES,
  MAX_BATTLE_DECK_SIZE,
  loadPersistedBattleDecks,
  loadPersistedCards,
  loadPersistedDeck,
  loadPersistedDeletedItems,
  loadPersistedDeletedSeedIds,
  loadPersistedForgePresets,
  loadPersistedSettings,
  sanitizeBattleDecksState,
  sanitizeDeletedItems,
  sanitizeSettings,
  savePersistedBattleDecks,
  savePersistedCards,
  savePersistedDeck,
  savePersistedDeletedItems,
  savePersistedDeletedSeedIds,
  savePersistedForgePresets,
  savePersistedSettings,
} from './game/cardLogic';
import {
  loadPersistedTargetImpacts,
  sanitizeTargetImpacts,
  savePersistedTargetImpacts,
} from './game/targetImpactVisuals';
import { AI_ART_PROMPTS } from './data/artRegistry';
import { SEED_CARDS } from './data/seedCards';
import {
  getAllCachedArt,
  removeCachedArt,
  requestGeneratedArt,
  setCachedArt,
} from './utils/imageCache';
import { soundEngine } from './audio/soundEngine';
import { MainMenu } from './components/MainMenu';
import { OptionsModal } from './components/OptionsModal';
import {
  CardsLibraryView,
  type ArtForgeSubTab,
  type MainCategory,
} from './components/CardsLibraryView';
import { BattleDeckBuilderView } from './components/BattleDeckBuilderView';
import { TacticalBattleView } from './components/TacticalBattleView';

export default function App() {
  const [cards, setCards] = useState<CardData[]>(() => loadPersistedCards());
  const [chosenHeroIds, setChosenHeroIds] = useState<string[]>(() =>
    loadPersistedDeck(loadPersistedCards())
  );
  const [settings, setSettings] = useState<GameSettings>(() => loadPersistedSettings());
  const [battleDecks, setBattleDecks] = useState<BattleDecksState>(() =>
    loadPersistedBattleDecks(
      loadPersistedCards(),
      loadPersistedDeck(loadPersistedCards())[0]
    )
  );
  const [targetImpacts, setTargetImpacts] = useState<TargetImpactsMap>(() =>
    loadPersistedTargetImpacts()
  );
  const [deletedItems, setDeletedItems] = useState<DeletedArchiveItem[]>(() =>
    loadPersistedDeletedItems()
  );
  const [deletedSeedIds, setDeletedSeedIds] = useState<string[]>(() =>
    loadPersistedDeletedSeedIds()
  );
  const [backupSyncKey, setBackupSyncKey] = useState(0);
  const [cachedArtMap, setCachedArtMap] = useState<Record<string, string>>({});
  const [artCacheReady, setArtCacheReady] = useState(false);

  const [screen, setScreen] = useState<AppScreen>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const auto = params.get('autostart');
      if (auto === 'battle' || auto === '1' || auto === 'duel') return 'battle-grid';
    }
    return 'title';
  });
  const [optionsOpen, setOptionsOpen] = useState(false);
  const [librariesNav, setLibrariesNav] = useState<{
    mainCategory: MainCategory;
    artForgeSubTab?: ArtForgeSubTab;
    key: number;
  }>({ mainCategory: 'core-principles', key: 0 });

  // Keep the in-memory card list in sync with the bundled seed set, skipping
  // any seed cards the player explicitly deleted into the Deleted Stuff archive.
  useEffect(() => {
    const known = new Set(cards.map((c) => c.id));
    const deletedSeeds = new Set(deletedSeedIds);
    const missing = SEED_CARDS.filter((c) => !known.has(c.id) && !deletedSeeds.has(c.id));
    if (missing.length === 0) return;
    const merged = [...cards, ...missing];
    setCards(merged);
    savePersistedCards(merged);
  }, [cards, deletedSeedIds]);

  // Hydrate IndexedDB artwork cache on startup
  useEffect(() => {
    let active = true;
    (async () => {
      const existing = await getAllCachedArt();
      if (!active) return;
      setCachedArtMap(existing);
      setArtCacheReady(true);
    })();

    return () => {
      active = false;
    };
  }, []);

  // Apply sound volume and ambient soundscape scene on mount and change
  useEffect(() => {
    soundEngine.setVolume(settings.soundVolume);
    soundEngine.setAmbientEnabled(settings.ambientEnabled);
  }, [settings.soundVolume, settings.ambientEnabled]);

  useEffect(() => {
    if (screen === 'battle' || screen === 'battle-grid') {
      soundEngine.setAmbientScene('battle');
    } else if (screen === 'title') {
      soundEngine.setAmbientScene('menu');
    } else {
      soundEngine.setAmbientScene('off');
    }
  }, [screen]);

  // Sync body state attribute
  useEffect(() => {
    if (screen === 'title') {
      document.body.dataset.state = 'title';
    } else if (screen !== 'battle' && screen !== 'battle-grid') {
      document.body.dataset.state = 'menu';
    }
  }, [screen]);

  const handleRegenerateArt = useCallback(async (key: string, prompt: string) => {
    const spec = AI_ART_PROMPTS[key];
    const ratio = spec?.aspectRatio ?? '1:1';
    const url = await requestGeneratedArt(prompt || spec?.prompt || key, ratio);
    await setCachedArt(key, url);
    setCachedArtMap((prev) => ({ ...prev, [key]: url }));
  }, []);

  const handleUploadArtKey = useCallback(async (key: string, dataUrl: string) => {
    await setCachedArt(key, dataUrl);
    setCachedArtMap((prev) => ({ ...prev, [key]: dataUrl }));
  }, []);

  const handleResetArtKey = useCallback(async (key: string) => {
    await removeCachedArt(key);
    setCachedArtMap((prev) => {
      const next = { ...prev };
      delete next[key];
      return next;
    });
  }, []);

  const handleAssignArtKey = useCallback(async (targetKey: string, url: string) => {
    await setCachedArt(targetKey, url);
    setCachedArtMap((prev) => ({ ...prev, [targetKey]: url }));
  }, []);

  const handleUpdateSettings = (next: GameSettings) => {
    setSettings(next);
  };

  // Persist every settings change as it happens, so no change is lost.
  useEffect(() => {
    savePersistedSettings(settings);
  }, [settings]);

  // Expose the POWER badge tuning as CSS variables, so every big card follows it.
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--power-badge-scale', String(settings.powerBadgeScale));
    root.style.setProperty('--power-badge-offset-x', `${settings.powerBadgeOffsetX}px`);
    root.style.setProperty('--power-badge-offset-y', `${settings.powerBadgeOffsetY}px`);
    // The field scroll wheel follows its own size and opacity settings.
    root.style.setProperty('--scroll-wheel-scale', String(settings.scrollWheelScale ?? 1));
    root.style.setProperty('--scroll-wheel-opacity', String(settings.scrollWheelOpacity ?? 1));
    // How long a summoned monster waits before its grow pop starts.
    root.style.setProperty('--summon-enlarge-delay', `${settings.summonEnlargeDelayMs ?? 150}ms`);
  }, [
    settings.powerBadgeScale,
    settings.powerBadgeOffsetX,
    settings.powerBadgeOffsetY,
    settings.scrollWheelScale,
    settings.scrollWheelOpacity,
    settings.summonEnlargeDelayMs,
  ]);

  const handleSaveCustomCard = (newCard: CardData) => {
    setCards((prev) => {
      const updated = [newCard, ...prev];
      savePersistedCards(updated);
      return updated;
    });
  };

  const handleUpdateCustomCard = (updatedCard: CardData) => {
    setCards((prev) => {
      const updated = prev.map((c) => (c.id === updatedCard.id ? updatedCard : c));
      savePersistedCards(updated);
      return updated;
    });
  };

  const handleAddCardToBattleDeck = (cardId: string): boolean => {
    const deck = battleDecks.decks[battleDecks.equippedIndex];
    if (!deck) return false;
    const copies = deck.cardIds.filter((id) => id === cardId).length;
    if (copies >= MAX_BATTLE_DECK_COPIES || deck.cardIds.length >= MAX_BATTLE_DECK_SIZE) {
      return false;
    }
    const next: BattleDecksState = {
      decks: battleDecks.decks.map((d, i) =>
        i === battleDecks.equippedIndex ? { ...d, cardIds: [...d.cardIds, cardId] } : d
      ),
      equippedIndex: battleDecks.equippedIndex,
    };
    setBattleDecks(next);
    savePersistedBattleDecks(next);
    return true;
  };

  const handleDeleteCustomCard = (cardId: string) => {
    const deletedCard = cards.find((c) => c.id === cardId);
    if (deletedCard) {
      const archived: DeletedArchiveItem = {
        id: `deleted-card-${deletedCard.id}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        deletedAt: Date.now(),
        kind: 'card',
        card: deletedCard,
      };
      setDeletedItems((prev) => {
        const next = [archived, ...prev];
        savePersistedDeletedItems(next);
        return next;
      });
    }

    if (SEED_CARDS.some((s) => s.id === cardId)) {
      setDeletedSeedIds((prev) => {
        if (prev.includes(cardId)) return prev;
        const next = [...prev, cardId];
        savePersistedDeletedSeedIds(next);
        return next;
      });
    }

    setCards((prev) => {
      const updated = prev.filter((c) => c.id !== cardId);
      savePersistedCards(updated);
      setChosenHeroIds((prevDeck) => {
        const filtered = prevDeck.filter((id) => id !== cardId);
        const fallback = filtered.length > 0 ? filtered : [updated[0]?.id].filter(Boolean);
        savePersistedDeck(fallback);
        return fallback;
      });
      setBattleDecks((prev) => {
        const next: BattleDecksState = {
          decks: prev.decks.map((deck) => ({
            ...deck,
            leadHeroId:
              deck.leadHeroId === cardId ? updated[0]?.id ?? '' : deck.leadHeroId,
            cardIds: deck.cardIds.filter((id) => id !== cardId),
          })),
          equippedIndex: Math.min(prev.equippedIndex, Math.max(0, prev.decks.length - 1)),
        };
        savePersistedBattleDecks(next);
        return next;
      });
      return updated;
    });
  };

  const handleArchiveDeletedPreset = useCallback((preset: ForgePreset) => {
    const archived: DeletedArchiveItem = {
      id: `deleted-preset-${preset.id}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      deletedAt: Date.now(),
      kind: 'forge-preset',
      preset,
    };
    setDeletedItems((prev) => {
      const next = [archived, ...prev];
      savePersistedDeletedItems(next);
      return next;
    });
  }, []);

  const handleRestoreDeletedItem = useCallback(
    (deletedItemId: string) => {
      const target = deletedItems.find((item) => item.id === deletedItemId);
      if (!target) return;

      if (target.kind === 'card') {
        if (SEED_CARDS.some((s) => s.id === target.card.id)) {
          setDeletedSeedIds((prev) => {
            if (!prev.includes(target.card.id)) return prev;
            const next = prev.filter((id) => id !== target.card.id);
            savePersistedDeletedSeedIds(next);
            return next;
          });
        }
        setCards((prev) => {
          const exists = prev.some((c) => c.id === target.card.id);
          const updated = exists
            ? prev.map((c) => (c.id === target.card.id ? target.card : c))
            : [target.card, ...prev];
          savePersistedCards(updated);
          return updated;
        });
      } else if (target.kind === 'forge-preset') {
        const existingPresets = loadPersistedForgePresets();
        const exists = existingPresets.some((p) => p.id === target.preset.id);
        const nextPresets = exists
          ? existingPresets.map((p) => (p.id === target.preset.id ? target.preset : p))
          : [target.preset, ...existingPresets];
        savePersistedForgePresets(nextPresets);
      }

      setDeletedItems((prev) => {
        const next = prev.filter((item) => item.id !== deletedItemId);
        savePersistedDeletedItems(next);
        return next;
      });
    },
    [deletedItems]
  );

  const handleExportBackup = useCallback(
    (selected: Record<BackupCategoryId, boolean>): FullGameBackupFile => {
      const categories = (
        ['settings', 'decks', 'cards', 'targetImpacts', 'deletedItems', 'customArt'] as BackupCategoryId[]
      ).filter((cat) => selected[cat]);

      const backup: FullGameBackupFile = {
        format: 'abyssal-legends-full-backup',
        version: 2,
        exportedAt: new Date().toISOString(),
        categories,
      };

      if (selected.settings) {
        backup.settings = settings;
      }
      if (selected.decks) {
        backup.battleDecks = battleDecks;
        backup.chosenHeroIds = chosenHeroIds;
      }
      if (selected.cards) {
        backup.cards = cards;
        backup.forgePresets = loadPersistedForgePresets();
        backup.deletedSeedIds = deletedSeedIds;
      }
      if (selected.targetImpacts) {
        backup.targetImpacts = targetImpacts;
      }
      if (selected.deletedItems) {
        backup.deletedItems = deletedItems;
      }
      if (selected.customArt) {
        backup.customArt = cachedArtMap;
        try {
          const rawKeys = localStorage.getItem('saved_custom_card_back_keys');
          if (rawKeys) {
            const parsedKeys = JSON.parse(rawKeys);
            if (Array.isArray(parsedKeys)) {
              backup.customCardBackKeys = parsedKeys.filter(
                (k): k is string => typeof k === 'string' && k.length > 0
              );
            }
          }
        } catch {
          // Ignore malformed localStorage entry
        }
      }

      return backup;
    },
    [
      settings,
      battleDecks,
      chosenHeroIds,
      cards,
      deletedSeedIds,
      targetImpacts,
      deletedItems,
      cachedArtMap,
    ]
  );

  const handleImportBackup = useCallback(
    async (
      rawJson: unknown,
      selected: Record<BackupCategoryId, boolean>
    ): Promise<{
      importedCategories: BackupCategoryId[];
      availableCategories: BackupCategoryId[];
    }> => {
      if (!rawJson || typeof rawJson !== 'object') {
        throw new Error('Invalid backup format');
      }

      const obj = rawJson as Record<string, unknown>;

      // Legacy v1 settings-only JSON backup
      if (obj.format === 'abyssal-legends-settings' && obj.settings !== undefined) {
        const availableCategories: BackupCategoryId[] = ['settings'];
        if (!selected.settings) {
          return { importedCategories: [], availableCategories };
        }
        const restored = sanitizeSettings(obj.settings);
        soundEngine.setVolume(restored.soundVolume);
        setSettings(restored);
        return { importedCategories: ['settings'], availableCategories };
      }

      if (obj.format !== 'abyssal-legends-full-backup') {
        throw new Error('Invalid backup format');
      }

      const availableCategories: BackupCategoryId[] = [];
      if (obj.settings !== undefined) availableCategories.push('settings');
      if (obj.battleDecks !== undefined || obj.chosenHeroIds !== undefined) {
        availableCategories.push('decks');
      }
      if (Array.isArray(obj.cards) || Array.isArray(obj.forgePresets)) {
        availableCategories.push('cards');
      }
      if (obj.targetImpacts !== undefined) availableCategories.push('targetImpacts');
      if (Array.isArray(obj.deletedItems)) availableCategories.push('deletedItems');
      if (
        (obj.customArt && typeof obj.customArt === 'object' && !Array.isArray(obj.customArt)) ||
        Array.isArray(obj.customCardBackKeys)
      ) {
        availableCategories.push('customArt');
      }

      if (availableCategories.length === 0) {
        throw new Error('Invalid backup format');
      }

      const importedCategories: BackupCategoryId[] = [];
      let activeCardsPool = cards;
      let shouldBumpSyncKey = false;

      // 1) Cards & Forged Cards must be restored first so deck validation uses the imported pool
      if (selected.cards && availableCategories.includes('cards')) {
        if (Array.isArray(obj.cards)) {
          const validCards = obj.cards.filter(
            (c): c is CardData =>
              Boolean(c && typeof c === 'object' && typeof (c as CardData).id === 'string' && typeof (c as CardData).name === 'string')
          );
          if (validCards.length > 0 || obj.cards.length === 0) {
            activeCardsPool = validCards;
            setCards(validCards);
            savePersistedCards(validCards);
          }
        }
        if (Array.isArray(obj.deletedSeedIds)) {
          const validSeedIds = obj.deletedSeedIds.filter(
            (id): id is string => typeof id === 'string' && id.length > 0
          );
          setDeletedSeedIds(validSeedIds);
          savePersistedDeletedSeedIds(validSeedIds);
        }
        if (Array.isArray(obj.forgePresets)) {
          const validPresets = obj.forgePresets.filter(
            (p): p is ForgePreset =>
              Boolean(p && typeof p === 'object' && typeof (p as ForgePreset).id === 'string' && typeof (p as ForgePreset).name === 'string')
          );
          savePersistedForgePresets(validPresets);
        }
        importedCategories.push('cards');
        shouldBumpSyncKey = true;
      }

      // 2) Decks Backup
      if (selected.decks && availableCategories.includes('decks')) {
        if (obj.battleDecks !== undefined) {
          const restoredDecks = sanitizeBattleDecksState(obj.battleDecks, activeCardsPool);
          if (restoredDecks) {
            setBattleDecks(restoredDecks);
            savePersistedBattleDecks(restoredDecks);
          }
        }
        if (Array.isArray(obj.chosenHeroIds)) {
          const validHeroIds = obj.chosenHeroIds
            .filter(
              (id): id is string =>
                typeof id === 'string' && activeCardsPool.some((c) => c.id === id)
            )
            .slice(0, 3);
          const nextHeroes =
            validHeroIds.length > 0
              ? validHeroIds
              : activeCardsPool[0]?.id
                ? [activeCardsPool[0].id]
                : [];
          setChosenHeroIds(nextHeroes);
          savePersistedDeck(nextHeroes);
        }
        importedCategories.push('decks');
      }

      // 3) Settings Backup
      if (selected.settings && obj.settings !== undefined) {
        const restored = sanitizeSettings(obj.settings);
        soundEngine.setVolume(restored.soundVolume);
        setSettings(restored);
        importedCategories.push('settings');
      }

      // 4) Target Impacts & Effects
      if (selected.targetImpacts && obj.targetImpacts !== undefined) {
        const restoredImpacts = sanitizeTargetImpacts(obj.targetImpacts);
        setTargetImpacts(restoredImpacts);
        savePersistedTargetImpacts(restoredImpacts);
        importedCategories.push('targetImpacts');
      }

      // 5) Deleted Stuff Archive
      if (selected.deletedItems && Array.isArray(obj.deletedItems)) {
        const restoredDeleted = sanitizeDeletedItems(obj.deletedItems);
        setDeletedItems(restoredDeleted);
        savePersistedDeletedItems(restoredDeleted);
        importedCategories.push('deletedItems');
      }

      // 6) Custom Artwork & Card Backs
      if (selected.customArt && availableCategories.includes('customArt')) {
        if (obj.customArt && typeof obj.customArt === 'object' && !Array.isArray(obj.customArt)) {
          const importedArt: Record<string, string> = {};
          for (const [key, value] of Object.entries(obj.customArt as Record<string, unknown>)) {
            if (typeof key === 'string' && key.length > 0 && typeof value === 'string' && value.length > 0) {
              importedArt[key] = value;
              await setCachedArt(key, value);
            }
          }
          if (Object.keys(importedArt).length > 0) {
            setCachedArtMap((prev) => ({ ...prev, ...importedArt }));
          }
        }
        if (Array.isArray(obj.customCardBackKeys)) {
          const validKeys = obj.customCardBackKeys.filter(
            (k): k is string => typeof k === 'string' && k.length > 0
          );
          try {
            localStorage.setItem('saved_custom_card_back_keys', JSON.stringify(validKeys));
          } catch {
            // Ignore
          }
        }
        importedCategories.push('customArt');
        shouldBumpSyncKey = true;
      }

      if (shouldBumpSyncKey) {
        setBackupSyncKey((k) => k + 1);
      }

      return { importedCategories, availableCategories };
    },
    [cards]
  );



  const handlePersistBattleDecks = (state: BattleDecksState) => {
    setBattleDecks(state);
    savePersistedBattleDecks(state);
  };

  const equippedBattleDeck = battleDecks.decks[battleDecks.equippedIndex];

  const handleToggleMute = () => {
    const nextVol = settings.soundVolume === 0 ? 70 : 0;
    handleUpdateSettings({ ...settings, soundVolume: nextVol });
  };

  const handleToggleAmbient = () => {
    handleUpdateSettings({ ...settings, ambientEnabled: !settings.ambientEnabled });
  };

  if (!artCacheReady) {
    return (
      <div className="min-h-screen w-full bg-[#090b10] flex flex-col items-center justify-center p-6 text-center">
        <div className="fantasy-panel rounded-xl px-8 py-6 space-y-2">
          <div className="font-display text-xl font-bold tracking-[0.18em] text-[#f3cf88]">
            ABYSSAL LEGENDS
          </div>
          <p className="text-xs text-[#b8aa93]">Awakening dark fantasy archives...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      {screen === 'title' && (
        <MainMenu
          adminActivated={settings.adminActivated}
          chosenHeroCount={chosenHeroIds.length}
          menuBackgroundUrl={cachedArtMap['bg-menu']}
          onStartPlay={() => {
            soundEngine.playModalOpen();
            setScreen('battle-grid');
          }}
          onDeckEdit={() => setScreen('battle-deck-edit')}
          onOpenOptions={() => {
            soundEngine.playModalOpen();
            setOptionsOpen(true);
          }}
          onOpenLibraries={() => setScreen('libraries')}
        />
      )}

      {screen === 'libraries' && (
        <CardsLibraryView
          cards={cards}
          cachedArtMap={cachedArtMap}
          onRegenerateArt={handleRegenerateArt}
          onUploadArtKey={handleUploadArtKey}
          onResetArtKey={handleResetArtKey}
          onAssignArtKey={handleAssignArtKey}
          onBack={() => setScreen('title')}
          onDeleteCustomCard={handleDeleteCustomCard}
          deletedItems={deletedItems}
          externalPresetsSyncKey={backupSyncKey}
          onArchiveDeletedPreset={handleArchiveDeletedPreset}
          onRestoreDeletedItem={handleRestoreDeletedItem}
          onUpdateCard={handleUpdateCustomCard}
          onSaveCard={handleSaveCustomCard}
          onAddToBattleDeck={handleAddCardToBattleDeck}
          equippedBattleDeckName={equippedBattleDeck?.name}
          equippedBattleDeckCount={equippedBattleDeck?.cardIds.length ?? 0}
          initialNavigation={librariesNav}
          targetImpacts={targetImpacts}
          onUpdateTargetImpacts={(next) => {
            setTargetImpacts(next);
            savePersistedTargetImpacts(next);
          }}
        />
      )}

      {screen === 'battle-deck-edit' && (
        <BattleDeckBuilderView
          cards={cards}
          cachedArtMap={cachedArtMap}
          battleDecks={battleDecks}
          onPersist={handlePersistBattleDecks}
          onBack={() => setScreen('title')}
          onEnterBattle={(state) => {
            handlePersistBattleDecks(state);
            setScreen('battle-grid');
          }}
        />
      )}

      {screen === 'battle-grid' && (
        <TacticalBattleView
          key={
            equippedBattleDeck
              ? `${equippedBattleDeck.leadHeroId}|${equippedBattleDeck.cardIds.join(',')}`
              : 'default-battle-deck'
          }
          allCards={cards}
          chosenHeroIds={chosenHeroIds}
          battleDeckCardIds={equippedBattleDeck?.cardIds}
          battleLeadHeroId={equippedBattleDeck?.leadHeroId}
          cachedArtMap={cachedArtMap}
          settings={settings}
          targetImpacts={targetImpacts}
          onExitToMenu={() => setScreen('title')}
          onOpenSettings={() => setOptionsOpen(true)}
          onGameStateChange={(state) => {
            document.body.dataset.state = state;
          }}
        />
      )}

      <OptionsModal
        isOpen={optionsOpen}
        settings={settings}
        onUpdateSettings={handleUpdateSettings}
        onClose={() => setOptionsOpen(false)}
        onOpenCardForge={() => {
          setOptionsOpen(false);
          setLibrariesNav({
            mainCategory: 'art-forge',
            artForgeSubTab: 'card-forge',
            key: Date.now(),
          });
          setScreen('libraries');
        }}
        onOpenLibraries={() => {
          setOptionsOpen(false);
          setScreen('libraries');
        }}
        battleMode={screen === 'battle-grid'}
        backupCounts={{
          decks: battleDecks.decks.length,
          cards: cards.length,
          forgedCards: cards.filter((c) => c.isCustom).length,
          forgePresets: optionsOpen ? loadPersistedForgePresets().length : 0,
          deletedItems: deletedItems.length,
          customArt: Object.keys(cachedArtMap).length,
        }}
        onExportBackup={handleExportBackup}
        onImportBackup={handleImportBackup}
      />
    </>
  );
}

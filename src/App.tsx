import { useCallback, useEffect, useState } from 'react';
import type {
  AppScreen,
  BattleDecksState,
  CardData,
  GameSettings,
  TargetImpactsMap,
} from './types/game';
import {
  MAX_BATTLE_DECK_COPIES,
  MAX_BATTLE_DECK_SIZE,
  loadPersistedBattleDecks,
  loadPersistedCards,
  loadPersistedDeck,
  loadPersistedSettings,
  savePersistedBattleDecks,
  savePersistedCards,
  savePersistedDeck,
  savePersistedSettings,
} from './game/cardLogic';
import {
  loadPersistedTargetImpacts,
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

  // Keep the in-memory card list in sync with the bundled seed set. A tab left
  // open across an update keeps the card list created at mount, so newly
  // shipped seed cards (like ABYSSAL ORACLE) would otherwise be invisible in
  // the deck builders until a hard refresh.
  useEffect(() => {
    const known = new Set(cards.map((c) => c.id));
    const missing = SEED_CARDS.filter((c) => !known.has(c.id));
    if (missing.length === 0) return;
    const merged = [...cards, ...missing];
    setCards(merged);
    savePersistedCards(merged);
  }, [cards]);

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
      />
    </>
  );
}

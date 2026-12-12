import test from 'node:test';
import assert from 'node:assert/strict';
import {
  beginNextPlayerTurn,
  CENTER_SLOT_INDEX,
  checkBattleGridVictory,
  createInitialBattleGridState,
  getCardSummonPowerCost,
  getTurnMaxPower,
  GRID_SLOT_COUNT,
  moveOrSwapBoardUnit,
  pickEnemyAttackPair,
  pickEnemySummonHandIndex,
  pickEnemySummonSlot,
  processBoardTargetImpactTicks,
  resolveBoardUnitAttack,
  resolveBoardUnitSupportAction,
  resolveBoardWheelEffectTrigger,
  summonCardToSlot,
} from './battleGridLogic';
import { DEFAULT_TARGET_IMPACTS } from './targetImpactVisuals';
import { roundStat } from './cardLogic';
import { SEED_CARDS } from '../data/seedCards';

test('createInitialBattleGridState places initial hero and enemy commander in Center Slot 5 (index 4)', () => {
  const state = createInitialBattleGridState(SEED_CARDS, ['card-shadow-fiend', 'card-solar-valkyrie']);
  assert.equal(state.playerBoard.length, GRID_SLOT_COUNT);
  assert.equal(state.enemyBoard.length, GRID_SLOT_COUNT);
  assert.equal(state.playerBoard[CENTER_SLOT_INDEX]?.card.id, 'card-shadow-fiend');
  assert.equal(state.playerBoard[CENTER_SLOT_INDEX]?.isCommander, true);
  assert.equal(state.enemyBoard[CENTER_SLOT_INDEX]?.card.id, 'card-abyssal-titan');
  assert.equal(state.enemyBoard[CENTER_SLOT_INDEX]?.isCommander, true);
  assert.equal(state.playerHand.length, 5);
  assert.equal(state.playerDeck.length, 20);
  assert.equal(state.enemyHand.length, 5);
  assert.equal(state.enemyDeck.length, 24);
});

test('summonCardToSlot summons bare cards with zero hidden effects, and triggers wheel-assigned summon-burst / summon-bless', () => {
  const state = createInitialBattleGridState(SEED_CARDS, ['card-shadow-fiend']);
  // Bare Shadow Fiend & bare Abyssal Oracle summon cleanly with zero events and zero draws
  const oracle = SEED_CARDS.find((c) => c.id === 'card-abyssal-oracle')!;
  const bareHandState = {
    ...state,
    playerHand: [oracle, ...state.playerHand.slice(1)],
  };

  const bareRes = summonCardToSlot(bareHandState, 'player', 0, 3, 'p-unit-bare', false, {
    allCardsCostOnePower: true,
  });
  assert.equal(bareRes.summoned, true);
  assert.equal(bareRes.nextState.playerBoard[3]?.card.id, 'card-abyssal-oracle');
  assert.equal(bareRes.nextState.playerHand.length, 4);
  assert.equal(bareRes.drawn, 0);
  assert.equal(bareRes.intendedDraw, 0);
  assert.equal(bareRes.events.length, 0);
  assert.equal(bareRes.nextState.enemyBoard[4]?.currentHealth, 265);

  // When a card has summon-burst assigned in its wheel slots, summoning triggers it
  const burstCard = {
    ...SEED_CARDS[0],
    power: 2,
    effectSlots: [
      { slotNumber: 1 as const, effectId: 'strike' as const, enabled: true, durationMs: 1500 },
      { slotNumber: 2 as const, effectId: 'summon-burst' as const, enabled: true, durationMs: 1500, value: 150 },
      { slotNumber: 3 as const, effectId: null, enabled: false, durationMs: 1500 },
      { slotNumber: 4 as const, effectId: null, enabled: false, durationMs: 1500 },
      { slotNumber: 5 as const, effectId: null, enabled: false, durationMs: 1500 },
    ],
  };
  const burstHandState = {
    ...state,
    playerHand: [burstCard, ...state.playerHand.slice(1)],
  };
  const burstRes = summonCardToSlot(burstHandState, 'player', 0, 3, 'p-unit-burst');
  assert.equal(burstRes.summoned, true);
  assert.equal(burstRes.nextState.playerPower, 0);
  assert.equal(burstRes.nextState.enemyBoard[4]?.currentHealth, 265 - 150);
  assert.equal(burstRes.events[0]?.damage, 150);
});

test('resolveBoardUnitAttack deals damage, marks attacker spent, moves KO card to Graveyard, and detects Victory', () => {
  const state = createInitialBattleGridState(SEED_CARDS, ['card-shadow-fiend']);
  // Drop enemy commander HP low so one Shadow Fiend strike finishes it
  state.enemyBoard[CENTER_SLOT_INDEX] = {
    ...state.enemyBoard[CENTER_SLOT_INDEX]!,
    currentHealth: 20,
  };

  const atk = resolveBoardUnitAttack(state, 'player', CENTER_SLOT_INDEX, CENTER_SLOT_INDEX);
  assert.ok(atk.event);
  assert.equal(atk.event?.ko, true);
  assert.equal(atk.nextState.enemyBoard[CENTER_SLOT_INDEX], null);
  assert.equal(atk.nextState.enemyGraveyard.length, 1);
  assert.equal(atk.nextState.playerBoard[CENTER_SLOT_INDEX]?.hasAttacked, true);

  const outcome = checkBattleGridVictory(atk.nextState);
  assert.equal(outcome.finished, true);
  assert.equal(outcome.victory, true);
});

test('AI picks strategic summon slot, targets player units, and beginNextPlayerTurn draws and refreshes', () => {
  let state = createInitialBattleGridState(SEED_CARDS, ['card-shadow-fiend']);
  // Summon player unit in slot 2
  state = summonCardToSlot(state, 'player', 0, 2, 'p-1', false, {
    allCardsCostOnePower: true,
  }).nextState;

  const summonSlot = pickEnemySummonSlot(state);
  assert.equal(summonSlot, 2); // Mirrors player slot 2

  const atkPair = pickEnemyAttackPair(state);
  assert.deepEqual(atkPair, { attackerSlot: 4, targetSlot: 4 });

  const spent = resolveBoardUnitAttack(state, 'player', 4, 4).nextState;
  assert.equal(spent.playerBoard[4]?.hasAttacked, true);

  const nextTurn = beginNextPlayerTurn(spent);
  assert.equal(nextTurn.turnNumber, 2);
  assert.equal(nextTurn.playerBoard[4]?.hasAttacked, false);
  assert.equal(nextTurn.playerHand.length, 5); // drew 1 back up from 4 -> 5
  assert.equal(nextTurn.playerDeck.length, 19);
});

test('moveOrSwapBoardUnit moves units to empty slots and swaps occupied slots across all 9 fields', () => {
  let state = createInitialBattleGridState(SEED_CARDS, ['card-shadow-fiend']);
  // Summon a monster to slot 2 (index 2)
  state = summonCardToSlot(state, 'player', 0, 2, 'p-unit-a', false, {
    allCardsCostOnePower: true,
  }).nextState;
  const summonedCardId = state.playerBoard[2]!.card.id;

  // Move monster from slot 2 -> empty slot 7
  const movedRes = moveOrSwapBoardUnit(state, 'player', 2, 7);
  assert.equal(movedRes.moved, true);
  assert.equal(movedRes.action, 'move');
  assert.equal(movedRes.nextState.playerBoard[2], null);
  assert.equal(movedRes.nextState.playerBoard[7]?.card.id, summonedCardId);

  // Swap monster in slot 7 with commander in slot 4
  const swapRes = moveOrSwapBoardUnit(movedRes.nextState, 'player', 7, 4);
  assert.equal(swapRes.moved, true);
  assert.equal(swapRes.action, 'swap');
  assert.equal(swapRes.nextState.playerBoard[4]?.card.id, summonedCardId);
  assert.equal(swapRes.nextState.playerBoard[7]?.card.id, 'card-shadow-fiend');
  assert.equal(swapRes.nextState.playerBoard[7]?.isCommander, true);

  // Reject no-op or out-of-range
  const invalidRes = moveOrSwapBoardUnit(swapRes.nextState, 'player', 0, 4);
  assert.equal(invalidRes.moved, false);
  assert.equal(invalidRes.action, 'none');
});

test('resolveBoardUnitAttack applies distinct wheel mode effects (heal, curse, lightning) and colors', () => {
  const baseState = createInitialBattleGridState(SEED_CARDS, ['card-shadow-fiend']);
  // Injure player commander slightly so heal mode can restore HP
  baseState.playerBoard[CENTER_SLOT_INDEX] = {
    ...baseState.playerBoard[CENTER_SLOT_INDEX]!,
    currentHealth: 150,
  };

  const healAtk = resolveBoardUnitAttack(baseState, 'player', CENTER_SLOT_INDEX, CENTER_SLOT_INDEX, 'heal');
  assert.equal(healAtk.event?.mode, 'heal');
  assert.equal(healAtk.event?.color, '#38bdf8');
  assert.ok((healAtk.event?.selfHeal ?? 0) > 0);
  assert.ok((healAtk.nextState.playerBoard[CENTER_SLOT_INDEX]?.currentHealth ?? 0) > 150);

  const curseAtk = resolveBoardUnitAttack(baseState, 'player', CENTER_SLOT_INDEX, CENTER_SLOT_INDEX, 'curse');
  assert.equal(curseAtk.event?.mode, 'curse');
  assert.equal(curseAtk.event?.color, '#c084fc');
  assert.ok(
    (curseAtk.nextState.enemyBoard[CENTER_SLOT_INDEX]?.attack ?? 9999) <
      (baseState.enemyBoard[CENTER_SLOT_INDEX]?.attack ?? 0)
  );

  const lightningAtk = resolveBoardUnitAttack(baseState, 'player', CENTER_SLOT_INDEX, CENTER_SLOT_INDEX, 'lightning');
  assert.equal(lightningAtk.event?.mode, 'lightning');
  assert.ok((lightningAtk.event?.damage ?? 0) > (healAtk.event?.damage ?? 0));
});

test('resolveBoardUnitSupportAction heals or shields injured friendly allies on the field', () => {
  let state = createInitialBattleGridState(SEED_CARDS, ['card-shadow-fiend']);
  state = summonCardToSlot(state, 'player', 0, 2, 'p-ally-1', false, {
    allCardsCostOnePower: true,
  }).nextState;
  const allyBefore = Math.max(10, Math.round((state.playerBoard[2]?.maxHealth ?? 100) * 0.4));
  state.playerBoard[2] = {
    ...state.playerBoard[2]!,
    currentHealth: allyBefore,
  };

  const healed = resolveBoardUnitSupportAction(state, 'player', CENTER_SLOT_INDEX, 2, 'heal');
  assert.ok(healed.event);
  assert.equal(healed.event?.mode, 'heal');
  assert.ok((healed.event?.heal ?? 0) > 0);
  assert.ok((healed.nextState.playerBoard[2]?.currentHealth ?? 0) > allyBefore);
  assert.equal(healed.nextState.playerBoard[CENTER_SLOT_INDEX]?.hasAttacked, true);
});

test('resolveBoardWheelEffectTrigger executes tweaked draw (5 cards), heal, shield, burn, curse, overcharge, and new gallery effects', () => {
  const base = createInitialBattleGridState(SEED_CARDS, ['card-shadow-fiend']);

  // DRAW tweaked to 5 cards on a 4-card hand (under MAX_HAND_SIZE = 10)
  const oracleUnit = {
    ...base.playerBoard[CENTER_SLOT_INDEX]!,
    card: {
      ...SEED_CARDS.find((c) => c.id === 'card-abyssal-oracle')!,
      effectSlots: [
        { slotNumber: 1 as const, effectId: 'strike' as const, enabled: true, durationMs: 1500 },
        { slotNumber: 2 as const, effectId: 'draw' as const, enabled: true, durationMs: 1500, value: 5 },
        { slotNumber: 3 as const, effectId: null, enabled: false, durationMs: 1500 },
        { slotNumber: 4 as const, effectId: null, enabled: false, durationMs: 1500 },
        { slotNumber: 5 as const, effectId: null, enabled: false, durationMs: 1500 },
      ],
    },
  };
  const fourCardHandState = {
    ...base,
    playerHand: base.playerHand.slice(0, 4),
    playerBoard: base.playerBoard.map((u, idx) => (idx === CENTER_SLOT_INDEX ? oracleUnit : u)),
  };
  const drawRes = resolveBoardWheelEffectTrigger(fourCardHandState, 'player', CENTER_SLOT_INDEX, 'draw', false);
  assert.equal(drawRes.triggered, true);
  assert.equal(drawRes.intendedDraw, 5);
  assert.equal(drawRes.nextState.playerHand.length, 9);
  assert.equal(drawRes.nextState.playerBoard[CENTER_SLOT_INDEX]?.hasAttacked, true);

  // HEAL (+200 HP to wounded caster)
  const wounded = {
    ...base,
    playerBoard: base.playerBoard.map((u, idx) =>
      idx === CENTER_SLOT_INDEX && u ? { ...u, currentHealth: 50 } : u
    ),
  };
  const healRes = resolveBoardWheelEffectTrigger(wounded, 'player', CENTER_SLOT_INDEX, 'heal');
  assert.equal(healRes.triggered, true);
  assert.equal(healRes.event?.heal, 200);
  assert.equal(healRes.nextState.playerBoard[CENTER_SLOT_INDEX]?.currentHealth, 250);

  // SHIELD (+180 Shield fortify)
  const shieldRes = resolveBoardWheelEffectTrigger(base, 'player', CENTER_SLOT_INDEX, 'shield');
  assert.equal(shieldRes.triggered, true);
  assert.equal(shieldRes.event?.shieldAmount, 180);
  assert.equal(
    shieldRes.nextState.playerBoard[CENTER_SLOT_INDEX]?.currentHealth,
    (base.playerBoard[CENTER_SLOT_INDEX]?.currentHealth ?? 0) + 180
  );

  // BURN (deals damage + burn bonus to opposing enemy)
  const burnRes = resolveBoardWheelEffectTrigger(base, 'player', CENTER_SLOT_INDEX, 'burn');
  assert.equal(burnRes.triggered, true);
  assert.ok((burnRes.event?.damage ?? 0) > 0);
  assert.ok(
    (burnRes.nextState.enemyBoard[CENTER_SLOT_INDEX]?.currentHealth ?? 9999) <
      (base.enemyBoard[CENTER_SLOT_INDEX]?.currentHealth ?? 0)
  );

  // CURSE (-25% Enemy ATK)
  const curseRes = resolveBoardWheelEffectTrigger(base, 'player', CENTER_SLOT_INDEX, 'curse');
  assert.equal(curseRes.triggered, true);
  assert.equal(
    curseRes.nextState.enemyBoard[CENTER_SLOT_INDEX]?.attack,
    Math.round((base.enemyBoard[CENTER_SLOT_INDEX]?.attack ?? 0) * 0.75)
  );

  // OVERCHARGE (+35% caster ATK + strike damage)
  const overRes = resolveBoardWheelEffectTrigger(base, 'player', CENTER_SLOT_INDEX, 'overcharge');
  assert.equal(overRes.triggered, true);
  assert.equal(
    overRes.nextState.playerBoard[CENTER_SLOT_INDEX]?.attack,
    Math.round((base.playerBoard[CENTER_SLOT_INDEX]?.attack ?? 0) * 1.35)
  );
  assert.ok((overRes.event?.damage ?? 0) > 0);

  // BLOOD LEECH (+120 HP siphon + enemy damage)
  const bloodRes = resolveBoardWheelEffectTrigger(wounded, 'player', CENTER_SLOT_INDEX, 'blood', false, 120);
  assert.equal(bloodRes.triggered, true);
  assert.equal(bloodRes.event?.selfHeal, 120);
  assert.equal(bloodRes.nextState.playerBoard[CENTER_SLOT_INDEX]?.currentHealth, 170);

  // POISON, THORNS, CRIT, DRAIN, FURY
  const poisonRes = resolveBoardWheelEffectTrigger(base, 'player', CENTER_SLOT_INDEX, 'poison', false, 60);
  assert.equal(poisonRes.triggered, true);
  assert.ok((poisonRes.event?.damage ?? 0) > 0);

  const thornsRes = resolveBoardWheelEffectTrigger(base, 'player', CENTER_SLOT_INDEX, 'thorns', false, 200);
  assert.equal(thornsRes.triggered, true);
  assert.equal(thornsRes.event?.shieldAmount, 200);

  const furyRes = resolveBoardWheelEffectTrigger(base, 'player', CENTER_SLOT_INDEX, 'fury', false, 50);
  assert.equal(furyRes.triggered, true);
  assert.equal(
    furyRes.nextState.playerBoard[CENTER_SLOT_INDEX]?.attack,
    Math.min(1000, Math.round((base.playerBoard[CENTER_SLOT_INDEX]?.attack ?? 0) * 1.5))
  );
});

test('Target Impacts attach on burn hit and tick at configured turn boundary until expiry or KO', () => {
  const base = createInitialBattleGridState(SEED_CARDS, ['card-shadow-fiend']);
  const burnHit = resolveBoardWheelEffectTrigger(
    base,
    'player',
    CENTER_SLOT_INDEX,
    'burn',
    false,
    undefined,
    DEFAULT_TARGET_IMPACTS
  );
  assert.equal(burnHit.triggered, true);
  const burnedEnemy = burnHit.nextState.enemyBoard[CENTER_SLOT_INDEX];
  assert.ok(burnedEnemy);
  assert.equal(burnedEnemy?.activeImpacts?.[0]?.effectId, 'burn');
  assert.equal(burnedEnemy?.activeImpacts?.[0]?.artworkId, 'fire-burning');
  assert.equal(burnedEnemy?.activeImpacts?.[0]?.timing, 'start-of-turn');
  const hpAfterStrike = burnedEnemy!.currentHealth;

  // End-of-turn should NOT tick burn when timing is start-of-turn
  const noTick = processBoardTargetImpactTicks(burnHit.nextState, 'enemy', 'end-of-turn');
  assert.equal(noTick.events.length, 0);
  assert.equal(noTick.nextState.enemyBoard[CENTER_SLOT_INDEX]?.currentHealth, hpAfterStrike);

  // Start-of-turn ticks 45 burn damage and decrements remaining turns
  const tick1 = processBoardTargetImpactTicks(noTick.nextState, 'enemy', 'start-of-turn');
  assert.equal(tick1.events.length, 1);
  assert.equal(tick1.events[0]?.damage, 45);
  assert.equal(tick1.nextState.enemyBoard[CENTER_SLOT_INDEX]?.currentHealth, hpAfterStrike - 45);
  assert.equal(tick1.nextState.enemyBoard[CENTER_SLOT_INDEX]?.activeImpacts?.[0]?.turnsRemaining, 2);

  // Low HP enemy dies to burn tick and moves to graveyard
  const lowHpState = {
    ...tick1.nextState,
    enemyBoard: tick1.nextState.enemyBoard.map((u, idx) =>
      idx === CENTER_SLOT_INDEX && u ? { ...u, currentHealth: 20 } : u
    ),
  };
  const tickKo = processBoardTargetImpactTicks(lowHpState, 'enemy', 'start-of-turn');
  assert.equal(tickKo.events[0]?.ko, true);
  assert.equal(tickKo.nextState.enemyBoard[CENTER_SLOT_INDEX], null);
  assert.equal(tickKo.nextState.enemyGraveyard.length, 1);
});

test('Power scales by +2 each turn (Turn 1 = 2 Power, Turn 10 = 20 Power) and gates card summoning', () => {
  assert.equal(getTurnMaxPower(1), 2);
  assert.equal(getTurnMaxPower(2), 4);
  assert.equal(getTurnMaxPower(10), 20);

  let state = createInitialBattleGridState(SEED_CARDS, ['card-shadow-fiend']);
  assert.equal(state.turnNumber, 1);
  assert.equal(state.playerPower, 2);
  assert.equal(state.playerMaxPower, 2);
  assert.equal(state.enemyPower, 2);
  assert.equal(state.enemyMaxPower, 2);

  // An expensive card (e.g. power 85) cannot be summoned on Turn 1 without enough power
  const highCostRes = summonCardToSlot(state, 'player', 0, 1, 'too-costly');
  assert.equal(highCostRes.summoned, false);
  assert.equal(highCostRes.nextState.playerPower, 2);

  // With allCardsCostOnePower testing mode enabled, any card costs 1 power and deducts 1 power
  assert.equal(getCardSummonPowerCost(state.playerHand[0], true), 1);
  const testModeRes = summonCardToSlot(state, 'player', 0, 1, 'test-cost-1', false, {
    allCardsCostOnePower: true,
  });
  assert.equal(testModeRes.summoned, true);
  assert.equal(testModeRes.nextState.playerPower, 1);

  // Advance turns from Turn 1 -> Turn 10 and verify max & current power reach 20
  let progressed = state;
  for (let t = 1; t < 10; t++) {
    progressed = beginNextPlayerTurn(progressed);
    assert.equal(progressed.turnNumber, t + 1);
    assert.equal(progressed.playerMaxPower, (t + 1) * 2);
    assert.equal(progressed.playerPower, (t + 1) * 2);
    assert.equal(progressed.enemyMaxPower, (t + 1) * 2);
    assert.equal(progressed.enemyPower, (t + 1) * 2);
  }
  assert.equal(progressed.turnNumber, 10);
  assert.equal(progressed.playerPower, 20);
  assert.equal(progressed.playerMaxPower, 20);

  // Card with power 12 succeeds on Turn 10 and leaves 8 power
  const midCostCard = { ...SEED_CARDS[0], id: 'card-mid-cost', power: 12 };
  const turn10WithMid = {
    ...progressed,
    playerHand: [midCostCard, ...progressed.playerHand],
  };
  const midRes = summonCardToSlot(turn10WithMid, 'player', 0, 2, 'mid-unit');
  assert.equal(midRes.summoned, true);
  assert.equal(midRes.nextState.playerPower, 8);

  // Enemy affordable card picker skips too-expensive cards and finds affordable ones
  assert.equal(pickEnemySummonHandIndex(state, false), -1);
  assert.equal(pickEnemySummonHandIndex(state, true) !== -1, true);
  const enemyWithOneCheap = {
    ...state,
    enemyHand: [
      { ...SEED_CARDS[0], power: 60 },
      { ...SEED_CARDS[1], power: 2 },
    ],
  };
  assert.equal(pickEnemySummonHandIndex(enemyWithOneCheap, false), 1);
});

test('summoning is no longer capped at 2 per turn when Power and empty board slots allow', () => {
  let state = createInitialBattleGridState(SEED_CARDS, ['card-shadow-fiend']);
  const cheapCards = [0, 1, 2].map((i) => ({
    ...SEED_CARDS[0],
    id: `cheap-unit-${i}`,
    power: 1,
  }));
  state = {
    ...state,
    playerPower: 6,
    playerMaxPower: 6,
    playerHand: cheapCards,
  };

  const s1 = summonCardToSlot(state, 'player', 0, 0, 'u-1');
  assert.equal(s1.summoned, true);
  const s2 = summonCardToSlot(s1.nextState, 'player', 0, 1, 'u-2');
  assert.equal(s2.summoned, true);
  const s3 = summonCardToSlot(s2.nextState, 'player', 0, 2, 'u-3');
  assert.equal(s3.summoned, true);
  assert.equal(s3.nextState.playerPower, 3);
  assert.ok(s3.nextState.playerBoard[0]);
  assert.ok(s3.nextState.playerBoard[1]);
  assert.ok(s3.nextState.playerBoard[2]);
});

test('benchmark Emberfang Lv 4 stats use clean integers in summon cost and combat damage while roundStat stays dormant', () => {
  const emberLv4 = SEED_CARDS.find((c) => c.id === 'card-emberfang-lvl4')!;
  assert.equal(getCardSummonPowerCost(emberLv4), 21);

  const baseState = createInitialBattleGridState(SEED_CARDS, ['card-emberfang-lvl4']);
  assert.equal(baseState.playerBoard[CENTER_SLOT_INDEX]?.currentHealth, 169);
  assert.equal(baseState.playerBoard[CENTER_SLOT_INDEX]?.attack, 34);

  const handState = {
    ...baseState,
    playerPower: 22,
    playerMaxPower: 22,
    playerHand: [emberLv4, ...baseState.playerHand.slice(1)],
  };
  const summonRes = summonCardToSlot(handState, 'player', 0, 0, 'ember-4-summon');
  assert.equal(summonRes.summoned, true);
  assert.equal(summonRes.nextState.playerPower, 1);

  const atkRes = resolveBoardUnitAttack(summonRes.nextState, 'enemy', CENTER_SLOT_INDEX, 0);
  assert.ok(atkRes.event);
  const remainingHp = atkRes.nextState.playerBoard[0]?.currentHealth;
  if (typeof remainingHp === 'number') {
    assert.equal(Math.round(remainingHp), remainingHp);
  }
  assert.equal(roundStat(169.31 - 24.75, 2), 144.56);
});


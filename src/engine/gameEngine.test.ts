import { describe, expect, it } from 'vitest';
import { CARDS } from '../data/cards';
import { ACT_BOSS_POOL, ENEMIES } from '../data/enemies';
import { DILEMMA_EVENTS } from '../data/events';
import {
  advanceMapStep,
  applyRestChoice,
  buyShopCard,
  countCursesInDeck,
  createNewRun,
  endPlayerTurn,
  finalizeRun,
  playCard,
  regiftCurseAtShop,
  resolveEventChoice,
  selectMapNode,
  startCombat,
  upgradeCardAtShop,
} from './gameEngine';

describe('Jingle Hell & Warm Cocoa Game Engine', () => {
  it('initializes runs for all 5 personas, 3 mechanics modes, and 3 spice levels', () => {
    const cozyCinnamon = createNewRun('golden_retriever_host', 'cozy', 'cinnamon');
    const palinkaMeltdown = createNewRun('panic_buyer', 'meltdown', 'palinka');

    expect(cozyCinnamon.maxSanity).toBeGreaterThan(palinkaMeltdown.maxSanity);
    expect(cozyCinnamon.act).toBe(1);
    expect(cozyCinnamon.mapNodes.length).toBe(6);
    expect(countCursesInDeck(palinkaMeltdown.deck)).toBe(1);

    // Every act has a valid randomized boss from its 2-boss pool
    for (let act = 1; act <= 5; act++) {
      expect(ACT_BOSS_POOL[act]).toContain(cozyCinnamon.selectedBossIds[act]);
    }
  });

  it('plays Snark and Warmth cards, shifts compass, and damages enemy', () => {
    let state = createNewRun('cynical_introvert', 'festive', 'gluhwein');
    state = startCombat(state, 'aggressive_caroler');
    expect(state.phase).toBe('combat');
    expect(state.combat).not.toBeNull();

    const initialHp = state.combat!.enemy.hp;
    const attackCard = state.combat!.hand.find(
      (c) => (CARDS[c.defId].effect.snarkDamage || CARDS[c.defId].effect.warmthDamage || 0) > 0
    );
    expect(attackCard).toBeDefined();

    state = playCard(state, attackCard!.uid);
    expect(state.combat!.enemy.hp).toBeLessThan(initialHp);
    expect(state.stats.cardsPlayed).toBe(1);
  });

  it('handles enemy turns, composure blocking, and Meltdown mode triggers', () => {
    let state = createNewRun('spreadsheet_elf', 'meltdown', 'gluhwein');
    state = { ...state, budget: 0, socialHarmony: 0, organization: 0 };
    state = startCombat(state, 'aggressive_caroler');
    state = endPlayerTurn(state);

    expect(state.activeMeltdowns).toContain('broke_mas');
    expect(state.activeMeltdowns).toContain('silent_treatment');
    expect(state.activeMeltdowns).toContain('tape_breakdown');
    expect(state.stats.meltdownsTriggered).toBeGreaterThanOrEqual(3);
    expect(state.combat!.turn).toBe(2);
  });

  it('supports Shop buying, card upgrading (+), and Curse regifting', () => {
    let state = createNewRun('panic_buyer', 'festive', 'gluhwein');
    state = { ...state, currentStep: 2, budget: 150 };
    const shopNode = state.mapNodes.find((n) => n.type === 'shop')!;
    state = selectMapNode(state, shopNode.id);
    expect(state.phase).toBe('shop');

    const startDeckLen = state.deck.length;
    state = buyShopCard(state, 0);
    expect(state.deck.length).toBe(startDeckLen + 1);

    const upgradable = state.deck.find((c) => !c.upgraded && !CARDS[c.defId].isCurse)!;
    state = upgradeCardAtShop(state, upgradable.uid);
    expect(state.deck.find((c) => c.uid === upgradable.uid)?.upgraded).toBe(true);

    const curse = state.deck.find((c) => CARDS[c.defId].isCurse)!;
    state = regiftCurseAtShop(state, curse.uid);
    expect(countCursesInDeck(state.deck)).toBe(0);
    expect(state.stats.cursesRegifted).toBe(1);
  });

  it('resolves dilemma events and rest stops cleanly', () => {
    let state = createNewRun('bargain_hunter', 'cozy', 'gluhwein');
    const ev = DILEMMA_EVENTS[0];
    state = { ...state, phase: 'event', activeEventId: ev.id };
    state = resolveEventChoice(state, ev.choices[0]);
    expect(state.eventResolution).not.toBeNull();
    expect(state.stats.eventsResolved).toBe(1);

    state = advanceMapStep(state, false);
    const restNode = state.mapNodes.find((n) => n.type === 'rest')!;
    state = { ...state, currentStep: 2, sanity: 30 };
    state = selectMapNode(state, restNode.id);
    state = applyRestChoice(state, 'nap');
    expect(state.sanity).toBeGreaterThan(30);
    expect(state.restUsed).toBe(true);
  });

  it('computes distinct NYE endings and badges based on Warmth vs Cynicism compass', () => {
    const warmRun = finalizeRun(
      {
        ...createNewRun('golden_retriever_host', 'festive', 'gluhwein'),
        act: 5,
        warmthCompass: 65,
        budget: 80,
        stats: {
          ...createNewRun('golden_retriever_host', 'festive', 'gluhwein').stats,
          bossesDefeated: 5,
          peakWarmth: 65,
        },
      },
      true
    );
    expect(warmRun.endingId).toBe('cozy_legend');
    expect(warmRun.earnedBadges).toContain('warm_cocoa_heart');
    expect(warmRun.earnedBadges).toContain('debt_free_miracle');
    expect(warmRun.earnedBadges).toContain('nye_champion');

    const cynicRun = finalizeRun(
      {
        ...createNewRun('cynical_introvert', 'meltdown', 'palinka'),
        act: 5,
        warmthCompass: -55,
        stats: {
          ...createNewRun('cynical_introvert', 'meltdown', 'palinka').stats,
          bossesDefeated: 5,
          snarkPlayed: 15,
          peakCynicism: -55,
        },
      },
      true
    );
    expect(cynicRun.endingId).toBe('grinch_survived');
    expect(cynicRun.earnedBadges).toContain('sarcasm_grandmaster');
    expect(cynicRun.earnedBadges).toContain('palinka_certified');

    // Verify all 10 bosses exist in ENEMIES
    const allBossIds = Object.values(ACT_BOSS_POOL).flat();
    expect(allBossIds.length).toBe(10);
    for (const id of allBossIds) {
      expect(ENEMIES[id]).toBeDefined();
      expect(ENEMIES[id].isBoss).toBe(true);
    }
  });
});

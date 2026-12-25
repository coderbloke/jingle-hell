import { CARDS, COLLECTIBLE_KEEPSAKE_IDS, KEEPSAKES, REWARD_POOL_IDS } from '../data/cards';
import { ACT_BOSS_POOL, ACT_NORMAL_ENEMIES, ENEMIES } from '../data/enemies';
import { DILEMMA_EVENTS, pickEventForAct } from '../data/events';
import { PERSONAS } from '../data/personas';
import type {
  CardDefinition,
  CardInstance,
  CombatState,
  DilemmaChoice,
  EnemyIntent,
  MapNode,
  MechanicsMode,
  MeltdownId,
  PersonaId,
  RunState,
  ShopState,
  SpiceLevel,
  StatusId,
} from '../types/game';

let uidSeq = 1;
export function nextUid(prefix = 'card'): string {
  uidSeq += 1;
  return `${prefix}_${Date.now().toString(36)}_${uidSeq}`;
}

export function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, Math.round(val)));
}

export function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function getCardDef(defId: string): CardDefinition {
  return CARDS[defId] || CARDS.fake_phone_call;
}

export function getCardCost(card: CardInstance): number {
  const def = getCardDef(card.defId);
  if (card.upgraded && def.upgradedCost !== undefined) return def.upgradedCost;
  return def.cost;
}

export function getCardEffect(card: CardInstance) {
  const def = getCardDef(card.defId);
  if (card.upgraded && def.upgradedEffect) return def.upgradedEffect;
  return def.effect;
}

export function countCursesInDeck(deck: CardInstance[]): number {
  return deck.filter((c) => getCardDef(c.defId).isCurse).length;
}

export function recomputeMeltdowns(state: RunState): RunState {
  if (state.mechanicsMode !== 'meltdown') {
    return { ...state, activeMeltdowns: [] };
  }
  const prev = new Set(state.activeMeltdowns);
  const next = new Set<MeltdownId>();
  let triggeredCount = state.stats.meltdownsTriggered;

  if (state.budget <= 0 || (prev.has('broke_mas') && state.budget <= 10)) {
    next.add('broke_mas');
    if (!prev.has('broke_mas')) triggeredCount += 1;
  }
  if (state.socialHarmony <= 0 || (prev.has('silent_treatment') && state.socialHarmony <= 15)) {
    next.add('silent_treatment');
    if (!prev.has('silent_treatment')) triggeredCount += 1;
  }
  if (state.organization <= 0 || (prev.has('tape_breakdown') && state.organization <= 15)) {
    next.add('tape_breakdown');
    if (!prev.has('tape_breakdown')) triggeredCount += 1;
  }

  return {
    ...state,
    activeMeltdowns: Array.from(next),
    stats: { ...state.stats, meltdownsTriggered: triggeredCount },
  };
}

export function buildActMap(act: number, bossId: string): MapNode[] {
  const normals = ACT_NORMAL_ENEMIES[act] || ACT_NORMAL_ENEMIES[1];
  const event = pickEventForAct(act);
  const boss = ENEMIES[bossId];

  const nodes: MapNode[] = [
    {
      id: `act${act}_s0_l0`,
      act,
      step: 0,
      lane: 0,
      type: 'battle',
      title: ENEMIES[normals.normal].name,
      enemyId: normals.normal,
      completed: false,
    },
    {
      id: `act${act}_s1_l0`,
      act,
      step: 1,
      lane: 0,
      type: 'event',
      title: event.title,
      eventId: event.id,
      completed: false,
    },
    {
      id: `act${act}_s1_l1`,
      act,
      step: 1,
      lane: 1,
      type: 'elite',
      title: ENEMIES[normals.elite].name,
      enemyId: normals.elite,
      completed: false,
    },
    {
      id: `act${act}_s2_l0`,
      act,
      step: 2,
      lane: 0,
      type: 'shop',
      title: { en: 'Holiday Gift Shop & Regift Station', hu: 'Ajándékbolt és Továbbajándékozó' },
      completed: false,
    },
    {
      id: `act${act}_s2_l1`,
      act,
      step: 2,
      lane: 1,
      type: 'rest',
      title: { en: 'Cozy Rest Stop', hu: 'Kuckózós Pihenőhely' },
      completed: false,
    },
    {
      id: `act${act}_s3_l0`,
      act,
      step: 3,
      lane: 0,
      type: 'boss',
      title: boss.name,
      enemyId: bossId,
      completed: false,
    },
  ];
  return nodes;
}

export function createNewRun(
  personaId: PersonaId,
  mechanicsMode: MechanicsMode,
  spiceLevel: SpiceLevel,
  tutorialDismissed = false
): RunState {
  const persona = PERSONAS[personaId];
  const sanityBonus = spiceLevel === 'cinnamon' ? 15 : spiceLevel === 'palinka' ? -10 : 0;
  const maxSanity = Math.max(40, persona.maxSanity + sanityBonus);

  const selectedBossIds: Record<number, string> = {};
  for (let a = 1; a <= 5; a++) {
    const pair = ACT_BOSS_POOL[a];
    selectedBossIds[a] = pair[Math.floor(Math.random() * pair.length)];
  }

  const deck: CardInstance[] = persona.starterDeckIds.map((defId) => ({
    uid: nextUid('c'),
    defId,
    upgraded: false,
  }));

  return {
    runId: nextUid('run'),
    personaId,
    mechanicsMode,
    spiceLevel,
    act: 1,
    currentStep: 0,
    selectedBossIds,
    mapNodes: buildActMap(1, selectedBossIds[1]),
    activeNodeId: null,
    phase: 'map',
    sanity: maxSanity,
    maxSanity,
    budget: persona.startingBudget,
    holidaySpirit: persona.startingSpirit,
    socialHarmony: persona.startingHarmony,
    organization: persona.startingOrganization,
    warmthCompass: persona.startingWarmthCompass,
    activeMeltdowns: [],
    deck,
    keepsakes: [persona.starterKeepsakeId],
    combat: null,
    activeEventId: null,
    eventResolution: null,
    shop: null,
    restUsed: false,
    stats: {
      cardsPlayed: 0,
      snarkPlayed: 0,
      warmthPlayed: 0,
      cursesRegifted: 0,
      cursesEndured: countCursesInDeck(deck),
      bossesDefeated: 0,
      meltdownsTriggered: 0,
      totalBudgetSpent: 0,
      turnsSurvived: 0,
      eventsResolved: 0,
      lowestSanity: maxSanity,
      peakWarmth: persona.startingWarmthCompass,
      peakCynicism: persona.startingWarmthCompass,
    },
    victory: false,
    endingId: null,
    earnedBadges: [],
    score: 0,
    wholesomeScore: 0,
    chaosScore: 0,
    tutorialDismissed,
    tutorialStep: 0,
  };
}

function drawFromPiles(
  drawPile: CardInstance[],
  discardPile: CardInstance[],
  hand: CardInstance[],
  count: number
): { drawPile: CardInstance[]; discardPile: CardInstance[]; hand: CardInstance[] } {
  let d = [...drawPile];
  let disc = [...discardPile];
  const h = [...hand];

  for (let i = 0; i < count; i++) {
    if (h.length >= 9) break;
    if (d.length === 0) {
      if (disc.length === 0) break;
      d = shuffle(disc);
      disc = [];
    }
    const next = d.pop();
    if (next) h.push(next);
  }
  return { drawPile: d, discardPile: disc, hand: h };
}

export function startCombat(state: RunState, enemyId: string): RunState {
  const enemyDef = ENEMIES[enemyId] || ENEMIES.aggressive_caroler;
  const spiceHpMult = state.spiceLevel === 'cinnamon' ? 0.9 : state.spiceLevel === 'palinka' ? 1.08 : 1;
  const scaledHp = Math.round(enemyDef.maxHp * spiceHpMult);

  const statuses: Record<StatusId, number> = {
    caffeinated: 0,
    mulled_buzz: state.keepsakes.includes('thermos_forralt_bor') ? 2 : 0,
    organized: state.keepsakes.includes('master_spreadsheet') ? 1 : 0,
    guilt_tripped: 0,
    cozy_glow: state.keepsakes.includes('grandmas_apron') ? 1 : 0,
  };

  let composure = 0;
  if (state.keepsakes.includes('introvert_earplugs')) composure += 6;
  if (statuses.organized > 0) composure += statuses.organized * 3;

  const baseDraw =
    5 +
    (state.keepsakes.includes('master_spreadsheet') ? 1 : 0) -
    (state.activeMeltdowns.includes('tape_breakdown') ? 1 : 0);

  const shuffledDeck = shuffle(state.deck.map((c) => ({ ...c })));
  const drawn = drawFromPiles(shuffledDeck, [], [], Math.max(3, baseDraw));

  const startEnergy = 3 + (state.keepsakes.includes('velvet_santa_hat') ? 1 : 0);
  const introQuip =
    (enemyDef.spiceQuips && enemyDef.spiceQuips[state.spiceLevel]) || enemyDef.introQuip;

  const combat: CombatState = {
    enemy: {
      defId: enemyDef.id,
      hp: scaledHp,
      maxHp: scaledHp,
      block: 0,
      weak: 0,
      intentIndex: 0,
      turnCount: 1,
      warmthDealt: 0,
      snarkDealt: 0,
    },
    energy: startEnergy,
    maxEnergy: 3,
    composure,
    hand: drawn.hand,
    drawPile: drawn.drawPile,
    discardPile: drawn.discardPile,
    exhaustPile: [],
    statuses,
    turn: 1,
    cardsPlayedThisTurn: 0,
    lastEnemyQuip: introQuip,
    lastActionNote: null,
    screenShake: 0,
  };

  const spiritBoost = state.keepsakes.includes('thermos_forralt_bor') ? 5 : 0;

  return {
    ...state,
    holidaySpirit: clamp(state.holidaySpirit + spiritBoost, 0, 100),
    phase: 'combat',
    combat,
  };
}

export function getCurrentEnemyIntent(combat: CombatState): EnemyIntent {
  const def = ENEMIES[combat.enemy.defId];
  return def.intents[combat.enemy.intentIndex % def.intents.length];
}

export function playCard(state: RunState, cardUid: string): RunState {
  if (!state.combat || state.phase !== 'combat') return state;
  const combat = state.combat;
  const idx = combat.hand.findIndex((c) => c.uid === cardUid);
  if (idx === -1) return state;

  const card = combat.hand[idx];
  const def = getCardDef(card.defId);
  const cost = getCardCost(card);
  if (def.unplayable || combat.energy < cost) return state;

  const eff = getCardEffect(card);

  // Check if budget cost can be afforded in festive/meltdown modes (still playable in cozy, or goes to 0)
  let nextBudget = state.budget;
  let totalSpent = state.stats.totalBudgetSpent;
  if (eff.budgetDelta) {
    if (eff.budgetDelta < 0) {
      totalSpent += Math.abs(eff.budgetDelta);
    }
    nextBudget = Math.max(0, nextBudget + eff.budgetDelta);
  }

  let energy = combat.energy - cost + (eff.gainEnergy || 0);
  let composure = combat.composure + (eff.composure || 0);
  let sanity = state.sanity;
  let holidaySpirit = state.holidaySpirit;
  let socialHarmony = state.socialHarmony;
  let organization = state.organization;
  let warmthCompass = state.warmthCompass;

  const statuses: Record<StatusId, number> = { ...combat.statuses };
  const enemy = { ...combat.enemy };
  const enemyDef = ENEMIES[enemy.defId];

  // Apply card status grants
  if (eff.applyStatus) {
    (Object.keys(eff.applyStatus) as StatusId[]).forEach((k) => {
      statuses[k] = (statuses[k] || 0) + (eff.applyStatus?.[k] || 0);
    });
  }

  // Mulled buzz bonus on social/warmth
  if (statuses.mulled_buzz > 0 && (def.dimension === 'social' || def.dimension === 'warmth')) {
    composure += 2;
  }

  // Calculate Snark damage
  let snarkDmg = eff.snarkDamage || 0;
  const curseCount = countCursesInDeck(state.deck);
  if (snarkDmg > 0) {
    if (eff.bonusPerCurseInDeck) {
      snarkDmg += curseCount * eff.bonusPerCurseInDeck;
    }
    if (eff.randomBonus) {
      snarkDmg += Math.floor(Math.random() * (card.upgraded ? 9 : 7));
    }
    if (state.keepsakes.includes('introvert_earplugs')) snarkDmg += 2;
    if (state.keepsakes.includes('dec23_receipt_roll')) snarkDmg += curseCount * 3;
    if (statuses.caffeinated > 0) snarkDmg += statuses.caffeinated * 2;
    if (state.spiceLevel === 'palinka') snarkDmg = Math.round(snarkDmg * 1.3);
    if (statuses.guilt_tripped > 0) snarkDmg = Math.round(snarkDmg * 0.75);
    if (state.mechanicsMode === 'festive' && holidaySpirit < 25) {
      snarkDmg = Math.round(snarkDmg * 0.85);
    }
  }

  // Tangled Fairy Lights keepsake bonus on Curse / Chaotic
  if (
    state.keepsakes.includes('tangled_fairy_lights') &&
    (def.isCurse || def.dimension === 'chaotic')
  ) {
    snarkDmg += 6;
  }

  // Calculate Warmth damage
  let warmthDmg = eff.warmthDamage || 0;
  if (warmthDmg > 0) {
    if (statuses.cozy_glow > 0) {
      warmthDmg += statuses.cozy_glow * 3;
      sanity = clamp(sanity + 1, 0, state.maxSanity);
    }
    if (state.keepsakes.includes('half_burnt_pine_candle')) {
      warmthDmg += 3;
      composure += 2;
    }
    if (statuses.caffeinated > 0) warmthDmg += statuses.caffeinated * 2;
    if (state.mechanicsMode === 'festive' && holidaySpirit >= 75) {
      warmthDmg += 3;
    }
    if (statuses.guilt_tripped > 0) warmthDmg = Math.round(warmthDmg * 0.75);
    if (state.activeMeltdowns.includes('silent_treatment')) {
      warmthDmg = Math.round(warmthDmg * 0.8);
    }
  }

  const totalDamage = snarkDmg + warmthDmg;
  if (totalDamage > 0) {
    const blocked = Math.min(enemy.block, totalDamage);
    enemy.block -= blocked;
    const remaining = totalDamage - blocked;
    enemy.hp = Math.max(0, enemy.hp - remaining);
    enemy.snarkDealt += snarkDmg;
    enemy.warmthDealt += warmthDmg;
  }

  if (eff.enemyWeak) {
    enemy.weak += eff.enemyWeak;
  }

  // Sanity healing / self cost
  if (eff.healSanity) {
    const cinnamonBonus = state.spiceLevel === 'cinnamon' ? 2 : 0;
    sanity = clamp(sanity + eff.healSanity + cinnamonBonus, 0, state.maxSanity);
  }
  if (eff.selfSanityCost) {
    sanity = clamp(sanity - eff.selfSanityCost, 0, state.maxSanity);
  }

  // Secondary meters
  if (eff.spiritDelta) holidaySpirit = clamp(holidaySpirit + eff.spiritDelta, 0, 100);
  if (eff.harmonyDelta) socialHarmony = clamp(socialHarmony + eff.harmonyDelta, 0, 100);
  if (eff.organizationDelta) organization = clamp(organization + eff.organizationDelta, 0, 100);

  // Warmth vs Cynicism compass
  if (eff.warmthShift) {
    const mult = state.spiceLevel === 'palinka' ? 1.25 : 1;
    warmthCompass = clamp(warmthCompass + Math.round(eff.warmthShift * mult), -100, 100);
  }

  // Move played card from hand to discard/exhaust
  let hand = [...combat.hand];
  hand.splice(idx, 1);
  let drawPile = [...combat.drawPile];
  let discardPile = [...combat.discardPile];
  const exhaustPile = [...combat.exhaustPile];

  if (eff.exhaust) {
    exhaustPile.push(card);
  } else {
    discardPile.push(card);
  }

  // Purge curse from hand if card does so
  let cursesRegifted = state.stats.cursesRegifted;
  if (eff.purgeCurseFromHand) {
    const curseIdx = hand.findIndex((c) => getCardDef(c.defId).isCurse);
    if (curseIdx !== -1) {
      const [purged] = hand.splice(curseIdx, 1);
      exhaustPile.push(purged);
      cursesRegifted += 1;
    }
  }

  // Draw cards
  if (eff.drawCards && eff.drawCards > 0) {
    const drawn = drawFromPiles(drawPile, discardPile, hand, eff.drawCards);
    drawPile = drawn.drawPile;
    discardPile = drawn.discardPile;
    hand = drawn.hand;
  }

  // Enemy reaction quip on big hits
  let lastEnemyQuip = combat.lastEnemyQuip;
  if (warmthDmg >= 9) {
    lastEnemyQuip = enemyDef.warmthReaction;
  } else if (snarkDmg >= 9) {
    lastEnemyQuip = enemyDef.cynicReaction;
  }

  const nextStats = {
    ...state.stats,
    cardsPlayed: state.stats.cardsPlayed + 1,
    snarkPlayed: state.stats.snarkPlayed + (def.dimension === 'snark' ? 1 : 0),
    warmthPlayed: state.stats.warmthPlayed + (def.dimension === 'warmth' ? 1 : 0),
    cursesRegifted,
    totalBudgetSpent: totalSpent,
    lowestSanity: Math.min(state.stats.lowestSanity, sanity),
    peakWarmth: Math.max(state.stats.peakWarmth, warmthCompass),
    peakCynicism: Math.min(state.stats.peakCynicism, warmthCompass),
  };

  let nextState: RunState = {
    ...state,
    sanity,
    budget: nextBudget,
    holidaySpirit,
    socialHarmony,
    organization,
    warmthCompass,
    stats: nextStats,
    combat: {
      ...combat,
      enemy,
      energy,
      composure,
      hand,
      drawPile,
      discardPile,
      exhaustPile,
      statuses,
      cardsPlayedThisTurn: combat.cardsPlayedThisTurn + 1,
      lastEnemyQuip,
      screenShake: totalDamage >= 14 ? combat.screenShake + 1 : combat.screenShake,
    },
  };

  nextState = recomputeMeltdowns(nextState);

  // Check defeat from self-damage
  if (nextState.sanity <= 0) {
    return finalizeRun(nextState, false);
  }

  // Check enemy defeated!
  if (enemy.hp <= 0) {
    return handleCombatVictory(nextState);
  }

  return nextState;
}

export function endPlayerTurn(state: RunState): RunState {
  if (!state.combat || state.phase !== 'combat') return state;
  const combat = state.combat;
  const enemy = { ...combat.enemy };
  const enemyDef = ENEMIES[enemy.defId];
  const intent = getCurrentEnemyIntent(combat);

  let sanity = state.sanity;
  let composure = combat.composure;
  let budget = state.budget;
  let holidaySpirit = state.holidaySpirit;
  let socialHarmony = state.socialHarmony;
  let organization = state.organization;
  const statuses: Record<StatusId, number> = { ...combat.statuses };
  let deck = [...state.deck];
  let discardPile = [...combat.discardPile, ...combat.hand];
  let drawPile = [...combat.drawPile];
  let cursesEndured = state.stats.cursesEndured;
  let screenShake = combat.screenShake;

  // Enemy acts
  if (intent.block) {
    enemy.block += intent.block;
  }

  if (intent.damage && intent.damage > 0) {
    const hits = intent.hits || 1;
    const brokePenalty = state.activeMeltdowns.includes('broke_mas') ? 2 : 0;
    const rawHit = intent.damage + brokePenalty;
    const hitDmg = enemy.weak > 0 ? Math.max(1, Math.round(rawHit * 0.75)) : rawHit;

    for (let h = 0; h < hits; h++) {
      const absorbed = Math.min(composure, hitDmg);
      composure -= absorbed;
      const unblocked = hitDmg - absorbed;
      if (unblocked > 0) {
        sanity = Math.max(0, sanity - unblocked);
        screenShake += 1;
      }
    }
  }

  // Emergency Szaloncukor Stash keepsake rescue!
  if (
    sanity > 0 &&
    sanity < state.maxSanity * 0.4 &&
    state.keepsakes.includes('emergency_szaloncukor') &&
    combat.turn <= 4 &&
    !combat.lastActionNote?.en.includes('Szaloncukor')
  ) {
    sanity = clamp(sanity + 12, 0, state.maxSanity);
  }

  if (intent.budgetDrain && state.mechanicsMode !== 'cozy') {
    budget = Math.max(0, budget - intent.budgetDrain);
  }
  if (intent.spiritDrain && state.mechanicsMode !== 'cozy') {
    holidaySpirit = clamp(holidaySpirit - intent.spiritDrain, 0, 100);
  }
  if (intent.harmonyDrain && state.mechanicsMode === 'meltdown') {
    socialHarmony = clamp(socialHarmony - intent.harmonyDrain, 0, 100);
  }
  if (intent.orgDrain && state.mechanicsMode === 'meltdown') {
    organization = clamp(organization - intent.orgDrain, 0, 100);
  }
  if (intent.guiltStacks) {
    statuses.guilt_tripped = (statuses.guilt_tripped || 0) + intent.guiltStacks;
  }
  if (intent.curseId && CARDS[intent.curseId]) {
    const newCurse: CardInstance = {
      uid: nextUid('curse'),
      defId: intent.curseId,
      upgraded: false,
    };
    discardPile.push(newCurse);
    deck = [...deck, { ...newCurse }];
    cursesEndured += 1;
  }

  // Decay statuses at end of enemy turn
  if (statuses.caffeinated > 0) statuses.caffeinated -= 1;
  if (statuses.guilt_tripped > 0) statuses.guilt_tripped -= 1;
  if (enemy.weak > 0) enemy.weak -= 1;

  // Prepare next turn
  enemy.intentIndex = (enemy.intentIndex + 1) % enemyDef.intents.length;
  enemy.turnCount += 1;

  const nextComposure = statuses.organized > 0 ? statuses.organized * 3 : 0;
  const drawn = drawFromPiles(drawPile, discardPile, [], 5);
  drawPile = drawn.drawPile;
  discardPile = drawn.discardPile;

  let nextState: RunState = {
    ...state,
    sanity,
    budget,
    holidaySpirit,
    socialHarmony,
    organization,
    deck,
    stats: {
      ...state.stats,
      turnsSurvived: state.stats.turnsSurvived + 1,
      cursesEndured,
      lowestSanity: Math.min(state.stats.lowestSanity, sanity),
    },
    combat: {
      ...combat,
      enemy,
      energy: combat.maxEnergy,
      composure: nextComposure,
      hand: drawn.hand,
      drawPile,
      discardPile,
      statuses,
      turn: combat.turn + 1,
      cardsPlayedThisTurn: 0,
      screenShake,
    },
  };

  nextState = recomputeMeltdowns(nextState);

  if (nextState.sanity <= 0) {
    return finalizeRun(nextState, false);
  }

  return nextState;
}

function handleCombatVictory(state: RunState): RunState {
  if (!state.combat) return state;
  const enemyDef = ENEMIES[state.combat.enemy.defId];

  let budgetReward = enemyDef.rewardBudget;
  if (state.keepsakes.includes('golden_coupon_binder')) budgetReward += 10;
  if (state.keepsakes.includes('lucky_lentil_coin')) budgetReward += 14;

  let postHeal = 0;
  if (state.keepsakes.includes('grandmas_apron')) postHeal += 4;
  if (state.keepsakes.includes('grandmas_tupperware')) postHeal += 6;

  const sanity = clamp(state.sanity + postHeal, 0, state.maxSanity);

  // Pick 3 distinct card rewards
  const cardChoices = shuffle(REWARD_POOL_IDS).slice(0, 3);

  // Boss or Elite drops a collectible keepsake if available
  let keepsakeId: string | undefined;
  if (enemyDef.isBoss || enemyDef.isElite) {
    const unowned = COLLECTIBLE_KEEPSAKE_IDS.filter((id) => !state.keepsakes.includes(id));
    if (unowned.length > 0) {
      keepsakeId = unowned[Math.floor(Math.random() * unowned.length)];
    }
  }

  const nextBosses = state.stats.bossesDefeated + (enemyDef.isBoss ? 1 : 0);

  // Mark active map node complete
  const mapNodes = state.mapNodes.map((n) =>
    n.id === state.activeNodeId ? { ...n, completed: true } : n
  );

  // If Act V Boss defeated -> Victory!
  if (enemyDef.isBoss && state.act === 5) {
    const victoriousState: RunState = {
      ...state,
      sanity,
      budget: state.budget + budgetReward,
      mapNodes,
      combat: null,
      stats: { ...state.stats, bossesDefeated: nextBosses },
    };
    return finalizeRun(victoriousState, true);
  }

  return {
    ...state,
    sanity,
    budget: state.budget + budgetReward,
    mapNodes,
    phase: 'reward',
    stats: { ...state.stats, bossesDefeated: nextBosses },
    combat: {
      ...state.combat,
      victoryRewards: {
        budget: budgetReward,
        cardChoices,
        keepsakeId,
      },
    },
  };
}

export function claimRewardAndAdvance(
  state: RunState,
  chosenCardDefId: string | null,
  claimKeepsake: boolean
): RunState {
  let deck = [...state.deck];
  if (chosenCardDefId && CARDS[chosenCardDefId]) {
    deck.push({ uid: nextUid('c'), defId: chosenCardDefId, upgraded: false });
  }

  const keepsakes = [...state.keepsakes];
  const dropKeepsake = state.combat?.victoryRewards?.keepsakeId;
  if (claimKeepsake && dropKeepsake && !keepsakes.includes(dropKeepsake)) {
    keepsakes.push(dropKeepsake);
  }

  const wasBoss = state.currentStep === 3;
  return advanceMapStep({
    ...state,
    deck,
    keepsakes,
    combat: null,
  }, wasBoss);
}

export function advanceMapStep(state: RunState, completedActBoss = false): RunState {
  if (completedActBoss) {
    if (state.act >= 5) {
      return finalizeRun(state, true);
    }
    const nextAct = state.act + 1;
    const bossId = state.selectedBossIds[nextAct];
    return {
      ...state,
      act: nextAct,
      currentStep: 0,
      mapNodes: buildActMap(nextAct, bossId),
      activeNodeId: null,
      phase: 'map',
      activeEventId: null,
      eventResolution: null,
      shop: null,
      restUsed: false,
      sanity: clamp(state.sanity + 8, 0, state.maxSanity),
    };
  }

  return {
    ...state,
    currentStep: Math.min(3, state.currentStep + 1),
    activeNodeId: null,
    phase: 'map',
    activeEventId: null,
    eventResolution: null,
    shop: null,
    restUsed: false,
  };
}

export function selectMapNode(state: RunState, nodeId: string): RunState {
  const node = state.mapNodes.find((n) => n.id === nodeId);
  if (!node || node.step !== state.currentStep) return state;

  const base: RunState = {
    ...state,
    activeNodeId: node.id,
  };

  if (node.type === 'battle' || node.type === 'elite' || node.type === 'boss') {
    return startCombat(base, node.enemyId || 'aggressive_caroler');
  }

  if (node.type === 'event') {
    return {
      ...base,
      phase: 'event',
      activeEventId: node.eventId || DILEMMA_EVENTS[0].id,
      eventResolution: null,
    };
  }

  if (node.type === 'shop') {
    return {
      ...base,
      phase: 'shop',
      shop: generateShopState(base),
    };
  }

  if (node.type === 'rest') {
    return {
      ...base,
      phase: 'rest',
      restUsed: false,
    };
  }

  return base;
}

export function resolveEventChoice(state: RunState, choice: DilemmaChoice): RunState {
  let sanity = clamp(state.sanity + (choice.sanityDelta || 0), 1, state.maxSanity + (choice.maxSanityDelta || 0));
  const maxSanity = Math.max(40, state.maxSanity + (choice.maxSanityDelta || 0));
  if (choice.maxSanityDelta && choice.maxSanityDelta > 0) {
    sanity = Math.min(maxSanity, sanity);
  }
  const budget = Math.max(0, state.budget + (choice.budgetDelta || 0));
  const holidaySpirit = clamp(state.holidaySpirit + (choice.spiritDelta || 0), 0, 100);
  const socialHarmony = clamp(state.socialHarmony + (choice.harmonyDelta || 0), 0, 100);
  const organization = clamp(state.organization + (choice.organizationDelta || 0), 0, 100);
  const warmthCompass = clamp(state.warmthCompass + (choice.warmthShift || 0), -100, 100);

  let deck = [...state.deck];
  let cursesRegifted = state.stats.cursesRegifted;
  if (choice.addCardId && CARDS[choice.addCardId]) {
    deck.push({ uid: nextUid('c'), defId: choice.addCardId, upgraded: false });
  }
  if (choice.addCurseId && CARDS[choice.addCurseId]) {
    deck.push({ uid: nextUid('curse'), defId: choice.addCurseId, upgraded: false });
  }
  if (choice.removeRandomCurse) {
    const idx = deck.findIndex((c) => getCardDef(c.defId).isCurse);
    if (idx !== -1) {
      deck.splice(idx, 1);
      cursesRegifted += 1;
    }
  }

  const keepsakes = [...state.keepsakes];
  if (choice.grantRandomKeepsake) {
    const unowned = COLLECTIBLE_KEEPSAKE_IDS.filter((id) => !keepsakes.includes(id));
    if (unowned.length > 0) {
      keepsakes.push(unowned[Math.floor(Math.random() * unowned.length)]);
    }
  }

  const mapNodes = state.mapNodes.map((n) =>
    n.id === state.activeNodeId ? { ...n, completed: true } : n
  );

  const nextState: RunState = {
    ...state,
    sanity,
    maxSanity,
    budget,
    holidaySpirit,
    socialHarmony,
    organization,
    warmthCompass,
    deck,
    keepsakes,
    mapNodes,
    eventResolution:
      (choice.spiceOutcome && choice.spiceOutcome[state.spiceLevel]) || choice.outcomeText,
    stats: {
      ...state.stats,
      cursesRegifted,
      eventsResolved: state.stats.eventsResolved + 1,
      totalBudgetSpent:
        state.stats.totalBudgetSpent + (choice.budgetDelta && choice.budgetDelta < 0 ? Math.abs(choice.budgetDelta) : 0),
      peakWarmth: Math.max(state.stats.peakWarmth, warmthCompass),
      peakCynicism: Math.min(state.stats.peakCynicism, warmthCompass),
    },
  };

  return recomputeMeltdowns(nextState);
}

export function generateShopState(state: RunState): ShopState {
  const discount = state.keepsakes.includes('golden_coupon_binder') ? 0.75 : 1;
  const shopCards = shuffle(REWARD_POOL_IDS)
    .slice(0, 4)
    .map((defId) => ({
      defId,
      price: Math.max(15, Math.round((CARDS[defId].price || 36) * discount)),
      sold: false,
    }));

  const unownedKeepsakes = shuffle(
    COLLECTIBLE_KEEPSAKE_IDS.filter((id) => !state.keepsakes.includes(id))
  )
    .slice(0, 2)
    .map((defId) => ({
      defId,
      price: Math.max(35, Math.round(KEEPSAKES[defId].price * discount)),
      sold: false,
    }));

  return {
    cards: shopCards,
    keepsakes: unownedKeepsakes,
    regiftPrice: Math.round(20 * discount),
    upgradePrice: Math.round(28 * discount),
    regiftedCount: 0,
  };
}

export function buyShopCard(state: RunState, index: number): RunState {
  if (!state.shop) return state;
  const item = state.shop.cards[index];
  if (!item || item.sold || state.budget < item.price) return state;

  const nextCards = state.shop.cards.map((c, i) => (i === index ? { ...c, sold: true } : c));
  return recomputeMeltdowns({
    ...state,
    budget: state.budget - item.price,
    deck: [...state.deck, { uid: nextUid('c'), defId: item.defId, upgraded: false }],
    shop: { ...state.shop, cards: nextCards },
    stats: { ...state.stats, totalBudgetSpent: state.stats.totalBudgetSpent + item.price },
  });
}

export function buyShopKeepsake(state: RunState, index: number): RunState {
  if (!state.shop) return state;
  const item = state.shop.keepsakes[index];
  if (!item || item.sold || state.budget < item.price) return state;

  const nextKeepsakes = state.shop.keepsakes.map((k, i) => (i === index ? { ...k, sold: true } : k));
  return recomputeMeltdowns({
    ...state,
    budget: state.budget - item.price,
    keepsakes: state.keepsakes.includes(item.defId) ? state.keepsakes : [...state.keepsakes, item.defId],
    shop: { ...state.shop, keepsakes: nextKeepsakes },
    stats: { ...state.stats, totalBudgetSpent: state.stats.totalBudgetSpent + item.price },
  });
}

export function regiftCurseAtShop(state: RunState, cardUid: string): RunState {
  if (!state.shop || state.budget < state.shop.regiftPrice) return state;
  const target = state.deck.find((c) => c.uid === cardUid);
  if (!target) return state;

  const isCurse = Boolean(getCardDef(target.defId).isCurse);
  return recomputeMeltdowns({
    ...state,
    budget: state.budget - state.shop.regiftPrice,
    deck: state.deck.filter((c) => c.uid !== cardUid),
    shop: { ...state.shop, regiftedCount: state.shop.regiftedCount + 1 },
    stats: {
      ...state.stats,
      cursesRegifted: state.stats.cursesRegifted + (isCurse ? 1 : 0),
      totalBudgetSpent: state.stats.totalBudgetSpent + state.shop.regiftPrice,
    },
  });
}

export function upgradeCardAtShop(state: RunState, cardUid: string): RunState {
  if (!state.shop || state.budget < state.shop.upgradePrice) return state;
  const target = state.deck.find((c) => c.uid === cardUid);
  if (!target || target.upgraded || getCardDef(target.defId).isCurse) return state;

  return recomputeMeltdowns({
    ...state,
    budget: state.budget - state.shop.upgradePrice,
    deck: state.deck.map((c) => (c.uid === cardUid ? { ...c, upgraded: true } : c)),
    stats: { ...state.stats, totalBudgetSpent: state.stats.totalBudgetSpent + state.shop.upgradePrice },
  });
}

export function applyRestChoice(
  state: RunState,
  action: 'nap' | 'mulled_wine' | 'upgrade' | 'therapy',
  targetCardUid?: string
): RunState {
  if (state.restUsed) return state;
  let sanity = state.sanity;
  let holidaySpirit = state.holidaySpirit;
  let socialHarmony = state.socialHarmony;
  let organization = state.organization;
  let warmthCompass = state.warmthCompass;
  let deck = [...state.deck];
  let cursesRegifted = state.stats.cursesRegifted;

  if (action === 'nap') {
    sanity = clamp(sanity + Math.round(state.maxSanity * 0.35), 0, state.maxSanity);
  } else if (action === 'mulled_wine') {
    sanity = clamp(sanity + 12, 0, state.maxSanity);
    holidaySpirit = clamp(holidaySpirit + 18, 0, 100);
    warmthCompass = clamp(warmthCompass + 10, -100, 100);
  } else if (action === 'upgrade' && targetCardUid) {
    deck = deck.map((c) => (c.uid === targetCardUid ? { ...c, upgraded: true } : c));
  } else if (action === 'therapy') {
    const curseIdx = deck.findIndex((c) => getCardDef(c.defId).isCurse);
    if (curseIdx !== -1) {
      deck.splice(curseIdx, 1);
      cursesRegifted += 1;
    }
    socialHarmony = clamp(socialHarmony + 22, 0, 100);
    organization = clamp(organization + 22, 0, 100);
    sanity = clamp(sanity + 8, 0, state.maxSanity);
  }

  const mapNodes = state.mapNodes.map((n) =>
    n.id === state.activeNodeId ? { ...n, completed: true } : n
  );

  return recomputeMeltdowns({
    ...state,
    sanity,
    holidaySpirit,
    socialHarmony,
    organization,
    warmthCompass,
    deck,
    mapNodes,
    restUsed: true,
    stats: { ...state.stats, cursesRegifted },
  });
}

export function finalizeRun(state: RunState, victory: boolean): RunState {
  let endingId = 'burnout_nap';
  if (victory) {
    if (state.sanity <= 12) {
      endingId = 'midnight_miracle';
    } else if (state.budget <= 15 && state.warmthCompass >= 15) {
      endingId = 'bankrupt_saint';
    } else if (state.warmthCompass >= 35) {
      endingId = 'cozy_legend';
    } else if (state.warmthCompass <= -30) {
      endingId = 'grinch_survived';
    } else {
      endingId = 'zen_master';
    }
  }

  const earnedBadges: string[] = [];
  if (state.act >= 4 || (state.act === 3 && state.stats.bossesDefeated >= 3) || victory) {
    earnedBadges.push('bejgli_survivor');
  }
  if (victory && state.budget >= 60) earnedBadges.push('debt_free_miracle');
  if (state.stats.snarkPlayed >= 12 || state.stats.peakCynicism <= -45) {
    earnedBadges.push('sarcasm_grandmaster');
  }
  if (state.stats.peakWarmth >= 45 || state.warmthCompass >= 45) {
    earnedBadges.push('warm_cocoa_heart');
  }
  if (state.stats.cursesRegifted >= 1) earnedBadges.push('regift_royalty');
  if (state.stats.meltdownsTriggered >= 1) earnedBadges.push('meltdown_veteran');
  if (victory && state.spiceLevel === 'palinka') earnedBadges.push('palinka_certified');
  if (victory) earnedBadges.push('nye_champion');

  const modeMult =
    state.mechanicsMode === 'meltdown' ? 1.35 : state.mechanicsMode === 'festive' ? 1.15 : 1.0;
  const spiceMult =
    state.spiceLevel === 'palinka' ? 1.25 : state.spiceLevel === 'gluhwein' ? 1.1 : 1.0;
  const coinMult = state.keepsakes.includes('lucky_lentil_coin') ? 1.1 : 1.0;

  const baseScore =
    (victory ? 1200 : state.act * 180) +
    state.sanity * 12 +
    state.budget * 4 +
    state.stats.bossesDefeated * 220 +
    earnedBadges.length * 110 +
    state.keepsakes.length * 60;

  const score = Math.round(baseScore * modeMult * spiceMult * coinMult);
  const wholesomeScore = Math.max(
    0,
    Math.round(
      (state.warmthCompass + 100) * 6 +
        state.holidaySpirit * 5 +
        state.stats.warmthPlayed * 35 +
        (victory ? 400 : 0)
    )
  );
  const chaosScore = Math.max(
    0,
    Math.round(
      (100 - state.warmthCompass) * 6 +
        state.stats.snarkPlayed * 35 +
        state.stats.meltdownsTriggered * 180 +
        state.stats.cursesEndured * 75 +
        (state.spiceLevel === 'palinka' ? 300 : 0)
    )
  );

  return {
    ...state,
    phase: 'summary',
    combat: null,
    victory,
    endingId,
    earnedBadges,
    score,
    wholesomeScore,
    chaosScore,
  };
}

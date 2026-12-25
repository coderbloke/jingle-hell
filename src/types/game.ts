export type Lang = 'en' | 'hu';

export interface BiText {
  en: string;
  hu: string;
}

export type MechanicsMode = 'cozy' | 'festive' | 'meltdown';
export type SpiceLevel = 'cinnamon' | 'gluhwein' | 'palinka';

export type PersonaId =
  | 'spreadsheet_elf'
  | 'cynical_introvert'
  | 'bargain_hunter'
  | 'golden_retriever_host'
  | 'panic_buyer';

export type CardDimension =
  | 'snark'
  | 'warmth'
  | 'planner'
  | 'budget'
  | 'social'
  | 'chaotic'
  | 'curse';

export type StatusId =
  | 'caffeinated'
  | 'mulled_buzz'
  | 'organized'
  | 'guilt_tripped'
  | 'cozy_glow';

export type MeltdownId = 'broke_mas' | 'silent_treatment' | 'tape_breakdown';

export interface CardEffect {
  snarkDamage?: number;
  warmthDamage?: number;
  composure?: number;
  healSanity?: number;
  budgetDelta?: number;
  spiritDelta?: number;
  harmonyDelta?: number;
  organizationDelta?: number;
  warmthShift?: number; // negative = cynicism, positive = warmth
  drawCards?: number;
  gainEnergy?: number;
  applyStatus?: Partial<Record<StatusId, number>>;
  enemyWeak?: number;
  selfSanityCost?: number;
  exhaust?: boolean;
  addCurseId?: string;
  purgeCurseFromHand?: boolean;
  bonusPerCurseInDeck?: number;
  randomBonus?: boolean;
}

export interface CardDefinition {
  id: string;
  name: BiText;
  dimension: CardDimension;
  cost: number;
  description: BiText;
  upgradedDescription?: BiText;
  flavor: BiText;
  effect: CardEffect;
  upgradedEffect?: CardEffect;
  upgradedCost?: number;
  price?: number;
  isCurse?: boolean;
  unplayable?: boolean;
  iconKey: string;
}

export interface CardInstance {
  uid: string;
  defId: string;
  upgraded: boolean;
}

export interface KeepsakeDefinition {
  id: string;
  name: BiText;
  description: BiText;
  flavor: BiText;
  price: number;
  iconKey: string;
  starterFor?: PersonaId;
}

export interface PersonaDefinition {
  id: PersonaId;
  name: BiText;
  subtitle: BiText;
  description: BiText;
  portrait: string;
  maxSanity: number;
  startingBudget: number;
  startingSpirit: number;
  startingHarmony: number;
  startingOrganization: number;
  startingWarmthCompass: number;
  starterKeepsakeId: string;
  starterDeckIds: string[];
  quips: {
    start: BiText;
    crit: BiText;
    lowSanity: BiText;
    victory: BiText;
  };
}

export type IntentKind =
  | 'sanity_attack'
  | 'multi_attack'
  | 'guilt_curse'
  | 'budget_drain'
  | 'social_drain'
  | 'org_chaos'
  | 'buff_block';

export interface EnemyIntent {
  id: string;
  kind: IntentKind;
  label: BiText;
  damage?: number;
  hits?: number;
  block?: number;
  budgetDrain?: number;
  harmonyDrain?: number;
  orgDrain?: number;
  spiritDrain?: number;
  guiltStacks?: number;
  curseId?: string;
}

export interface EnemyDefinition {
  id: string;
  act: number;
  isBoss: boolean;
  isElite?: boolean;
  name: BiText;
  subtitle: BiText;
  maxHp: number;
  artwork?: string;
  emoji: string;
  introQuip: BiText;
  spiceQuips?: Partial<Record<SpiceLevel, BiText>>;
  warmthReaction: BiText;
  cynicReaction: BiText;
  intents: EnemyIntent[];
  rewardBudget: number;
}

export type MapNodeType = 'battle' | 'elite' | 'event' | 'shop' | 'rest' | 'boss';

export interface MapNode {
  id: string;
  act: number;
  step: number; // 0..3 within an Act
  lane: number; // 0 or 1 for branching
  type: MapNodeType;
  title: BiText;
  enemyId?: string;
  eventId?: string;
  completed: boolean;
}

export interface DilemmaChoice {
  id: string;
  label: BiText;
  detail: BiText;
  outcomeText: BiText;
  spiceOutcome?: Partial<Record<SpiceLevel, BiText>>;
  sanityDelta?: number;
  maxSanityDelta?: number;
  budgetDelta?: number;
  spiritDelta?: number;
  harmonyDelta?: number;
  organizationDelta?: number;
  warmthShift?: number;
  addCardId?: string;
  addCurseId?: string;
  removeRandomCurse?: boolean;
  grantRandomKeepsake?: boolean;
}

export interface DilemmaEvent {
  id: string;
  acts: number[];
  title: BiText;
  subtitle: BiText;
  body: BiText;
  emoji: string;
  choices: DilemmaChoice[];
}

export interface CombatEnemyState {
  defId: string;
  hp: number;
  maxHp: number;
  block: number;
  weak: number;
  intentIndex: number;
  turnCount: number;
  warmthDealt: number;
  snarkDealt: number;
}

export interface CombatState {
  enemy: CombatEnemyState;
  energy: number;
  maxEnergy: number;
  composure: number;
  hand: CardInstance[];
  drawPile: CardInstance[];
  discardPile: CardInstance[];
  exhaustPile: CardInstance[];
  statuses: Record<StatusId, number>;
  turn: number;
  cardsPlayedThisTurn: number;
  lastEnemyQuip: BiText | null;
  lastActionNote: BiText | null;
  screenShake: number;
  victoryRewards?: {
    budget: number;
    cardChoices: string[];
    keepsakeId?: string;
  };
}

export interface ShopState {
  cards: { defId: string; price: number; sold: boolean }[];
  keepsakes: { defId: string; price: number; sold: boolean }[];
  regiftPrice: number;
  upgradePrice: number;
  regiftedCount: number;
}

export interface RunStats {
  cardsPlayed: number;
  snarkPlayed: number;
  warmthPlayed: number;
  cursesRegifted: number;
  cursesEndured: number;
  bossesDefeated: number;
  meltdownsTriggered: number;
  totalBudgetSpent: number;
  turnsSurvived: number;
  eventsResolved: number;
  lowestSanity: number;
  peakWarmth: number;
  peakCynicism: number;
}

export type ScreenPhase =
  | 'title'
  | 'map'
  | 'combat'
  | 'reward'
  | 'event'
  | 'shop'
  | 'rest'
  | 'summary';

export interface RunState {
  runId: string;
  personaId: PersonaId;
  mechanicsMode: MechanicsMode;
  spiceLevel: SpiceLevel;
  act: number; // 1..5
  currentStep: number; // 0..3
  selectedBossIds: Record<number, string>;
  mapNodes: MapNode[];
  activeNodeId: string | null;
  phase: ScreenPhase;
  sanity: number;
  maxSanity: number;
  budget: number;
  holidaySpirit: number; // 0..100
  socialHarmony: number; // 0..100
  organization: number; // 0..100
  warmthCompass: number; // -100 (pure cynicism) to +100 (pure warmth)
  activeMeltdowns: MeltdownId[];
  deck: CardInstance[];
  keepsakes: string[];
  combat: CombatState | null;
  activeEventId: string | null;
  eventResolution: BiText | null;
  shop: ShopState | null;
  restUsed: boolean;
  stats: RunStats;
  victory: boolean;
  endingId: string | null;
  earnedBadges: string[];
  score: number;
  wholesomeScore: number;
  chaosScore: number;
  tutorialDismissed: boolean;
  tutorialStep: number; // 0..3
}

export interface EndingDefinition {
  id: string;
  title: BiText;
  tagline: BiText;
  epilogue: BiText;
  badgeEmoji: string;
  accent: string;
}

export interface BadgeDefinition {
  id: string;
  name: BiText;
  description: BiText;
  emoji: string;
}

export interface LeaderboardEntryRecord {
  id: string;
  ownerId: string;
  isPublic: boolean;
  displayName: string;
  personaId: PersonaId;
  mechanicsMode: MechanicsMode;
  spiceLevel: SpiceLevel;
  endingId: string;
  victory: boolean;
  score: number;
  wholesomeScore: number;
  chaosScore: number;
  badgesCount: number;
  createdAt: string;
}

export interface PlayerCollectionRecord {
  ownerId: string;
  displayName: string;
  unlockedEndings: string[];
  unlockedBadges: string[];
  totalRuns: number;
  victories: number;
  bestScore: number;
  updatedAt: string;
}

export interface SavedRunRecord {
  ownerId: string;
  personaId: PersonaId;
  mechanicsMode: MechanicsMode;
  spiceLevel: SpiceLevel;
  act: number;
  sanity: number;
  maxSanity: number;
  budget: number;
  warmthCompass: number;
  runStateJson: string;
  updatedAt: string;
}

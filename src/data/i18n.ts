import type {
  BadgeDefinition,
  BiText,
  EndingDefinition,
  Lang,
  MechanicsMode,
  MeltdownId,
  SpiceLevel,
  StatusId,
} from '../types/game';

export function t(text: BiText, lang: Lang): string {
  return text[lang];
}

export const ACT_META: Record<
  number,
  {
    roman: string;
    title: BiText;
    dates: BiText;
    theme: BiText;
    backdrop: string;
    gradient: string;
    accent: string;
  }
> = {
  1: {
    roman: 'I',
    title: { en: 'Early Prep & Capitalism', hu: 'Korai Készülődés és Kapitalizmus' },
    dates: { en: 'Late Nov – Dec 6 (Mikulás)', hu: 'Nov. vége – Dec. 6. (Mikulás)' },
    theme: { en: 'Economical & Organizational', hu: 'Pénzügyi és Szervezési Káosz' },
    backdrop: '/art/act1_fairy_hydra.jpg',
    gradient: 'from-slate-950 via-indigo-950/95 to-amber-950/80',
    accent: '#f59e0b',
  },
  2: {
    roman: 'II',
    title: { en: 'Social & Organizational Chaos', hu: 'Társasági és Szervezési Káosz' },
    dates: { en: 'Dec 7 – Dec 20', hu: 'Dec. 7. – Dec. 20.' },
    theme: { en: 'Office Politics & Mall Panic', hu: 'Irodai Politika és Plázapánik' },
    backdrop: '/art/act2_office_chaos.jpg',
    gradient: 'from-rose-950 via-red-950/95 to-emerald-950/85',
    accent: '#fb7185',
  },
  3: {
    roman: 'III',
    title: { en: 'The Christmas Gauntlet', hu: 'A Karácsonyi Próbák' },
    dates: { en: 'Dec 21 – Dec 25 (Szenteste)', hu: 'Dec. 21. – Dec. 25. (Szenteste)' },
    theme: { en: 'Emotional, Family & Bejgli Drama', hu: 'Érzelmi, Családi és Bejgli-Dráma' },
    backdrop: '/art/act3_family_feast.jpg',
    gradient: 'from-amber-950 via-red-950/95 to-stone-950/90',
    accent: '#fbbf24',
  },
  4: {
    roman: 'IV',
    title: { en: 'Post-Christmas Limbo', hu: 'Karácsony Utáni Időhurok' },
    dates: { en: 'Dec 26 – Dec 30', hu: 'Dec. 26. – Dec. 30.' },
    theme: { en: 'Leftovers & Time-Warp Void', hu: 'Maradékok és Időtlenség' },
    backdrop: '/art/act4_dec28_void.jpg',
    gradient: 'from-indigo-950 via-slate-900/95 to-cyan-950/85',
    accent: '#38bdf8',
  },
  5: {
    roman: 'V',
    title: { en: "New Year's Eve Finale", hu: 'Szilveszteri Finálé' },
    dates: { en: 'Dec 31 – Jan 1 (Midnight)', hu: 'Dec. 31. – Jan. 1. (Éjfél)' },
    theme: { en: 'Fireworks, Lentils & Heart', hu: 'Tűzijáték, Lencse és Szív' },
    backdrop: '/art/act5_nye_midnight.jpg',
    gradient: 'from-slate-950 via-violet-950/95 to-amber-950/85',
    accent: '#fcd34d',
  },
};

export const MECHANICS_MODES: Record<
  MechanicsMode,
  { name: BiText; badge: BiText; description: BiText }
> = {
  cozy: {
    name: { en: 'Cozy Cocoa Mode', hu: 'Kakaós Bemelegítés' },
    badge: { en: 'Classic Deckbuilder', hu: 'Klasszikus Pakliépítő' },
    description: {
      en: 'Crisp and chill: manage Energy, Sanity, Composure, and Budget between encounters while festive twists unfold in events.',
      hu: 'Laza és kuckózós: kezeld az Energiát, Épelméjűséget, Higgadtságot és Büdzsét, miközben az események hozzák az ünnepi csavarokat.',
    },
  },
  festive: {
    name: { en: 'Full Festive Chaos', hu: 'Teljes Ünnepi Káosz' },
    badge: { en: 'Signature RPG', hu: 'Alap Ünnepi RPG' },
    description: {
      en: 'Budget and Holiday Spirit are live in combat: overspending hits your real wallet, and pure cynicism drains your Spirit.',
      hu: 'A Büdzsé és az Ünnepi Hangulat élőben mozog harc közben: a túlköltekezés fáj a pénztárcádnak, a tiszta cinizmus pedig apasztja a hangulatot.',
    },
  },
  meltdown: {
    name: { en: 'Total Meltdown Mode', hu: 'Teljes Összeomlás' },
    badge: { en: '4-Meter Hardcore', hu: '4-Mérős Hardcore' },
    description: {
      en: 'Sanity, Budget, Social Harmony, and Organization are all live! Hitting 0 on secondary meters triggers hilarious meltdowns; only 0 Sanity ends the run.',
      hu: 'Épelméjűség, Büdzsé, Családi Béke és Szervezettség egyszerre! Ha egy mellékmérő 0-ra esik, vicces összeomlás jön; csak a 0 Épelméjűség vet véget a körnek.',
    },
  },
};

export const SPICE_LEVELS: Record<
  SpiceLevel,
  { name: BiText; badge: BiText; description: BiText; emoji: string }
> = {
  cinnamon: {
    name: { en: 'Cinnamon & Cocoa', hu: 'Fahéj és Kakaó' },
    badge: { en: 'Wholesome & Cozy', hu: 'Bájos és Kuckózós' },
    emoji: '☕',
    description: {
      en: 'Wholesome-first humor, cute puns, +15 max Sanity cushion, and extra cocoa & pet healing bonuses.',
      hu: 'Szívhez szóló humor, aranyos poénok, +15 max Épelméjűség védőháló és extra kakaós-állatkás gyógyítás.',
    },
  },
  gluhwein: {
    name: { en: 'Glühwein & Irony', hu: 'Forralt Bor és Irónia' },
    badge: { en: 'Balanced Satire', hu: 'Kiegyensúlyozott Szatíra' },
    emoji: '🍷',
    description: {
      en: 'Sharp PG-13 satire on holiday capitalism, office politics & family guilt, balanced with genuine festive warmth.',
      hu: 'Csípős szatíra a karácsonyi kapitalizmusról, irodai drámáról és családi bűntudatról, valódi melegséggel egyensúlyozva.',
    },
  },
  palinka: {
    name: { en: 'Pálinka & Brutal Honesty', hu: 'Pálinka és Nyers Őszinteség' },
    badge: { en: 'Extra-Spicy Chaos', hu: 'Csípős Káosz' },
    emoji: '🔥',
    description: {
      en: 'Bolder roasts, darker Dec 28 dread, +30% Snark crits & bigger compass swings, -10 starting Sanity, and a heartfelt NYE gut-punch.',
      hu: 'Keményebb oltások, sötétebb dec. 28-i melankólia, +30% Irónia kritikus és nagyobb iránytű-kilengések, -10 kezdő Épelméjűség.',
    },
  },
};

export const STATUS_INFO: Record<
  StatusId,
  { name: BiText; desc: BiText; color: string; emoji: string }
> = {
  caffeinated: {
    name: { en: 'Caffeinated', hu: 'Koffeintúladagolt' },
    desc: {
      en: '+2 extra damage on your next attacks; decays by 1 each turn.',
      hu: '+2 extra sebzés a következő lapjaidra; körönként 1-gyel csökken.',
    },
    color: 'bg-amber-500/20 text-amber-200 border-amber-400/40',
    emoji: '⚡',
  },
  mulled_buzz: {
    name: { en: 'Mulled Buzz', hu: 'Forralt Boros Zsongás' },
    desc: {
      en: 'Gain +2 Composure whenever you play a Social or Warmth card.',
      hu: '+2 Higgadtság minden Társasági vagy Melegség lap kijátszásakor.',
    },
    color: 'bg-rose-500/20 text-rose-200 border-rose-400/40',
    emoji: '🍷',
  },
  organized: {
    name: { en: 'Organized', hu: 'Rendszerezett' },
    desc: {
      en: 'Gain +3 Composure at the start of every turn per stack.',
      hu: 'Kör elején jelzőnként +3 Higgadtságot ad.',
    },
    color: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/40',
    emoji: '📋',
  },
  guilt_tripped: {
    name: { en: 'Guilt-Tripped', hu: 'Bűntudat-Csapdában' },
    desc: {
      en: 'Your Snark & Warmth output is reduced by 25%; decays each turn.',
      hu: '25%-kal gyengíti az Irónia és Melegség hatásodat; körönként csökken.',
    },
    color: 'bg-purple-500/20 text-purple-200 border-purple-400/40',
    emoji: '🫣',
  },
  cozy_glow: {
    name: { en: 'Cozy Glow', hu: 'Kuckózós Ragyogás' },
    desc: {
      en: 'Warmth cards deal +3 bonus disarm and heal +1 Sanity.',
      hu: 'A Melegség lapok +3 extra hatást adnak és +1 Épelméjűséget gyógyítanak.',
    },
    color: 'bg-yellow-500/20 text-yellow-200 border-yellow-400/40',
    emoji: '🕯️',
  },
};

export const MELTDOWN_INFO: Record<
  MeltdownId,
  { name: BiText; desc: BiText; emoji: string }
> = {
  broke_mas: {
    name: { en: 'Broke-Mas Meltdown!', hu: 'Csőd-Karácsony Összeomlás!' },
    desc: {
      en: 'Budget hit 0: cards cost +0 but enemy attacks hit +2 harder until Budget rises above 10.',
      hu: 'A Büdzsé 0-ra esett: az ellenfelek +2-vel nagyobbat ütnek, amíg a Büdzsé 10 fölé nem megy.',
    },
    emoji: '💸',
  },
  silent_treatment: {
    name: { en: 'Silent Treatment!', hu: 'Néma Csend-Hadművelet!' },
    desc: {
      en: 'Social Harmony hit 0: Warmth cards are 20% weaker until Harmony rises above 15.',
      hu: 'A Családi Béke 0 lett: a Melegség lapok 20%-kal gyengébbek, amíg a Béke 15 fölé nem megy.',
    },
    emoji: '🥶',
  },
  tape_breakdown: {
    name: { en: 'Tape Dispenser Breakdown!', hu: 'Cellux-Adagoló Összeomlás!' },
    desc: {
      en: 'Organization hit 0: draw 1 fewer card on Turn 1 until Organization rises above 15.',
      hu: 'A Szervezettség 0 lett: 1-gyel kevesebb lapot húzol az 1. körben, amíg 15 fölé nem megy.',
    },
    emoji: '🧻',
  },
};

export const ENDINGS: Record<string, EndingDefinition> = {
  cozy_legend: {
    id: 'cozy_legend',
    title: { en: 'Cozy Legend', hu: 'A Kuckózás Legendája' },
    tagline: {
      en: 'You disarmed December with genuine heart, warm socks, and unshakeable grace.',
      hu: 'Valódi szívvel, meleg zoknival és rendíthetetlen kedvességgel szerelted le a decembert.',
    },
    epilogue: {
      en: 'Midnight fireworks bloom over snowy rooftops. Even Aunt Martha whispers that your bejgli was "actually quite lovely," the cat is asleep on your sweater, and a quiet tear falls into your warm cocoa. You did not just survive — you made it feel like home.',
      hu: 'Éjféli tűzijáték nyílik a havas tetők felett. Még Márta néni is elismeri, hogy a bejglid „egész jó lett”, a macska az öledben dorombol, és egy csendes örömkönny hullik a forró kakaódba. Nem csak túlélted — otthont varázsoltál belőle.',
    },
    badgeEmoji: '🕯️',
    accent: '#fbbf24',
  },
  grinch_survived: {
    id: 'grinch_survived',
    title: { en: 'The Grinch Who Survived', hu: 'A Grincs, Aki Túlélte' },
    tagline: {
      en: 'Weaponized deadpan sarcasm carried you straight through January 1st.',
      hu: 'A halálosan száraz szarkazmusod egyenesen átvitt január elsejébe.',
    },
    epilogue: {
      en: 'You dodged three awkward group photos, regifted two fruitcakes with surgical precision, and retired to your couch with lentils and noise-canceling headphones at 11:58 PM. Somehow, everybody secretly respected your boundaries.',
      hu: 'Kikerültél három kínos csoportképet, sebészi pontossággal ajándékoztál tovább két betonkemény süteményt, és 23:58-kor lencsével és zajszűrős fejhallgatóval vonultál a kanapéra. És valahogy mindenki titkon tisztelte a határaidat.',
    },
    badgeEmoji: '🕶️',
    accent: '#38bdf8',
  },
  bankrupt_saint: {
    id: 'bankrupt_saint',
    title: { en: 'The Bankrupt Saint', hu: 'A Csődbe Ment Szent' },
    tagline: {
      en: 'Your wallet is weeping dust, yet everyone you love feels cherished.',
      hu: 'A pénztárcád üresen zokog, de mindenki, akit szeretsz, boldogan mosolyog.',
    },
    epilogue: {
      en: 'Your bank app politely asks if you are okay, and January will be sponsored entirely by lentil stew and toast. Still, watching everyone light up on Szenteste made every single chaotic forint worth it.',
      hu: 'A banki appod udvariasan megkérdezi, jól vagy-e, és a januárt kizárólag lencsefőzelék és pirítós szponzorálja. De ahogy Szenteste mindenki szeme felcsillant, minden egyes elköltött forintot megért.',
    },
    badgeEmoji: '😇',
    accent: '#f472b6',
  },
  zen_master: {
    id: 'zen_master',
    title: { en: 'Holiday Zen Master', hu: 'Ünnepi Zen Mester' },
    tagline: {
      en: 'Perfect harmony between sharp irony and warm-hearted presence.',
      hu: 'Tökéletes egyensúly a csípős irónia és a melegszívű jelenlét között.',
    },
    epilogue: {
      en: 'You knew exactly when to crack a deadpan joke and when to pour someone a second mug of glühwein. Neither capitalism nor cracked pastry could rattle your inner snow globe.',
      hu: 'Pontosan tudtad, mikor kell egy száraz poént elsütni, és mikor kell még egy bögre forralt bort tölteni valakinek. Sem a plázakáosz, sem a megrepedt tészta nem rázta meg a belső hógömbödet.',
    },
    badgeEmoji: '❄️',
    accent: '#34d399',
  },
  midnight_miracle: {
    id: 'midnight_miracle',
    title: { en: 'Midnight Miracle', hu: 'Éjféli Csoda' },
    tagline: {
      en: 'Barely clinging to Sanity by a single candy cane — and still making midnight!',
      hu: 'Egyetlen szál szaloncukor-papíron lógott az épelméjűséged — de megérted az éjfélt!',
    },
    epilogue: {
      en: 'Hair slightly singed from fairy lights, tape stuck to your elbow, Sanity hanging by a thread — you collapse onto the balcony just as the clock strikes twelve. You laugh until you cry. Next year will be calmer. Probably.',
      hu: 'A hajad picit kócos a fényfüzértől, a könyöködön cellux fityeg, az idegeid hajszálon lógnak — pont éjfélkor rogysz ki az erkélyre. Addig nevetsz, míg könnyes nem lesz a szemed. Jövőre nyugisabb lesz. Talán.',
    },
    badgeEmoji: '🎆',
    accent: '#fb923c',
  },
  burnout_nap: {
    id: 'burnout_nap',
    title: { en: 'Emergency Pantry Nap', hu: 'Vészhelyzeti Spájz-Szundi' },
    tagline: {
      en: 'December won this round — you retreated to a cozy blanket fort with cocoa.',
      hu: 'Ezt a kört a december nyerte — visszavonultál egy takaróvárba forró kakaóval.',
    },
    epilogue: {
      en: 'Sanity hit zero somewhere between tangled ribbons and unsolicited life advice. Honestly? Locking the bathroom door, sipping emergency cocoa, and skipping the rest of the drama is a valid tactical choice. Try again after a nap!',
      hu: 'Az épelméjűséged valahol az összegubancolt szalagok és a kéretlen élettanácsok között elfogyott. Őszintén? Bezárkózni egy bögre kakaóval és aludni egyet teljesen legitim stratégia. Próbáld újra pihenten!',
    },
    badgeEmoji: '🛌',
    accent: '#94a3b8',
  },
};

export const BADGES: Record<string, BadgeDefinition> = {
  bejgli_survivor: {
    id: 'bejgli_survivor',
    name: { en: 'Bejgli Survivor', hu: 'Bejgli-Túlélő' },
    description: {
      en: 'Survived Act III — The Christmas Gauntlet.',
      hu: 'Túlélted a III. Felvonást — A Karácsonyi Próbákat.',
    },
    emoji: '🥐',
  },
  debt_free_miracle: {
    id: 'debt_free_miracle',
    name: { en: 'Debt-Free Miracle', hu: 'Adósságmentes Csoda' },
    description: {
      en: 'Finished a winning run with at least 60 Budget remaining.',
      hu: 'Győztes kört zártál legalább 60 megmaradt Büdzsével.',
    },
    emoji: '💰',
  },
  sarcasm_grandmaster: {
    id: 'sarcasm_grandmaster',
    name: { en: 'Sarcasm Grandmaster', hu: 'Szarkazmus Nagymester' },
    description: {
      en: 'Played 12+ Snark cards or pushed Cynicism past -45.',
      hu: 'Legalább 12 Irónia lapot játszottál ki, vagy -45 alá vitted a Cinikusságot.',
    },
    emoji: '😏',
  },
  warm_cocoa_heart: {
    id: 'warm_cocoa_heart',
    name: { en: 'Warm Cocoa Heart', hu: 'Forró Kakaó Szív' },
    description: {
      en: 'Reached +45 or higher on the Warmth Compass.',
      hu: 'Elérted a +45-ös értéket a Melegség Iránytűn.',
    },
    emoji: '❤️',
  },
  regift_royalty: {
    id: 'regift_royalty',
    name: { en: 'Regift Royalty', hu: 'Továbbajándékozási Király' },
    description: {
      en: 'Disposed of at least 1 Holiday Curse at the Regift Station or via events.',
      hu: 'Megszabadultál legalább 1 Ünnepi Átoktól a Továbbajándékozóban vagy eseményben.',
    },
    emoji: '🎁',
  },
  meltdown_veteran: {
    id: 'meltdown_veteran',
    name: { en: 'Meltdown Veteran', hu: 'Összeomlás Veterán' },
    description: {
      en: 'Triggered a Total Meltdown crisis and kept going anyway.',
      hu: 'Átéltél egy Teljes Összeomlás krízist, mégis mentél tovább.',
    },
    emoji: '🌋',
  },
  palinka_certified: {
    id: 'palinka_certified',
    name: { en: 'Pálinka Certified', hu: 'Pálinka-Hitelesített' },
    description: {
      en: 'Completed a victorious run on Pálinka & Brutal Honesty spice level.',
      hu: 'Győztél Pálinka és Nyers Őszinteség fűszerezéssel.',
    },
    emoji: '🔥',
  },
  nye_champion: {
    id: 'nye_champion',
    name: { en: 'Midnight Toast', hu: 'Éjféli Koccintás' },
    description: {
      en: 'Reached January 1st midnight with Sanity intact.',
      hu: 'Ép ésszel megérted január elseje éjfelét.',
    },
    emoji: '🥂',
  },
};

export const UI_TEXT = {
  title: { en: 'Jingle Hell & Warm Cocoa', hu: 'Káosz és Kakaó' },
  subtitle: { en: 'Holiday Survival Deckbuilder RPG', hu: 'Karácsonyi Túlélő Pakliépítő RPG' },
  startRun: { en: 'Start Holiday Run', hu: 'Ünnepi Kaland Indítása' },
  resumeCloud: { en: 'Resume Cloud Save', hu: 'Felhő Mentés Folytatása' },
  howToPlay: { en: 'How to Play', hu: 'Játékszabály' },
  leaderboard: { en: 'Leaderboard', hu: 'Ranglista' },
  gallery: { en: 'Endings & Badges', hu: 'Befejezések és Jelvények' },
  signIn: { en: 'Sign in with Google', hu: 'Bejelentkezés Google-lel' },
  signOut: { en: 'Sign out', hu: 'Kijelentkezés' },
  cloudSave: { en: 'Cloud Save', hu: 'Mentés Felhőbe' },
  savedOk: { en: 'Saved to cloud!', hu: 'Elmentve a felhőbe!' },
  choosePersona: { en: '1. Choose Your Holiday Persona', hu: '1. Válassz Ünnepi Személyiséget' },
  chooseMode: { en: '2. Mechanics Depth', hu: '2. Játékmód Mélysége' },
  chooseSpice: { en: '3. Comedy Spice Level', hu: '3. Humor Fűszerezés' },
  energy: { en: 'Energy', hu: 'Energia' },
  sanity: { en: 'Sanity', hu: 'Épelméjűség' },
  composure: { en: 'Composure', hu: 'Higgadtság' },
  budget: { en: 'Budget', hu: 'Büdzsé' },
  spirit: { en: 'Holiday Spirit', hu: 'Ünnepi Hangulat' },
  harmony: { en: 'Social Harmony', hu: 'Családi Béke' },
  organization: { en: 'Organization', hu: 'Szervezettség' },
  endTurn: { en: 'End Turn', hu: 'Kör Vége' },
  drawPile: { en: 'Draw', hu: 'Húzó' },
  discardPile: { en: 'Discard', hu: 'Dobó' },
  deck: { en: 'Deck', hu: 'Pakli' },
  keepsakes: { en: 'Keepsakes', hu: 'Emléktárgyak' },
  compassCynic: { en: 'Cynicism', hu: 'Cinizmus' },
  compassWarmth: { en: 'Warmth', hu: 'Melegség' },
  nextIntent: { en: 'Next Move', hu: 'Következő Lépés' },
  skipCoach: { en: 'Skip Tips', hu: 'Tippek Kihagyása' },
  gotIt: { en: 'Next Tip', hu: 'Következő Tipp' },
  finishTips: { en: 'Got It!', hu: 'Értem!' },
  chooseNode: { en: 'Choose your next snowy stop on the Advent trail', hu: 'Válaszd ki a következő havas állomást az Adventi ösvényen' },
  actBossBadge: { en: 'Act Boss', hu: 'Felvonás Főellenség' },
  downloadPng: { en: 'Download Report PNG', hu: 'Jelentés Letöltése (PNG)' },
  copySummary: { en: 'Copy Share Text', hu: 'Szöveg Másolása' },
  copied: { en: 'Copied!', hu: 'Másolva!' },
  submitLeaderboard: { en: 'Submit to Global Leaderboard', hu: 'Feltöltés a Ranglistára' },
  saveGallery: { en: 'Save Endings & Badges', hu: 'Jelvények Mentése' },
  playAgain: { en: 'Play Another December', hu: 'Újabb December Indítása' },
  backToTitle: { en: 'Main Menu', hu: 'Főmenü' },
  openInBrowser: { en: 'Open in Browser to Sign In', hu: 'Megnyitás Böngészőben a Belépéshez' },
};

export const COACH_TIPS: { title: BiText; body: BiText }[] = [
  {
    title: { en: '1. Energy & Playing Cards', hu: '1. Energia és Lapok Kijátszása' },
    body: {
      en: 'You start each turn with 3 Energy (golden sparks). Click any playable card in your hand to resolve it — leftover cards go to Discard when you End Turn.',
      hu: 'Minden kört 3 Energiával kezdesz. Kattints bármely kijátszható lapra a kezedben; a kör végén a megmaradt lapok a Dobópakliba kerülnek.',
    },
  },
  {
    title: { en: '2. Read the Enemy Intent!', hu: '2. Figyeld az Ellenfél Szándékát!' },
    body: {
      en: 'The badge above your holiday crisis telegraphs its exact next move (like 12 Sanity DMG or shuffling a Holiday Curse). Plan your defense around it!',
      hu: 'Az ellenfél feletti jelvény előre megmutatja a következő húzását (pl. 12 Épelméjűség sebzés vagy Ünnepi Átok). Ehhez igazítsd a védekezést!',
    },
  },
  {
    title: { en: '3. Snark vs. Warmth Compass', hu: '3. Irónia vs. Melegség Iránytű' },
    body: {
      en: 'Both Snark (sarcasm/avoidance) and Warmth (empathy/coziness) defeat holiday crises — and steer your Warmth vs. Cynicism Compass toward different NYE endings!',
      hu: 'Az Irónia és a Melegség is legyőzi a kríziseket — miközben az iránytűd eltolódása különböző szilveszteri befejezéseket nyit meg!',
    },
  },
  {
    title: { en: '4. Composure Absorbs Stress', hu: '4. A Higgadtság Felfogja a Stresszt' },
    body: {
      en: 'Composure (blue shield) blocks incoming Sanity damage for this turn. Watch out for Holiday Curses — dump them at Gift Shop Regift Stations!',
      hu: 'A Higgadtság (kék pajzs) ebben a körben felfogja a bejövő stresszt. Az Ünnepi Átkokat pedig az Ajándékbolt Továbbajándékozójában adhatod le!',
    },
  },
];

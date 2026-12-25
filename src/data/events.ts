import type { DilemmaEvent } from '../types/game';

export const DILEMMA_EVENTS: DilemmaEvent[] = [
  {
    id: 'mikulas_boot_night',
    acts: [1],
    emoji: '🥾',
    title: { en: 'December 6: Mikulás Boot Inspection', hu: 'December 6.: Mikulás-Csizma Szemle' },
    subtitle: { en: 'Windowsill Tradition Check', hu: 'Ablakpárkány Hagyomány-Próba' },
    body: {
      en: 'It is the eve of Mikulás! Your boots are dusty from slush, yet a tiny voice in your head whispers that polishing them might bring chocolate — or at least a nostalgic smile.',
      hu: 'Mikulás előestéje van! A csizmád latyakos, de egy halk hang azt súgja, ha kifényesíted és kiteszed az ablakba, talán csoki — vagy legalább egy nosztalgikus mosoly — vár reggel.',
    },
    choices: [
      {
        id: 'polish_boots',
        label: { en: 'Polish boots lovingly & leave a tangerine', hu: 'Szeretettel kifényesíted és teszel ki mandarint' },
        detail: { en: '+8 Sanity, +10 Warmth, add Mikulás Boot Chocolate card', hu: '+8 Épelméjűség, +10 Melegség, kapsz egy Mikulás-Csizma Csoki lapot' },
        outcomeText: {
          en: 'Morning arrives with a shiny chocolate Santa and warm childhood nostalgia!',
          hu: 'Reggelre egy csillogó csokimikulás és meleg gyerekkori emlékek várnak!',
        },
        sanityDelta: 8,
        spiritDelta: 10,
        warmthShift: 10,
        addCardId: 'mikulas_chocolate',
      },
      {
        id: 'sell_virgacs',
        label: { en: 'Resell fancy golden virgács twigs online', hu: 'Eladsz kézműves arany virgácsokat online' },
        detail: { en: '+28 Budget, -8 Cynicism', hu: '+28 Büdzsé, -8 Cinizmus' },
        outcomeText: {
          en: 'Three coworkers buy "artisanal birch sticks" immediately. Capitalism works for you today.',
          hu: 'Három kolléga azonnal megveszi a „kézműves nyírfavesszőt”. Ma neked dolgozik a piac.',
        },
        budgetDelta: 28,
        warmthShift: -8,
      },
    ],
  },
  {
    id: 'stray_snow_kitten',
    acts: [1, 2],
    emoji: '🐱',
    title: { en: 'Shivering Kitten by the Bakery', hu: 'Didergő Kiscica a Pékség Előtt' },
    subtitle: { en: 'Cute Detour in Falling Snow', hu: 'Cuki Kitérő a Hóesésben' },
    body: {
      en: 'A tiny ginger kitten with snow on its whiskers is staring at a warm cinnamon bun through the bakery glass. You are already running late for shopping.',
      hu: 'Egy apró, havas bajszú vörös kiscica bámul egy meleg fahéjas csigát a pékség ablakán át. Már így is késésben vagy a bevásárlással.',
    },
    choices: [
      {
        id: 'buy_treat_and_blanket',
        label: { en: 'Buy warm milk & find its cozy home (-14 Budget)', hu: 'Veszel neki finomságot és megkeresed a gazdiját (-14 Büdzsé)' },
        detail: { en: '-14 Budget, +12 Sanity, +15 Warmth, +12 Spirit', hu: '-14 Büdzsé, +12 Épelméjűség, +15 Melegség, +12 Hangulat' },
        outcomeText: {
          en: 'The bakery owner recognizes the little rascal and rewards you with a free cocoa and the purest purr of December.',
          hu: 'A pék felismeri a kis szökevényt, és egy ingyen forró kakaóval meg december legédesebb dorombolásával hálálja meg.',
        },
        budgetDelta: -14,
        sanityDelta: 12,
        spiritDelta: 12,
        harmonyDelta: 10,
        warmthShift: 15,
      },
      {
        id: 'snap_photo',
        label: { en: 'Give quick chin scritches & add Pet Dog card', hu: 'Gyors állvakargatás + Kutyasimogatás lap' },
        detail: { en: '+5 Sanity, +6 Warmth, add Pet the Dog Under Table card', hu: '+5 Épelméjűség, +6 Melegség, kapsz egy Kutyasimogatás lapot' },
        outcomeText: {
          en: 'You pass the baker a quick heads-up and keep walking with a tiny warm spark in your chest.',
          hu: 'Szólsz a péknek, és egy apró, meleg szikrával a szívedben mész tovább.',
        },
        sanityDelta: 5,
        warmthShift: 6,
        addCardId: 'pet_dog_under_table',
      },
    ],
  },
  {
    id: 'secret_santa_intel',
    acts: [2],
    emoji: '🕵️',
    title: { en: 'Breakroom Secret Santa Rumor', hu: 'Konyhai Titkos Mikulás Pletyka' },
    subtitle: { en: 'Office Espionage Opportunity', hu: 'Irodai Kémkedési Lehetőség' },
    body: {
      en: 'By the coffee machine, you accidentally discover a sticky note revealing who drew your name — and that they are planning to give you a singing plastic fish.',
      hu: 'A kávégépnél véletlenül meglátsz egy cetlit: kiderül, ki húzott téged — és hogy egy éneklő műanyag halat akar venni neked.',
    },
    choices: [
      {
        id: 'drop_subtle_hint',
        label: { en: 'Loudly mention loving cocoa & socks near them', hu: 'Hangosan említed mellettük, hogy imádod a kakaót és a zoknit' },
        detail: { en: '+10 Organization, +1 Keepsake!', hu: '+10 Szervezettség, +1 véletlen Emléktárgy!' },
        outcomeText: {
          en: 'Tactical hint planted! You narrowly dodge the singing fish and score a genuinely nice keepsake.',
          hu: 'Taktikai célzás célba ért! Megúszod az éneklő halat, és kapsz egy tényleg klassz emléktárgyat.',
        },
        organizationDelta: 10,
        warmthShift: -4,
        grantRandomKeepsake: true,
      },
      {
        id: 'embrace_chaos',
        label: { en: 'Accept fate & buy them a Gas-Station Candle back', hu: 'Elfogadod a sorsod és veszel egy Benzinkutas Gyertyát' },
        detail: { en: '+20 Budget, add Gas-Station Scented Candle, -10 Cynicism', hu: '+20 Büdzsé, Benzinkutas Illatgyertya lap, -10 Cinizmus' },
        outcomeText: {
          en: 'Mutually assured comedic gifting. Respect.',
          hu: 'Kölcsönösen biztosított komikus ajándékozás. Tisztelet.',
        },
        budgetDelta: 20,
        warmthShift: -10,
        addCardId: 'gas_station_candle',
      },
    ],
  },
  {
    id: 'halaszle_summit',
    acts: [3],
    emoji: '🍲',
    title: { en: 'The Great Halászlé vs. Töltött Káposzta Debate', hu: 'A Nagy Halászlé vs. Töltött Káposzta Csúcs' },
    subtitle: { en: 'High-Stakes Hungarian Kitchen Diplomacy', hu: 'Kiemelt Konyhai Diplomácia' },
    body: {
      en: 'Two factions have formed around the stove: Szeged vs. Baja halászlé purists on one side, stuffed cabbage loyalists on the other. Everyone turns to YOU for the tie-breaking vote.',
      hu: 'Két tábor alakult a tűzhely körül: szegedi vs. bajai halászlé puristák az egyik oldalon, töltött káposzta fanatikusok a másikon. Mindenki RÁD néz a döntő szavazatért.',
    },
    choices: [
      {
        id: 'eat_both',
        label: { en: '"Why not BOTH, with fresh bread?!"', hu: '„Miért ne MINDKETTŐT, friss kenyérrel?!”' },
        detail: { en: '+10 Sanity, +14 Harmony, +12 Warmth', hu: '+10 Épelméjűség, +14 Családi Béke, +12 Melegség' },
        outcomeText: {
          en: 'Peace breaks out immediately! Both cooks pile your plate high with proud tears in their eyes.',
          hu: 'Azonnal kitör a béke! Mindkét szakács büszkén púpozza tele a tányérodat.',
        },
        sanityDelta: 10,
        harmonyDelta: 14,
        spiritDelta: 8,
        warmthShift: 12,
      },
      {
        id: 'stir_debate',
        label: { en: 'Ask whether pasta belongs in halászlé & escape', hu: 'Megkérdezed, kell-e gyufatészta a halászlébe, és meglépsz' },
        detail: { en: 'Remove 1 Curse, +18 Budget, -10 Cynicism', hu: 'Töröl 1 Átkot, +18 Büdzsé, -10 Cinizmus' },
        outcomeText: {
          en: 'While the kitchen erupts in passionate culinary debate, you slip away to clear your head (and your deck).',
          hu: 'Amíg a konyhában elszabadul a gasztrovita, észrevétlenül kiszellőzteted a fejed (és a paklidat).',
        },
        removeRandomCurse: true,
        budgetDelta: 18,
        harmonyDelta: -8,
        warmthShift: -10,
      },
    ],
  },
  {
    id: 'silent_midnight_snow',
    acts: [3],
    emoji: '✨',
    title: { en: 'Szenteste: 11 PM Window Moment', hu: 'Szenteste: Este 11-es Ablakpillanat' },
    subtitle: { en: 'Quiet Magic After the Chaos', hu: 'Csendes Varázs a Káosz Után' },
    body: {
      en: 'The wrapping paper is finally swept up. Snow begins falling in huge slow flakes outside, and the tree lights reflect in the dark windowpane.',
      hu: 'A csomagolópapírt végre összesöpörtétek. Kint nagy, lassú pelyhekben hullni kezd a hó, a karácsonyfa fényei visszatükröződnek a sötét ablakon.',
    },
    choices: [
      {
        id: 'breathe_in_magic',
        label: { en: 'Sip warm cocoa & savor the quiet moment', hu: 'Belekortyolsz a forró kakaóba és megéled a csendet' },
        detail: { en: '+14 Sanity, +6 Max Sanity, +14 Warmth', hu: '+14 Épelméjűség, +6 Max Épelméjűség, +14 Melegség' },
        outcomeText: {
          en: 'For five golden minutes, none of the stress matters. Just warmth, pine scent, and quiet gratitude.',
          hu: 'Öt arany percre semmilyen stressz nem számít. Csak melegség, fenyőillat és csendes hála.',
        },
        sanityDelta: 14,
        maxSanityDelta: 6,
        spiritDelta: 12,
        warmthShift: 14,
      },
      {
        id: 'raid_szaloncukor',
        label: { en: 'Secretly eat the marzipan szaloncukor from the back of the tree', hu: 'Titokban megeszed a marcipános szaloncukrokat a fa hátuljáról' },
        detail: { en: '+8 Sanity, add Szenteste Sparkler, -4 Cynicism', hu: '+8 Épelméjűség, Szentesti Csillagszóró lap, -4 Cinizmus' },
        outcomeText: {
          en: 'You twist the empty foil wrappers back onto the branches like an absolute master criminal.',
          hu: 'Profi mesterbűnözőként csavarod vissza az üres sztaniolpapírokat az ágakra.',
        },
        sanityDelta: 8,
        warmthShift: -4,
        addCardId: 'szenteste_sparkler',
      },
    ],
  },
  {
    id: 'dec28_blanket_fort',
    acts: [4],
    emoji: '🛋️',
    title: { en: 'Dec 28: Time-Warp Blanket Fort', hu: 'Dec. 28.: Időhurok Takaróvár' },
    subtitle: { en: 'Between Christmas & New Year Nobody Has a Job', hu: 'Két Ünnep Között Senkinek Nincs Naptára' },
    body: {
      en: 'You wake up at 11:30 AM unsure if it is Tuesday or Saturday. Your phone has zero urgent messages. A suspiciously good movie marathon is starting.',
      hu: '11:30-kor ébredsz, fogalmad sincs, kedd van-e vagy szombat. A telefonodon nulla sürgős üzenet. Épp indul egy gyanúsan jó filmmaraton.',
    },
    choices: [
      {
        id: 'guilt_free_rest',
        label: { en: 'Declare a Guilt-Free Pajama Day', hu: 'Bűntudatmentes Pizsamanapot hirdetsz' },
        detail: { en: '+14 Sanity, remove 1 Curse, +8 Warmth', hu: '+14 Épelméjűség, töröl 1 Átkot, +8 Melegség' },
        outcomeText: {
          en: 'Eating cold bejgli in socks has never felt so spiritually restorative.',
          hu: 'Hideg bejglit enni meleg zokniban sosem volt még ennyire lélekgyógyító.',
        },
        sanityDelta: 14,
        removeRandomCurse: true,
        warmthShift: 8,
      },
      {
        id: 'organize_receipts',
        label: { en: 'Sort gift receipts & sell duplicates online', hu: 'Rendezed a blokkokat és eladod a dupla ajándékokat' },
        detail: { en: '+30 Budget, +12 Organization, -6 Cynicism', hu: '+30 Büdzsé, +12 Szervezettség, -6 Cinizmus' },
        outcomeText: {
          en: 'Goodbye duplicate scarf, hello fresh January grocery fund!',
          hu: 'Viszlát dupla sál, szia januári bevásárlókeret!',
        },
        budgetDelta: 30,
        organizationDelta: 12,
        warmthShift: -6,
      },
    ],
  },
  {
    id: 'nye_lentil_stand',
    acts: [5],
    emoji: '🫘',
    title: { en: 'Dec 31: Midnight Virsli & Lucky Lentils', hu: 'Dec. 31.: Éjféli Virsli és Szerencselencse' },
    subtitle: { en: 'Pre-Finale Tradition Stop', hu: 'Finálé Előtti Hagyomány-Megálló' },
    body: {
      en: 'With hours left before midnight, an old neighborhood cook is ladling steaming lentil stew with mustard and crispy virsli under glowing fairy lights.',
      hu: 'Pár órával éjfél előtt egy kedves szomszéd gőzölgő lencsefőzeléket és roppanós virslit kínál mustárral a fényfüzérek alatt.',
    },
    choices: [
      {
        id: 'eat_lentils_for_luck',
        label: { en: 'Have a hearty bowl for New Year luck!', hu: 'Egyél egy kiadós tállal az újévi szerencséért!' },
        detail: { en: '+12 Sanity, +20 Budget, add Lucky Lentil Scoop card', hu: '+12 Épelméjűség, +20 Büdzsé, Szerencselencse Kanál lap' },
        outcomeText: {
          en: 'Warm belly, crisp mustard, and a shiny lucky coin’s worth of confidence for the final countdown!',
          hu: 'Meleg pocak, csípős mustár és rengeteg önbizalom az éjféli visszaszámláláshoz!',
        },
        sanityDelta: 12,
        budgetDelta: 20,
        warmthShift: 8,
        addCardId: 'lucky_lentil_spoon',
      },
      {
        id: 'grab_keepsake',
        label: { en: 'Trade your best holiday horror story for a Keepsake', hu: 'Elmeséled a legjobb ünnepi sztoridat egy Emléktárgyért' },
        detail: { en: 'Gain 1 random Holiday Keepsake, +6 Sanity', hu: '+1 véletlen Ünnepi Emléktárgy, +6 Épelméjűség' },
        outcomeText: {
          en: 'Everyone laughs so hard someone drops a sparkler. You earn a lucky memento for midnight!',
          hu: 'Mindenki annyira nevet, hogy elejtik a csillagszórót. Kapsz egy szerencsehozó emléktárgyat!',
        },
        sanityDelta: 6,
        grantRandomKeepsake: true,
      },
    ],
  },
];

export function pickEventForAct(act: number): DilemmaEvent {
  const candidates = DILEMMA_EVENTS.filter((e) => e.acts.includes(act));
  const pool = candidates.length > 0 ? candidates : DILEMMA_EVENTS;
  return pool[Math.floor(Math.random() * pool.length)];
}

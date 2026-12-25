import type { EnemyDefinition } from '../types/game';

export const ENEMIES: Record<string, EnemyDefinition> = {
  // ================= ACT I: EARLY PREP & CAPITALISM =================
  aggressive_caroler: {
    id: 'aggressive_caroler',
    act: 1,
    isBoss: false,
    name: { en: 'Nov 15 Mall Caroler', hu: 'Nov. 15-i Plázás Karácsonyi Zene' },
    subtitle: { en: 'Relentless Jingle Loop', hu: 'Végtelenített Csilingelés' },
    maxHp: 34,
    emoji: '🔔',
    introQuip: {
      en: '"It’s November 15th! Time for Mariah Carey at 95 decibels!"',
      hu: '„November 15. van! Indul a végtelenített plázakarácsony 95 decibelen!”',
    },
    warmthReaction: {
      en: 'Softens into a gentle acoustic winter lullaby.',
      hu: 'Megszelídül egy lágy, akusztikus téli dallammá.',
    },
    cynicReaction: {
      en: 'Your deadpan stare skips the track instantly.',
      hu: 'A száraz pillantásodtól azonnal elhallgat a hangszóró.',
    },
    rewardBudget: 24,
    intents: [
      {
        id: 'jingle_blast',
        kind: 'sanity_attack',
        label: { en: 'Loop Jingle Bells (8 DMG)', hu: 'Végtelen Csilingelés (8 Sebzés)' },
        damage: 8,
      },
      {
        id: 'early_tinsel',
        kind: 'org_chaos',
        label: { en: 'Premature Tinsel (6 DMG, -6 Org)', hu: 'Korai Girland-Támadás (6 Sebzés, -6 Szerv.)' },
        damage: 6,
        orgDrain: 6,
      },
      {
        id: 'upsell_glitter',
        kind: 'budget_drain',
        label: { en: 'Glitter Impulse Trap (5 DMG, -6 Budget)', hu: 'Csillámpor Csapda (5 Sebzés, -6 Büdzsé)' },
        damage: 5,
        budgetDrain: 6,
      },
    ],
  },
  missing_courier: {
    id: 'missing_courier',
    act: 1,
    isBoss: false,
    isElite: true,
    name: { en: 'Ghost Parcel Courier', hu: 'Fantom Csomagfutár' },
    subtitle: { en: '"Attempted Delivery" Specter', hu: '„Sikertelen Kézbesítés” Szellem' },
    maxHp: 44,
    emoji: '📦',
    introQuip: {
      en: '"You were home all day? Too bad! Left a slip in another dimension."',
      hu: '„Egész nap itthon voltál? Pech! Bedobtam egy értesítőt egy másik dimenzióba.”',
    },
    warmthReaction: {
      en: 'Touched by your patience, they actually ring the doorbell!',
      hu: 'Meghatódva a türelmedtől tényleg megnyomja a csengőt!',
    },
    cynicReaction: {
      en: 'Your tracking-number screenshot leaves them speechless.',
      hu: 'A csomagkövetős képernyőfotód elnémítja.',
    },
    rewardBudget: 32,
    intents: [
      {
        id: 'missed_window',
        kind: 'sanity_attack',
        label: { en: '8 AM–8 PM Window (10 DMG)', hu: '8–20 Órás Időablak (10 Sebzés)' },
        damage: 10,
      },
      {
        id: 'parcel_curse',
        kind: 'guilt_curse',
        label: { en: 'Tangled Ribbon Curse (6 DMG + Curse)', hu: 'Összegubancolt Szalag (6 Sebzés + Átok)' },
        damage: 6,
        curseId: 'curse_tangled_ribbon',
      },
      {
        id: 'locker_full',
        kind: 'buff_block',
        label: { en: 'Parcel Locker Full (+9 Block, 6 DMG)', hu: 'Csomagautomata Tele (+9 Pajzs, 6 Sebzés)' },
        block: 9,
        damage: 6,
      },
    ],
  },
  boss_black_friday: {
    id: 'boss_black_friday',
    act: 1,
    isBoss: true,
    name: { en: 'The Black Friday Algorithm', hu: 'A Black Friday Algoritmus' },
    subtitle: { en: 'Act I Boss • Flash-Sale Overlord', hu: 'I. Felvonás Főellenség • Villámakció Démon' },
    maxHp: 64,
    artwork: '/art/act1_fairy_hydra.jpg',
    emoji: '🏷️',
    introQuip: {
      en: '"ONLY 1 LEFT IN STOCK! 49 people are viewing this waffle maker RIGHT NOW!"',
      hu: '„MÁR CSAK 1 DARAB! 49-en nézik ezt a gofrisütőt PONT MOST!”',
    },
    spiceQuips: {
      cinnamon: {
        en: '"Ooh, cozy mug on sale! Want six more?"',
        hu: '„Ó, akciós kuckózós bögre! Nem kérsz még hatot?”',
      },
      palinka: {
        en: '"Buy garbage you don’t need to impress people you barely text!"',
        hu: '„Vegyél felesleges vackot olyanoknak, akiknek fél éve nem írtál!”',
      },
    },
    warmthReaction: {
      en: 'Short-circuits when you decide homemade gifts are enough.',
      hu: 'Rövidzárlatot kap, mert rájössz: a kézzel készült ajándék elég.',
    },
    cynicReaction: {
      en: 'Your price-history tracker exposes its fake 70% discount!',
      hu: 'Az ártörténet-követőd leleplezi a kamu 70%-os akciót!',
    },
    rewardBudget: 45,
    intents: [
      {
        id: 'countdown_timer',
        kind: 'budget_drain',
        label: { en: 'Fake Countdown (10 DMG, -10 Budget)', hu: 'Kamu Visszaszámláló (10 Sebzés, -10 Büdzsé)' },
        damage: 10,
        budgetDrain: 10,
      },
      {
        id: 'cart_abandoned',
        kind: 'guilt_curse',
        label: { en: '2 AM Flash Sale (7 DMG + Overthinking)', hu: 'Hajnali Villámakció (7 Sebzés + Átok)' },
        damage: 7,
        curseId: 'curse_overthinking',
      },
      {
        id: 'dynamic_surge',
        kind: 'multi_attack',
        label: { en: 'Surge Pricing x2 (6x2 DMG)', hu: 'Dinamikus Áremelés x2 (6x2 Sebzés)' },
        damage: 6,
        hits: 2,
      },
    ],
  },
  boss_fairy_hydra: {
    id: 'boss_fairy_hydra',
    act: 1,
    isBoss: true,
    name: { en: 'The Tangled Fairy Lights Hydra', hu: 'Az Összegubancolt Fényfüzér-Hidra' },
    subtitle: { en: 'Act I Boss • One Dead Bulb Breaks All', hu: 'I. Felvonás Főellenség • Egy Kiégett Égő, Sötét Világ' },
    maxHp: 66,
    artwork: '/art/act1_fairy_hydra.jpg',
    emoji: '💡',
    introQuip: {
      en: '"You coiled me neatly last January. Somehow I grew six extra knots in the dark!"',
      hu: '„Januárban szépen feltekertél. A sötétben valahogy növesztettem hat extra csomót!”',
    },
    spiceQuips: {
      palinka: {
        en: '"One tiny bulb died. Good luck testing all 400 of us, genius."',
        hu: '„Egyetlen mini égő kiégett. Sok sikert végigtesztelni mind a 400-at, zsenikém.”',
      },
    },
    warmthReaction: {
      en: 'A golden section flickers back to life in cozy harmony!',
      hu: 'Egy meleg arany szakasz békésen visszakapcsolódik!',
    },
    cynicReaction: {
      en: 'You threaten to buy an LED strip and three knots untie themselves.',
      hu: 'Megfenyegeted egy új LED-szalaggal, és három csomó magától kioldódik.',
    },
    rewardBudget: 45,
    intents: [
      {
        id: 'knot_whip',
        kind: 'org_chaos',
        label: { en: 'Gordian Cord Whip (11 DMG, -10 Org)', hu: 'Gordiuszi Kábelcsapás (11 Sebzés, -10 Szerv.)' },
        damage: 11,
        orgDrain: 10,
      },
      {
        id: 'ribbon_tangle',
        kind: 'guilt_curse',
        label: { en: 'Snarl in Box (6 DMG + Tangled Ribbon)', hu: 'Doboz-Gubanc (6 Sebzés + Szalag Átok)' },
        damage: 6,
        curseId: 'curse_tangled_ribbon',
      },
      {
        id: 'flicker_shield',
        kind: 'buff_block',
        label: { en: 'Blinding Blink Mode (+12 Block, 8 DMG)', hu: 'Vakító Villogás (+12 Pajzs, 8 Sebzés)' },
        block: 12,
        damage: 8,
      },
    ],
  },

  // ================= ACT II: SOCIAL & ORGANIZATIONAL CHAOS =================
  overpriced_mulled_stall: {
    id: 'overpriced_mulled_stall',
    act: 2,
    isBoss: false,
    name: { en: 'Advent Market Mug Racket', hu: 'Adventi Vásári Bögre-Maffia' },
    subtitle: { en: '9 EUR Deposit + Lukewarm Wine', hu: '3500 Ft-os Forralt Bor + Betétdíj' },
    maxHp: 46,
    emoji: '🏺',
    introQuip: {
      en: '"Two deciliters of cinnamon water? That will be your firstborn and a mug deposit!"',
      hu: '„Két deci fahéjas víz? Egy vesét és bögre-letétet kérünk!”',
    },
    warmthReaction: {
      en: 'Smiles and throws in a free roasted chestnut!',
      hu: 'Elmosolyodik és rádob pár ajándék sült gesztenyét!',
    },
    cynicReaction: {
      en: 'You point out the grocery-store box wine behind the counter.',
      hu: 'Rámutatsz a pult mögötti dobozos borra.',
    },
    rewardBudget: 30,
    intents: [
      {
        id: 'tourist_price',
        kind: 'budget_drain',
        label: { en: 'Tourist Pricing (10 DMG, -10 Budget)', hu: 'Turista Árlista (10 Sebzés, -10 Büdzsé)' },
        damage: 10,
        budgetDrain: 10,
      },
      {
        id: 'elbow_crowd',
        kind: 'sanity_attack',
        label: { en: 'Sticky Elbow Crowd (12 DMG)', hu: 'Ragadós Tömeg (12 Sebzés)' },
        damage: 12,
      },
    ],
  },
  office_potluck_committee: {
    id: 'office_potluck_committee',
    act: 2,
    isBoss: false,
    isElite: true,
    name: { en: 'Mandatory Fun Committee', hu: 'Kötelező Csapatépítő Bizottság' },
    subtitle: { en: 'Ugly Sweater Enforcement Squad', hu: 'Csúnya Pulcsi Ellenőrök' },
    maxHp: 56,
    emoji: '🧑‍💼',
    introQuip: {
      en: '"Who’s ready for a 2-hour holiday icebreaker karaoke at 6 PM on a Friday?!"',
      hu: '„Ki várja a péntek este 6-os, kétórás karácsonyi karaoke-csapatépítőt?!”',
    },
    warmthReaction: {
      en: 'Actually lets everyone eat cookies and leave early!',
      hu: 'Tényleg hagyja, hogy mindenki sütizzen és hamarabb hazamenjen!',
    },
    cynicReaction: {
      en: 'Your calendar says "Dentist Emergency" and they dare not question it.',
      hu: 'A naptáradban „Sürgős fogorvos” áll, nem mernek kérdezni.',
    },
    rewardBudget: 38,
    intents: [
      {
        id: 'icebreaker',
        kind: 'social_drain',
        label: { en: 'Fun Fact Icebreaker (11 DMG, -10 Harmony)', hu: 'Kínos Bemutatkozó Kör (11 Sebzés, -10 Béke)' },
        damage: 11,
        harmonyDrain: 10,
      },
      {
        id: 'slack_ping',
        kind: 'guilt_curse',
        label: { en: 'Reply-All Thread (8 DMG + Chat Drama)', hu: 'Válasz Mindnek E-mail (8 Sebzés + Átok)' },
        damage: 8,
        curseId: 'curse_group_chat',
      },
      {
        id: 'synergy_shield',
        kind: 'buff_block',
        label: { en: 'Holiday Synergy (+12 Block, 9 DMG)', hu: 'Ünnepi Szinergia (+12 Pajzs, 9 Sebzés)' },
        block: 12,
        damage: 9,
      },
    ],
  },
  boss_secret_santa: {
    id: 'boss_secret_santa',
    act: 2,
    isBoss: true,
    name: { en: 'The Office Secret Santa', hu: 'Az Irodai Titkos Mikulás' },
    subtitle: { en: 'Act II Boss • You Drew the VP You Never Met', hu: 'II. Felvonás Főellenség • Az Ismeretlen Főnököt Húztad' },
    maxHp: 82,
    artwork: '/art/act2_office_chaos.jpg',
    emoji: '🎁',
    introQuip: {
      en: '"Strict 3000 HUF cap! Yet Barbara bought an espresso machine to make everyone look cheap!"',
      hu: '„Szigorú 3000 Ft-os limit! De Barbara eszpresszógépet vett, hogy mindenki más zsugorinak tűnjön!”',
    },
    spiceQuips: {
      palinka: {
        en: '"Enjoy your corporate-branded stress ball and lukewarm prosecco."',
        hu: '„Élvezd a céges logós stresszlabdát és a langyos habzóbort.”',
      },
    },
    warmthReaction: {
      en: 'Your thoughtful handwritten note melts the whole office!',
      hu: 'A szívhez szóló kézzel írt üzeneted megolvasztja az egész irodát!',
    },
    cynicReaction: {
      en: 'You brilliantly swap mugs and walk away with the good chocolates.',
      hu: 'Zseniálisan kicseréled a bögrét, és a drága bonbonnal távozol.',
    },
    rewardBudget: 52,
    intents: [
      {
        id: 'awkward_reveal',
        kind: 'sanity_attack',
        label: { en: 'Awkward Gift Reveal (13 DMG, +1 Guilt)', hu: 'Kínos Ajándékbontás (13 Sebzés, +1 Bűntudat)' },
        damage: 13,
        guiltStacks: 1,
      },
      {
        id: 'fruitcake_swap',
        kind: 'guilt_curse',
        label: { en: 'Suspicious Box (9 DMG + Fruitcake Curse)', hu: 'Gyanús Doboz (9 Sebzés + Gyümölcskenyér Átok)' },
        damage: 9,
        curseId: 'curse_fruitcake',
      },
      {
        id: 'budget_creep',
        kind: 'budget_drain',
        label: { en: 'Secret Budget Creep (11 DMG, -12 Budget)', hu: 'Titkos Limit-Túllépés (11 Sebzés, -12 Büdzsé)' },
        damage: 11,
        budgetDrain: 12,
      },
    ],
  },
  boss_crowded_mall: {
    id: 'boss_crowded_mall',
    act: 2,
    isBoss: true,
    name: { en: 'The Dec 19 Crowded Mall', hu: 'A Dec. 19-i Zsúfolt Pláza' },
    subtitle: { en: 'Act II Boss • Parking Garage Purgatory', hu: 'II. Felvonás Főellenség • Mélygarázs Purgatórium' },
    maxHp: 85,
    artwork: '/art/act2_office_chaos.jpg',
    emoji: '🛍️',
    introQuip: {
      en: '"Every checkout line is 40 minutes long and your winter coat is now a sauna!"',
      hu: '„Minden pénztárnál 40 perc a sor, és a télikabátodban már szauna van!”',
    },
    warmthReaction: {
      en: 'You let a tired parent cut ahead and the whole queue smiles.',
      hu: 'Előreengedsz egy fáradt szülőt, és az egész sor elmosolyodik.',
    },
    cynicReaction: {
      en: 'You weave through strollers with Olympic-level sidewalk agility.',
      hu: 'Olimpiai szlalommal cikázol át a tömegen.',
    },
    rewardBudget: 54,
    intents: [
      {
        id: 'checkout_stampede',
        kind: 'multi_attack',
        label: { en: 'Checkout Stampede (7x2 DMG)', hu: 'Pénztári Roham (7x2 Sebzés)' },
        damage: 7,
        hits: 2,
      },
      {
        id: 'parking_maze',
        kind: 'org_chaos',
        label: { en: 'Forgot Parking Level (11 DMG, -12 Org)', hu: 'Elfelejtett Parkolószint (11 Sebzés, -12 Szerv.)' },
        damage: 11,
        orgDrain: 12,
      },
      {
        id: 'coat_overheat',
        kind: 'buff_block',
        label: { en: 'Wall of Winter Coats (+14 Block, 10 DMG)', hu: 'Télikabát-Fal (+14 Pajzs, 10 Sebzés)' },
        block: 14,
        damage: 10,
      },
    ],
  },

  // ================= ACT III: THE CHRISTMAS GAUNTLET =================
  aunt_martha: {
    id: 'aunt_martha',
    act: 3,
    isBoss: false,
    name: { en: 'Passive-Aggressive Aunt Martha', hu: 'Passzív-Agresszív Márta Néni' },
    subtitle: { en: 'Master of Backhanded Compliments', hu: 'A Burkolt Beszólások Nagymestere' },
    maxHp: 58,
    emoji: '👵',
    introQuip: {
      en: '"Oh darling, you look so... rested! Still no wedding plans? Just asking out of love!"',
      hu: '„Jaj drágám, de kisimult vagy... Esküvő még sehol? Csak szeretetből kérdezem!”',
    },
    warmthReaction: {
      en: 'Genuinely beams when you ask for her old recipe secret.',
      hu: 'Tényleg felragyog, amikor elkéred a régi recepttitkát.',
    },
    cynicReaction: {
      en: 'Your polite smile deflects three generations of guilt.',
      hu: 'Az udvarias mosolyodról lepattan három generációnyi bűntudat.',
    },
    rewardBudget: 35,
    intents: [
      {
        id: 'settling_down',
        kind: 'sanity_attack',
        label: { en: '"When are you settling down?" (13 DMG)', hu: '„Mikor állapodsz már meg?” (13 Sebzés)' },
        damage: 13,
        guiltStacks: 1,
      },
      {
        id: 'cousin_comparison',
        kind: 'social_drain',
        label: { en: 'Compare to Cousin (10 DMG, -12 Harmony)', hu: 'Összehasonlítás az Unokatesóval (10 Sebzés, -12 Béke)' },
        damage: 10,
        harmonyDrain: 12,
      },
    ],
  },
  wrapping_paper_3am: {
    id: 'wrapping_paper_3am',
    act: 3,
    isBoss: false,
    isElite: true,
    name: { en: 'Dec 23 Midnight Wrapping Crisis', hu: 'Dec. 23. Éjféli Csomagolási Válság' },
    subtitle: { en: 'Scissors Vanished • Paper 2cm Short', hu: 'Eltűnt az Olló • 2 cm Hiányzik' },
    maxHp: 66,
    emoji: '✂️',
    introQuip: {
      en: '"The paper does not meet on the back! Patchwork tape engineering engaged!"',
      hu: '„Nem ér össze hátul a papír! Indul a celluxos foltozó-mérnökség!”',
    },
    warmthReaction: {
      en: 'A rustic twine bow turns your messy fold into cottagecore chic!',
      hu: 'Egy kis spárgamasni kézműves csodává varázsolja a gyűrött papírt!',
    },
    cynicReaction: {
      en: 'You stuff it in a recycled gift bag and call it sustainable.',
      hu: 'Bedobod egy újrahasznosított ajándéktasakba, és környezettudatosnak hívod.',
    },
    rewardBudget: 42,
    intents: [
      {
        id: 'paper_tear',
        kind: 'org_chaos',
        label: { en: 'Diagonal Rip! (14 DMG, -12 Org)', hu: 'Átlós Szakadás! (14 Sebzés, -12 Szerv.)' },
        damage: 14,
        orgDrain: 12,
      },
      {
        id: 'tape_lost',
        kind: 'guilt_curse',
        label: { en: 'Lost Tape End (10 DMG + Ribbon Curse)', hu: 'Eltűnt Cellux-Vég (10 Sebzés + Átok)' },
        damage: 10,
        curseId: 'curse_tangled_ribbon',
      },
    ],
  },
  boss_family_dinner: {
    id: 'boss_family_dinner',
    act: 3,
    isBoss: true,
    name: { en: 'The Grand Family Dinner Table', hu: 'A Nagy Családi Karácsonyi Asztal' },
    subtitle: { en: 'Act III Boss • 14 Relatives, 19 Strong Opinions', hu: 'III. Felvonás Főellenség • 14 Rokon, 19 Erős Vélemény' },
    maxHp: 102,
    artwork: '/art/act3_family_feast.jpg',
    emoji: '🍽️',
    introQuip: {
      en: '"Eat more! You’re skin and bones! Also let’s debate politics AND crypto before dessert!"',
      hu: '„Egyél még, elfogysz! Ja és vitassuk meg a világpolitikát még a desszert előtt!”',
    },
    spiceQuips: {
      cinnamon: {
        en: '"Pass the potatoes, tell us a funny story, and pet the dog!"',
        hu: '„Add tovább a krumplit, mesélj valami vicceset és simogasd meg a kutyát!”',
      },
      palinka: {
        en: '"Uncle Béla just poured homemade barackpálinka and opened a hot topic."',
        hu: '„Béla bácsi kitöltötte a házi barackot és bedobta a tiltott témát.”',
      },
    },
    warmthReaction: {
      en: 'Laughter replaces debate as old childhood photos come out!',
      hu: 'A vita helyét nevetés veszi át, ahogy előkerülnek a régi gyerekkori fotók!',
    },
    cynicReaction: {
      en: 'You masterfully pivot everyone to debating whether Die Hard is a Christmas movie.',
      hu: 'Mesterien áttereled a társaságot arra, hogy a Die Hard karácsonyi film-e.',
    },
    rewardBudget: 62,
    intents: [
      {
        id: 'life_interrogation',
        kind: 'sanity_attack',
        label: { en: 'Three-Way Interrogation (15 DMG, +1 Guilt)', hu: 'Kereszttűz Kérdezz-Felelek (15 Sebzés, +1 Bűntudat)' },
        damage: 15,
        guiltStacks: 1,
      },
      {
        id: 'table_feud',
        kind: 'social_drain',
        label: { en: 'Halászlé vs. Cabbage Debate (12 DMG, -14 Harmony)', hu: 'Halászlé vs. Töltött Káposzta Vita (12 Sebzés, -14 Béke)' },
        damage: 12,
        harmonyDrain: 14,
      },
      {
        id: 'group_chat_leak',
        kind: 'guilt_curse',
        label: { en: 'Live Group Chat Drama (10 DMG + Curse)', hu: 'Élő Csoportchat Dráma (10 Sebzés + Átok)' },
        damage: 10,
        curseId: 'curse_group_chat',
      },
      {
        id: 'third_helping',
        kind: 'buff_block',
        label: { en: 'Mandatory Third Helping (+15 Block, 11 DMG)', hu: 'Kötelező Harmadik Szedés (+15 Pajzs, 11 Sebzés)' },
        block: 15,
        damage: 11,
      },
    ],
  },
  boss_cracking_bejgli: {
    id: 'boss_cracking_bejgli',
    act: 3,
    isBoss: true,
    name: { en: 'The Cracking Bejgli & Halászlé Crisis', hu: 'A Megrepedt Bejgli és Halászlé Krízis' },
    subtitle: { en: 'Act III Boss • Culinary Pressure Cooker', hu: 'III. Felvonás Főellenség • Konyhai Feszültségbomba' },
    maxHp: 104,
    artwork: '/art/act3_family_feast.jpg',
    emoji: '🥐',
    introQuip: {
      en: '"CRACK! The poppyseed roll just split wide open AND the soup is boiling over!"',
      hu: '„RECCS! A mákos bejgli szétrepedt, ÉS kifutott a halászlé!”',
    },
    warmthReaction: {
      en: 'Grandma laughs: "A cracked bejgli just means extra filling — the best kind!"',
      hu: 'Nagyi nevet: „A megrepedt bejgli csak azt jelenti, hogy nem spóroltál a töltelékkel!”',
    },
    cynicReaction: {
      en: 'Half a kilo of powdered sugar hides all structural defects.',
      hu: 'Fél kiló porcukor minden statikai hibát elfed.',
    },
    rewardBudget: 62,
    intents: [
      {
        id: 'seismic_crack',
        kind: 'sanity_attack',
        label: { en: 'Seismic Crust Split (16 DMG)', hu: 'Szeizmikus Tésztarepedés (16 Sebzés)' },
        damage: 16,
      },
      {
        id: 'bejgli_shame',
        kind: 'guilt_curse',
        label: { en: 'Oven Shame (10 DMG + Cracked Bejgli Curse)', hu: 'Sütő-Szégyen (10 Sebzés + Bejgli Átok)' },
        damage: 10,
        curseId: 'curse_cracked_bejgli',
      },
      {
        id: 'paprika_boil',
        kind: 'multi_attack',
        label: { en: 'Boiling Paprika Splash (8x2 DMG)', hu: 'Forró Paprika-Fröccs (8x2 Sebzés)' },
        damage: 8,
        hits: 2,
      },
    ],
  },

  // ================= ACT IV: POST-CHRISTMAS LIMBO =================
  fridge_tupperware_golem: {
    id: 'fridge_tupperware_golem',
    act: 4,
    isBoss: false,
    name: { en: 'Leftover Avalanche', hu: 'Hűtő-Lavina' },
    subtitle: { en: 'Mystery Soup Since Dec 24', hu: 'Rejtélyes Doboz Dec. 24-ről' },
    maxHp: 68,
    emoji: '🥡',
    introQuip: {
      en: '"Open the fridge door one inch and six sour-cream tubs full of cabbage fall out!"',
      hu: '„Csak résnyire nyitod a hűtőt, és hat tejfölös doboz töltött káposzta zúdul ki!”',
    },
    warmthReaction: {
      en: 'Actually reheats into the best comfort lunch of the year.',
      hu: 'Újramelegítve valójában az év legfinomabb ebédje lesz belőle.',
    },
    cynicReaction: {
      en: 'You label it "Science Experiment" and close the fridge gently.',
      hu: 'Ráírod, hogy „Tudományos Kísérlet”, és óvatosan becsukod a hűtőt.',
    },
    rewardBudget: 38,
    intents: [
      {
        id: 'lid_avalanche',
        kind: 'multi_attack',
        label: { en: 'Mismatched Lids (8x2 DMG)', hu: 'Páratlan Tetők Zápora (8x2 Sebzés)' },
        damage: 8,
        hits: 2,
      },
      {
        id: 'fridge_tetris',
        kind: 'org_chaos',
        label: { en: 'Fridge Tetris Collapse (13 DMG, -12 Org)', hu: 'Hűtő-Tetris Összeomlás (13 Sebzés, -12 Szerv.)' },
        damage: 13,
        orgDrain: 12,
      },
    ],
  },
  gym_ad_phantom: {
    id: 'gym_ad_phantom',
    act: 4,
    isBoss: false,
    isElite: true,
    name: { en: 'Early New-Year-New-Me Ad', hu: 'Korai „Új Év, Új Én” Reklám' },
    subtitle: { en: 'Guilt-Tripping Fitness Pop-Up', hu: 'Bűntudatkeltő Edzőterem-Bérlet' },
    maxHp: 74,
    emoji: '🏋️',
    introQuip: {
      en: '"Finished your cookie? GREAT! Sign this 18-month 5 AM bootcamp contract!"',
      hu: '„Megetted a bejglit? SZUPER! Írd alá ezt a 18 hónapos hajnali 5-ös edzésbérletet!”',
    },
    warmthReaction: {
      en: 'Fades away when you remember joy is healthier than guilt.',
      hu: 'Elhalványul, mert tudod: az öröm egészségesebb a bűntudatnál.',
    },
    cynicReaction: {
      en: 'You hit "Skip Ad" while taking a slow bite of walnut roll.',
      hu: 'Rányomsz a „Hirdetés átugrása” gombra egy komótos diós bejgli-falattal.',
    },
    rewardBudget: 44,
    intents: [
      {
        id: 'calorie_shame',
        kind: 'sanity_attack',
        label: { en: 'Holiday Guilt Trip (15 DMG, +2 Guilt)', hu: 'Kalória-Bűntudat (15 Sebzés, +2 Bűntudat)' },
        damage: 15,
        guiltStacks: 2,
      },
      {
        id: 'auto_renew',
        kind: 'budget_drain',
        label: { en: 'Auto-Renew Trap (12 DMG, -14 Budget)', hu: 'Automatikus Megújítás (12 Sebzés, -14 Büdzsé)' },
        damage: 12,
        budgetDrain: 14,
      },
    ],
  },
  boss_dec28_void: {
    id: 'boss_dec28_void',
    act: 4,
    isBoss: true,
    name: { en: 'The Dec 28 Existential Void', hu: 'A Dec. 28-i Egzisztenciális Űr' },
    subtitle: { en: 'Act IV Boss • What Day Is It? Cheese Is Breakfast.', hu: 'IV. Felvonás Főellenség • Milyen Nap Van? A Bejgli Reggeli.' },
    maxHp: 114,
    artwork: '/art/act4_dec28_void.jpg',
    emoji: '⏳',
    introQuip: {
      en: '"Time is fake. You are wearing pajamas at 4 PM. Nobody knows who you are anymore."',
      hu: '„Az idő nem létezik. Délután 4-kor pizsamában vagy. Már senki sem tudja, kedd van-e vagy szombat.”',
    },
    spiceQuips: {
      palinka: {
        en: '"Staring at the ceiling in sweatpants wondering what you achieved this year..."',
        hu: '„Melegítőben bámulod a plafont és azon tűnődsz, mit értél el idén...”',
      },
    },
    warmthReaction: {
      en: 'Rest stops feeling like guilt and turns into genuine winter stillness.',
      hu: 'A pihenés megszűnik bűntudat lenni, és igazi téli nyugalom lesz belőle.',
    },
    cynicReaction: {
      en: 'You embrace the void, build a blanket fort, and win by doing nothing.',
      hu: 'Elfogadod az űrt, takaróvárat építesz, és a semmittevéssel győzöl.',
    },
    rewardBudget: 68,
    intents: [
      {
        id: 'time_blur',
        kind: 'sanity_attack',
        label: { en: 'Time-Warp Fog (17 DMG)', hu: 'Időhurok Köd (17 Sebzés)' },
        damage: 17,
      },
      {
        id: 'late_overthink',
        kind: 'guilt_curse',
        label: { en: 'Existential Spiral (12 DMG + 2 AM Overthinking)', hu: 'Egzisztenciális Spirál (12 Sebzés + Átok)' },
        damage: 12,
        curseId: 'curse_overthinking',
      },
      {
        id: 'pajama_gravity',
        kind: 'buff_block',
        label: { en: 'Blanket Gravity (+18 Block, 13 DMG)', hu: 'Takaró-Gravitáció (+18 Pajzs, 13 Sebzés)' },
        block: 18,
        damage: 13,
      },
    ],
  },
  boss_tupperware_labyrinth: {
    id: 'boss_tupperware_labyrinth',
    act: 4,
    isBoss: true,
    name: { en: 'The Tupperware & Return-Line Labyrinth', hu: 'Az Ételdoboz- és Visszaváltási Labirintus' },
    subtitle: { en: 'Act IV Boss • 11 Containers, 0 Matching Lids', hu: 'IV. Felvonás Főellenség • 11 Doboz, 0 Passzoló Tető' },
    maxHp: 116,
    artwork: '/art/act4_dec28_void.jpg',
    emoji: '🌀',
    introQuip: {
      en: '"Store credit only! And none of Grandma’s lids fit the square boxes!"',
      hu: '„Csak levásárlási utalványt adunk! És Nagyi egyetlen teteje sem illik a szögletes dobozra!”',
    },
    warmthReaction: {
      en: 'You share extra leftovers with a neighbor and lighten the whole load!',
      hu: 'Átviszel pár doboz maradékot a szomszédnak, és minden megoldódik!',
    },
    cynicReaction: {
      en: 'You stack the lids in chaotic silence and claim victory on store credit.',
      hu: 'Kaotikus csendben egymásba nyomod a dobozokat és bevágod az utalványt.',
    },
    rewardBudget: 68,
    intents: [
      {
        id: 'return_desk',
        kind: 'budget_drain',
        label: { en: 'No-Receipt Denial (14 DMG, -14 Budget)', hu: 'Blokk Nélküli Elutasítás (14 Sebzés, -14 Büdzsé)' },
        damage: 14,
        budgetDrain: 14,
      },
      {
        id: 'plastic_storm',
        kind: 'multi_attack',
        label: { en: 'Cabinet Lid Storm (9x2 DMG)', hu: 'Konyhaszekrény Tető-Vihar (9x2 Sebzés)' },
        damage: 9,
        hits: 2,
      },
      {
        id: 'regift_backfire',
        kind: 'guilt_curse',
        label: { en: 'Unwanted Gift Echo (11 DMG + Fruitcake)', hu: 'Kéretlen Ajándék Visszhang (11 Sebzés + Átok)' },
        damage: 11,
        curseId: 'curse_fruitcake',
      },
    ],
  },

  // ================= ACT V: NEW YEAR'S EVE FINALE =================
  nye_fomo_feed: {
    id: 'nye_fomo_feed',
    act: 5,
    isBoss: false,
    name: { en: 'NYE Social-Media FOMO', hu: 'Szilveszteri FOMO Hírfolyam' },
    subtitle: { en: 'Everyone Else Looks Glamorous (Allegedly)', hu: 'Mások Bezzeg Csillognak (Állítólag)' },
    maxHp: 78,
    emoji: '📱',
    introQuip: {
      en: '"Look at these filtered rooftop parties! Are YOU having enough fun yet?!"',
      hu: '„Nézd ezeket a filteres tetőteraszos bulikat! TE biztos elég jól érzed magad?!”',
    },
    warmthReaction: {
      en: 'You put the phone down and look at the real people (or cat) right next to you.',
      hu: 'Leteszed a telefont, és a melletted lévő valódi emberekre (vagy a cicára) mosolyogsz.',
    },
    cynicReaction: {
      en: 'Half of those people are freezing in dress shoes waiting for a cab.',
      hu: 'Azok fele most fagyoskodik csinos cipőben, taxira várva.',
    },
    rewardBudget: 45,
    intents: [
      {
        id: 'fomo_scroll',
        kind: 'sanity_attack',
        label: { en: 'Highlight Reel Envy (16 DMG, -8 Spirit)', hu: 'Instasztori Irigység (16 Sebzés, -8 Hangulat)' },
        damage: 16,
        spiritDrain: 8,
      },
      {
        id: 'surge_taxi',
        kind: 'budget_drain',
        label: { en: '4x NYE Surge Fare (13 DMG, -16 Budget)', hu: '4x Szilveszteri Taxi-Felár (13 Sebzés, -16 Büdzsé)' },
        damage: 13,
        budgetDrain: 16,
      },
    ],
  },
  boss_midnight_resolutions: {
    id: 'boss_midnight_resolutions',
    act: 5,
    isBoss: true,
    name: { en: 'The Midnight Countdown & Resolutions', hu: 'Az Éjféli Visszaszámlálás és Fogadalmak' },
    subtitle: { en: 'Act V Finale Boss • 10... 9... Reinvent Your Whole Life!', hu: 'V. Felvonás Főellenség • 10... 9... Változtasd Meg Az Életed!' },
    maxHp: 136,
    artwork: '/art/act5_nye_midnight.jpg',
    emoji: '🎆',
    introQuip: {
      en: '"By midnight you MUST learn three languages, run marathons, and achieve inner perfection!"',
      hu: '„Éjfélre TANULJ MEG három nyelvet, fuss maratont, és érd el a teljes tökéletességet!”',
    },
    spiceQuips: {
      cinnamon: {
        en: '"Let’s make gentle wishes for a kinder, cozier new year!"',
        hu: '„Kívánjunk együtt egy kedvesebb, kuckózósabb új évet!”',
      },
      palinka: {
        en: '"Another year gone! Quick, panic-promise to wake up at 5 AM every day — you’ll quit by Jan 4!"',
        hu: '„Elment még egy év! Gyorsan fogadd meg, hogy 5-kor kelsz — úgyis feladod jan. 4-én!”',
      },
    },
    warmthReaction: {
      en: 'The midnight bells ring softly: you do not need to be perfect to deserve a fresh start.',
      hu: 'Lágyan szólnak az éjféli harangok: nem kell tökéletesnek lenned egy szép új kezdethez.',
    },
    cynicReaction: {
      en: 'Your sole resolution is "drink water and stay mildly amused." Unbeatable.',
      hu: 'Az egyetlen fogadalmad: „igyál vizet és maradj derűsen szkeptikus.” Verhetetlen.',
    },
    rewardBudget: 80,
    intents: [
      {
        id: 'impossible_goals',
        kind: 'sanity_attack',
        label: { en: 'Unrealistic Resolutions (18 DMG, +1 Guilt)', hu: 'Irreális Fogadalmak (18 Sebzés, +1 Bűntudat)' },
        damage: 18,
        guiltStacks: 1,
      },
      {
        id: 'countdown_barrage',
        kind: 'multi_attack',
        label: { en: '10-Second Panic Burst (10x2 DMG)', hu: '10 Másodperces Pánik-Sortűz (10x2 Sebzés)' },
        damage: 10,
        hits: 2,
      },
      {
        id: 'year_review_curse',
        kind: 'guilt_curse',
        label: { en: 'Year-in-Review Spiral (13 DMG + Overthinking)', hu: 'Évértékelő Spirál (13 Sebzés + Átok)' },
        damage: 13,
        curseId: 'curse_overthinking',
      },
      {
        id: 'champagne_shield',
        kind: 'buff_block',
        label: { en: 'Cork-Pop Pressure (+18 Block, 15 DMG)', hu: 'Pezsgődugó-Nyomás (+18 Pajzs, 15 Sebzés)' },
        block: 18,
        damage: 15,
      },
    ],
  },
  boss_szilveszter_dilemma: {
    id: 'boss_szilveszter_dilemma',
    act: 5,
    isBoss: true,
    name: { en: 'The Szilveszter Party vs. Couch Dilemma', hu: 'A Szilveszteri Buli vs. Kanapé Dilemma' },
    subtitle: { en: 'Act V Finale Boss • Virsli, Lentils & Confetti Chaos', hu: 'V. Felvonás Főellenség • Virsli, Lencse és Konfetti Káosz' },
    maxHp: 138,
    artwork: '/art/act5_nye_midnight.jpg',
    emoji: '🥂',
    introQuip: {
      en: '"Go out into freezing fog for an overpriced club, OR eat hot virsli on your couch in socks?!"',
      hu: '„Kimenj a fagyos ködbe egy túlárazott buliba, VAGY egyél forró virslit zokniban a kanapén?!”',
    },
    spiceQuips: {
      palinka: {
        en: '"Your friends texted: WHERE R U?? Meanwhile your blanket is whispering: stay..."',
        hu: '„A haverok írnak: HOL VAGY?? Közben a takaród suttogja: maradj...”',
      },
    },
    warmthReaction: {
      en: 'Whether at a tiny kitchen toast or cozy on the sofa, the real magic is being kind to yourself.',
      hu: 'Akár egy kis konyhai koccintásnál, akár a kanapén, az igazi varázs az, hogy jó vagy magadhoz.',
    },
    cynicReaction: {
      en: 'Couch + mustard + hot virsli + lentils at midnight wins by unanimous landslide.',
      hu: 'Kanapé + mustár + roppanós virsli + lencse éjfélkor: fölényes győzelem.',
    },
    rewardBudget: 80,
    intents: [
      {
        id: 'party_pressure',
        kind: 'social_drain',
        label: { en: 'Group Text FOMO (16 DMG, -14 Harmony)', hu: 'Bulinyomás (16 Sebzés, -14 Béke)' },
        damage: 16,
        harmonyDrain: 14,
      },
      {
        id: 'confetti_barrage',
        kind: 'multi_attack',
        label: { en: 'Paper Trumpet Barrage (10x2 DMG)', hu: 'Papírtrombita Sortűz (10x2 Sebzés)' },
        damage: 10,
        hits: 2,
      },
      {
        id: 'champagne_bill',
        kind: 'budget_drain',
        label: { en: 'VIP Cover Charge (14 DMG, -16 Budget)', hu: 'VIP Belépő Csábítás (14 Sebzés, -16 Büdzsé)' },
        damage: 14,
        budgetDrain: 16,
      },
      {
        id: 'midnight_countdown',
        kind: 'buff_block',
        label: { en: 'Midnight Crescendo (+16 Block, 16 DMG)', hu: 'Éjféli Finálé (+16 Pajzs, 16 Sebzés)' },
        block: 16,
        damage: 16,
      },
    ],
  },
};

export const ACT_BOSS_POOL: Record<number, [string, string]> = {
  1: ['boss_black_friday', 'boss_fairy_hydra'],
  2: ['boss_secret_santa', 'boss_crowded_mall'],
  3: ['boss_family_dinner', 'boss_cracking_bejgli'],
  4: ['boss_dec28_void', 'boss_tupperware_labyrinth'],
  5: ['boss_midnight_resolutions', 'boss_szilveszter_dilemma'],
};

export const ACT_NORMAL_ENEMIES: Record<number, { normal: string; elite: string }> = {
  1: { normal: 'aggressive_caroler', elite: 'missing_courier' },
  2: { normal: 'overpriced_mulled_stall', elite: 'office_potluck_committee' },
  3: { normal: 'aunt_martha', elite: 'wrapping_paper_3am' },
  4: { normal: 'fridge_tupperware_golem', elite: 'gym_ad_phantom' },
  5: { normal: 'nye_fomo_feed', elite: 'nye_fomo_feed' },
};

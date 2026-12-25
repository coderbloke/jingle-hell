import type { CardDefinition, KeepsakeDefinition } from '../types/game';

export const CARDS: Record<string, CardDefinition> = {
  // === SNARK / PSYCHOLOGICAL ===
  fake_phone_call: {
    id: 'fake_phone_call',
    name: { en: 'Fake Phone Call', hu: 'Kamu Telefonhívás' },
    dimension: 'snark',
    cost: 1,
    description: {
      en: 'Deal 7 Snark. Gain 3 Composure. Shift -5 Cynicism.',
      hu: '7 Irónia sebzés. +3 Higgadtság. -5 Cinizmus felé.',
    },
    upgradedDescription: {
      en: 'Deal 10 Snark. Gain 5 Composure. Shift -6 Cynicism.',
      hu: '10 Irónia sebzés. +5 Higgadtság. -6 Cinizmus felé.',
    },
    flavor: {
      en: '"Sorry, urgent work call from... Antarctica."',
      hu: '„Bocsánat, sürgős munkahelyi hívás az... Antarktiszról.”',
    },
    effect: { snarkDamage: 7, composure: 3, warmthShift: -5, spiritDelta: -2 },
    upgradedEffect: { snarkDamage: 10, composure: 5, warmthShift: -6, spiritDelta: -2 },
    price: 30,
    iconKey: 'phone',
  },
  polite_empty_nod: {
    id: 'polite_empty_nod',
    name: { en: 'Polite Empty Nod', hu: 'Udvarias Üres Bólogatás' },
    dimension: 'snark',
    cost: 1,
    description: {
      en: 'Gain 7 Composure. Shift -3 Cynicism.',
      hu: '+7 Higgadtság. -3 Cinizmus felé.',
    },
    upgradedDescription: {
      en: 'Gain 10 Composure. Draw 1 card. Shift -3 Cynicism.',
      hu: '+10 Higgadtság. Húzz 1 lapot. -3 Cinizmus felé.',
    },
    flavor: {
      en: 'Smile frozen at 14%. Brain streaming elevator jazz.',
      hu: 'Mosoly 14%-on befagyasztva. Az agyban liftzene szól.',
    },
    effect: { composure: 7, warmthShift: -3 },
    upgradedEffect: { composure: 10, drawCards: 1, warmthShift: -3 },
    price: 25,
    iconKey: 'nod',
  },
  dissociate_pantry: {
    id: 'dissociate_pantry',
    name: { en: 'Dissociate in the Pantry', hu: 'Kikapcsolás a Spájzban' },
    dimension: 'snark',
    cost: 1,
    description: {
      en: 'Gain 9 Composure. Heal 3 Sanity. Shift -7 Cynicism.',
      hu: '+9 Higgadtság. +3 Épelméjűség. -7 Cinizmus felé.',
    },
    upgradedDescription: {
      en: 'Gain 12 Composure. Heal 5 Sanity. Shift -7 Cynicism.',
      hu: '+12 Higgadtság. +5 Épelméjűség. -7 Cinizmus felé.',
    },
    flavor: {
      en: 'Just you, three jars of pickles, and blessed silence.',
      hu: 'Csak te, három üveg kovászos uborka és az áldott csend.',
    },
    effect: { composure: 9, healSanity: 3, warmthShift: -7, harmonyDelta: -4 },
    upgradedEffect: { composure: 12, healSanity: 5, warmthShift: -7, harmonyDelta: -3 },
    price: 42,
    iconKey: 'pantry',
  },
  deadpan_eyebrow: {
    id: 'deadpan_eyebrow',
    name: { en: 'Deadpan Eyebrow', hu: 'Száraz Szemöldökfelvonás' },
    dimension: 'snark',
    cost: 1,
    description: {
      en: 'Deal 9 Snark. Apply 2 Weak. Shift -6 Cynicism.',
      hu: '9 Irónia sebzés. 2 Gyengítés. -6 Cinizmus felé.',
    },
    upgradedDescription: {
      en: 'Deal 13 Snark. Apply 3 Weak. Shift -6 Cynicism.',
      hu: '13 Irónia sebzés. 3 Gyengítés. -6 Cinizmus felé.',
    },
    flavor: {
      en: 'One millimeter of eyebrow saves twenty minutes of debate.',
      hu: 'Egy milliméter szemöldök húsz perc vitát spórol meg.',
    },
    effect: { snarkDamage: 9, enemyWeak: 2, warmthShift: -6, spiritDelta: -3 },
    upgradedEffect: { snarkDamage: 13, enemyWeak: 3, warmthShift: -6, spiritDelta: -2 },
    price: 38,
    iconKey: 'eyebrow',
  },
  passive_aggressive_postscript: {
    id: 'passive_aggressive_postscript',
    name: { en: 'Per My Last Email', hu: 'Ahogy Előzőleg Írtam' },
    dimension: 'snark',
    cost: 2,
    description: {
      en: 'Deal 16 Snark. Gain 1 Caffeinated. Shift -10 Cynicism.',
      hu: '16 Irónia sebzés. +1 Koffein. -10 Cinizmus felé.',
    },
    upgradedDescription: {
      en: 'Deal 22 Snark. Gain 2 Caffeinated. Shift -10 Cynicism.',
      hu: '22 Irónia sebzés. +2 Koffein. -10 Cinizmus felé.',
    },
    flavor: {
      en: 'Signed with a passive-aggressive "Warmest wishes!"',
      hu: 'Aláírás: „Szívélyes üdvözlettel! :)”',
    },
    effect: { snarkDamage: 16, applyStatus: { caffeinated: 1 }, warmthShift: -10, spiritDelta: -5 },
    upgradedEffect: { snarkDamage: 22, applyStatus: { caffeinated: 2 }, warmthShift: -10, spiritDelta: -4 },
    price: 55,
    iconKey: 'mail',
  },
  noise_canceling_sanctuary: {
    id: 'noise_canceling_sanctuary',
    name: { en: 'Noise-Canceling Mode', hu: 'Zajszűrő Üzemmód' },
    dimension: 'snark',
    cost: 2,
    description: {
      en: 'Gain 14 Composure. Deal 6 Snark. Draw 1 card.',
      hu: '+14 Higgadtság. 6 Irónia sebzés. Húzz 1 lapot.',
    },
    upgradedDescription: {
      en: 'Gain 18 Composure. Deal 9 Snark. Draw 2 cards.',
      hu: '+18 Higgadtság. 9 Irónia sebzés. Húzz 2 lapot.',
    },
    flavor: {
      en: 'Suddenly "All I Want For Christmas" cannot hurt you.',
      hu: 'Hirtelen a karácsonyi plázazene már nem árthat neked.',
    },
    effect: { composure: 14, snarkDamage: 6, drawCards: 1, warmthShift: -6 },
    upgradedEffect: { composure: 18, snarkDamage: 9, drawCards: 2, warmthShift: -6 },
    price: 52,
    iconKey: 'headphones',
  },

  // === WARMTH / EMOTIONAL ===
  genuine_hug: {
    id: 'genuine_hug',
    name: { en: 'Genuine Hug', hu: 'Őszinte Ölelés' },
    dimension: 'warmth',
    cost: 1,
    description: {
      en: 'Deal 7 Warmth. Heal 3 Sanity. Shift +7 Warmth.',
      hu: '7 Melegség. +3 Épelméjűség. +7 Melegség felé.',
    },
    upgradedDescription: {
      en: 'Deal 10 Warmth. Heal 5 Sanity. Shift +9 Warmth.',
      hu: '10 Melegség. +5 Épelméjűség. +9 Melegség felé.',
    },
    flavor: {
      en: 'Disarms even the most stubborn relative in three seconds.',
      hu: 'Három másodperc alatt lefegyverzi a legmakacsabb rokont is.',
    },
    effect: { warmthDamage: 7, healSanity: 3, warmthShift: 7, spiritDelta: 4, harmonyDelta: 6 },
    upgradedEffect: { warmthDamage: 10, healSanity: 5, warmthShift: 9, spiritDelta: 6, harmonyDelta: 8 },
    price: 32,
    iconKey: 'hug',
  },
  quiet_snow_walk: {
    id: 'quiet_snow_walk',
    name: { en: 'Quiet Snow Walk', hu: 'Csendes Havas Séta' },
    dimension: 'warmth',
    cost: 1,
    description: {
      en: 'Gain 6 Composure. Heal 4 Sanity. Gain 1 Cozy Glow.',
      hu: '+6 Higgadtság. +4 Épelméjűség. +1 Kuckózós Ragyogás.',
    },
    upgradedDescription: {
      en: 'Gain 9 Composure. Heal 6 Sanity. Gain 2 Cozy Glow.',
      hu: '+9 Higgadtság. +6 Épelméjűség. +2 Kuckózós Ragyogás.',
    },
    flavor: {
      en: 'Fresh snow under boots, orange streetlights, zero notifications.',
      hu: 'Friss hó ropog a csizma alatt, narancssárga utcai lámpák, nulla értesítés.',
    },
    effect: { composure: 6, healSanity: 4, applyStatus: { cozy_glow: 1 }, warmthShift: 8, spiritDelta: 6 },
    upgradedEffect: { composure: 9, healSanity: 6, applyStatus: { cozy_glow: 2 }, warmthShift: 10, spiritDelta: 8 },
    price: 45,
    iconKey: 'snow',
  },
  share_last_cookie: {
    id: 'share_last_cookie',
    name: { en: 'Share the Last Good Cookie', hu: 'Az Utolsó Jó Süti Megosztása' },
    dimension: 'warmth',
    cost: 1,
    description: {
      en: 'Deal 9 Warmth. +8 Social Harmony. Shift +8 Warmth.',
      hu: '9 Melegség. +8 Családi Béke. +8 Melegség felé.',
    },
    upgradedDescription: {
      en: 'Deal 13 Warmth. +12 Social Harmony. Draw 1 card.',
      hu: '13 Melegség. +12 Családi Béke. Húzz 1 lapot.',
    },
    flavor: {
      en: 'Even the slightly burnt edge tastes like forgiveness.',
      hu: 'Még az enyhén odaégett széle is megbocsátás-ízű.',
    },
    effect: { warmthDamage: 9, harmonyDelta: 8, spiritDelta: 5, warmthShift: 8 },
    upgradedEffect: { warmthDamage: 13, harmonyDelta: 12, spiritDelta: 7, drawCards: 1, warmthShift: 10 },
    price: 36,
    iconKey: 'cookie',
  },
  warm_cocoa_refill: {
    id: 'warm_cocoa_refill',
    name: { en: 'Steaming Cocoa Refill', hu: 'Gőzölgő Kakaó Utántöltés' },
    dimension: 'warmth',
    cost: 1,
    description: {
      en: 'Heal 6 Sanity. Gain 1 Energy. Shift +6 Warmth.',
      hu: '+6 Épelméjűség. +1 Energia. +6 Melegség felé.',
    },
    upgradedDescription: {
      en: 'Heal 9 Sanity. Gain 1 Energy. Draw 1 card.',
      hu: '+9 Épelméjűség. +1 Energia. Húzz 1 lapot.',
    },
    flavor: {
      en: 'Mini marshmallows doing the heavy emotional lifting.',
      hu: 'Mini pillecukrok végzik az érzelmi nehézatlétikát.',
    },
    effect: { healSanity: 6, gainEnergy: 1, spiritDelta: 5, warmthShift: 6 },
    upgradedEffect: { healSanity: 9, gainEnergy: 1, drawCards: 1, spiritDelta: 7, warmthShift: 8 },
    price: 44,
    iconKey: 'cocoa',
  },
  candlelit_gratitude: {
    id: 'candlelit_gratitude',
    name: { en: 'Candlelit Toast', hu: 'Gyertyafényes Pohárköszöntő' },
    dimension: 'warmth',
    cost: 2,
    description: {
      en: 'Deal 15 Warmth. Gain 2 Cozy Glow. +10 Holiday Spirit.',
      hu: '15 Melegség. +2 Kuckózós Ragyogás. +10 Ünnepi Hangulat.',
    },
    upgradedDescription: {
      en: 'Deal 20 Warmth. Gain 3 Cozy Glow. +14 Holiday Spirit.',
      hu: '20 Melegség. +3 Kuckózós Ragyogás. +14 Ünnepi Hangulat.',
    },
    flavor: {
      en: 'Somehow, everyone stops arguing about politics for five minutes.',
      hu: 'Valahogy öt percre mindenki abbahagyja a politizálást.',
    },
    effect: { warmthDamage: 15, applyStatus: { cozy_glow: 2 }, spiritDelta: 10, harmonyDelta: 10, warmthShift: 12 },
    upgradedEffect: { warmthDamage: 20, applyStatus: { cozy_glow: 3 }, spiritDelta: 14, harmonyDelta: 14, warmthShift: 15 },
    price: 60,
    iconKey: 'candle',
  },
  szenteste_sparkler: {
    id: 'szenteste_sparkler',
    name: { en: 'Szenteste Sparkler', hu: 'Szentesti Csillagszóró' },
    dimension: 'warmth',
    cost: 0,
    description: {
      en: 'Deal 5 Warmth. Apply 1 Weak. +4 Spirit. Exhaust.',
      hu: '5 Melegség. 1 Gyengítés. +4 Hangulat. Egyszer használatos.',
    },
    upgradedDescription: {
      en: 'Deal 9 Warmth. Apply 2 Weak. +8 Spirit. Exhaust.',
      hu: '9 Melegség. 2 Gyengítés. +8 Hangulat. Egyszer használatos.',
    },
    flavor: {
      en: 'Smells like sulfur, nostalgia, and childhood wonder.',
      hu: 'Kén-, nosztalgia- és gyerekkori csodaillata van.',
    },
    effect: { warmthDamage: 5, enemyWeak: 1, spiritDelta: 4, warmthShift: 6, exhaust: true },
    upgradedEffect: { warmthDamage: 9, enemyWeak: 2, spiritDelta: 8, warmthShift: 8, exhaust: true },
    price: 35,
    iconKey: 'sparkler',
  },

  // === PLANNER / ORGANIZATIONAL ===
  color_coded_checklist: {
    id: 'color_coded_checklist',
    name: { en: 'Color-Coded Checklist', hu: 'Színkódolt Teendőlista' },
    dimension: 'planner',
    cost: 1,
    description: {
      en: 'Gain 1 Organized. Draw 2 cards. +10 Organization.',
      hu: '+1 Rendszerezett. Húzz 2 lapot. +10 Szervezettség.',
    },
    upgradedDescription: {
      en: 'Gain 2 Organized. Draw 2 cards. +14 Organization.',
      hu: '+2 Rendszerezett. Húzz 2 lapot. +14 Szervezettség.',
    },
    flavor: {
      en: 'Tab 4 has conditional formatting for gift wrap torque.',
      hu: 'A 4. munkalapon feltételes formázás figyeli a masnik szögét.',
    },
    effect: { applyStatus: { organized: 1 }, drawCards: 2, organizationDelta: 10 },
    upgradedEffect: { applyStatus: { organized: 2 }, drawCards: 2, organizationDelta: 14 },
    price: 42,
    iconKey: 'checklist',
  },
  emergency_scotch_tape: {
    id: 'emergency_scotch_tape',
    name: { en: 'Emergency Scotch Tape', hu: 'Vészhelyzeti Cellux' },
    dimension: 'planner',
    cost: 1,
    description: {
      en: 'Gain 8 Composure. +8 Organization.',
      hu: '+8 Higgadtság. +8 Szervezettség.',
    },
    upgradedDescription: {
      en: 'Gain 11 Composure. +12 Organization. Gain 1 Organized.',
      hu: '+11 Higgadtság. +12 Szervezettség. +1 Rendszerezett.',
    },
    flavor: {
      en: 'Fixes ripped wrapping paper, drooping garlands, and fragile egos.',
      hu: 'Megjavít szakadt csomagolópapírt, lógó füzért és törékeny egót.',
    },
    effect: { composure: 8, organizationDelta: 8 },
    upgradedEffect: { composure: 11, organizationDelta: 12, applyStatus: { organized: 1 } },
    price: 28,
    iconKey: 'tape',
  },
  delegate_to_cousin: {
    id: 'delegate_to_cousin',
    name: { en: 'Delegate to Cousin', hu: 'Delegálás az Unokatesónak' },
    dimension: 'planner',
    cost: 1,
    description: {
      en: 'Deal 8 Snark. Gain 1 Energy. +6 Organization.',
      hu: '8 Irónia sebzés. +1 Energia. +6 Szervezettség.',
    },
    upgradedDescription: {
      en: 'Deal 12 Snark. Gain 1 Energy. Draw 1 card.',
      hu: '12 Irónia sebzés. +1 Energia. Húzz 1 lapot.',
    },
    flavor: {
      en: '"You look great holding that heavy pot of halászlé!"',
      hu: '„De jól áll a kezedben az a hatalmas fazék halászlé!”',
    },
    effect: { snarkDamage: 8, gainEnergy: 1, organizationDelta: 6, warmthShift: -3 },
    upgradedEffect: { snarkDamage: 12, gainEnergy: 1, drawCards: 1, organizationDelta: 8, warmthShift: -3 },
    price: 45,
    iconKey: 'delegate',
  },
  espresso_sprint: {
    id: 'espresso_sprint',
    name: { en: 'Triple Espresso Sprint', hu: 'Tripla Eszpresszó Sprint' },
    dimension: 'planner',
    cost: 0,
    description: {
      en: 'Gain 1 Energy. Gain 2 Caffeinated. Draw 1 card. Exhaust.',
      hu: '+1 Energia. +2 Koffein. Húzz 1 lapot. Egyszer használatos.',
    },
    upgradedDescription: {
      en: 'Gain 2 Energy. Gain 2 Caffeinated. Draw 2 cards. Exhaust.',
      hu: '+2 Energia. +2 Koffein. Húzz 2 lapot. Egyszer használatos.',
    },
    flavor: {
      en: 'You can now hear colors and fold fitted sheets.',
      hu: 'Már hallod a színeket és hibátlanul hajtogatsz gumis lepedőt.',
    },
    effect: { gainEnergy: 1, applyStatus: { caffeinated: 2 }, drawCards: 1, exhaust: true },
    upgradedEffect: { gainEnergy: 2, applyStatus: { caffeinated: 2 }, drawCards: 2, exhaust: true },
    price: 48,
    iconKey: 'espresso',
  },
  gift_inventory_audit: {
    id: 'gift_inventory_audit',
    name: { en: 'Gift Inventory Audit', hu: 'Ajándék-Leltár Audit' },
    dimension: 'planner',
    cost: 2,
    description: {
      en: 'Deal 12 Snark. Gain 8 Composure. +12 Organization.',
      hu: '12 Irónia sebzés. +8 Higgadtság. +12 Szervezettség.',
    },
    upgradedDescription: {
      en: 'Deal 16 Snark. Gain 12 Composure. +16 Organization.',
      hu: '16 Irónia sebzés. +12 Higgadtság. +16 Szervezettség.',
    },
    flavor: {
      en: 'Nobody gets two pairs of socks on your watch.',
      hu: 'A te műszakodban senki nem kap két pár zoknit.',
    },
    effect: { snarkDamage: 12, composure: 8, organizationDelta: 12 },
    upgradedEffect: { snarkDamage: 16, composure: 12, organizationDelta: 16 },
    price: 54,
    iconKey: 'audit',
  },

  // === BUDGET / ECONOMICAL ===
  diy_mason_jar: {
    id: 'diy_mason_jar',
    name: { en: 'DIY Mason Jar Gift', hu: 'Kézműves Befőttesüveg Ajándék' },
    dimension: 'budget',
    cost: 1,
    description: {
      en: 'Deal 6 Warmth. Gain +10 Budget. Shift +4 Warmth.',
      hu: '6 Melegség. +10 Büdzsé. +4 Melegség felé.',
    },
    upgradedDescription: {
      en: 'Deal 9 Warmth. Gain +16 Budget. Shift +6 Warmth.',
      hu: '9 Melegség. +16 Büdzsé. +6 Melegség felé.',
    },
    flavor: {
      en: 'Layer flour, cocoa, and twine. Call it "artisanal."',
      hu: 'Rétegezz lisztet, kakaót és spárgát. Hívd „kézművesnek”!',
    },
    effect: { warmthDamage: 6, budgetDelta: 10, warmthShift: 4 },
    upgradedEffect: { warmthDamage: 9, budgetDelta: 16, warmthShift: 6 },
    price: 30,
    iconKey: 'jar',
  },
  compare_prices_3am: {
    id: 'compare_prices_3am',
    name: { en: 'Compare Prices at 3 AM', hu: 'Árösszehasonlítás Hajnali 3-kor' },
    dimension: 'budget',
    cost: 1,
    description: {
      en: 'Deal 8 Snark. Gain +12 Budget. Draw 1 card.',
      hu: '8 Irónia sebzés. +12 Büdzsé. Húzz 1 lapot.',
    },
    upgradedDescription: {
      en: 'Deal 12 Snark. Gain +18 Budget. Draw 1 card.',
      hu: '12 Irónia sebzés. +18 Büdzsé. Húzz 1 lapot.',
    },
    flavor: {
      en: '47 open browser tabs to save 600 forints on shipping.',
      hu: '47 nyitott böngészőfül, hogy megspórolj 600 Ft szállítási díjat.',
    },
    effect: { snarkDamage: 8, budgetDelta: 12, drawCards: 1, warmthShift: -3 },
    upgradedEffect: { snarkDamage: 12, budgetDelta: 18, drawCards: 1, warmthShift: -3 },
    price: 38,
    iconKey: 'cart',
  },
  return_with_receipt: {
    id: 'return_with_receipt',
    name: { en: 'Return With Receipt', hu: 'Visszaváltás Blokkal' },
    dimension: 'budget',
    cost: 1,
    description: {
      en: 'Gain 6 Composure. Gain +15 Budget. Purge 1 Curse from hand.',
      hu: '+6 Higgadtság. +15 Büdzsé. Töröl 1 Átkot a kezedből.',
    },
    upgradedDescription: {
      en: 'Gain 9 Composure. Gain +22 Budget. Purge 1 Curse from hand.',
      hu: '+9 Higgadtság. +22 Büdzsé. Töröl 1 Átkot a kezedből.',
    },
    flavor: {
      en: 'Kept the receipt laminated like a sacred relic.',
      hu: 'Úgy őrizted a blokkot, mint egy szent ereklyét.',
    },
    effect: { composure: 6, budgetDelta: 15, purgeCurseFromHand: true },
    upgradedEffect: { composure: 9, budgetDelta: 22, purgeCurseFromHand: true },
    price: 48,
    iconKey: 'receipt',
  },
  coupon_combo_strike: {
    id: 'coupon_combo_strike',
    name: { en: 'Triple Coupon Stack', hu: 'Tripla Kupon-Kombó' },
    dimension: 'budget',
    cost: 2,
    description: {
      en: 'Deal 14 Snark. Gain +18 Budget. Apply 2 Weak.',
      hu: '14 Irónia sebzés. +18 Büdzsé. 2 Gyengítés.',
    },
    upgradedDescription: {
      en: 'Deal 19 Snark. Gain +25 Budget. Apply 2 Weak.',
      hu: '19 Irónia sebzés. +25 Büdzsé. 2 Gyengítés.',
    },
    flavor: {
      en: 'The cashier sighs. The math is undeniable.',
      hu: 'A pénztáros felsóhajt. A matematika vitathatatlan.',
    },
    effect: { snarkDamage: 14, budgetDelta: 18, enemyWeak: 2 },
    upgradedEffect: { snarkDamage: 19, budgetDelta: 25, enemyWeak: 2 },
    price: 55,
    iconKey: 'coupon',
  },
  impulse_splurge: {
    id: 'impulse_splurge',
    name: { en: 'Luxury Impulse Splurge', hu: 'Luxus Impulzusvásárlás' },
    dimension: 'budget',
    cost: 1,
    description: {
      en: 'Spend 12 Budget: Deal 18 Warmth and +10 Holiday Spirit!',
      hu: '-12 Büdzséért: 18 Melegség és +10 Ünnepi Hangulat!',
    },
    upgradedDescription: {
      en: 'Spend 10 Budget: Deal 24 Warmth and +14 Holiday Spirit!',
      hu: '-10 Büdzséért: 24 Melegség és +14 Ünnepi Hangulat!',
    },
    flavor: {
      en: 'Future January You can handle the credit card bill.',
      hu: 'A januári éned majd megoldja a számlát.',
    },
    effect: { budgetDelta: -12, warmthDamage: 18, spiritDelta: 10, warmthShift: 6 },
    upgradedEffect: { budgetDelta: -10, warmthDamage: 24, spiritDelta: 14, warmthShift: 8 },
    price: 40,
    iconKey: 'luxury',
  },

  // === SOCIAL / FESTIVE ===
  gluhwein_buff: {
    id: 'gluhwein_buff',
    name: { en: 'Glühwein Buff', hu: 'Forralt Bor Bónusz' },
    dimension: 'social',
    cost: 1,
    description: {
      en: 'Gain 2 Mulled Buzz. Heal 3 Sanity. +6 Holiday Spirit.',
      hu: '+2 Forralt Boros Zsongás. +3 Épelméjűség. +6 Hangulat.',
    },
    upgradedDescription: {
      en: 'Gain 3 Mulled Buzz. Heal 5 Sanity. +10 Holiday Spirit.',
      hu: '+3 Forralt Boros Zsongás. +5 Épelméjűség. +10 Hangulat.',
    },
    flavor: {
      en: 'Cloves, cinnamon, and suddenly Uncle Béla is hilarious.',
      hu: 'Szegfűszeg, fahéj, és hirtelen Béla bácsi egész vicces lett.',
    },
    effect: { applyStatus: { mulled_buzz: 2 }, healSanity: 3, spiritDelta: 6, warmthShift: 5 },
    upgradedEffect: { applyStatus: { mulled_buzz: 3 }, healSanity: 5, spiritDelta: 10, warmthShift: 7 },
    price: 44,
    iconKey: 'wine',
  },
  pet_dog_under_table: {
    id: 'pet_dog_under_table',
    name: { en: 'Pet the Dog Under Table', hu: 'Kutyasimogatás az Asztal Alatt' },
    dimension: 'social',
    cost: 0,
    description: {
      en: 'Gain 5 Composure. Heal 3 Sanity. Shift +6 Warmth.',
      hu: '+5 Higgadtság. +3 Épelméjűség. +6 Melegség felé.',
    },
    upgradedDescription: {
      en: 'Gain 8 Composure. Heal 5 Sanity. Draw 1 card. Shift +8 Warmth.',
      hu: '+8 Higgadtság. +5 Épelméjűség. Húzz 1 lapot. +8 Melegség felé.',
    },
    flavor: {
      en: 'The only family member who never asks about your career.',
      hu: 'Az egyetlen családtag, aki nem kérdezi, mikor házasodsz.',
    },
    effect: { composure: 5, healSanity: 3, warmthShift: 6, harmonyDelta: 5 },
    upgradedEffect: { composure: 8, healSanity: 5, drawCards: 1, warmthShift: 8, harmonyDelta: 7 },
    price: 46,
    iconKey: 'paw',
  },
  change_topic_weather: {
    id: 'change_topic_weather',
    name: { en: 'Change Topic to Weather', hu: 'Témaváltás az Időjárásra' },
    dimension: 'social',
    cost: 1,
    description: {
      en: 'Gain 8 Composure. Apply 2 Weak. +8 Social Harmony.',
      hu: '+8 Higgadtság. 2 Gyengítés. +8 Családi Béke.',
    },
    upgradedDescription: {
      en: 'Gain 11 Composure. Apply 3 Weak. +12 Social Harmony.',
      hu: '+11 Higgadtság. 3 Gyengítés. +12 Családi Béke.',
    },
    flavor: {
      en: '"Crazy how mild December is this year, right?!"',
      hu: '„Hihetetlen, milyen enyhe ez a december idén, ugye?!”',
    },
    effect: { composure: 8, enemyWeak: 2, harmonyDelta: 8 },
    upgradedEffect: { composure: 11, enemyWeak: 3, harmonyDelta: 12 },
    price: 34,
    iconKey: 'weather',
  },
  mikulas_chocolate: {
    id: 'mikulas_chocolate',
    name: { en: 'Mikulás Boot Chocolate', hu: 'Mikulás-Csizma Csoki' },
    dimension: 'social',
    cost: 1,
    description: {
      en: 'Deal 8 Warmth. Draw 1 card. +6 Spirit.',
      hu: '8 Melegség. Húzz 1 lapot. +6 Hangulat.',
    },
    upgradedDescription: {
      en: 'Deal 12 Warmth. Draw 2 cards. +8 Spirit.',
      hu: '12 Melegség. Húzz 2 lapot. +8 Hangulat.',
    },
    flavor: {
      en: 'Polished boots pay off in hollow chocolate Santas and tangerines.',
      hu: 'A kifényesített csizma csokimikulásban és mandarinban térül meg.',
    },
    effect: { warmthDamage: 8, drawCards: 1, spiritDelta: 6, warmthShift: 5 },
    upgradedEffect: { warmthDamage: 12, drawCards: 2, spiritDelta: 8, warmthShift: 7 },
    price: 40,
    iconKey: 'boot',
  },
  lucky_lentil_spoon: {
    id: 'lucky_lentil_spoon',
    name: { en: 'Lucky Lentil Scoop', hu: 'Szerencselencse Kanál' },
    dimension: 'social',
    cost: 1,
    description: {
      en: 'Deal 7 Warmth. Gain +12 Budget. +6 Harmony.',
      hu: '7 Melegség. +12 Büdzsé. +6 Családi Béke.',
    },
    upgradedDescription: {
      en: 'Deal 11 Warmth. Gain +18 Budget. +10 Harmony.',
      hu: '11 Melegség. +18 Büdzsé. +10 Családi Béke.',
    },
    flavor: {
      en: 'Every lentil equals future prosperity (according to Grandma).',
      hu: 'Minden szem lencse gazdagságot hoz (Nagyi esküszik rá).',
    },
    effect: { warmthDamage: 7, budgetDelta: 12, harmonyDelta: 6, warmthShift: 4 },
    upgradedEffect: { warmthDamage: 11, budgetDelta: 18, harmonyDelta: 10, warmthShift: 6 },
    price: 42,
    iconKey: 'lentil',
  },

  // === CHAOTIC / STUPID ===
  gas_station_candle: {
    id: 'gas_station_candle',
    name: { en: 'Gas-Station Scented Candle', hu: 'Benzinkutas Illatgyertya' },
    dimension: 'chaotic',
    cost: 1,
    description: {
      en: 'Deal 11 Snark (+random 0–6 bonus!). +4 per Curse in deck.',
      hu: '11 Irónia (+0–6 véletlen bónusz!). +4 minden Átok után a paklidban.',
    },
    upgradedDescription: {
      en: 'Deal 15 Snark (+random 0–8 bonus!). +6 per Curse in deck.',
      hu: '15 Irónia (+0–8 véletlen bónusz!). +6 minden Átok után a paklidban.',
    },
    flavor: {
      en: 'Smells vaguely of "Winter Pine" and "Unleaded 95."',
      hu: 'Halványan „Téli Fenyő” és „95-ös Benzin” illatú.',
    },
    effect: { snarkDamage: 11, randomBonus: true, bonusPerCurseInDeck: 4, warmthShift: -4 },
    upgradedEffect: { snarkDamage: 15, randomBonus: true, bonusPerCurseInDeck: 6, warmthShift: -4 },
    price: 38,
    iconKey: 'gas_candle',
  },
  microwave_bejgli: {
    id: 'microwave_bejgli',
    name: { en: 'Microwave the Bejgli', hu: 'Mikrózott Bejgli' },
    dimension: 'chaotic',
    cost: 1,
    description: {
      en: 'Deal 13 Snark. Heal 2 Sanity. -5 Organization.',
      hu: '13 Irónia sebzés. +2 Épelméjűség. -5 Szervezettség.',
    },
    upgradedDescription: {
      en: 'Deal 18 Snark. Heal 4 Sanity. -3 Organization.',
      hu: '18 Irónia sebzés. +4 Épelméjűség. -3 Szervezettség.',
    },
    flavor: {
      en: 'Culinary heresy that somehow tastes amazing at 1 AM.',
      hu: 'Kulináris eretnekség, ami hajnali 1-kor valahogy isteni.',
    },
    effect: { snarkDamage: 13, healSanity: 2, organizationDelta: -5, warmthShift: -4 },
    upgradedEffect: { snarkDamage: 18, healSanity: 4, organizationDelta: -3, warmthShift: -4 },
    price: 40,
    iconKey: 'bejgli',
  },
  blame_the_cat: {
    id: 'blame_the_cat',
    name: { en: 'Blame the Cat', hu: 'Fogd a Macskára' },
    dimension: 'chaotic',
    cost: 0,
    description: {
      en: 'Gain 6 Composure. Deal 5 Snark. Shift -4 Cynicism.',
      hu: '+6 Higgadtság. 5 Irónia sebzés. -4 Cinizmus felé.',
    },
    upgradedDescription: {
      en: 'Gain 9 Composure. Deal 8 Snark. Shift -4 Cynicism.',
      hu: '+9 Higgadtság. 8 Irónia sebzés. -4 Cinizmus felé.',
    },
    flavor: {
      en: 'The cat knocks over an ornament to accept the credit.',
      hu: 'A macska lever egy gömbdíszt, hogy vállalja a felelősséget.',
    },
    effect: { composure: 6, snarkDamage: 5, warmthShift: -4 },
    upgradedEffect: { composure: 9, snarkDamage: 8, warmthShift: -4 },
    price: 36,
    iconKey: 'cat',
  },
  dec23_adrenaline: {
    id: 'dec23_adrenaline',
    name: { en: 'Dec 23 Adrenaline Rush', hu: 'Dec. 23-i Adrenalinlöket' },
    dimension: 'chaotic',
    cost: 2,
    description: {
      en: 'Deal 16 Snark (+6 per Curse in deck). Draw 2 cards.',
      hu: '16 Irónia (+6 minden Átok után a paklidban). Húzz 2 lapot.',
    },
    upgradedDescription: {
      en: 'Deal 22 Snark (+8 per Curse in deck). Draw 2 cards.',
      hu: '22 Irónia (+8 minden Átok után a paklidban). Húzz 2 lapot.',
    },
    flavor: {
      en: 'Pure chaotic focus forged in a crowded mall at 7:45 PM.',
      hu: 'Tiszta kaotikus fókusz egy zsúfolt plázában este 7:45-kor.',
    },
    effect: { snarkDamage: 16, bonusPerCurseInDeck: 6, drawCards: 2, organizationDelta: -6 },
    upgradedEffect: { snarkDamage: 22, bonusPerCurseInDeck: 8, drawCards: 2, organizationDelta: -4 },
    price: 58,
    iconKey: 'bolt',
  },
  emergency_regift_toss: {
    id: 'emergency_regift_toss',
    name: { en: 'Tactical Regift Toss', hu: 'Taktikai Továbbajándékozás' },
    dimension: 'chaotic',
    cost: 1,
    description: {
      en: 'Deal 10 Snark. Purge 1 Curse from hand and gain +8 Composure.',
      hu: '10 Irónia sebzés. Töröl 1 Átkot a kezedből és +8 Higgadtság.',
    },
    upgradedDescription: {
      en: 'Deal 14 Snark. Purge 1 Curse from hand and gain +12 Composure.',
      hu: '14 Irónia sebzés. Töröl 1 Átkot a kezedből és +12 Higgadtság.',
    },
    flavor: {
      en: 'Slap a fresh bow on it and pray you remember who gave it to you.',
      hu: 'Tegyél rá új masnit és imádkozz, hogy ne annak add vissza, akitől kaptad!',
    },
    effect: { snarkDamage: 10, purgeCurseFromHand: true, composure: 8, warmthShift: -5 },
    upgradedEffect: { snarkDamage: 14, purgeCurseFromHand: true, composure: 12, warmthShift: -5 },
    price: 46,
    iconKey: 'regift',
  },

  // === PLAYABLE / REGIFTABLE HOLIDAY CURSES ===
  curse_fruitcake: {
    id: 'curse_fruitcake',
    name: { en: 'Rock-Hard Fruitcake', hu: 'Betonkemény Gyümölcskenyér' },
    dimension: 'curse',
    cost: 1,
    isCurse: true,
    description: {
      en: 'Holiday Curse. Play for 1 Energy to Exhaust it (and drop 3 Sanity). Regift at shops!',
      hu: 'Ünnepi Átok. 1 Energiáért kidobhatod (harc végéig), -3 Épelméjűség. Add tovább boltban!',
    },
    flavor: {
      en: 'Baked in 2019. Could stop a sleigh at 40 km/h.',
      hu: '2019-ben sült. Megállítana egy szánt 40 km/órával.',
    },
    effect: { selfSanityCost: 3, exhaust: true, snarkDamage: 2 },
    iconKey: 'curse_cake',
  },
  curse_group_chat: {
    id: 'curse_group_chat',
    name: { en: 'Family Group Chat Drama', hu: 'Családi Csoportchat Dráma' },
    dimension: 'curse',
    cost: 1,
    isCurse: true,
    description: {
      en: 'Holiday Curse. 99+ unread messages. Play to mute & Exhaust (-2 Sanity, -4 Harmony).',
      hu: 'Ünnepi Átok. 99+ olvasatlan üzenet. Némítsd 1 Energiáért (-2 Épelméjűség, -4 Béke).',
    },
    flavor: {
      en: 'Uncle Sándor just sent a 4-minute voice note in ALL CAPS energy.',
      hu: 'Sándor bácsi 4 perces hangüzenetet küldött CSUPA NAGYBETŰS energiával.',
    },
    effect: { selfSanityCost: 2, harmonyDelta: -4, exhaust: true },
    iconKey: 'curse_chat',
  },
  curse_overthinking: {
    id: 'curse_overthinking',
    name: { en: '2 AM Overthinking', hu: 'Hajnali 2-es Túlgondolás' },
    dimension: 'curse',
    cost: 1,
    isCurse: true,
    description: {
      en: 'Holiday Curse. Play for 1 Energy to shake it off (-3 Sanity, Exhaust).',
      hu: 'Ünnepi Átok. 1 Energiáért rázd le (-3 Épelméjűség, Egyszer használatos).',
    },
    flavor: {
      en: '"Did my thank-you text have enough exclamation marks?!"',
      hu: '„Volt elég felkiáltójel a köszönő üzenetemben?!”',
    },
    effect: { selfSanityCost: 3, exhaust: true },
    iconKey: 'curse_clock',
  },
  curse_cracked_bejgli: {
    id: 'curse_cracked_bejgli',
    name: { en: 'Cracked Bejgli Shame', hu: 'Megrepedt Bejgli Szégyen' },
    dimension: 'curse',
    cost: 1,
    isCurse: true,
    description: {
      en: 'Holiday Curse. Play to dust with powdered sugar & Exhaust (-2 Sanity, -4 Spirit).',
      hu: 'Ünnepi Átok. Szórd le porcukorral 1 Energiáért (-2 Épelméjűség, -4 Hangulat).',
    },
    flavor: {
      en: 'Grandma says nothing. Her sigh shakes the chandelier.',
      hu: 'Nagyi nem szól semmit. A sóhaja megremegteti a csillárt.',
    },
    effect: { selfSanityCost: 2, spiritDelta: -4, exhaust: true },
    iconKey: 'curse_bejgli',
  },
  curse_tangled_ribbon: {
    id: 'curse_tangled_ribbon',
    name: { en: 'Tangled Ribbon', hu: 'Összegubancolt Szalag' },
    dimension: 'curse',
    cost: 1,
    isCurse: true,
    description: {
      en: 'Holiday Curse. Clutters your hand. Play for 1 Energy to snip & Exhaust (-5 Org).',
      hu: 'Ünnepi Átok. Foglalja a helyet. Vágd el 1 Energiáért (-5 Szervezettség).',
    },
    flavor: {
      en: 'Scientifically impossible knot. Requires teeth and swearing.',
      hu: 'Tudományosan lehetetlen csomó. Fog és káromkodás kell hozzá.',
    },
    effect: { organizationDelta: -5, exhaust: true },
    iconKey: 'curse_ribbon',
  },
};

export const CURSE_IDS = [
  'curse_fruitcake',
  'curse_group_chat',
  'curse_overthinking',
  'curse_cracked_bejgli',
  'curse_tangled_ribbon',
];

export const REWARD_POOL_IDS = Object.values(CARDS)
  .filter((c) => !c.isCurse)
  .map((c) => c.id);

export const KEEPSAKES: Record<string, KeepsakeDefinition> = {
  // 5 Starter Persona Keepsakes
  master_spreadsheet: {
    id: 'master_spreadsheet',
    name: { en: 'Master Holiday Spreadsheet', hu: 'Mester Ünnepi Táblázat' },
    description: {
      en: 'Start every battle with +1 Organized and draw 1 extra card on Turn 1.',
      hu: 'Minden harcot +1 Rendszerezettel kezdesz, és +1 lapot húzol az 1. körben.',
    },
    flavor: {
      en: 'Version 14_FINAL_v2_ACTUALLYFINAL.xlsx',
      hu: 'Karacsony_2026_VEGLEGES_v3_TENYLEG.xlsx',
    },
    price: 75,
    iconKey: 'spreadsheet',
    starterFor: 'spreadsheet_elf',
  },
  introvert_earplugs: {
    id: 'introvert_earplugs',
    name: { en: 'Velvet Earplugs & Ginger Cat', hu: 'Bársony Füldugó és Vörös Cica' },
    description: {
      en: 'Start every battle with +6 Composure. Snark cards deal +2 extra damage.',
      hu: 'Minden harcot +6 Higgadtsággal kezdesz. Az Irónia lapok +2 sebzést okoznak.',
    },
    flavor: {
      en: 'Blocks small talk, amplifies purring.',
      hu: 'Kiszűri a csevegést, felerősíti a dorombolást.',
    },
    price: 75,
    iconKey: 'cat_ears',
    starterFor: 'cynical_introvert',
  },
  golden_coupon_binder: {
    id: 'golden_coupon_binder',
    name: { en: 'Golden Coupon Binder', hu: 'Arany Kuponmappa' },
    description: {
      en: 'All Gift Shop prices are 25% off, and gain +10 Budget after every victory.',
      hu: '25% kedvezmény minden Ajándékboltban, és +10 Büdzsé minden győzelem után.',
    },
    flavor: {
      en: 'Sorted alphabetically, by expiry date, and by store aisle.',
      hu: 'Ábécé, lejárat és bolti sor szerint rendezve.',
    },
    price: 75,
    iconKey: 'coupon_book',
    starterFor: 'bargain_hunter',
  },
  grandmas_apron: {
    id: 'grandmas_apron',
    name: { en: 'Embroidered Cinnamon Apron', hu: 'Hímzett Fahéjas Kötény' },
    description: {
      en: 'Start every battle with +1 Cozy Glow and heal +4 Sanity after every encounter.',
      hu: 'Minden harcot +1 Kuckózós Ragyogással kezdesz, és +4 Épelméjűséget gyógyulsz harc után.',
    },
    flavor: {
      en: 'Permanent dusting of powdered sugar and unconditional love.',
      hu: 'Állandó porcukor-púder és feltétel nélküli szeretet.',
    },
    price: 75,
    iconKey: 'apron',
    starterFor: 'golden_retriever_host',
  },
  dec23_receipt_roll: {
    id: 'dec23_receipt_roll',
    name: { en: 'Chaos Receipt Amulet', hu: 'Dec. 23-i Káosz-Blokk Amulett' },
    description: {
      en: 'Every Holiday Curse in your deck grants +3 Snark damage to ALL attack cards!',
      hu: 'Minden Ünnepi Átok a paklidban +3 Irónia sebzést ad MINDEN támadó lapodnak!',
    },
    flavor: {
      en: 'Turns terrible holiday mishaps into pure frantic fuel.',
      hu: 'A borzalmas ünnepi bakikat tiszta pánik-üzemanyaggá alakítja.',
    },
    price: 75,
    iconKey: 'amulet',
    starterFor: 'panic_buyer',
  },

  // Collectible Shop & Boss Keepsakes
  grandmas_tupperware: {
    id: 'grandmas_tupperware',
    name: { en: "Grandma's Emergency Tupperware", hu: 'Nagyi Vészhelyzeti Ételdoboza' },
    description: {
      en: 'Heal +6 Sanity at the end of every battle. Never runs out of stuffed cabbage.',
      hu: '+6 Épelméjűség minden harc végén. Sosem fogy ki belőle a töltött káposzta.',
    },
    flavor: {
      en: 'You MUST return the container. Do not lose the lid.',
      hu: 'A dobozt KÖTELEZŐ visszaadni. A tetejét el ne hagyd!',
    },
    price: 65,
    iconKey: 'tupperware',
  },
  lucky_lentil_coin: {
    id: 'lucky_lentil_coin',
    name: { en: 'Lucky Lentil Coin', hu: 'Szerencselencse Érme' },
    description: {
      en: 'Gain +14 Budget after every battle and +10% higher Holiday Score.',
      hu: '+14 Büdzsé minden harc után és +10% bónusz Ünnepi Pontszám.',
    },
    flavor: {
      en: 'Tucked in your pocket since last Szilveszter.',
      hu: 'Tavaly szilveszter óta a zsebedben lapul.',
    },
    price: 60,
    iconKey: 'coin',
  },
  tangled_fairy_lights: {
    id: 'tangled_fairy_lights',
    name: { en: 'Tangled Fairy Lights', hu: 'Összegubancolt Fényfüzér' },
    description: {
      en: 'Whenever you play a Curse or Chaotic card, deal 6 Snark to the enemy.',
      hu: 'Valahányszor Átkot vagy Kaotikus lapot játszol ki, 6 Irónia sebzést okoz.',
    },
    flavor: {
      en: 'Half the bulbs blink in Morse code for HELP.',
      hu: 'Az égők fele morzekóddal villogja, hogy SEGÍTSÉG.',
    },
    price: 62,
    iconKey: 'lights',
  },
  velvet_santa_hat: {
    id: 'velvet_santa_hat',
    name: { en: 'Velvet Santa Hat', hu: 'Bársony Mikulássapka' },
    description: {
      en: 'Start every battle with +1 Max Energy on Turn 1 (+1 Energy burst).',
      hu: 'Minden harc 1. körében +1 extra Energiával kezdesz.',
    },
    flavor: {
      en: 'Makes everyone assume you volunteered to host.',
      hu: 'Mindenki azt hiszi tőle, hogy te vállaltad a szervezést.',
    },
    price: 78,
    iconKey: 'santa_hat',
  },
  half_burnt_pine_candle: {
    id: 'half_burnt_pine_candle',
    name: { en: 'Half-Burnt Pine Candle', hu: 'Félig Leégett Fenyőgyertya' },
    description: {
      en: 'Warmth cards deal +3 bonus Warmth and grant +2 Composure.',
      hu: 'A Melegség lapok +3 extra Melegséget és +2 Higgadtságot adnak.',
    },
    flavor: {
      en: 'Flickers gently whenever family tension rises.',
      hu: 'Finoman pislákol, valahányszor nő a családi feszültség.',
    },
    price: 64,
    iconKey: 'pine_candle',
  },
  thermos_forralt_bor: {
    id: 'thermos_forralt_bor',
    name: { en: 'Secret Glühwein Thermos', hu: 'Titkos Forralt Bor Termosz' },
    description: {
      en: 'Start every battle with +2 Mulled Buzz and +5 Holiday Spirit.',
      hu: 'Minden harcot +2 Forralt Boros Zsongással és +5 Hangulattal kezdesz.',
    },
    flavor: {
      en: '"Oh this? Just herbal chamomile tea, Auntie."',
      hu: '„Ez? Á, csak gyógytea, nénikém.”',
    },
    price: 68,
    iconKey: 'thermos',
  },
  emergency_szaloncukor: {
    id: 'emergency_szaloncukor',
    name: { en: 'Emergency Szaloncukor Stash', hu: 'Vészhelyzeti Szaloncukor Készlet' },
    description: {
      en: 'Once per battle, when you drop below 40% Sanity, instantly heal 12 Sanity.',
      hu: 'Harconként egyszer, ha 40% Épelméjűség alá esel, azonnal +12 Épelméjűséget gyógyulsz.',
    },
    flavor: {
      en: 'Empty wrappers carefully re-twisted back onto the tree.',
      hu: 'Az üres papírokat óvatosan visszacsavartad a fára.',
    },
    price: 70,
    iconKey: 'candy',
  },
};

export const COLLECTIBLE_KEEPSAKE_IDS = Object.values(KEEPSAKES)
  .filter((k) => !k.starterFor)
  .map((k) => k.id);

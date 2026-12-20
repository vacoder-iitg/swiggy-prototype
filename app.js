/* Swiggy NutriAI — Single-User Personalised Engine + Strict FudAI Camera/Upload Gate + Separate 30-Day Huge Offers Vault */
(function () {
  'use strict';

  // ---------------------------------------------------------------------------
  // 1. OFFICIAL ICMR-NIN 'MY PLATE FOR THE DAY' & IFCT TABLES (1.2a, 1.2b, 1.3, 1.4, 1.5)
  //    Source: ICMR-NIN Dietary Guidelines for Indians & Indian Food Composition Tables (IFCT 2017)
  // ---------------------------------------------------------------------------
  const ICMR_BASELINES = {
    veg: {
      tableRef: "ICMR-NIN Table 1.2a — 'My Plate for the Day' (Vegetarian, 2000 Kcal)",
      shortRef: 'ICMR-NIN Table 1.2a (Vegetarian Reference)',
      kcal: 2000,
      protein: 72, // ~72g (15% energy)
      fat: 66, // ~66g (30% energy)
      cereals: 250, // 250g raw (42% energy, ~843 Kcal, ~25g P, ~172g C)
      pulses: 85, // 85g raw (14% energy, ~274 Kcal, ~20g P, ~42g C)
      animalMeatEgg: 0,
      milkMl: 300, // 300ml (11% energy, ~216 Kcal, ~10g P, ~13g F)
      vegGlv: 400, // 400g excl. potato (9% energy, ~174 Kcal, ~10g P)
      fruits: 100, // 100g fresh whole fruit, avoid juices (3% energy, ~56 Kcal)
      nutsSeeds: 35, // 35g (9% energy, ~181 Kcal, ~6g P, ~15g F)
      fatsOils: 27, // 27g visible oil (12% energy, ~243 Kcal, ~27g F)
      sugarMax: 20
    },
    nonveg: {
      tableRef: "ICMR-NIN Table 1.2b — 'My Plate for the Day' (Non-Vegetarian, 2000 Kcal)",
      shortRef: 'ICMR-NIN Table 1.2b (Non-Vegetarian Reference)',
      kcal: 2000,
      protein: 79, // ~79g (16% energy)
      fat: 67, // ~67g (30% energy)
      cereals: 260, // 260g raw (45% energy, ~876 Kcal, ~25g P, ~178g C)
      pulses: 55, // 55g raw (9% energy, ~177 Kcal, ~13g P, ~27g C)
      animalMeatEgg: 70, // 70g Chicken/meat/fish/eggs (5% energy, ~103 Kcal, ~15g P, ~5g F)
      milkMl: 300, // 300ml (11% energy, ~216 Kcal, ~10g P, ~13g F)
      vegGlv: 400, // 400g excl. potato (8% energy, ~184 Kcal, ~10g P)
      fruits: 100, // 100g fresh whole fruit (3% energy, ~56 Kcal)
      nutsSeeds: 30, // 30g (11% energy, ~155 Kcal, ~5g P, ~12g F)
      fatsOils: 27, // 27g visible oil (12% energy, ~243 Kcal, ~27g F)
      sugarMax: 20
    }
  };

  // Per-100g raw IFCT nutrient vectors directly from provided Tables 1.3, 1.4 & 1.5
  // Macros (g, Kcal), Fibre (g), Vitamins (B9 folate µg, Vit C mg, Vit A µg, Vit B12/D3 µg, B1 µg), Minerals (Calcium mg, Iron mg, Zinc mg, Magnesium mg)
  const IFCT_PER_100G = {
    // 60% Whole Cereals + 40% Millets blend (Table 1.3: Cereals 9.3P/6Fibre, Millets 9.9P/7Fibre/60.4Ca/3.2Fe)
    cerealsMillets: { p: 9.54, f: 1.8, c: 69.2, kcal: 338, fibre: 6.4, ca: 35.0, fe: 2.92, zn: 1.87, mg: 71.0, folate: 19.2, vitC: 0, vitA: 1.6, vitD3: 0 },
    pulses:         { p: 22.8, f: 3.0, c: 49.0, kcal: 323, fibre: 12.0, ca: 102.2, fe: 6.25, zn: 2.45, mg: 133.3, folate: 157.1, vitC: 0, vitA: 8.3, vitD3: 0 },
    milkCurd:       { p: 3.2,  f: 4.2, c: 5.1,  kcal: 72,  fibre: 0,   ca: 127.6, fe: 0.18, zn: 0.12, mg: 7.3,  folate: 3.1,  vitC: 3.3, vitA: 17.2, vitD3: 0 },
    milkProducts:   { p: 21.6, f: 18.6,c: 16.0, kcal: 337, fibre: 0,   ca: 755.0, fe: 1.86, zn: 0.28, mg: 7.3,  folate: 11.8, vitC: 1.5, vitA: 76.5, vitD3: 0 }, // Paneer/Chhena
    // 35% GLV + 65% Other Vegetables (excl. potato per ICMR footnote)
    vegGlv:         { p: 2.5,  f: 0.5, c: 5.0,  kcal: 38.5,fibre: 2.0, ca: 122.5, fe: 3.44, zn: 0.25, mg: 26.3, folate: 29.6, vitC: 31.3, vitA: 151.2, vitD3: 0 },
    fruits:         { p: 1.0,  f: 0.6, c: 11.0, kcal: 59,  fibre: 2.0, ca: 28.2,  fe: 0.59, zn: 0.10, mg: 10.3, folate: 11.4, vitC: 36.7, vitA: 35.5, vitD3: 0 },
    nutsSeeds:      { p: 17.5, f: 41.3,c: 18.0, kcal: 516, fibre: 9.0, ca: 211.6, fe: 6.58, zn: 2.63, mg: 185.6,folate: 47.6, vitC: 0.4, vitA: 1.3,  vitD3: 0 },
    // Non-Veg blend: 55% Poultry/Chicken (20.8P, 6.8F, D3 1.13), 25% Egg (13.3P, 10F, D3 2.68), 20% Fish (18.4P, 3.1F, Ca 323.1, VitA 439)
    chickenEggFish: { p: 18.4, f: 6.86,c: 0.65, kcal: 196, fibre: 0,   ca: 92.4,  fe: 1.61, zn: 1.27, mg: 10.3, folate: 13.5, vitC: 0.5, vitA: 120.4, vitD3: 1.51 },
    fatsOils:       { p: 0,    f: 100, c: 0,    kcal: 900, fibre: 0,   ca: 0,     fe: 0,    zn: 0,    mg: 0,    folate: 0,    vitC: 0,   vitA: 0,     vitD3: 0 }
  };

  // Comprehensive Swiggy ICMR Meal Pool (Pure Vegetarian + Non-Vegetarian)
  // AI scores & scales these automatically against all 6 ICMR sliders + Veg/Non-Veg filter!
  const ICMR_SWIGGY_CATALOG = [
    // --------------------- PURE VEGETARIAN MEALS (ICMR Table 1.2a) ---------------------
    {
      id: 'veg-dal-millet-thali',
      diet: 'veg',
      slot: 'lunch',
      name: 'ICMR Homestyle Toor Dal, Palak GLV, Ragi-Wheat Phulkas & Curd Thali',
      restaurant: 'FitTiffin Homestyle Kitchen',
      basePrice: 139,
      baseP: 25,
      baseKcal: 640,
      baseFat: 17,
      baseCarbs: 94,
      baseFiber: 13.5,
      addedSugar: 0,
      cerealIntensity: 'medium',
      glvGrams: 185,
      icmrHighlight: '85g Pulses + Ragi Millets (60.4mg Ca) + 185g Spinach GLV (8.07mg Fe/100g)',
      image: './assets/hostel-mess-thali.jpg',
      whyBase: 'Built strictly on ICMR Table 1.2a: replaces potato filler with iron-rich Palak GLV, toor dal pulses & 150ml probiotic curd.'
    },
    {
      id: 'veg-paneer-chana-bowl',
      diet: 'veg',
      slot: 'dinner',
      name: 'Char-Grilled Paneer, Kala Chana, Brown Rice & Broccoli GLV Power Bowl',
      restaurant: 'BowlCo Campus Kitchen',
      basePrice: 165,
      baseP: 36,
      baseKcal: 595,
      baseFat: 20,
      baseCarbs: 62,
      baseFiber: 12.2,
      addedSugar: 0,
      cerealIntensity: 'medium',
      glvGrams: 160,
      icmrHighlight: 'Milk Products (755mg Ca/100g) + Whole Kala Chana Pulses (22.8g P/100g)',
      image: './assets/paneer-power-bowl.jpg',
      whyBase: 'Matches your #1 past order habit while keeping visible oil ≤9g and delivering high bioavailable calcium + plant folate.'
    },
    {
      id: 'veg-sprouts-nuts-fruit',
      diet: 'veg',
      slot: 'breakfast',
      name: 'Steamed Green Moong Sprouts, 35g Almonds/Peanuts, Fresh Guava & 200ml Milk',
      restaurant: 'Swiggy Instamart + FitTiffin',
      basePrice: 105,
      baseP: 23,
      baseKcal: 485,
      baseFat: 18,
      baseCarbs: 54,
      baseFiber: 12.8,
      addedSugar: 0,
      cerealIntensity: 'low',
      glvGrams: 155,
      icmrHighlight: 'ICMR 35g Nuts & Seeds + 100g Whole Fresh Fruit (Zero Juice, 0g Added Sugar)',
      image: './assets/sprouts-chaat-bowl.jpg',
      whyBase: 'Fulfils ICMR’s exact 35g Nuts/Seeds & 100g Fresh Fruit quota (avoiding fruit juices) with rich Vitamin C (36.7mg) for iron uptake.'
    },
    {
      id: 'veg-soya-paneer-athlete',
      diet: 'veg',
      slot: 'lunch',
      name: 'High-Protein Tandoori Soya-Paneer Tikka, Rajma Dal & Bajra Roti Box',
      restaurant: 'Tandoor & Greens Protein Kitchen',
      basePrice: 185,
      baseP: 46,
      baseKcal: 685,
      baseFat: 21,
      baseCarbs: 74,
      baseFiber: 14.6,
      addedSugar: 0,
      cerealIntensity: 'medium',
      glvGrams: 150,
      icmrHighlight: 'High-Protein Vegetarian Boost (Pulses + Dairy Paneer + Pearl Millet)',
      image: './assets/paneer-power-bowl.jpg',
      whyBase: 'Auto-selected when Protein slider rises above ICMR’s 72g baseline — scales lean soya + paneer without breaching the 30% fat cap.'
    },
    {
      id: 'veg-lowcarb-palak-tofu',
      diet: 'veg',
      slot: 'dinner',
      name: 'Low-Cereal Palak Methi GLV, Grilled Paneer-Tofu & Roasted Chana Salad',
      restaurant: 'BowlCo Campus Kitchen',
      basePrice: 159,
      baseP: 34,
      baseKcal: 440,
      baseFat: 16,
      baseCarbs: 36,
      baseFiber: 13.8,
      addedSugar: 0,
      cerealIntensity: 'low',
      glvGrams: 260,
      icmrHighlight: '260g Leafy GLV + Vegetables (397µg Vit A & 45.6mg Vit C/100g) • Low Cereal',
      image: './assets/sprouts-chaat-bowl.jpg',
      whyBase: 'Auto-selected when Cereals/Kcal sliders are reduced or Vegetables/GLV slider is pushed ≥550g.'
    },

    // --------------------- NON-VEGETARIAN MEALS (ICMR Table 1.2b) ---------------------
    {
      id: 'nv-chicken-millet-bowl',
      diet: 'nonveg',
      slot: 'lunch',
      name: 'ICMR Herb-Grilled Chicken Breast, Boiled Egg, Ragi-Brown Rice, Toor Dal & Spinach Bowl',
      restaurant: 'BowlCo Campus Kitchen',
      basePrice: 179,
      baseP: 42,
      baseKcal: 645,
      baseFat: 18,
      baseCarbs: 76,
      baseFiber: 11.4,
      addedSugar: 0,
      cerealIntensity: 'medium',
      glvGrams: 180,
      icmrHighlight: 'ICMR 1.2b Complete Plate: Poultry (20.8g P/100g) + 55g Pulses + GLV Spinach + Millets',
      image: './assets/chicken-millet-bowl.jpg',
      whyBase: 'Directly mirrors ICMR Table 1.2b Non-Veg plate: lean grilled poultry + pulse dal + sautéed GLV spinach & broccoli (zero potato).'
    },
    {
      id: 'nv-eggs-milk-almonds',
      diet: 'nonveg',
      slot: 'breakfast',
      name: '3 Boiled Farm Eggs, 300ml Chilled Toned Milk, 30g Almonds & Fresh Cut Papaya',
      restaurant: 'Swiggy Instamart + FitTiffin',
      basePrice: 109,
      baseP: 32,
      baseKcal: 535,
      baseFat: 24,
      baseCarbs: 44,
      baseFiber: 6.8,
      addedSugar: 0,
      cerealIntensity: 'low',
      glvGrams: 120,
      icmrHighlight: 'IFCT Table 1.4 Vitamin D3 (2.68µg/100g Egg) + 300ml Milk + 30g Nuts + 100g Whole Fruit',
      image: './assets/egg-milk-breakfast.jpg',
      whyBase: 'Covers ICMR Table 1.2b’s entire 300ml Milk, 30g Nuts & 100g Fresh Fruit target plus natural Cholecalciferol (Vit D3) from whole eggs.'
    },
    {
      id: 'nv-fish-dal-thali',
      diet: 'nonveg',
      slot: 'dinner',
      name: 'Tawa-Seared Fish / Chicken Tikka, Moong Dal, Methi Sabzi & 2 Whole-Wheat Rotis Thali',
      restaurant: 'FitTiffin Homestyle Kitchen',
      basePrice: 175,
      baseP: 35,
      baseKcal: 615,
      baseFat: 17,
      baseCarbs: 78,
      baseFiber: 10.6,
      addedSugar: 0,
      cerealIntensity: 'medium',
      glvGrams: 175,
      icmrHighlight: 'IFCT Fish & Poultry (323mg Ca & 439µg Vit A/100g) + Whole-Wheat Chapatis + Moong Pulse',
      image: './assets/hostel-mess-thali.jpg',
      whyBase: 'Balances marine/poultry complete amino acids with 55g ICMR pulses and low-oil whole-wheat phulkas.'
    },
    {
      id: 'nv-double-chicken-egg-box',
      diet: 'nonveg',
      slot: 'lunch',
      name: 'Athlete 180g Tandoori Chicken Breast, 2 Egg Whites, Kala Chana & Broccoli Greens Box',
      restaurant: 'Tandoor & Greens Protein Kitchen',
      basePrice: 205,
      baseP: 54,
      baseKcal: 630,
      baseFat: 16,
      baseCarbs: 58,
      baseFiber: 11.2,
      addedSugar: 0,
      cerealIntensity: 'low',
      glvGrams: 210,
      icmrHighlight: 'High-Protein Lean Poultry + Egg Whites (2,772µg Niacin B3 & 1.82mg Zinc/100g)',
      image: './assets/chicken-millet-bowl.jpg',
      whyBase: 'Auto-selected when Non-Veg Protein slider exceeds 95g/day — adds lean chicken breast & egg whites while keeping total fat ≤30% energy.'
    }
  ];

  const PARTNER_RESTAURANTS = [
    {
      id: 'rest-bowlco',
      name: 'BowlCo Campus Kitchen',
      meta: '4.5 ★ • 1.2 km from Brahmaputra Hostel • 20 mins',
      roleVeg: 'Supplies 14 Lunches & 10 Dinners / mo (ICMR Grilled Paneer, Kala Chana & Ragi-Millet GLV Bowls)',
      roleNonVeg: 'Supplies 14 Lunches & 10 Dinners / mo (ICMR Grilled Chicken Breast, Egg, Millet & GLV Bowls)',
      badge: 'ICMR Macro-Verified Partner'
    },
    {
      id: 'rest-fittiffin',
      name: 'FitTiffin Homestyle Mess',
      meta: '4.6 ★ • 0.9 km away • 18 mins',
      roleVeg: 'Supplies 16 Homestyle Toor/Moong Dal, Palak GLV & Phulka Thalis (≤27g/day visible oil)',
      roleNonVeg: 'Supplies 16 Tawa Chicken/Fish, Moong Dal, GLV Sabzi & Whole-Wheat Roti Thalis',
      badge: '≤27g ICMR Oil Cap Certified'
    },
    {
      id: 'rest-tandoor',
      name: 'Tandoor & Greens Protein Kitchen',
      meta: '4.4 ★ • 1.8 km away • 25 mins',
      roleVeg: 'Supplies High-Protein Soya-Paneer Tikka, Bajra Roti & Sprouts Boxes (0g added sugar)',
      roleNonVeg: 'Supplies High-Protein Tandoori Chicken Breast, Egg-White & Chickpea Recovery Boxes',
      badge: 'Bulk Tiffin Partner'
    },
    {
      id: 'rest-instamart',
      name: 'Swiggy Instamart Hostel Hub',
      meta: '4.7 ★ • 0.6 km dark store • 9 mins',
      roleVeg: 'Weekly ICMR bulk crates: 300ml/day Toned Milk & Curd, 35g/day Almonds/Seeds & Fresh Whole Fruits',
      roleNonVeg: 'Weekly ICMR bulk crates: 30-Egg Trays, 300ml/day Toned Milk, 30g/day Nuts & Fresh Whole Fruits',
      badge: 'Bulk Crate Pricing'
    }
  ];

  const HOSTEL_FRIENDS = [
    { id: 'f-sid', name: 'Siddharth (Room B-208)', dish: 'Tandoori Paneer Power Bowl', price: 165 },
    { id: 'f-kabir', name: 'Kabir (Room B-119)', dish: 'Homestyle Toor Dal & Paneer Thali', price: 135 },
    { id: 'f-rohan', name: 'Rohan (Room B-221)', dish: 'Soya Tikka & Sprouts Recovery Box', price: 155 }
  ];

  const SHAREABLE_AARAV_MEALS = [
    { id: 'sm-1', name: 'Tandoori Paneer & Kala Chana Power Bowl (38g P)', price: 169, protein: 38 },
    { id: 'sm-2', name: 'Homestyle Toor Dal, Palak GLV & 2 Phulka Thali (25g P)', price: 139, protein: 25 },
    { id: 'sm-3', name: 'ICMR Herb-Grilled Chicken, Egg & Millet Bowl (42g P)', price: 179, protein: 42 }
  ];

  // Swiggy Homepage Data (Authentic Swiggy Landing UI before clicking "Student NutriAI")
  const SWIGGY_MIND_ITEMS = [
    { id: 'north-indian', label: 'North Indian', img: './assets/hostel-mess-thali.jpg', cuisine: 'North Indian' },
    { id: 'paneer-bowls', label: 'Paneer Bowls', img: './assets/paneer-power-bowl.jpg', cuisine: 'Healthy' },
    { id: 'biryani', label: 'Chicken Bowls', img: './assets/chicken-millet-bowl.jpg', cuisine: 'Tandoor' },
    { id: 'breakfast', label: 'Breakfast', img: './assets/egg-milk-breakfast.jpg', cuisine: 'Breakfast' },
    { id: 'chaat', label: 'Sprouts & Chaat', img: './assets/sprouts-chaat-bowl.jpg', cuisine: 'Healthy' },
    { id: 'thali', label: 'Homestyle Thali', img: './assets/hostel-mess-thali.jpg', cuisine: 'North Indian' },
    { id: 'snacks', label: 'Snacks & Rolls', img: './assets/canteen-menu.jpg', cuisine: 'Snacks' },
    { id: 'protein', label: 'High Protein', img: './assets/paneer-power-bowl.jpg', cuisine: 'Healthy' }
  ];

  const SWIGGY_HOME_RESTAURANTS = [
    {
      id: 'hr-1',
      name: 'Mahaveer Restaurant',
      rating: 4.2,
      eta: '15-20 mins',
      etaMin: 15,
      cuisine: 'North Indian, South Indian, Thali',
      area: 'Sadar Thana • 0.8 km',
      offerOverlay: 'ITEMS AT ₹129',
      pureVeg: true,
      priceForTwo: 260,
      hasOffer: true,
      img: './assets/paneer-power-bowl.jpg',
      signatureDish: 'Shahi Paneer & Dal Tadka Combo',
      signaturePrice: 169
    },
    {
      id: 'hr-2',
      name: 'Madhuris Rasoi',
      rating: 4.3,
      eta: '25-30 mins',
      etaMin: 25,
      cuisine: 'Indian, Tandoor, Homestyle Dal',
      area: 'Civil Lines • 1.2 km',
      offerOverlay: '50% OFF UPTO ₹100',
      pureVeg: true,
      priceForTwo: 320,
      hasOffer: true,
      img: './assets/hostel-mess-thali.jpg',
      signatureDish: 'Homestyle Toor Dal & 3 Phulka Thali',
      signaturePrice: 145
    },
    {
      id: 'hr-3',
      name: 'Ujala Restaurant',
      rating: 4.1,
      eta: '25-30 mins',
      etaMin: 25,
      cuisine: 'North Indian, Mughlai, Chicken',
      area: 'Civil Lines • 1.4 km',
      offerOverlay: '₹125 OFF ABOVE ₹249',
      pureVeg: false,
      priceForTwo: 380,
      hasOffer: true,
      img: './assets/chicken-millet-bowl.jpg',
      signatureDish: 'Herb-Grilled Chicken & Jeera Rice Bowl',
      signaturePrice: 199
    },
    {
      id: 'hr-4',
      name: 'Hotel Green Palace',
      rating: 4.1,
      eta: '20-25 mins',
      etaMin: 20,
      cuisine: 'North Indian, Biryani, Egg Curry',
      area: 'Civil Lines • 1.1 km',
      offerOverlay: '40% OFF UPTO ₹80',
      pureVeg: false,
      priceForTwo: 340,
      hasOffer: true,
      img: './assets/egg-milk-breakfast.jpg',
      signatureDish: 'Boiled Egg Pepper Masala & Toast',
      signaturePrice: 149
    },
    {
      id: 'hr-5',
      name: 'BowlCo Protein Kitchen',
      rating: 4.6,
      eta: '15-20 mins',
      etaMin: 15,
      cuisine: 'Healthy, High-Protein Bowls, Salads',
      area: 'IIT Campus Gate • 0.6 km',
      offerOverlay: 'FREE DELIVERY',
      pureVeg: false,
      priceForTwo: 290,
      hasOffer: true,
      img: './assets/sprouts-chaat-bowl.jpg',
      signatureDish: 'Kala Chana, Paneer & Moong Sprouts Bowl',
      signaturePrice: 159
    },
    {
      id: 'hr-6',
      name: 'FitTiffin Campus Kitchen',
      rating: 4.5,
      eta: '18-22 mins',
      etaMin: 18,
      cuisine: 'Homestyle, Dal, Rotis, Balanced Meals',
      area: 'Hostel Road • 0.9 km',
      offerOverlay: 'ITEMS AT ₹119',
      pureVeg: true,
      priceForTwo: 240,
      hasOffer: false,
      img: './assets/canteen-menu.jpg',
      signatureDish: 'Balanced Hostel Tiffin & Curd Box',
      signaturePrice: 139
    }
  ];

  // ---------------------------------------------------------------------------
  // BACKGROUND NEARBY RESTAURANT CATALOGUE FOR AUTOMATIC DAILY-MEAL MATCHING
  // (Used silently in background — never shown as raw calculation tables!)
  // ---------------------------------------------------------------------------
  const NEARBY_RESTAURANT_MENUS = [
    {
      restaurant: 'BowlCo High-Protein Kitchen',
      distanceKm: 0.6,
      rating: 4.6,
      etaMins: 18,
      items: [
        {
          id: 'nr-bc-paneer',
          dishName: 'Tandoori Paneer & Kala Chana Power Bowl (39g P)',
          dishIds: ['paneer_power_bowl', 'mess_thali', 'rajma_chawal'],
          category: 'paneer_dal',
          diet: 'veg',
          protein: 39,
          basePrice: 240
        },
        {
          id: 'nr-bc-sprouts',
          dishName: 'Char-Grilled Paneer, Kala Chana & Moong Sprouts Bowl (36g P)',
          dishIds: ['sprouts_chaat', 'green_garden_salad', 'fresh_fruit_bowl'],
          category: 'sprouts_salad',
          diet: 'veg',
          protein: 36,
          basePrice: 195
        },
        {
          id: 'nr-bc-chicken',
          dishName: 'Herb-Grilled Chicken, Egg & Millet Power Bowl (44g P)',
          dishIds: ['grilled_chicken_salad', 'chicken_biryani', 'butter_chicken_curry'],
          category: 'chicken_protein',
          diet: 'nonveg',
          protein: 44,
          basePrice: 255
        }
      ]
    },
    {
      restaurant: 'Mahaveer Restaurant',
      distanceKm: 0.8,
      rating: 4.3,
      etaMins: 17,
      items: [
        {
          id: 'nr-mh-thali',
          dishName: 'Homestyle Toor Dal, Paneer Bhurji & 3 Phulka Thali (34g P)',
          dishIds: ['mess_thali', 'rajma_chawal', 'paratha_curd', 'idli_dosa_sambar'],
          category: 'thali_dal',
          diet: 'veg',
          protein: 34,
          basePrice: 210
        },
        {
          id: 'nr-mh-curd',
          dishName: 'High-Protein Curd, Oats & Roasted Chana Morning Bowl (28g P)',
          dishIds: ['curd_oats_bowl', 'fresh_fruit_bowl', 'protein_shake_coffee'],
          category: 'dairy_breakfast',
          diet: 'veg',
          protein: 28,
          basePrice: 165
        }
      ]
    },
    {
      restaurant: 'FitTiffin Campus Kitchen',
      distanceKm: 0.9,
      rating: 4.5,
      etaMins: 20,
      items: [
        {
          id: 'nr-ft-paneer',
          dishName: 'Malai-Free Grilled Paneer & Moong Dal Tiffin (37g P)',
          dishIds: ['paneer_power_bowl', 'mess_thali'],
          category: 'paneer_dal',
          diet: 'veg',
          protein: 37,
          basePrice: 225
        },
        {
          id: 'nr-ft-eggs',
          dishName: '6-Egg Pepper Masala, Multigrain Toast & Toned Milk Pack (43g P)',
          dishIds: ['eggs_milk_breakfast', 'protein_shake_coffee'],
          category: 'eggs_breakfast',
          diet: 'nonveg',
          protein: 43,
          basePrice: 180
        },
        {
          id: 'nr-ft-sprouts',
          dishName: 'Steamed Moong Sprouts, Soya & Lemon Chaat Box (31g P)',
          dishIds: ['sprouts_chaat', 'canteen_menu_snack', 'green_garden_salad'],
          category: 'sprouts_salad',
          diet: 'veg',
          protein: 31,
          basePrice: 160
        }
      ]
    },
    {
      restaurant: 'Ujala Restaurant',
      distanceKm: 1.4,
      rating: 4.2,
      etaMins: 26,
      items: [
        {
          id: 'nr-uj-chicken',
          dishName: 'Tandoori Chicken Tikka & Homestyle Dal Tadka Box (46g P)',
          dishIds: ['butter_chicken_curry', 'chicken_biryani', 'grilled_chicken_salad'],
          category: 'chicken_protein',
          diet: 'nonveg',
          protein: 46,
          basePrice: 270
        },
        {
          id: 'nr-uj-biryani',
          dishName: 'High-Protein Chicken Dum Biryani & Cucumber Raita (38g P)',
          dishIds: ['chicken_biryani', 'butter_chicken_curry'],
          category: 'chicken_protein',
          diet: 'nonveg',
          protein: 38,
          basePrice: 245
        }
      ]
    },
    {
      restaurant: 'Madhuris Rasoi',
      distanceKm: 1.2,
      rating: 4.4,
      etaMins: 24,
      items: [
        {
          id: 'nr-mr-rajma',
          dishName: 'Punjabi Rajma, Jeera Brown Rice & Dahi Thali (29g P)',
          dishIds: ['rajma_chawal', 'mess_thali', 'paratha_curd'],
          category: 'thali_dal',
          diet: 'veg',
          protein: 29,
          basePrice: 190
        },
        {
          id: 'nr-mr-snacks',
          dishName: 'Whole-Wheat Paneer Tikka Wrap & Mint Curd Dip (30g P)',
          dishIds: ['canteen_menu_snack', 'maggi_noodles', 'pizza_slice', 'burger_fries'],
          category: 'paneer_dal',
          diet: 'veg',
          protein: 30,
          basePrice: 185
        }
      ]
    }
  ];

  // Seeded 29-day daily meal log (taken silently in background to personalise offers)
  function buildSeedDailyMealHistory() {
    const pattern = [
      { dishId: 'paneer_power_bowl', name: 'Grilled Paneer & Dal Bowl', category: 'paneer_dal', protein: 38, diet: 'veg' },
      { dishId: 'mess_thali', name: 'Homestyle Toor Dal & Roti Thali', category: 'thali_dal', protein: 25, diet: 'veg' },
      { dishId: 'eggs_milk_breakfast', name: 'Boiled Farm Eggs & Toned Milk', category: 'eggs_breakfast', protein: 28, diet: 'nonveg' },
      { dishId: 'sprouts_chaat', name: 'Steamed Moong Sprouts & Kala Chana', category: 'sprouts_salad', protein: 21, diet: 'veg' },
      { dishId: 'paneer_power_bowl', name: 'Tandoori Paneer Power Bowl', category: 'paneer_dal', protein: 36, diet: 'veg' },
      { dishId: 'grilled_chicken_salad', name: 'Herb-Grilled Chicken Millet Bowl', category: 'chicken_protein', protein: 42, diet: 'nonveg' },
      { dishId: 'curd_oats_bowl', name: 'Curd, Oats & Roasted Chana Bowl', category: 'dairy_breakfast', protein: 24, diet: 'veg' }
    ];
    const log = [];
    for (let d = 1; d <= 29; d++) {
      const p = pattern[(d - 1) % pattern.length];
      log.push({ day: d, ...p });
    }
    return log;
  }

  // Automatic Progressive Discount Schedule with Explicit Caps & Co-Funding:
  // Locks Swiggy burn at <= 4.0% GOV via tapered caps (₹100 -> ₹75 -> ₹70 -> ₹65), MOV ₹270 & Partner Co-Funding
  function getStreakDiscountSchedule(uploadDays) {
    const effectiveDays = Math.max(1, uploadDays);
    const cycleIndex = Math.floor((effectiveDays - 1) / 30); // 0 = Days 1..30, 1 = Days 31..60, 2 = Days 61..90...
    const mov = 270;
    const fundingLabel = 'Partner Co-Funded';
    let activePct;
    let maxCap;
    if (cycleIndex === 0) {
      activePct = 65;
      maxCap = 100;
    } else {
      activePct = Math.max(20, 40 - (cycleIndex - 1) * 2);
      maxCap = Math.max(45, 75 - (cycleIndex - 1) * 5); // ₹75 -> ₹70 -> ₹65...
    }
    const nextPct = cycleIndex === 0 ? 40 : Math.max(20, activePct - 2);
    const nextCap = cycleIndex === 0 ? 75 : Math.max(45, maxCap - 5);
    const offerBadge = `${activePct}% OFF (up to ₹${maxCap} · MOV ₹${mov} · ${fundingLabel})`;
    const cycleLabel =
      cycleIndex === 0
        ? `First 30 Days • ${activePct}% OFF (up to ₹${maxCap})`
        : `Cycle ${cycleIndex + 1} • ${activePct}% OFF (up to ₹${maxCap})`;

    return {
      cycleIndex,
      cycleNumber: cycleIndex + 1,
      activePct,
      nextPct,
      maxCap,
      nextCap,
      mov,
      fundingLabel,
      offerBadge,
      cycleLabel
    };
  }

  function mapDishIdToCategory(dishId) {
    if (['paneer_power_bowl'].includes(dishId)) return 'paneer_dal';
    if (['mess_thali', 'rajma_chawal', 'paratha_curd', 'idli_dosa_sambar'].includes(dishId)) return 'thali_dal';
    if (['eggs_milk_breakfast'].includes(dishId)) return 'eggs_breakfast';
    if (['sprouts_chaat', 'green_garden_salad', 'fresh_fruit_bowl'].includes(dishId)) return 'sprouts_salad';
    if (['grilled_chicken_salad', 'chicken_biryani', 'butter_chicken_curry'].includes(dishId)) return 'chicken_protein';
    if (['curd_oats_bowl', 'protein_shake_coffee'].includes(dishId)) return 'dairy_breakfast';
    return 'paneer_dal';
  }

  // Background engine: takes user's daily meal data -> finds best nearby restaurant -> applies capped 65/40/38% discount
  function computeBackgroundDailyMealOffers() {
    const schedule = getStreakDiscountSchedule(state.totalUploadDays);
    const pct = schedule.activePct;
    const isVeg = state.dietMode === 'veg';

    // 1. Tally daily meal habits silently from state.dailyMealHistory
    const habitCounts = {};
    state.dailyMealHistory.forEach((m) => {
      if (isVeg && m.diet === 'nonveg') return;
      const cat = m.category || mapDishIdToCategory(m.dishId);
      if (!habitCounts[cat]) {
        habitCounts[cat] = { category: cat, count: 0, dishIds: {}, sampleName: m.name };
      }
      habitCounts[cat].count += 1;
      habitCounts[cat].dishIds[m.dishId] = (habitCounts[cat].dishIds[m.dishId] || 0) + 1;
      habitCounts[cat].sampleName = m.name;
    });

    // Boost today's latest FudAI analysed dish so the user immediately sees their uploaded meal reflected!
    if (state.lastFudaiResult && state.lastFudaiResult.entry) {
      const e = state.lastFudaiResult.entry;
      const cat = mapDishIdToCategory(e.dishId);
      if (!isVeg || !['chicken_protein', 'eggs_breakfast'].includes(cat)) {
        if (!habitCounts[cat]) {
          habitCounts[cat] = { category: cat, count: 0, dishIds: {}, sampleName: e.name };
        }
        habitCounts[cat].count += 12; // prioritizes today's fresh daily meal upload
        habitCounts[cat].dishIds[e.dishId] = (habitCounts[cat].dishIds[e.dishId] || 0) + 12;
        habitCounts[cat].sampleName = e.name;
      }
    }

    const sortedHabits = Object.values(habitCounts).sort((a, b) => b.count - a.count);
    const usedItemIds = new Set();
    const matchedOffers = [];

    // 2. For top 3 daily meal habits, score all nearby restaurants silently and pick best match
    sortedHabits.slice(0, 3).forEach((habit, idx) => {
      const topDishId = Object.entries(habit.dishIds).sort((a, b) => b[1] - a[1])[0]?.[0];
      let bestMatch = null;
      let bestScore = -1;

      NEARBY_RESTAURANT_MENUS.forEach((rest) => {
        rest.items.forEach((item) => {
          if (usedItemIds.has(item.id)) return;
          if (isVeg && item.diet === 'nonveg') return;
          let score = 0;
          if (topDishId && item.dishIds.includes(topDishId)) score += 60;
          if (item.category === habit.category) score += 35;
          score += Math.max(0, 20 - rest.distanceKm * 8); // closer restaurant wins
          score += rest.rating * 4;
          score += Math.max(0, (300 - item.basePrice) * 0.04);
          if (score > bestScore) {
            bestScore = score;
            bestMatch = { rest, item };
          }
        });
      });

      if (bestMatch) {
        usedItemIds.add(bestMatch.item.id);
        const origPrice = Math.max(schedule.mov, bestMatch.item.basePrice);
        const saved = Math.min(Math.round(origPrice * (pct / 100)), schedule.maxCap);
        const offerPrice = Math.max(49, origPrice - saved);
        matchedOffers.push({
          id: `auto-offer-${bestMatch.item.id}-c${schedule.cycleNumber}`,
          ribbon: `${schedule.offerBadge}`,
          name: bestMatch.item.dishName,
          restaurant: bestMatch.rest.restaurant,
          distanceLabel: `${bestMatch.rest.distanceKm} km away • ${bestMatch.rest.etaMins} mins • ★ ${bestMatch.rest.rating}`,
          why: `Auto-matched from your daily "${habit.sampleName}" intake to the best nearby restaurant serving this meal.`,
          origPrice,
          offerPrice,
          savingsLabel: `Save ₹${saved} (Capped at ₹${schedule.maxCap} · MOV ₹${schedule.mov} · ${schedule.fundingLabel})`
        });
      }
    });

    // 3. Add scaled Monthly Subscription Pass grant card
    const passOrig = 4864;
    const passGrant = schedule.cycleIndex === 0 ? 1600 : Math.max(500, Math.round((pct / 65) * 1600 / 50) * 50);
    matchedOffers.splice(1, 0, {
      id: `auto-offer-pass-c${schedule.cycleNumber}`,
      ribbon: `FLAT ₹${passGrant.toLocaleString('en-IN')} OFF • ${schedule.cycleLabel}`,
      name: `Next Month Personalised ${isVeg ? 'Veg' : 'Non-Veg'} High-Protein Pass`,
      restaurant: 'BowlCo + FitTiffin Campus Network',
      distanceLabel: '0.6–0.9 km • Daily Auto-Delivery',
      why: `Background loyalty grant automatically scaled to your Cycle ${schedule.cycleNumber} (${pct}% tier) streak.`,
      origPrice: passOrig,
      offerPrice: passOrig - passGrant,
      savingsLabel: `Instant ₹${passGrant.toLocaleString('en-IN')} Streak Grant`
    });

    // 4. Secondary healthy offers (always strictly smaller discount than daily-habit tier)
    const secPct = Math.min(15, Math.max(10, pct - 25));
    const secondaryOffers = [
      {
        id: `sec-1-c${schedule.cycleNumber}`,
        name: isVeg
          ? 'Mediterranean Quinoa, Olive & Feta Salad (19g P)'
          : 'Lemon Herb Fish & Quinoa Detox Bowl (24g P)',
        note: `General Swiggy Healthy Catalogue (lower ${secPct}% discount vs your ${pct}% daily-meal matches)`,
        origPrice: 240,
        offerPrice: Math.round(240 * (1 - secPct / 100)),
        pct: secPct
      },
      {
        id: `sec-2-c${schedule.cycleNumber}`,
        name: 'Avocado, Edamame & Sesame Tofu Poke Bowl (22g P)',
        note: `Selected Healthy Partner Dish (${secPct}% OFF — outside your daily eating pattern)`,
        origPrice: 280,
        offerPrice: Math.round(280 * (1 - secPct / 100)),
        pct: secPct
      }
    ];

    return { schedule, megaOffers: matchedOffers, secondaryOffers };
  }

  // ---------------------------------------------------------------------------
  // 2. STRICT APPLICATION STATE (Starts on Swiggy Homepage; Student NutriAI opens on click)
  // ---------------------------------------------------------------------------
  const state = {
    activeAppView: 'home', // 'home' (Swiggy Main UI) | 'nutriai' (Student NutriAI Live App)
    theme: 'light', // 'light' | 'dark'
    homeFilter: 'all', // 'all' | 'fast' | 'rating' | 'veg' | 'offers' | 'under300'
    activeTab: 'plan',

    // Step 1: Veg vs Non-Veg ICMR Dietary Mode (before sliders)
    dietMode: 'veg', // 'veg' (Table 1.2a) | 'nonveg' (Table 1.2b)

    // Step 2: 6 Coupled ICMR-NIN Sliders
    energyTarget: 2000, // 1600..2800 Kcal
    proteinTarget: 72, // 55..145 g/day (ICMR 1.2a = 72g, 1.2b = 79g)
    cerealsTarget: 250, // 150..360 g raw/day (ICMR 1.2a = 250g, 1.2b = 260g)
    fatTarget: 66, // 40..90 g/day (ICMR ≤30% energy: 66g veg, 67g nonveg)
    vegFruitTarget: 500, // 300..750 g/day (ICMR: 400g Veg/GLV + 100g Fruit = 500g)
    sugarLimit: 20, // 0..30 g/day (ICMR Note: restrict to 25-30g; reduce cereals if sugar taken)
    lastAdjustmentReason:
      'Initialized to Official ICMR-NIN Table 1.2a Vegetarian 2,000 Kcal Plate (72g Protein, 250g Cereals/Millets, 85g Pulses, 300ml Milk/Curd, 400g GLV/Veg + 100g Fresh Fruit, ≤66g Fat).',

    currentRecommendedMeals: [],
    planPreset: 'monthly', // 'monthly' | 'alternate' | 'friday_night' | 'custom'
    customDays: ['Mon', 'Wed', 'Fri', 'Sun'],
    selectedMeals: { breakfast: true, lunch: true, dinner: true },
    mealTimes: { breakfast: '08:30', lunch: '13:00', dinner: '20:30' },
    useMonthlySub: true,
    useBulkOrder: true,
    selectedAaravShareMealId: 'sm-1',
    invitedFriendIds: ['f-sid'],
    standardDeliveryPerOrder: 40,

    // Strict FudAI Photo -> Analyze -> Points State Machine
    fudaiPhase: 'empty', // 'empty' | 'camera' | 'staged' | 'analyzing' | 'analyzed'
    stagedDataUrl: null,
    stagedSourceLabel: '',
    stagedFileName: '',
    lastFudaiResult: null,
    pointsCreditedToday: false,
    continuousStreakDays: 29, // Turns 30 ONLY after image upload/click + FudAI analysis completes!
    totalUploadDays: 29, // Tracks total continuous upload days across cycles (30 -> 65%, 31..60 -> 40%, 61..90 -> 38%...)
    totalPoints: 1450,
    dailyMealHistory: buildSeedDailyMealHistory(),

    cameraStream: null,
    simCameraAnimId: null,
    simCameraSceneKey: 'thali',
    bag: []
  };

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  function snapStep(v, step, lo, hi) {
    return clamp(Math.round(v / step) * step, lo, hi);
  }

  // Apply official ICMR 2000 Kcal baseline for Veg (Table 1.2a) or Non-Veg (Table 1.2b)
  function applyIcmrModeBaseline(mode) {
    state.dietMode = mode === 'nonveg' ? 'nonveg' : 'veg';
    const base = ICMR_BASELINES[state.dietMode];
    state.energyTarget = base.kcal;
    state.proteinTarget = base.protein;
    state.cerealsTarget = base.cereals;
    state.fatTarget = base.fat;
    state.vegFruitTarget = base.vegGlv + base.fruits; // 500g
    state.sugarLimit = base.sugarMax;
    state.selectedAaravShareMealId = state.dietMode === 'nonveg' ? 'sm-3' : 'sm-1';
    state.lastAdjustmentReason =
      state.dietMode === 'veg'
        ? 'Loaded ICMR-NIN Table 1.2a (Vegetarian 2,000 Kcal): 250g Cereals/Millets (42% E), 85g Pulses (14% E), 300ml Milk/Curd, 400g GLV/Veg, 100g Whole Fruit, 35g Nuts/Seeds & 27g Oils (~72g P, ~66g Fat).'
        : 'Loaded ICMR-NIN Table 1.2b (Non-Vegetarian 2,000 Kcal): 260g Cereals/Millets (45% E), 70g Chicken/Meat/Fish/Eggs + 55g Pulses, 300ml Milk/Curd, 400g GLV/Veg, 100g Whole Fruit, 30g Nuts & 27g Oils (~79g P, ~67g Fat).';
  }

  // AI Coupled ICMR Auto-Adjustment whenever any slider moves
  function handleIcmrSliderChange(changedKey, rawVal) {
    const base = ICMR_BASELINES[state.dietMode];

    if (changedKey === 'kcal') {
      state.energyTarget = snapStep(rawVal, 100, 1600, 2800);
      const scale = state.energyTarget / 2000;
      // Scale Cereals, Fat (≤30% energy), and minimum ICMR 15-16% Protein proportionally
      state.cerealsTarget = snapStep(base.cereals * scale, 10, 150, 360);
      state.fatTarget = snapStep(base.fat * scale, 2, 40, 90);
      state.proteinTarget = snapStep(Math.max(state.proteinTarget, base.protein * scale), 5, 55, 145);
      state.lastAdjustmentReason = `AI scaled ICMR food groups to ${state.energyTarget.toLocaleString('en-IN')} Kcal: Cereals/Millets auto-set to ${state.cerealsTarget}g and Fat capped at ${state.fatTarget}g (≤30% ICMR energy rule).`;
    } else if (changedKey === 'protein') {
      state.proteinTarget = snapStep(rawVal, 5, 55, 145);
      // If user boosts protein significantly, trim excess cereals slightly so total Kcal & fat stay within ICMR bounds
      const extraP = Math.max(0, state.proteinTarget - base.protein);
      if (extraP > 20) {
        const cerealTrim = Math.min(60, Math.round((extraP - 15) * 0.75));
        state.cerealsTarget = snapStep( (state.energyTarget / 2000) * base.cereals - cerealTrim, 10, 150, 360);
      }
      // Enforce ICMR fat ≤ 30% of energy
      const maxIcmrFat = snapStep((state.energyTarget * 0.30) / 9, 2, 40, 90);
      if (state.fatTarget > maxIcmrFat) state.fatTarget = maxIcmrFat;
      state.lastAdjustmentReason =
        state.dietMode === 'veg'
          ? `AI raised Vegetarian protein to ${state.proteinTarget}g/day by scaling Pulses (22.8g P/100g) + Low-Fat Paneer/Soy (21.6g P/100g) while trimming refined cereals to ${state.cerealsTarget}g.`
          : `AI raised Non-Veg protein to ${state.proteinTarget}g/day by scaling Lean Poultry/Fish/Egg Whites (20.8g P/100g, Table 1.3) + 55g Pulses while keeping Fat ≤${state.fatTarget}g.`;
    } else if (changedKey === 'cereals') {
      state.cerealsTarget = snapStep(rawVal, 10, 150, 360);
      state.lastAdjustmentReason = `Cereals & Millets set to ${state.cerealsTarget}g/day (40% Ragi/Bajra millet share for 7g fibre & 60.4mg Calcium per 100g per IFCT Tables 1.3 & 1.5).`;
    } else if (changedKey === 'fat') {
      const requestedFat = snapStep(rawVal, 2, 40, 90);
      const maxAllowed30Pct = Math.round((state.energyTarget * 0.315) / 9);
      state.fatTarget = requestedFat;
      state.lastAdjustmentReason =
        requestedFat > maxAllowed30Pct
          ? `Fat set to ${requestedFat}g (${Math.round((requestedFat * 900) / state.energyTarget)}% energy) — AI prioritizes unsaturated Nuts/Seeds (Table 1.2) and restricts cooking oil to ≤27g/day.`
          : `Total Fat capped at ${requestedFat}g (${Math.round((requestedFat * 900) / state.energyTarget)}% of energy, compliant with ICMR’s ≤30% total fat guideline).`;
    } else if (changedKey === 'vegfruit') {
      state.vegFruitTarget = snapStep(rawVal, 50, 300, 750);
      state.lastAdjustmentReason = `Vegetables, GLV & Fresh Fruits set to ${state.vegFruitTarget}g/day (excluding potato; whole fruits only, avoiding juices per ICMR Table 1.2 footnote).`;
    } else if (changedKey === 'sugar') {
      const prevSugar = state.sugarLimit;
      state.sugarLimit = snapStep(rawVal, 5, 0, 30);
      // Direct implementation of ICMR Table 1.2a Note:
      // "One may consume sugar, but it must be restricted to 25-30 grams per day. To adjust the total calories, cereals must be reduced if sugar is taken."
      const deltaSugar = state.sugarLimit - prevSugar;
      if (deltaSugar !== 0) {
        state.cerealsTarget = snapStep(state.cerealsTarget - deltaSugar * 1.1, 10, 150, 360);
      }
      state.lastAdjustmentReason =
        state.sugarLimit === 0
          ? `Zero Added Sugar mode active — full complex carbohydrate allowance restored to ${state.cerealsTarget}g Cereals & Millets.`
          : `Per ICMR Table 1.2 Note ("restrict sugar to 25–30g/day; reduce cereals if sugar is taken"), AI auto-adjusted Cereals & Millets to ${state.cerealsTarget}g.`;
    }
  }

  // Compute complete ICMR 'My Plate' food-group weights + IFCT Vitamins/Minerals (Tables 1.2–1.5)
  function computeIcmrPlateAndNutrients() {
    const isVeg = state.dietMode === 'veg';
    const base = ICMR_BASELINES[state.dietMode];
    const kcalScale = state.energyTarget / 2000;

    const cerealsG = state.cerealsTarget;
    const vegGlvG = Math.round(state.vegFruitTarget * 0.80); // 400g of 500g
    const fruitsG = Math.round(state.vegFruitTarget * 0.20); // 100g of 500g
    const milkMl = Math.round(300 * Math.max(0.9, Math.min(1.35, kcalScale)));
    const nutsG = Math.round(base.nutsSeeds * Math.max(0.85, Math.min(1.25, state.fatTarget / base.fat)));

    // Protein from fixed groups so far
    const fixedP =
      (cerealsG / 100) * IFCT_PER_100G.cerealsMillets.p +
      (vegGlvG / 100) * IFCT_PER_100G.vegGlv.p +
      (fruitsG / 100) * IFCT_PER_100G.fruits.p +
      (milkMl / 100) * IFCT_PER_100G.milkCurd.p +
      (nutsG / 100) * IFCT_PER_100G.nutsSeeds.p;

    const remainingP = Math.max(12, state.proteinTarget - fixedP);

    let pulsesG = base.pulses;
    let paneerSoyG = 0;
    let meatEggFishG = 0;

    if (isVeg) {
      // ICMR 1.2a uses ~85g pulses (~19.4g P); extra protein above 72g comes from extra pulses + low-fat paneer/soy (milkProducts Table 1.3: 21.6g P/100g)
      pulsesG = Math.round(clamp(70 + remainingP * 1.15, 60, 145));
      const pulseP = (pulsesG / 100) * IFCT_PER_100G.pulses.p;
      const deficitP = Math.max(0, remainingP - pulseP);
      paneerSoyG = Math.round((deficitP / IFCT_PER_100G.milkProducts.p) * 100);
    } else {
      // ICMR 1.2b uses 55g pulses + 70g chicken/meat/eggs; higher protein scales lean chicken/fish/egg whites
      pulsesG = Math.round(clamp(50 * kcalScale + Math.min(25, remainingP * 0.2), 45, 95));
      const pulseP = (pulsesG / 100) * IFCT_PER_100G.pulses.p;
      const deficitP = Math.max(8, remainingP - pulseP);
      meatEggFishG = Math.round(clamp((deficitP / IFCT_PER_100G.chickenEggFish.p) * 100, 65, 360));
    }

    // Visible cooking oil adjusted to stay within fatTarget (bounded 14g..34g, ICMR ref = 27g)
    const intrinsicFat =
      (cerealsG / 100) * IFCT_PER_100G.cerealsMillets.f +
      (pulsesG / 100) * IFCT_PER_100G.pulses.f +
      (milkMl / 100) * IFCT_PER_100G.milkCurd.f +
      (paneerSoyG / 100) * (IFCT_PER_100G.milkProducts.f * 0.55) + // low-fat paneer/soy blend
      (meatEggFishG / 100) * IFCT_PER_100G.chickenEggFish.f +
      (vegGlvG / 100) * IFCT_PER_100G.vegGlv.f +
      (fruitsG / 100) * IFCT_PER_100G.fruits.f +
      (nutsG / 100) * IFCT_PER_100G.nutsSeeds.f;

    const oilsG = Math.round(clamp(state.fatTarget - intrinsicFat, 12, 34));

    const groups = [
      { key: 'cerealsMillets', label: 'Cereals (incl. Ragi/Bajra Millets)', grams: cerealsG, unit: 'g' },
      { key: 'pulses', label: 'Pulses & Legumes (Dal / Chana)', grams: pulsesG, unit: 'g' }
    ];
    if (!isVeg) {
      groups.push({ key: 'chickenEggFish', label: 'Chicken / Fish / Farm Eggs (1.2b)', grams: meatEggFishG, unit: 'g' });
    } else if (paneerSoyG > 0) {
      groups.push({ key: 'milkProducts', label: 'Low-Fat Paneer / Soya Boost (1.3)', grams: paneerSoyG, unit: 'g', lowFatFactor: 0.55 });
    }
    groups.push(
      { key: 'milkCurd', label: 'Milk / Probiotic Curd', grams: milkMl, unit: 'ml' },
      { key: 'vegGlv', label: 'Vegetables & Green Leafy (excl. potato)', grams: vegGlvG, unit: 'g' },
      { key: 'fruits', label: 'Fresh Whole Fruits (avoid juices)', grams: fruitsG, unit: 'g' },
      { key: 'nutsSeeds', label: 'Nuts & Oilseeds (Almonds/Peanuts)', grams: nutsG, unit: 'g' },
      { key: 'fatsOils', label: 'Visible Cooking Fats & Oils', grams: oilsG, unit: 'g' }
    );

    const totals = { kcal: 0, p: 0, f: 0, c: 0, fibre: 0, ca: 0, fe: 0, zn: 0, mg: 0, folate: 0, vitC: 0, vitA: 0, vitD3: 0 };
    const rows = groups.map((g) => {
      const ref = IFCT_PER_100G[g.key];
      const mult = g.grams / 100;
      const fatFactor = g.lowFatFactor || 1;
      const p = ref.p * mult;
      const f = ref.f * mult * fatFactor;
      const c = ref.c * mult;
      const kcal = g.key === 'milkProducts' ? Math.round((p * 4 + f * 9 + c * 4)) : Math.round(ref.kcal * mult);

      totals.kcal += kcal;
      totals.p += p;
      totals.f += f;
      totals.c += c;
      totals.fibre += ref.fibre * mult;
      totals.ca += ref.ca * mult;
      totals.fe += ref.fe * mult;
      totals.zn += ref.zn * mult;
      totals.mg += ref.mg * mult;
      totals.folate += ref.folate * mult;
      totals.vitC += ref.vitC * mult;
      totals.vitA += ref.vitA * mult;
      totals.vitD3 += ref.vitD3 * mult;

      return {
        label: g.label,
        amount: `${g.grams} ${g.unit}`,
        kcal: Math.round(kcal),
        p: Math.round(p * 10) / 10,
        f: Math.round(f * 10) / 10,
        c: Math.round(c)
      };
    });

    const macroE = Math.max(1, totals.p * 4 + totals.f * 9 + totals.c * 4);
    const pPct = Math.round(((totals.p * 4) / macroE) * 100);
    const fPct = Math.round(((totals.f * 9) / macroE) * 100);
    const cPct = Math.max(0, 100 - pPct - fPct);

    // ICMR Compliance Score (penalizes fat >30% E, low veg/fruit <450g, sugar >25g)
    let compliance = 99;
    if (fPct > 31) compliance -= (fPct - 31) * 2;
    if (state.vegFruitTarget < 450) compliance -= 5;
    if (state.sugarLimit > 25) compliance -= 3;
    compliance = clamp(Math.round(compliance), 82, 99);

    return { rows, totals, pPct, fPct, cPct, compliance, pulsesG, meatEggFishG, paneerSoyG, milkMl, vegGlvG, fruitsG, nutsG, oilsG };
  }

  // AI Auto-Selector: Picks & portion-scales the best 3 Swiggy meals (Breakfast, Lunch, Dinner)
  // strictly obeying Veg/Non-Veg mode and matching the 6 ICMR slider targets
  function selectBestIcmrMeals(plateInfo) {
    const pool = ICMR_SWIGGY_CATALOG.filter((m) => m.diet === state.dietMode);
    const wantHighProtein = state.proteinTarget >= (state.dietMode === 'veg' ? 95 : 100);
    const wantLowCereal = state.cerealsTarget <= 200 || state.vegFruitTarget >= 600;

    // Score each dish against active sliders
    const scored = pool.map((m) => {
      let score = 50;
      if (wantHighProtein && m.baseP >= 40) score += 28;
      if (!wantHighProtein && m.baseP <= 42) score += 18;
      if (wantLowCereal && m.cerealIntensity === 'low') score += 22;
      if (!wantLowCereal && m.cerealIntensity === 'medium') score += 15;
      if (state.vegFruitTarget >= 550 && m.glvGrams >= 180) score += 16;
      return { meal: m, score };
    });

    // Pick top Breakfast, top Lunch, top Dinner so daily plan covers all 3 meals cleanly
    const pickSlot = (slotName, excludeIds) => {
      const candidates = scored
        .filter((s) => s.meal.slot === slotName && !excludeIds.includes(s.meal.id))
        .sort((a, b) => b.score - a.score);
      if (candidates.length) return candidates[0].meal;
      return scored.filter((s) => !excludeIds.includes(s.meal.id)).sort((a, b) => b.score - a.score)[0].meal;
    };

    const breakfast = pickSlot('breakfast', []);
    const lunch = pickSlot('lunch', [breakfast.id]);
    const dinner = pickSlot('dinner', [breakfast.id, lunch.id]);
    const chosen = [lunch, breakfast, dinner];

    const sumBaseP = chosen.reduce((acc, m) => acc + m.baseP, 0) || 1;
    const sumBaseK = chosen.reduce((acc, m) => acc + m.baseKcal, 0) || 1;
    const pScale = clamp(state.proteinTarget / sumBaseP, 0.78, 1.55);
    const kScale = clamp(state.energyTarget / sumBaseK, 0.80, 1.38);

    return chosen.map((m) => {
      const scaledP = Math.round(m.baseP * pScale);
      const scaledKcal = Math.round(m.baseKcal * (0.55 * kScale + 0.45 * pScale));
      const scaledFat = Math.round(clamp(m.baseFat * (state.fatTarget / 66), 8, 32));
      const scaledFiber = Math.round((m.baseFiber * (state.vegFruitTarget / 500)) * 10) / 10;
      const scaledPrice = Math.round(m.basePrice * (0.64 + 0.22 * pScale + 0.14 * kScale));

      return {
        id: `${m.id}-${state.proteinTarget}-${state.energyTarget}`,
        diet: m.diet,
        slotLabel: m.slot.charAt(0).toUpperCase() + m.slot.slice(1),
        name: m.name,
        restaurant: m.restaurant,
        price: scaledPrice,
        protein: scaledP,
        kcal: scaledKcal,
        fats: scaledFat,
        fiber: scaledFiber,
        icmrHighlight: m.icmrHighlight,
        image: m.image,
        why: `${m.whyBase} (Portion auto-calibrated to ${scaledP}g P & ${scaledFat}g fat for your ${state.proteinTarget}g/${state.energyTarget} Kcal ICMR setting.)`
      };
    });
  }

  // ---------------------------------------------------------------------------
  // 3. HELPERS
  // ---------------------------------------------------------------------------
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('visible'), 3000);
  }

  function switchTab(target) {
    if (state.fudaiPhase === 'camera' && target !== 'fudai') {
      stopCameraFeed();
      state.fudaiPhase = state.stagedDataUrl ? 'staged' : 'empty';
      renderFudaiPanel();
    }
    state.activeTab = target;
    document.querySelectorAll('.nav-tab').forEach((t) =>
      t.classList.toggle('active', t.dataset.tab === target)
    );
    document.querySelectorAll('.view-panel').forEach((p) =>
      p.classList.toggle('active', p.id === `panel-${target}`)
    );
  }

  function addToBag(item) {
    const found = state.bag.find((b) => b.id === item.id);
    if (found) found.qty += 1;
    else state.bag.push({ ...item, qty: 1 });
    renderBag();
    if (window.SwiggyBgMCP) {
      const isIm = String(item.tag || '').toLowerCase().includes('instamart');
      const payload = state.bag.map((b) => ({ id: b.id, name: b.name, price: b.price, qty: b.qty }));
      if (isIm) window.SwiggyBgMCP.updateInstamartCart(payload);
      else window.SwiggyBgMCP.updateFoodCart(payload);
    }
    showToast(`Added "${item.name}" (₹${item.price}) to Aarav’s Bag`);
  }

  function formatTime12h(hhmm) {
    if (!hhmm || !hhmm.includes(':')) return hhmm || '';
    const [hRaw, mRaw] = hhmm.split(':').map(Number);
    const suffix = hRaw >= 12 ? 'PM' : 'AM';
    const h12 = hRaw % 12 || 12;
    return `${h12}:${String(mRaw).padStart(2, '0')} ${suffix}`;
  }

  function getActivePlanScheduleMeta() {
    const ALL_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const MEAL_SHARES = { breakfast: 0.26, lunch: 0.39, dinner: 0.35 };
    const sel = state.selectedMeals || { breakfast: true, lunch: true, dinner: true };
    const activeKeys = ['breakfast', 'lunch', 'dinner'].filter((k) => sel[k]);
    if (!activeKeys.length) activeKeys.push('lunch');
    const skippedKeys = ['breakfast', 'lunch', 'dinner'].filter((k) => !activeKeys.includes(k));
    const slotMult = activeKeys.reduce((s, k) => s + MEAL_SHARES[k], 0);
    const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
    const activeNames = activeKeys.map(cap);
    const skippedNames = skippedKeys.map(cap);
    const slotLabel =
      activeKeys.length === 3
        ? 'Breakfast + Lunch + Dinner'
        : `${activeNames.join(' + ')}${skippedNames.length ? ` (${skippedNames.join(' & ')} Skipped)` : ''}`;

    if (state.planPreset === 'monthly') {
      return {
        presetLabel: 'Monthly Plan (All 30 Days)',
        shortTag: '30 Days / Month',
        days: ALL_DAYS,
        daysPerMonth: 30,
        activeKeys,
        skippedKeys,
        activeNames,
        skippedNames,
        slotLabel,
        slotMult,
        mealShares: MEAL_SHARES,
        aiSubPct: 20,
        aiSubReason: 'AI auto-reduces 20% for 30-day continuous subscription'
      };
    }
    if (state.planPreset === 'alternate') {
      return {
        presetLabel: 'Weekly Alternate Days Plan (Mon / Wed / Fri / Sun)',
        shortTag: '4 Days / Week (16d/mo)',
        days: ['Mon', 'Wed', 'Fri', 'Sun'],
        daysPerMonth: 16,
        activeKeys,
        skippedKeys,
        activeNames,
        skippedNames,
        slotLabel,
        slotMult,
        mealShares: MEAL_SHARES,
        aiSubPct: 16,
        aiSubReason: 'AI auto-reduces 16% for recurring alternate-day subscription'
      };
    }
    if (state.planPreset === 'friday_night') {
      return {
        presetLabel: 'Every Friday Night Plan (4 Fridays / Month)',
        shortTag: 'Every Fri (4x/mo)',
        days: ['Fri'],
        daysPerMonth: 4,
        activeKeys,
        skippedKeys,
        activeNames,
        skippedNames,
        slotLabel,
        slotMult,
        mealShares: MEAL_SHARES,
        aiSubPct: 14,
        aiSubReason: 'AI auto-reduces 14% + zero delivery for recurring Friday Night subscription'
      };
    }
    const chosen = state.customDays.length ? state.customDays : ['Mon', 'Wed', 'Fri'];
    const daysPerMonth = Math.min(30, chosen.length * 4);
    const aiSubPct = Math.min(20, 11 + chosen.length);
    return {
      presetLabel: `Custom Weekly Plan (${chosen.join(', ')})`,
      shortTag: `${chosen.length} Days/Wk (${daysPerMonth}d/mo)`,
      days: chosen,
      daysPerMonth,
      activeKeys,
      skippedKeys,
      activeNames,
      skippedNames,
      slotLabel,
      slotMult,
      mealShares: MEAL_SHARES,
      aiSubPct,
      aiSubReason: `AI auto-reduces ${aiSubPct}% based on your ${chosen.length} days/week recurring subscription`
    };
  }

  function calculateMonthlySavingsNumbers() {
    const meta = getActivePlanScheduleMeta();
    const fullDailyCost = state.currentRecommendedMeals.length
      ? Math.round(state.currentRecommendedMeals.reduce((s, m) => s + m.price, 0) * 0.68)
      : 265;
    const perMealDaily = {
      breakfast: Math.round(fullDailyCost * meta.mealShares.breakfast),
      lunch: Math.round(fullDailyCost * meta.mealShares.lunch),
      dinner: Math.round(fullDailyCost * meta.mealShares.dinner)
    };
    const fullDayMonthly = fullDailyCost * meta.daysPerMonth;
    const perDeliveryCost = meta.activeKeys.reduce((s, k) => s + perMealDaily[k], 0);
    const regularMonthly = perDeliveryCost * meta.daysPerMonth;
    const skippedMealsCut = Math.max(0, fullDayMonthly - regularMonthly);
    const subDiscount = state.useMonthlySub ? Math.round(regularMonthly * (meta.aiSubPct / 100)) : 0;
    const bulkPct = state.planPreset === 'friday_night' ? 0.08 : 0.11;
    const bulkDiscount = state.useBulkOrder ? Math.round(regularMonthly * bulkPct) : 0;
    const totalSaved = subDiscount + bulkDiscount;
    const netMonthly = Math.max(0, regularMonthly - totalSaved);
    const netWeekly = Math.round(netMonthly / 4);
    return {
      meta,
      fullDailyCost,
      perMealDaily,
      fullDayMonthly,
      skippedMealsCut,
      dailySingleCost: perDeliveryCost,
      regularMonthly,
      subDiscount,
      bulkDiscount,
      bulkPct: Math.round(bulkPct * 100),
      totalSaved,
      netMonthly,
      netWeekly
    };
  }

  function syncTopKPIs() {
    const { totalSaved } = calculateMonthlySavingsNumbers();
    const modeLabel = state.dietMode === 'veg' ? 'Pure Veg' : 'Non-Veg';

    const dietBadgeEl = document.getElementById('current-diet-mode-badge');
    if (dietBadgeEl) {
      dietBadgeEl.textContent = `${modeLabel} • ${state.proteinTarget}g Protein • ${state.energyTarget.toLocaleString('en-IN')} Kcal`;
    }
    document.getElementById('kpi-protein-val').textContent = `${state.proteinTarget} g / day`;
    document.getElementById('kpi-savings-val').textContent = `₹${totalSaved.toLocaleString('en-IN')}`;

    const todayPtsEl = document.getElementById('kpi-today-pts-val');
    if (state.pointsCreditedToday) {
      todayPtsEl.textContent = '+50 Pts Added ✓';
      todayPtsEl.style.color = 'var(--swiggy-green)';
    } else {
      todayPtsEl.textContent = '0 / +50 Pts';
      todayPtsEl.style.color = 'var(--text-primary)';
    }

    const headerStreak = document.getElementById('header-streak-pill');
    headerStreak.innerHTML = `
      <span>${state.continuousStreakDays >= 30 ? '🎉 30/30 Unlocked!' : `🔥 ${state.continuousStreakDays}/30 Days`}</span>
      <span>•</span>
      <span>${state.totalPoints.toLocaleString('en-IN')} Pts</span>
    `;

    const tabRewardsSub = document.getElementById('tab-rewards-sub');
    if (state.continuousStreakDays >= 30) {
      tabRewardsSub.textContent = '🎉 30/30 Unlocked • Claim Offers';
    } else {
      tabRewardsSub.textContent = `🔒 ${state.continuousStreakDays}/30 Days (1 upload left)`;
    }
  }

  // ---------------------------------------------------------------------------
  // 4. PANEL 1: VEG/NON-VEG SELECTOR, SLIDERS & AI MEALS
  // ---------------------------------------------------------------------------
  function renderPlanView() {
    const isVeg = state.dietMode === 'veg';
    const base = ICMR_BASELINES[state.dietMode];

    // 1. Sync Veg / Non-Veg toggle buttons
    const vegBtn = document.getElementById('diet-btn-veg');
    const nvBtn = document.getElementById('diet-btn-nonveg');
    vegBtn.className = `diet-toggle-btn ${isVeg ? 'active-veg' : ''}`;
    nvBtn.className = `diet-toggle-btn ${!isVeg ? 'active-nonveg' : ''}`;
    const refBadge = document.getElementById('icmr-table-ref-badge');
    if (refBadge) refBadge.textContent = isVeg ? 'Pure Veg' : 'Non-Veg';

    // 2. Sync all 6 slider DOM positions & live percentage labels
    document.getElementById('slider-icmr-kcal').value = state.energyTarget;
    document.getElementById('protein-goal-slider').value = state.proteinTarget;
    document.getElementById('slider-icmr-cereals').value = state.cerealsTarget;
    document.getElementById('slider-icmr-fat').value = state.fatTarget;
    document.getElementById('slider-icmr-vegfruit').value = state.vegFruitTarget;
    document.getElementById('slider-icmr-sugar').value = state.sugarLimit;

    const pEnergyPct = (((state.proteinTarget * 4) / state.energyTarget) * 100).toFixed(1);
    const fEnergyPct = (((state.fatTarget * 9) / state.energyTarget) * 100).toFixed(1);
    const cEnergyPct = Math.round(((state.cerealsTarget * 3.38) / state.energyTarget) * 100);

    document.getElementById('val-icmr-kcal').textContent = `${state.energyTarget.toLocaleString('en-IN')} Kcal`;
    document.getElementById('val-icmr-protein').textContent = `${state.proteinTarget} g (${pEnergyPct}% E)`;
    document.getElementById('val-icmr-cereals').textContent = `${state.cerealsTarget} g (${cEnergyPct}% E)`;
    document.getElementById('val-icmr-fat').textContent = `${state.fatTarget} g (${fEnergyPct}% E)`;
    document.getElementById('ref-icmr-protein').textContent = `Target: ${base.protein}g`;
    document.getElementById('ref-icmr-cereals').textContent = `Target: ${base.cereals}g`;
    document.getElementById('ref-icmr-fat').textContent = `Max: ${base.fat}g`;
    document.getElementById('val-icmr-sugar').textContent =
      state.sugarLimit === 0 ? '0 g (Zero Sugar)' : `≤ ${state.sugarLimit} g / day`;

    // 3. Compute ICMR My Plate Food-Group Breakdown & IFCT Micronutrients Silently in Background
    const plate = computeIcmrPlateAndNutrients();
    state.lastBackgroundIcmrPlate = plate;
    document.getElementById('val-icmr-vegfruit').textContent =
      `${state.vegFruitTarget} g (~${Math.round(plate.totals.fibre)}g Fibre)`;

    document.getElementById('slider-protein-readout').textContent =
      `${state.proteinTarget}g Protein • ${state.energyTarget.toLocaleString('en-IN')} Kcal (${isVeg ? 'Veg' : 'Non-Veg'})`;
    document.getElementById('slider-tier-pill').textContent = `${plate.compliance}% Balanced`;

    const infoPop = document.getElementById('balance-info-popover');
    if (infoPop) {
      const pNum = Number(pEnergyPct);
      const fNum = Number(fEnergyPct);
      const checks = [
        {
          label: 'Protein Energy Share',
          detail: `${state.proteinTarget}g (${pEnergyPct}% of Kcal • target 14–22%)`,
          ok: pNum >= 13.5 && pNum <= 26
        },
        {
          label: 'Total Fat Cap',
          detail: `${state.fatTarget}g (${fEnergyPct}% of Kcal • limit ≤30%)`,
          ok: fNum <= 30.5
        },
        {
          label: 'Cereals & Millets',
          detail: `${state.cerealsTarget}g (${cEnergyPct}% of Kcal • balanced carbs)`,
          ok: cEnergyPct >= 30 && cEnergyPct <= 50
        },
        {
          label: 'Vegetables, GLV & Whole Fruits',
          detail: `${state.vegFruitTarget}g/day (~${Math.round(plate.totals.fibre)}g fibre • target ≥450g)`,
          ok: state.vegFruitTarget >= 450
        },
        {
          label: 'Added Sugar Limit',
          detail: state.sugarLimit === 0 ? '0g/day (Zero sugar)' : `≤${state.sugarLimit}g/day (ICMR limit ≤25g)`,
          ok: state.sugarLimit <= 25
        }
      ];
      infoPop.innerHTML = `
        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px;">
          <strong style="font-size: 13.5px;">How is this ${plate.compliance}% Balanced?</strong>
          <button type="button" id="close-balance-info-btn" style="font-size: 14px; font-weight: 800; color: var(--text-muted); padding: 2px 6px;">✕</button>
        </div>
        ${checks
          .map(
            (c) => `
          <div class="balance-check-row">
            <div>
              <strong style="display: block; font-size: 12px;">${c.label}</strong>
              <span style="color: var(--text-secondary); font-size: 11.5px;">${c.detail}</span>
            </div>
            <span style="font-weight: 800; color: ${c.ok ? 'var(--swiggy-green-dark)' : 'var(--amber-warn)'}; flex-shrink: 0;">
              ${c.ok ? '✓ Ideal' : '⚠ Adjust'}
            </span>
          </div>
        `
          )
          .join('')}
        <div style="margin-top: 8px; padding-top: 8px; border-top: 1px dashed var(--border-strong); font-size: 11px; color: var(--text-muted); line-height: 1.4;">
          Calculated automatically in the background from ICMR-NIN 'My Plate for the Day' &amp; IFCT nutrition guidelines as you move any slider.
        </div>
      `;
      const closeBtn = document.getElementById('close-balance-info-btn');
      if (closeBtn) {
        closeBtn.onclick = () => {
          infoPop.classList.remove('open');
          const ib = document.getElementById('balance-info-btn');
          if (ib) ib.setAttribute('aria-expanded', 'false');
        };
      }
    }

    // 4. AI Auto-Select & Scale Top 3 Swiggy Meals
    const recommended = selectBestIcmrMeals(plate);
    state.currentRecommendedMeals = recommended;

    document.getElementById('recommended-section-heading').textContent = isVeg
      ? 'Recommended Pure Veg Meals'
      : 'Recommended Non-Veg Meals';
    document.getElementById('inline-diet-mode-label').textContent = isVeg ? 'Pure Veg' : 'Non-Veg';
    document.getElementById('inline-protein-label').textContent =
      `${state.proteinTarget}g P • ${state.energyTarget.toLocaleString('en-IN')} Kcal • ≤${state.fatTarget}g Fat`;
    document.getElementById('recommended-icmr-badge').textContent =
      `✓ ${plate.vegGlvG}g GLV/Veg (No Potato) • ${plate.fruitsG}g Whole Fruit • ≤${state.sugarLimit}g Sugar`;
    document.getElementById('monthly-total-protein-pill').textContent =
      `${(state.proteinTarget * 30).toLocaleString('en-IN')} g protein / month`;

    document.getElementById('recommended-meals-grid').innerHTML = recommended
      .map(
        (m) => `
        <article class="meal-card">
          <div>
            <div style="position: relative;">
              <img src="${m.image}" alt="${m.name}" class="meal-img" />
              <span style="position: absolute; top: 8px; left: 8px; background: rgba(255,255,255,0.95); padding: 3px 9px; border-radius: 999px; font-size: 11px; font-weight: 800; display: inline-flex; align-items: center; gap: 6px; box-shadow: 0 2px 8px rgba(0,0,0,0.12);">
                <span class="fssai-mark ${m.diet === 'veg' ? 'veg' : 'nonveg'}" style="width: 14px; height: 14px;"></span>
                <span>${m.diet === 'veg' ? 'PURE VEG' : 'NON-VEG'} • ${m.slotLabel}</span>
              </span>
            </div>
            <div style="font-size: 11px; font-weight: 800; color: var(--swiggy-orange-hover); margin-top: 10px;">
              ${m.restaurant}
            </div>
            <h4 style="font-size: 14.5px; font-weight: 800; margin: 3px 0 7px; line-height: 1.3;">
              ${m.name}
            </h4>
            <div class="macro-row" style="margin-bottom: 7px;">
              <span class="macro-tag protein">${m.protein} g protein</span>
              <span class="macro-tag">${m.kcal} kcal</span>
              <span class="macro-tag">${m.fats} g fat</span>
              <span class="macro-tag">${m.fiber} g fibre</span>
            </div>
            <div style="font-size: 11px; font-weight: 700; color: var(--swiggy-green-dark); background: var(--swiggy-green-soft); padding: 4px 8px; border-radius: 7px; margin-bottom: 7px;">
              ICMR Match: ${m.icmrHighlight}
            </div>
            <p style="font-size: 12px; color: var(--text-secondary); line-height: 1.45;">
              ${m.why}
            </p>
          </div>
          <div style="display: flex; align-items: center; justify-content: space-between; padding-top: 10px; border-top: 1px solid var(--border-subtle);">
            <strong style="font-size: 16px; font-weight: 800;">₹${m.price}</strong>
            <button type="button" class="btn-outline" data-add-rec="${m.id}">
              + Add ICMR Meal
            </button>
          </div>
        </article>
      `
      )
      .join('');

    // 5. Dynamic Schedule aligned with active Plan Preset, Selected Meals (B/L/D) & Daily Delivery Times
    const savingsData = calculateMonthlySavingsNumbers();
    const {
      meta,
      perMealDaily,
      fullDayMonthly,
      skippedMealsCut,
      regularMonthly,
      subDiscount,
      bulkDiscount,
      bulkPct,
      totalSaved,
      netMonthly,
      netWeekly
    } = savingsData;

    const bMeal = recommended.find((x) => x.slotLabel === 'Breakfast') || recommended[1];
    const lMeal = recommended.find((x) => x.slotLabel === 'Lunch') || recommended[0];
    const dMeal = recommended.find((x) => x.slotLabel === 'Dinner') || recommended[2];

    const planHeadEl = document.getElementById('plan-schedule-heading');
    if (planHeadEl) planHeadEl.textContent = `AI ${meta.presetLabel}`;
    const planDescEl = document.getElementById('plan-schedule-desc');
    if (planDescEl) {
      planDescEl.textContent = `Active cadence: ${meta.days.join(', ')} • ${meta.slotLabel} — delivered at your chosen daily times:`;
    }
    document.getElementById('monthly-total-protein-pill').textContent =
      `${Math.round(state.proteinTarget * meta.slotMult * meta.daysPerMonth).toLocaleString('en-IN')} g protein / mo`;
    const aiAutoPill = document.getElementById('ai-auto-off-pill');
    if (aiAutoPill) aiAutoPill.textContent = `AI Auto-Reduces ${meta.aiSubPct}% OFF`;

    const mealLookup = {
      breakfast: { label: 'Breakfast', meal: bMeal },
      lunch: { label: 'Lunch', meal: lMeal },
      dinner: { label: 'Dinner', meal: dMeal }
    };

    const dynamicSchedule = meta.activeKeys.map((k) => {
      const mObj = mealLookup[k];
      return {
        slot: `${mObj.label} • ${formatTime12h(state.mealTimes[k])}`,
        plan: mObj.meal.name,
        macro: `${mObj.meal.protein}g P • ₹${perMealDaily[k]}/day`
      };
    });

    if (meta.skippedNames.length) {
      dynamicSchedule.push({
        slot: `Skipped (${meta.skippedNames.join(', ')})`,
        plan: `Excluded from your plan — price automatically cut by ₹${skippedMealsCut.toLocaleString('en-IN')}/month`,
        macro: `−₹${skippedMealsCut.toLocaleString('en-IN')} cut`
      });
    }

    document.getElementById('monthly-schedule-container').innerHTML = dynamicSchedule
      .map(
        (row) => `
        <div class="week-schedule-row">
          <strong style="color: var(--swiggy-orange-hover); font-size: 12px; text-transform: uppercase;">
            ${row.slot}
          </strong>
          <span style="font-weight: 600; color: var(--text-primary);">${row.plan}</span>
          <span class="macro-tag protein">${row.macro}</span>
        </div>
      `
      )
      .join('');

    document.getElementById('partner-restaurants-container').innerHTML = PARTNER_RESTAURANTS.map(
      (r) => `
        <div class="restaurant-partner-row">
          <div>
            <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
              <strong style="font-size: 14px;">${r.name}</strong>
              <span class="pill-green" style="font-size: 10.5px;">${r.badge}</span>
            </div>
            <div style="font-size: 12px; color: var(--text-muted); margin: 2px 0;">${r.meta}</div>
            <div style="font-size: 12.5px; color: var(--text-secondary);">${isVeg ? r.roleVeg : r.roleNonVeg}</div>
          </div>
        </div>
      `
    ).join('');

    // 6. Customisable Plan Builder (Presets + Days + Breakfast/Lunch/Dinner Toggles & Daily Delivery Times)
    const presets = [
      { id: 'monthly', label: 'Monthly (All 30d)', sub: '20% AI Off' },
      { id: 'alternate', label: 'Weekly Alternate Days', sub: 'Mon/Wed/Fri/Sun • 16% Off' },
      { id: 'friday_night', label: 'Every Friday Night', sub: 'Fri Dinner • 14% Off' },
      { id: 'custom', label: 'Customise Days', sub: 'Pick Any Days' }
    ];

    const ALL_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const showDayPicker = state.planPreset === 'custom' || state.planPreset === 'alternate';

    const mealControls = [
      { key: 'breakfast', label: 'Breakfast', icon: '🌅' },
      { key: 'lunch', label: 'Lunch', icon: '☀️' },
      { key: 'dinner', label: 'Dinner', icon: '🌙' }
    ];

    const builderEl = document.getElementById('custom-plan-builder');
    if (builderEl) {
      builderEl.innerHTML = `
        <div class="plan-preset-grid">
          ${presets
            .map(
              (p) => `
              <button type="button" class="plan-preset-btn ${state.planPreset === p.id ? 'active' : ''}" data-plan-preset="${p.id}">
                <strong>${p.label}</strong>
                <span>${p.sub}</span>
              </button>
            `
            )
            .join('')}
        </div>
        ${
          showDayPicker
            ? `
          <div class="custom-days-strip">
            <span style="font-size: 11.5px; font-weight: 700; color: var(--text-muted); margin-right: 4px;">Days:</span>
            ${ALL_DAYS.map((d) => {
              const active = meta.days.includes(d);
              return `<button type="button" class="day-chip-btn ${active ? 'active' : ''}" data-custom-day="${d}">${d}</button>`;
            }).join('')}
          </div>
        `
            : ''
        }
        <div class="meal-time-box">
          <div style="font-size: 11.5px; font-weight: 800; color: var(--text-secondary); margin-bottom: 6px;">
            Customise Meals &amp; Daily Delivery Time (Uncheck any meal to skip &amp; cut its price):
          </div>
          <div class="meal-time-grid">
            ${mealControls
              .map((mc) => {
                const on = Boolean(state.selectedMeals[mc.key]);
                const cost = perMealDaily[mc.key];
                return `
                  <div class="meal-time-row ${on ? 'active' : 'skipped'}">
                    <button type="button" class="meal-toggle-chip ${on ? 'active' : ''}" data-meal-toggle="${mc.key}">
                      <span>${on ? '✓' : '✕'} ${mc.icon} ${mc.label}</span>
                    </button>
                    <div class="meal-time-right">
                      <input
                        type="time"
                        class="meal-time-input"
                        data-meal-time="${mc.key}"
                        value="${state.mealTimes[mc.key]}"
                        aria-label="${mc.label} daily delivery time"
                        ${on ? '' : 'disabled'}
                      />
                      <span class="meal-cost-pill ${on ? '' : 'cut'}">
                        ${on ? `₹${cost}/day` : `Skipped (−₹${cost}/d)`}
                      </span>
                    </div>
                  </div>
                `;
              })
              .join('')}
          </div>
        </div>
      `;

      builderEl.querySelectorAll('[data-plan-preset]').forEach((b) => {
        b.onclick = () => {
          state.planPreset = b.dataset.planPreset;
          if (state.planPreset === 'monthly') {
            state.selectedMeals = { breakfast: true, lunch: true, dinner: true };
          } else if (state.planPreset === 'alternate') {
            state.customDays = ['Mon', 'Wed', 'Fri', 'Sun'];
          } else if (state.planPreset === 'friday_night') {
            state.customDays = ['Fri'];
            state.selectedMeals = { breakfast: false, lunch: false, dinner: true };
          }
          renderPlanView();
        };
      });

      builderEl.querySelectorAll('[data-custom-day]').forEach((b) => {
        b.onclick = () => {
          const day = b.dataset.customDay;
          state.planPreset = 'custom';
          if (state.customDays.includes(day)) {
            if (state.customDays.length > 1) {
              state.customDays = state.customDays.filter((x) => x !== day);
            }
          } else {
            state.customDays = [...state.customDays, day];
          }
          renderPlanView();
        };
      });

      builderEl.querySelectorAll('[data-meal-toggle]').forEach((b) => {
        b.onclick = () => {
          const key = b.dataset.mealToggle;
          const activeCount = Object.values(state.selectedMeals).filter(Boolean).length;
          if (state.selectedMeals[key] && activeCount <= 1) {
            showToast('Keep at least 1 meal active in your plan!');
            return;
          }
          state.selectedMeals[key] = !state.selectedMeals[key];
          renderPlanView();
        };
      });

      builderEl.querySelectorAll('[data-meal-time]').forEach((inp) => {
        inp.onchange = () => {
          const key = inp.dataset.mealTime;
          if (inp.value) {
            state.mealTimes[key] = inp.value;
            renderPlanView();
          }
        };
      });
    }

    document.getElementById('subscription-options-container').innerHTML = `
      <div class="toggle-option-card ${state.useMonthlySub ? 'selected' : ''}" id="toggle-sub-card">
        <div>
          <div style="font-weight: 800; font-size: 14px;">
            AI Automatic Subscription Deduction (${meta.aiSubPct}% OFF Auto-Applied)
          </div>
          <p style="font-size: 12px; color: var(--text-secondary); margin-top: 2px;">
            ${meta.aiSubReason} across BowlCo, FitTiffin &amp; Tandoor &amp; Greens.
          </p>
        </div>
        <div style="text-align: right; flex-shrink: 0;">
          <strong style="color: var(--swiggy-green-dark); font-size: 14px; display: block;">
            − ₹${Math.round(regularMonthly * (meta.aiSubPct / 100)).toLocaleString('en-IN')}
          </strong>
          <span style="font-size: 11px; font-weight: 700; color: var(--text-muted);">
            ${state.useMonthlySub ? 'Auto-Applied ✓' : 'Tap to apply'}
          </span>
        </div>
      </div>

      <div class="toggle-option-card ${state.useBulkOrder ? 'selected' : ''}" id="toggle-bulk-card">
        <div>
          <div style="font-weight: 800; font-size: 14px;">
            ${
              state.planPreset === 'friday_night'
                ? `Recurring Friday Night Pack &amp; Zero-Surge Perk (Extra ${bulkPct}% Off)`
                : `Order in Bulk: Weekly Milk, Nuts, Fruit ${isVeg ? '&amp; Sprouts' : '&amp; 30-Egg'} Crates (Extra ${bulkPct}% Off)`
            }
          </div>
          <p style="font-size: 12px; color: var(--text-secondary); margin-top: 2px;">
            ${
              state.planPreset === 'friday_night'
                ? 'Locks 4 Friday Night protein-balanced dinners in advance with free delivery.'
                : `Delivers ${plate.milkMl}ml/day milk &amp; curd, ${plate.nutsG}g/day almonds/seeds &amp; ${plate.fruitsG}g/day fresh whole fruits in weekly drops.`
            }
          </p>
        </div>
        <div style="text-align: right; flex-shrink: 0;">
          <strong style="color: var(--swiggy-green-dark); font-size: 14px; display: block;">
            − ₹${Math.round(regularMonthly * (bulkPct / 100)).toLocaleString('en-IN')}
          </strong>
          <span style="font-size: 11px; font-weight: 700; color: var(--text-muted);">
            ${state.useBulkOrder ? 'Included ✓' : 'Tap to add'}
          </span>
        </div>
      </div>
    `;

    document.getElementById('monthly-savings-summary').innerHTML = `
      ${
        skippedMealsCut > 0
          ? `
        <div style="display: flex; justify-content: space-between; font-size: 12.5px; color: rgba(255,255,255,0.68); margin-bottom: 4px;">
          <span>Full-Day Cost (B + L + D • ${meta.shortTag})</span>
          <span style="text-decoration: line-through;">₹${fullDayMonthly.toLocaleString('en-IN')}</span>
        </div>
        <div style="display: flex; justify-content: space-between; font-size: 13px; color: #fde68a; font-weight: 700; margin-bottom: 6px;">
          <span>Skipped Meal Price Cut (${meta.skippedNames.join(' & ')} skipped)</span>
          <span>− ₹${skippedMealsCut.toLocaleString('en-IN')}</span>
        </div>
      `
          : ''
      }
      <div style="display: flex; justify-content: space-between; font-size: 13px; color: rgba(255,255,255,0.8); margin-bottom: 6px;">
        <span>Selected Meals Cost (${meta.activeNames.join(' + ')} • ${meta.shortTag})</span>
        <span style="text-decoration: line-through;">₹${regularMonthly.toLocaleString('en-IN')}</span>
      </div>
      <div style="display: flex; justify-content: space-between; font-size: 13px; color: #6ee7b7; margin-bottom: 4px;">
        <span>AI Auto-Reduced Subscription (${meta.aiSubPct}% Off)</span>
        <span>− ₹${subDiscount.toLocaleString('en-IN')}</span>
      </div>
      <div style="display: flex; justify-content: space-between; font-size: 13px; color: #6ee7b7; margin-bottom: 12px;">
        <span>${state.planPreset === 'friday_night' ? 'Recurring Friday Night Perk' : 'Bulk Weekly Crate Savings'} (${bulkPct}% Off)</span>
        <span>− ₹${bulkDiscount.toLocaleString('en-IN')}</span>
      </div>
      <div style="border-top: 1px solid rgba(255,255,255,0.18); padding-top: 12px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;">
        <div>
          <div style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.05em; color: #fde68a; font-weight: 800;">
            Total Cut &amp; Savings: ₹${(skippedMealsCut + totalSaved).toLocaleString('en-IN')} / Month
          </div>
          <div style="font-size: 21px; font-weight: 800;">
            ₹${netMonthly.toLocaleString('en-IN')} <span style="font-size: 12.5px; font-weight: 500; color: rgba(255,255,255,0.75);">/ mo (₹${netWeekly.toLocaleString('en-IN')}/wk)</span>
          </div>
        </div>
        <button type="button" class="btn-orange" id="subscribe-monthly-btn">
          Activate ${meta.activeNames.join(' + ')} Plan
        </button>
      </div>
    `;

    document.getElementById('toggle-sub-card').onclick = () => {
      state.useMonthlySub = !state.useMonthlySub;
      renderPlanView();
    };
    document.getElementById('toggle-bulk-card').onclick = () => {
      state.useBulkOrder = !state.useBulkOrder;
      renderPlanView();
    };
    document.getElementById('subscribe-monthly-btn').onclick = () => {
      const timeSummary = meta.activeKeys.map((k) => `${k[0].toUpperCase()}@${formatTime12h(state.mealTimes[k])}`).join(', ');
      addToBag({
        id: `sub-${state.planPreset}-${state.dietMode}-${meta.days.join('')}-${meta.activeKeys.join('')}`,
        name: `${meta.presetLabel} (${meta.activeNames.join(' + ')} • ${timeSummary})`,
        price: netMonthly,
        tag: `Saved ₹${skippedMealsCut + totalSaved}`
      });
    };

    syncTopKPIs();
  }

  // ---------------------------------------------------------------------------
  // 5. PANEL 2: SHARE ORDER WITH FRIENDS -> 60% OFF ON DELIVERY CHARGE
  // ---------------------------------------------------------------------------
  function renderShareView() {
    const aaravMeal =
      SHAREABLE_AARAV_MEALS.find((m) => m.id === state.selectedAaravShareMealId) ||
      SHAREABLE_AARAV_MEALS[0];

    document.getElementById('share-meal-selector').innerHTML = SHAREABLE_AARAV_MEALS.map(
      (m) => `
        <div
          class="toggle-option-card ${m.id === aaravMeal.id ? 'selected' : ''}"
          data-share-meal="${m.id}"
          style="margin-bottom: 0; padding: 11px 14px;"
        >
          <span style="font-size: 13px; font-weight: 700;">${m.name}</span>
          <strong style="font-size: 13.5px;">₹${m.price}</strong>
        </div>
      `
    ).join('');

    document.getElementById('friends-selector-bar').innerHTML = HOSTEL_FRIENDS.map((f) => {
      const invited = state.invitedFriendIds.includes(f.id);
      return `
        <button
          type="button"
          class="friend-chip ${invited ? 'invited' : ''}"
          data-friend-toggle="${f.id}"
        >
          <span>${invited ? '✓' : '+'} ${f.name}</span>
        </button>
      `;
    }).join('');

    const activeFriends = HOSTEL_FRIENDS.filter((f) => state.invitedFriendIds.includes(f.id));
    const peopleCount = 1 + activeFriends.length;
    const isShared = peopleCount >= 2;

    document.getElementById('shared-participants-list').innerHTML = [
      `
      <div class="restaurant-partner-row" style="margin-bottom: 0; background: var(--bg-subtle);">
        <div>
          <strong style="font-size: 13px;">Aarav Sharma (You)</strong>
          <div style="font-size: 12px; color: var(--text-secondary);">${aaravMeal.name}</div>
        </div>
        <strong style="font-size: 13.5px;">₹${aaravMeal.price}</strong>
      </div>
      `,
      ...activeFriends.map(
        (f) => `
        <div class="restaurant-partner-row" style="margin-bottom: 0;">
          <div>
            <strong style="font-size: 13px;">${f.name}</strong>
            <div style="font-size: 12px; color: var(--text-secondary);">${f.dish}</div>
          </div>
          <strong style="font-size: 13.5px;">₹${f.price}</strong>
        </div>
      `
      )
    ].join('');

    const mealsSubtotal = aaravMeal.price + activeFriends.reduce((sum, f) => sum + f.price, 0);
    const origDeliveryTotal = state.standardDeliveryPerOrder * peopleCount;
    const deliveryDiscount60 = isShared ? Math.round(origDeliveryTotal * 0.60) : 0;
    const netDeliveryTotal = origDeliveryTotal - deliveryDiscount60;
    const grandTotal = mealsSubtotal + netDeliveryTotal;

    const perPersonOrigDelivery = state.standardDeliveryPerOrder;
    const perPersonNetDelivery = isShared
      ? Math.round(perPersonOrigDelivery * 0.40)
      : perPersonOrigDelivery;
    const aaravPayable = aaravMeal.price + perPersonNetDelivery;

    document.getElementById('share-active-pill').textContent = isShared
      ? `${peopleCount} People Sharing • 60% OFF Delivery`
      : 'Solo Order (Invite 1+ Friend for 60% Off Delivery)';

    document.getElementById('shared-bill-receipt-box').innerHTML = `
      <div class="bill-receipt">
        <div class="bill-line">
          <span>Meals Subtotal (${peopleCount} ${peopleCount === 1 ? 'person' : 'people'})</span>
          <strong>₹${mealsSubtotal}</strong>
        </div>

        <div class="bill-line">
          <span>
            Delivery Charge
            ${isShared ? `<span class="pill-green" style="margin-left: 6px;">60% OFF on Delivery Charge</span>` : ''}
          </span>
          <span>
            ${
              isShared
                ? `<span style="text-decoration: line-through; color: var(--text-muted); margin-right: 6px;">₹${origDeliveryTotal}</span><strong>₹${netDeliveryTotal}</strong>`
                : `<strong>₹${origDeliveryTotal}</strong>`
            }
          </span>
        </div>

        ${
          isShared
            ? `
            <div class="bill-line" style="color: var(--swiggy-green-dark); font-weight: 700;">
              <span>Friend-Share Delivery Discount (60% OFF)</span>
              <span>− ₹${deliveryDiscount60}</span>
            </div>
          `
            : `
            <div style="margin: 8px 0; padding: 9px 12px; border-radius: 9px; background: var(--amber-soft); color: var(--amber-warn); font-size: 12px; font-weight: 700;">
              Tap at least 1 friend on the left to unlock 60% OFF on Delivery Charge!
            </div>
          `
        }

        <div class="bill-line total">
          <span>Total Combined Order (${peopleCount} ${peopleCount === 1 ? 'person' : 'people'})</span>
          <span>₹${grandTotal}</span>
        </div>
      </div>

      <div style="margin-top: 14px; padding: 14px; border-radius: 14px; background: var(--swiggy-orange-soft); display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;">
        <div>
          <span style="font-size: 11.5px; font-weight: 800; color: var(--swiggy-orange-hover); text-transform: uppercase;">
            Aarav’s Personal Share
          </span>
          <div style="font-size: 17px; font-weight: 800;">
            ₹${aaravPayable}
            <span style="font-size: 12px; font-weight: 600; color: var(--text-secondary);">
              (₹${aaravMeal.price} meal + ${
      isShared
        ? `<span style="text-decoration: line-through;">₹${perPersonOrigDelivery}</span> ₹${perPersonNetDelivery} delivery`
        : `₹${perPersonOrigDelivery} delivery`
    })
            </span>
          </div>
        </div>
        <button type="button" class="btn-orange" id="place-shared-order-btn">
          ${isShared ? 'Add Shared Order (60% Off Delivery)' : 'Add Solo Order'}
        </button>
      </div>
    `;

    document.getElementById('place-shared-order-btn').onclick = () => {
      addToBag({
        id: `shared-${aaravMeal.id}-${peopleCount}`,
        name: isShared
          ? `${aaravMeal.name} (Shared w/ ${activeFriends.length} friend${activeFriends.length > 1 ? 's' : ''} • 60% Off Delivery)`
          : `${aaravMeal.name} (Solo Delivery)`,
        price: aaravPayable,
        tag: isShared ? '60% OFF Delivery Charge Applied' : 'Standard Delivery'
      });
    };
  }

  // ---------------------------------------------------------------------------
  // 6. PANEL 3: CLICK OR UPLOAD PHOTO -> FUDAI PROTEIN ANALYZER -> THEN +50 PTS
  // ---------------------------------------------------------------------------
  function stopCameraFeed() {
    if (state.cameraStream) {
      state.cameraStream.getTracks().forEach((track) => track.stop());
      state.cameraStream = null;
    }
    if (state.simCameraAnimId) {
      cancelAnimationFrame(state.simCameraAnimId);
      state.simCameraAnimId = null;
    }
  }

  const SIM_SCENE_MAP = {
    thali: { id: 'preload-thali', label: 'Simulated Camera (Mess Thali)' },
    egg: { id: 'preload-egg', label: 'Simulated Camera (Eggs & Milk)' },
    sprouts: { id: 'preload-sprouts', label: 'Simulated Camera (Sprouts Chaat)' },
    paneer: { id: 'preload-paneer', label: 'Simulated Camera (Paneer Bowl)' }
  };

  function syncSimSceneChips() {
    document.querySelectorAll('[data-sim-scene]').forEach((btn) => {
      const active = btn.dataset.simScene === state.simCameraSceneKey;
      btn.style.borderColor = active ? 'var(--swiggy-orange)' : '';
      btn.style.background = active ? 'var(--swiggy-orange-soft)' : '';
    });
  }

  async function startLiveCamera() {
    stopCameraFeed();
    state.fudaiPhase = 'camera';
    renderFudaiPanel();

    const videoEl = document.getElementById('camera-video-el');
    const simCanvas = document.getElementById('camera-sim-canvas');
    const badgeEl = document.getElementById('camera-mode-badge');
    const sceneBar = document.getElementById('sim-camera-scene-bar');

    // Attempt real hardware WebRTC camera first
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'environment' },
          audio: false
        });
        state.cameraStream = stream;
        videoEl.srcObject = stream;
        videoEl.style.display = 'block';
        simCanvas.style.display = 'none';
        if (sceneBar) sceneBar.style.display = 'none';
        badgeEl.textContent = '● LIVE CAMERA — Point at Your Meal & Click Shutter';
        return;
      } catch (_err) {
        // Fall through seamlessly to live interactive viewfinder canvas feed
      }
    }

    // Fallback interactive viewfinder when no hardware camera is attached
    videoEl.style.display = 'none';
    simCanvas.style.display = 'block';
    if (sceneBar) {
      sceneBar.style.display = 'flex';
      syncSimSceneChips();
    }
    badgeEl.textContent = '● SIMULATED VIEWFINDER (No Webcam) — Pick Table Meal Below & Click Shutter';

    const ctx = simCanvas.getContext('2d');
    let tick = 0;

    function drawFrame() {
      tick += 1;
      const w = simCanvas.width;
      const h = simCanvas.height;
      ctx.fillStyle = '#14161b';
      ctx.fillRect(0, 0, w, h);

      const scene = SIM_SCENE_MAP[state.simCameraSceneKey] || SIM_SCENE_MAP.thali;
      const preloadImg = document.getElementById(scene.id);
      const dx = Math.sin(tick * 0.04) * 5;
      const dy = Math.cos(tick * 0.03) * 4;
      if (preloadImg && preloadImg.complete && preloadImg.naturalWidth > 0) {
        ctx.drawImage(preloadImg, -14 + dx, -14 + dy, w + 28, h + 28);
      }

      // Camera focus corner brackets
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.88)';
      ctx.lineWidth = 3;
      const m = 44;
      const len = 26;
      ctx.beginPath();
      ctx.moveTo(m, m + len);
      ctx.lineTo(m, m);
      ctx.lineTo(m + len, m);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(w - m - len, m);
      ctx.lineTo(w - m, m);
      ctx.lineTo(w - m, m + len);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(m, h - m - len);
      ctx.lineTo(m, h - m);
      ctx.lineTo(m + len, h - m);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(w - m - len, h - m);
      ctx.lineTo(w - m, h - m);
      ctx.lineTo(w - m, h - m - len);
      ctx.stroke();

      state.simCameraAnimId = requestAnimationFrame(drawFrame);
    }
    drawFrame();
  }

  function captureCameraShutter() {
    const videoEl = document.getElementById('camera-video-el');
    const simCanvas = document.getElementById('camera-sim-canvas');
    const snapCanvas = document.createElement('canvas');
    snapCanvas.width = 640;
    snapCanvas.height = 420;
    const ctx = snapCanvas.getContext('2d');

    let sourceLabel = 'Live Camera Shutter Capture';
    if (state.cameraStream && videoEl.videoWidth > 0) {
      ctx.drawImage(videoEl, 0, 0, snapCanvas.width, snapCanvas.height);
    } else {
      const scene = SIM_SCENE_MAP[state.simCameraSceneKey] || SIM_SCENE_MAP.thali;
      sourceLabel = scene.label;
      const preloadImg = document.getElementById(scene.id);
      if (preloadImg && preloadImg.complete && preloadImg.naturalWidth > 0) {
        ctx.drawImage(preloadImg, 0, 0, snapCanvas.width, snapCanvas.height);
      } else {
        ctx.drawImage(simCanvas, 0, 0, snapCanvas.width, snapCanvas.height);
      }
    }

    stopCameraFeed();
    // Neutral filename so classification comes strictly from pixel analysis!
    stageImageForAnalysis(
      snapCanvas.toDataURL('image/jpeg', 0.9),
      sourceLabel,
      'camera_capture.jpg'
    );
    showToast('Photo captured! Now click "Analyze Protein Intake with FudAI" to earn +50 pts.');
  }

  function stageRawPreloadedAsset(key) {
    // Deliberately use neutral filenames (sample_photo_1.jpg etc.) so FudAIEngine classifies
    // from actual pixel HSV/texture signatures rather than filename regex cheats!
    const map = {
      thali: { id: 'preload-thali', name: 'sample_photo_1.jpg', label: 'Test Photo #1 (Mess Thali)' },
      egg: { id: 'preload-egg', name: 'sample_photo_2.jpg', label: 'Test Photo #2 (Boiled Eggs & Milk)' },
      sprouts: { id: 'preload-sprouts', name: 'sample_photo_3.jpg', label: 'Test Photo #3 (Sprouts Chaat)' },
      paneer: { id: 'preload-paneer', name: 'sample_photo_4.jpg', label: 'Test Photo #4 (Paneer Bowl)' }
    };
    const item = map[key] || map.thali;
    const imgEl = document.getElementById(item.id);
    const canvas = document.createElement('canvas');
    canvas.width = 640;
    canvas.height = 480;
    const ctx = canvas.getContext('2d');
    if (imgEl && imgEl.complete && imgEl.naturalWidth > 0) {
      ctx.drawImage(imgEl, 0, 0, 640, 480);
    }
    stageImageForAnalysis(canvas.toDataURL('image/jpeg', 0.9), item.label, item.name);
    showToast(`Staged "${item.label}" (0 pts added yet — run FudAI analysis next!)`);
  }

  function stageImageForAnalysis(dataUrl, sourceLabel, fileName) {
    state.stagedDataUrl = dataUrl;
    state.stagedSourceLabel = sourceLabel;
    state.stagedFileName = fileName;
    state.lastFudaiResult = null;
    state.fudaiPhase = 'staged';
    const noteEl = document.getElementById('fudai-meal-note-input');
    if (noteEl) noteEl.value = '';
    renderFudaiPanel();
  }

  function recordDailyMealFromFudai(entry) {
    if (!entry) return;
    const cat = mapDishIdToCategory(entry.dishId);
    const diet = ['chicken_protein', 'eggs_breakfast'].includes(cat) ? 'nonveg' : 'veg';
    const dayNum = Math.max(30, state.totalUploadDays);
    const existingIdx = state.dailyMealHistory.findIndex((m) => m.day === dayNum);
    const rec = {
      day: dayNum,
      dishId: entry.dishId,
      name: entry.name,
      category: cat,
      protein: entry.protein,
      diet
    };
    if (existingIdx >= 0) {
      state.dailyMealHistory[existingIdx] = rec;
    } else {
      state.dailyMealHistory.push(rec);
    }
  }

  function applyDishCorrectionOrPortion(dishId, customGrams) {
    if (!state.lastFudaiResult || !window.FudAIEngine.buildEntryFromDb) return;
    const updated = window.FudAIEngine.buildEntryFromDb(dishId, customGrams);
    state.lastFudaiResult = {
      ...state.lastFudaiResult,
      entry: updated.entry,
      quality: updated.quality,
      habitTags: updated.habitTags,
      confidence: 100,
      provider: 'FudAI User-Confirmed Dish & Gram Calibration (IFCT / OpenFoodFacts)'
    };
    recordDailyMealFromFudai(updated.entry);
    renderFudaiPanel();
    renderRewardsPanel();
    showToast(`Updated to "${updated.entry.name}" (${updated.entry.servingGrams}g → ${updated.entry.protein}g protein)`);
  }

  async function runFudaiAnalysisAndCreditPoints() {
    if (!state.stagedDataUrl) {
      showToast('Please click or upload a meal photo first!');
      return;
    }

    state.fudaiPhase = 'analyzing';
    renderFudaiPanel();

    try {
      const byokKey = document.getElementById('fudai-byok-input').value || '';
      const mealNoteEl = document.getElementById('fudai-meal-note-input');
      const mealDescription = mealNoteEl ? mealNoteEl.value || '' : '';

      const result = await window.FudAIEngine.analyzeMealImage({
        dataUrl: state.stagedDataUrl,
        sourceLabel: state.stagedSourceLabel,
        fileName: state.stagedFileName,
        mealDescription,
        byokGeminiKey: byokKey
      });

      state.lastFudaiResult = result;
      state.fudaiPhase = 'analyzed';

      // STRICT GATE: Points & Day-30 continuous streak increment happen ONLY HERE,
      // AFTER an image was clicked/uploaded AND analyzed by FudAI!
      let newlyCredited = false;
      if (!state.pointsCreditedToday) {
        state.pointsCreditedToday = true;
        state.totalPoints += 50;
        state.continuousStreakDays = 30;
        if (state.totalUploadDays < 30) state.totalUploadDays = 30;
        newlyCredited = true;
      }
      recordDailyMealFromFudai(result.entry);

      renderFudaiPanel();
      renderRewardsPanel();
      syncTopKPIs();

      if (newlyCredited) {
        showToast(
          `✅ FudAI Detected "${result.entry.name}" (${result.entry.protein}g Protein) → +50 Pts Added!`
        );
      } else {
        showToast(`FudAI Analyzed: ${result.entry.name} • ${result.entry.protein}g Protein`);
      }
    } catch (err) {
      state.fudaiPhase = 'staged';
      renderFudaiPanel();
      showToast(err.message || 'FudAI analysis failed — please retry.');
    }
  }

  function renderFudaiPanel() {
    const emptyBox = document.getElementById('fudai-empty-dropzone');
    const cameraBox = document.getElementById('fudai-camera-box');
    const stagedBox = document.getElementById('fudai-staged-box');
    const stagedImg = document.getElementById('fudai-staged-img');
    const stagedBadge = document.getElementById('fudai-staged-status-badge');
    const runBtn = document.getElementById('run-fudai-analysis-btn');
    const outputCard = document.getElementById('fudai-analysis-output-card');

    // Update 3-stage pipeline steps
    const s1 = document.getElementById('pipe-step-1');
    const s2 = document.getElementById('pipe-step-2');
    const s3 = document.getElementById('pipe-step-3');

    s1.className = 'pipeline-step';
    s2.className = 'pipeline-step';
    s3.className = 'pipeline-step';

    if (state.fudaiPhase === 'empty' || state.fudaiPhase === 'camera') {
      s1.classList.add('active');
    } else if (state.fudaiPhase === 'staged') {
      s1.classList.add('done');
      s2.classList.add('active');
    } else if (state.fudaiPhase === 'analyzing') {
      s1.classList.add('done');
      s2.classList.add('active');
    } else if (state.fudaiPhase === 'analyzed') {
      s1.classList.add('done');
      s2.classList.add('done');
      s3.classList.add('done');
    }

    emptyBox.style.display = state.fudaiPhase === 'empty' ? 'block' : 'none';
    cameraBox.style.display = state.fudaiPhase === 'camera' ? 'block' : 'none';
    stagedBox.style.display =
      state.fudaiPhase === 'staged' ||
      state.fudaiPhase === 'analyzing' ||
      state.fudaiPhase === 'analyzed'
        ? 'block'
        : 'none';

    if (state.stagedDataUrl) {
      stagedImg.src = state.stagedDataUrl;
    }

    if (state.fudaiPhase === 'staged') {
      stagedBadge.textContent = `Staged: ${state.stagedSourceLabel} • Pending FudAI Analysis (0 Pts Added)`;
      runBtn.disabled = false;
      runBtn.textContent = '🔬 Analyze Protein Intake with FudAI Open Source';
    } else if (state.fudaiPhase === 'analyzing') {
      stagedBadge.textContent = 'FudAI Extracting HSV Plate Histogram, Texture & Portion Grams...';
      runBtn.disabled = true;
      runBtn.textContent = '⏳ Analyzing Meal Protein via FudAI...';
    } else if (state.fudaiPhase === 'analyzed' && state.lastFudaiResult) {
      stagedBadge.textContent = `✓ FudAI Verified: ${state.lastFudaiResult.entry.protein}g Protein • +50 Pts Credited`;
      runBtn.disabled = false;
      runBtn.textContent = '🔄 Re-Run FudAI Analysis';
    }

    // Right Output Card
    if (state.fudaiPhase === 'empty' || state.fudaiPhase === 'camera') {
      outputCard.innerHTML = `
        <div class="section-head">
          <h3>FudAI Protein Intake &amp; Points Gate</h3>
          <span class="pill-orange">Waiting for Photo</span>
        </div>
        <div style="padding: 32px 18px; text-align: center; background: var(--bg-subtle); border-radius: 14px; margin-top: 12px;">
          <div style="font-size: 28px; margin-bottom: 8px;">🔒</div>
          <strong style="font-size: 15px; display: block; margin-bottom: 6px;">
            Points Locked Until Meal Photo Is Uploaded &amp; Analyzed
          </strong>
          <p style="font-size: 13px; color: var(--text-secondary); max-width: 420px; margin: 0 auto;">
            1. Click a live photo or upload any meal photo on the left.<br/>
            2. FudAI analyzes the actual image pixels (or BYOK Gemini Vision / optional meal note) across 18 Indian &amp; common dishes.<br/>
            3. Only after verification are <strong>+50 NutriPoints</strong> added toward your 30-day continuous streak!
          </p>
        </div>
      `;
    } else if (state.fudaiPhase === 'staged') {
      outputCard.innerHTML = `
        <div class="section-head">
          <h3>Photo Ready for FudAI Protein Analysis</h3>
          <span class="pill-orange">0 Points Credited Yet</span>
        </div>
        <div style="padding: 26px 18px; background: var(--swiggy-orange-soft); border: 1.5px solid var(--swiggy-orange); border-radius: 14px; margin-top: 12px;">
          <strong style="font-size: 15px; display: block; margin-bottom: 6px;">
            Step 2 Required: Run FudAI Open-Source Analyzer
          </strong>
          <p style="font-size: 13px; color: var(--text-secondary); margin-bottom: 14px;">
            Your image (<strong>${state.stagedFileName || state.stagedSourceLabel}</strong>) is staged. You can optionally add a short meal note on the left (or paste a BYOK Gemini key for full LLM vision), then click below to extract protein grams and credit today’s <strong>+50 NutriPoints</strong>.
          </p>
          <button type="button" class="btn-green" id="side-trigger-fudai-btn" style="width: 100%;">
            🔬 Start FudAI Protein Analysis Now
          </button>
        </div>
      `;
      document.getElementById('side-trigger-fudai-btn').onclick = runFudaiAnalysisAndCreditPoints;
    } else if (state.fudaiPhase === 'analyzing') {
      outputCard.innerHTML = `
        <div class="section-head">
          <h3>Running FudAI Open-Source Pipeline...</h3>
          <span class="pill-green">Analyzing Image Pixels</span>
        </div>
        <div style="padding: 28px 18px; background: var(--bg-subtle); border-radius: 14px; margin-top: 12px; font-size: 13px;">
          <p style="font-weight: 800; margin-bottom: 10px;">Executing FudAI (apoorvdarshan/fud-ai MIT) workflow:</p>
          <div style="display: flex; flex-direction: column; gap: 8px; color: var(--text-secondary);">
            <div>✓ Extracted 96×96 center-plate HSV colour histogram, rim &amp; texture features</div>
            <div style="color: var(--swiggy-orange-hover); font-weight: 700;">⏳ Ranking 18 IFCT / OpenFoodFacts dishes &amp; scaling portion weight...</div>
            <div>⋯ Computing FudAI Diet Quality Score (0–100) &amp; verifying daily streak credit</div>
          </div>
        </div>
      `;
    } else if (state.fudaiPhase === 'analyzed' && state.lastFudaiResult) {
      const { entry, quality, provider, confidence, alternatives = [], byokWarning } = state.lastFudaiResult;
      const pctDailyGoal = Math.min(100, Math.round((entry.protein / state.proteinTarget) * 100));
      const catalog = window.FudAIEngine.listCatalogDishes ? window.FudAIEngine.listCatalogDishes() : [];

      outputCard.innerHTML = `
        <div class="section-head">
          <h3>FudAI Protein Intake Verified</h3>
          <span class="pill-green">Diet Quality: ${quality.score}/100 (${quality.label})</span>
        </div>
        <p style="font-size: 11.5px; color: var(--text-muted); margin-bottom: 8px;">
          Engine: ${provider}${confidence ? ` • Match Confidence: <strong>${confidence}%</strong>` : ''}
        </p>
        ${
          byokWarning
            ? `<div style="font-size: 11.5px; padding: 8px 10px; border-radius: 8px; background: #fff7ed; border: 1px solid #fdba74; color: #9a3412; margin-bottom: 10px;">⚠️ ${byokWarning}</div>`
            : ''
        }

        <!-- Post-Analysis Points Credit Receipt -->
        <div style="padding: 12px 14px; border-radius: 12px; background: var(--swiggy-green-soft); border: 1.5px solid #86efac; margin-bottom: 12px; display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap;">
          <div>
            <strong style="font-size: 13.5px; color: var(--swiggy-green-dark); display: block;">
              ✅ +50 NutriPoints Added After FudAI Protein Analysis!
            </strong>
            <span style="font-size: 11.5px; color: var(--text-secondary);">
              30/30 Continuous Days Completed • Huge Personalised Offers Now Unlocked!
            </span>
          </div>
          <button type="button" class="btn-orange" id="jump-to-huge-offers-btn" style="padding: 7px 12px; font-size: 12px;">
            🎁 Open 30-Day Huge Offers →
          </button>
        </div>

        <div style="font-size: 15px; font-weight: 800; margin-bottom: 3px;" id="detected-dish-heading">
          ${entry.name}
        </div>
        <div style="font-size: 12px; color: var(--text-secondary); margin-bottom: 10px;">
          Serving: <strong>${entry.servingUnit} (${entry.servingGrams} g)</strong> • Covers <strong>${pctDailyGoal}%</strong> of your ${state.proteinTarget}g daily protein goal
        </div>

        <div class="macro-meter-grid">
          <div class="macro-meter-cell" style="border: 1.5px solid var(--swiggy-green);">
            <span class="kpi-label">Protein Intake</span>
            <strong style="font-size: 19px; color: var(--swiggy-green-dark);">${entry.protein} g</strong>
          </div>
          <div class="macro-meter-cell">
            <span class="kpi-label">Calories</span>
            <strong style="font-size: 18px;">${entry.calories}</strong>
          </div>
          <div class="macro-meter-cell">
            <span class="kpi-label">Fats</span>
            <strong style="font-size: 18px;">${entry.fat} g</strong>
          </div>
          <div class="macro-meter-cell">
            <span class="kpi-label">Carbs / Fiber</span>
            <strong style="font-size: 16px;">${entry.carbs}g / ${entry.fiber}g</strong>
          </div>
        </div>

        <!-- Swiggy Instamart Quick Add-On (Auto-searched in background via Swiggy Instamart) -->
        <div id="fudai-instamart-addon-box" style="margin: 10px 0 12px; padding: 10px 12px; border-radius: 12px; background: var(--bg-subtle); border: 1px dashed var(--swiggy-green); display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap;">
          <div style="font-size: 12px;">
            <strong style="color: var(--swiggy-green-dark); display: block;">Fix Nutrition Gap with Swiggy Instamart</strong>
            <span id="fudai-instamart-addon-text" style="color: var(--text-secondary);">
              ${entry.protein < 30 ? 'Amul Masti Dahi / Curd (200g, +8g P) • ₹25 • 11 mins' : 'Fresh Green Moong Sprouts (250g, +18g P) • ₹42 • 12 mins'}
            </span>
          </div>
          <button
            type="button"
            class="btn-outline"
            id="fudai-instamart-add-btn"
            data-im-name="${entry.protein < 30 ? 'Amul Masti Dahi / Curd (200g)' : 'Fresh Green Moong Sprouts (250g)'}"
            data-im-price="${entry.protein < 30 ? 25 : 42}"
            style="font-size: 11.5px; padding: 6px 10px;"
          >
            + Add from Instamart
          </button>
        </div>

        <!-- FudAI Review & Dish / Portion Correction Bar (mirrors Fud AI's edit-before-log UX) -->
        <div style="padding: 10px 12px; border-radius: 11px; background: var(--bg-subtle); border: 1px solid var(--border-subtle); margin-bottom: 12px;">
          <div style="font-size: 11.5px; font-weight: 800; color: var(--text-secondary); margin-bottom: 6px;">
            🔍 Top Visual Matches — Not exact? Click to switch dish or adjust portion grams:
          </div>
          <div style="display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 8px;">
            ${alternatives
              .slice(0, 4)
              .map(
                (alt) => `
                <button
                  type="button"
                  class="friend-chip fudai-alt-dish-chip"
                  data-dish-id="${alt.dishId}"
                  style="font-size: 11px; padding: 4px 9px; ${
                    entry.dishId === alt.dishId
                      ? 'border-color: var(--swiggy-green); background: var(--swiggy-green-soft); font-weight: 800;'
                      : ''
                  }"
                >
                  ${alt.shortLabel} (${alt.confidence}%)
                </button>
              `
              )
              .join('')}
          </div>
          <div style="display: flex; gap: 8px; align-items: center; flex-wrap: wrap;">
            <select
              id="fudai-dish-override-select"
              aria-label="Choose exact dish from 18-dish IFCT catalog"
              style="flex: 1; min-width: 180px; padding: 6px 9px; border-radius: 8px; border: 1px solid var(--border-strong); font-size: 12px; background: #fff;"
            >
              ${catalog
                .map(
                  (d) =>
                    `<option value="${d.id}" ${entry.dishId === d.id ? 'selected' : ''}>${d.shortLabel} — ${d.protein}g P / ${d.calories} kcal</option>`
                )
                .join('')}
            </select>
            <div style="display: flex; align-items: center; gap: 5px; font-size: 11.5px;">
              <label for="fudai-grams-input" style="font-weight: 700;">Portion:</label>
              <input
                type="number"
                id="fudai-grams-input"
                min="80"
                max="1500"
                step="20"
                value="${entry.servingGrams}"
                style="width: 72px; padding: 5px 7px; border-radius: 8px; border: 1px solid var(--border-strong); font-size: 12px;"
              />
              <span>g</span>
            </div>
          </div>
        </div>

        <div style="margin-bottom: 10px;">
          <div style="font-size: 12px; font-weight: 800; margin-bottom: 6px; color: var(--text-secondary);">
            FudAI Detected Components (Grams as Source of Truth):
          </div>
          ${(entry.items || [])
            .map(
              (it) => `
              <div style="display: flex; justify-content: space-between; font-size: 12.5px; padding: 5px 0; border-bottom: 1px solid var(--border-subtle);">
                <span>${it.name} (${it.grams}g)</span>
                <strong style="color: var(--swiggy-green-dark);">${it.protein} g protein</strong>
              </div>
            `
            )
            .join('')}
        </div>

        <details>
          <summary style="font-size: 12px; font-weight: 700; cursor: pointer; color: var(--swiggy-orange-hover);">
            Inspect Raw FudAI FoodEntry JSON Schema
          </summary>
          <pre class="fudai-json-drawer">${JSON.stringify(
            { foodEntry: entry, dietQuality: quality },
            null,
            2
          )}</pre>
        </details>
      `;

      document.getElementById('jump-to-huge-offers-btn').onclick = () => {
        switchTab('rewards');
      };

      outputCard.querySelectorAll('.fudai-alt-dish-chip').forEach((chip) => {
        chip.onclick = () => {
          const id = chip.dataset.dishId;
          const catItem = catalog.find((c) => c.id === id);
          applyDishCorrectionOrPortion(id, catItem ? catItem.defaultGrams : undefined);
        };
      });

      const selectEl = document.getElementById('fudai-dish-override-select');
      const gramsEl = document.getElementById('fudai-grams-input');
      if (selectEl) {
        selectEl.onchange = () => {
          const chosen = catalog.find((c) => c.id === selectEl.value);
          applyDishCorrectionOrPortion(selectEl.value, chosen ? chosen.defaultGrams : undefined);
        };
      }
      if (gramsEl) {
        gramsEl.onchange = () => {
          const activeId = (selectEl && selectEl.value) || entry.dishId || 'mess_thali';
          applyDishCorrectionOrPortion(activeId, Number(gramsEl.value));
        };
      }
    }
  }

  // ---------------------------------------------------------------------------
  // 7. PANEL 4: SEPARATE 30-DAY CONTINUOUS STREAK & HUGE PERSONALISED OFFERS
  //    (Background daily-meal -> best nearby restaurant -> 65% / 40% / 38%...)
  // ---------------------------------------------------------------------------
  function renderRewardsPanel() {
    const unlocked = state.continuousStreakDays >= 30;
    const { schedule, megaOffers, secondaryOffers } = computeBackgroundDailyMealOffers();
    const vaultHero = document.getElementById('rewards-vault-hero');

    if (!unlocked) {
      vaultHero.innerHTML = `
        <div class="huge-offer-hero locked">
          <div style="max-width: 700px;">
            <span class="pill-orange">🔒 29 / 30 Continuous Days Uploaded</span>
            <h2 style="font-size: 21px; font-weight: 800; margin: 6px 0 4px;">
              1 More FudAI Scan Away from 65% OFF (up to ₹100 · MOV ₹270 · Partner Co-Funded)!
            </h2>
            <p style="font-size: 13.5px;">
              You have logged meals for <strong>29 continuous days (1,450 NutriPoints)</strong>. Upload today’s meal photo in <strong>Tab 3 (FudAI)</strong> to unlock <strong>65% OFF (up to ₹100 · MOV ₹270 · Partner Co-Funded)</strong> on nearby restaurants matching your daily meals — tapering cleanly across 30-day cycles (<strong>₹100 → ₹75 → ₹70</strong> cap).
            </p>
          </div>
          <button type="button" class="btn-orange" id="go-upload-from-vault-btn">
            📷 Go Click / Upload Day 30 Photo →
          </button>
        </div>
      `;
      document.getElementById('go-upload-from-vault-btn').onclick = () => switchTab('fudai');
    } else {
      const cycleButtons = [
        { days: 30, label: 'First 30d: 65% (up to ₹100)' },
        { days: 45, label: 'Cycle 2: 40% (up to ₹75)' },
        { days: 75, label: 'Cycle 3: 38% (up to ₹70)' },
        { days: 105, label: 'Cycle 4: 36% (up to ₹65)' }
      ]
        .map((c) => {
          const isCur = getStreakDiscountSchedule(c.days).cycleNumber === schedule.cycleNumber;
          return `<button type="button" class="cycle-step-pill ${isCur ? 'active' : ''}" data-preview-upload-days="${c.days}">${c.label}</button>`;
        })
        .join('');

      vaultHero.innerHTML = `
        <div class="huge-offer-hero unlocked">
          <div style="max-width: 720px;">
            <span class="mega-discount-ribbon">🎉 ${state.totalUploadDays} DAYS LOGGED • ${schedule.offerBadge.toUpperCase()}</span>
            <h2 style="font-size: 21px; font-weight: 800; margin: 8px 0 4px;">
              ${schedule.offerBadge}
            </h2>
            <p style="font-size: 13.5px; color: rgba(255,255,255,0.85);">
              Auto-matched from your daily meals to the best nearby restaurants. Caps taper cleanly across 30-day cycles (<strong>₹100 → ₹75 → ₹70</strong>) with Partner Co-Funding to keep Swiggy burn locked at <strong>≤ 4.0% GOV</strong>. Next cycle: <strong>${schedule.nextPct}% OFF (up to ₹${schedule.nextCap})</strong>.
            </p>
            <div class="cycle-step-bar" aria-label="Streak Cycle Discount Preview">
              ${cycleButtons}
            </div>
          </div>
          <div style="text-align: right;">
            <div style="font-size: 11px; text-transform: uppercase; color: #fde68a; font-weight: 800;">${schedule.fundingLabel}</div>
            <div style="font-size: 26px; font-weight: 800; color: #6ee7b7;">${schedule.activePct}% OFF</div>
            <div style="font-size: 11.5px; color: #fde68a; font-weight: 700;">Up to ₹${schedule.maxCap} · MOV ₹${schedule.mov}</div>
            <div style="font-size: 11px; color: rgba(255,255,255,0.75); margin-top: 2px;">Next: ${schedule.nextPct}% (up to ₹${schedule.nextCap})</div>
          </div>
        </div>
      `;
    }

    document.getElementById('continuous-days-badge').textContent =
      `${state.continuousStreakDays} / 30 Continuous Days`;

    // 30-Day Calendar Grid
    let daysHtml = '';
    for (let d = 1; d <= 30; d++) {
      let cls = 'streak-day';
      let label = `D${d}`;
      if (d <= state.continuousStreakDays) {
        cls += d === 30 ? ' day30-unlocked' : ' logged';
        label = d === 30 ? '30★' : `✓${d}`;
      } else {
        cls += ' today-target';
        label = 'D30';
      }
      daysHtml += `<div class="${cls}" title="Continuous Day ${d}">${label}</div>`;
    }
    document.getElementById('streak-calendar-grid').innerHTML = daysHtml;

    const latestProteinNote = state.lastFudaiResult
      ? `Today’s FudAI Log: <strong>${state.lastFudaiResult.entry.name} (${state.lastFudaiResult.entry.protein}g protein)</strong> — automatically matched to nearby restaurants below.`
      : 'Day 30 Status: <strong>Awaiting today’s photo upload &amp; FudAI protein analysis</strong>.';

    document.getElementById('thirty-day-fingerprint-box').innerHTML = `
      <div><strong>Tapered Cap &amp; Co-Funding Rule:</strong> Cycle 1 → <strong>65% OFF (up to ₹100)</strong> • Cycle 2 → <strong>40% (up to ₹75)</strong> • Cycle 3 → <strong>38% (up to ₹70)</strong> • MOV ₹270 · Partner Co-Funded (≤4.0% GOV burn).</div>
      <div style="margin-top: 4px; color: var(--text-secondary);">${latestProteinNote}</div>
    `;

    // Personalisation Taste & Protein Fingerprint Bars
    const isVeg = state.dietMode === 'veg';
    const habits = isVeg
      ? [
          { label: 'Grilled Paneer & Homestyle Toor/Moong Dal', days: unlocked ? '25 / 30 days' : '24 / 29 days', pct: 83 },
          { label: 'Homestyle Toor Dal & Whole-Wheat Rotis', days: unlocked ? '21 / 30 days' : '20 / 29 days', pct: 70 },
          { label: 'Steamed Moong Sprouts & Kala Chana', days: unlocked ? '18 / 30 days' : '17 / 29 days', pct: 60 },
          { label: '30-Day FudAI Average Protein Intake', days: '76.8 g / day avg', pct: 88 }
        ]
      : [
          { label: 'Herb-Grilled Chicken & Millet Bowls', days: unlocked ? '23 / 30 days' : '22 / 29 days', pct: 78 },
          { label: 'Boiled Farm Eggs & Chilled Toned Milk', days: unlocked ? '20 / 30 days' : '19 / 29 days', pct: 66 },
          { label: 'Tandoori Paneer & Homestyle Dal', days: unlocked ? '17 / 30 days' : '16 / 29 days', pct: 58 },
          { label: '30-Day FudAI Average Protein Intake', days: '84.2 g / day avg', pct: 91 }
        ];

    document.getElementById('habit-breakdown-bars').innerHTML = habits
      .map(
        (h) => `
        <div>
          <div style="display: flex; justify-content: space-between; font-size: 12.5px; font-weight: 700; margin-bottom: 4px;">
            <span>${h.label}</span>
            <span style="color: var(--swiggy-green-dark);">${h.days}</span>
          </div>
          <div style="height: 8px; border-radius: 99px; background: var(--bg-subtle); overflow: hidden;">
            <div style="height: 100%; width: ${h.pct}%; background: var(--swiggy-green);"></div>
          </div>
        </div>
      `
      )
      .join('');

    const megaSubEl = document.getElementById('mega-offers-subtitle');
    if (megaSubEl) {
      megaSubEl.innerHTML = `Auto-matched from your daily meals to the best nearby restaurants — <strong>${schedule.offerBadge}</strong> (next 30-day cycle: ${schedule.nextPct}% OFF up to ₹${schedule.nextCap}):`;
    }

    document.getElementById('mega-tier-status-pill').textContent = unlocked
      ? `🎉 UNLOCKED • ${schedule.offerBadge}`
      : '🔒 Complete Day 30 in Tab 3 to Unlock';

    // Huge Personalised Offers Grid (Dynamically matched to best nearby restaurants)
    document.getElementById('mega-personalised-offers-grid').innerHTML = megaOffers.map(
      (off) => `
        <article class="mega-coupon-card ${unlocked ? '' : 'locked-card'}">
          <div>
            <span class="mega-discount-ribbon">${off.ribbon}</span>
            <h4 style="font-size: 16px; font-weight: 800; margin: 10px 0 4px; line-height: 1.3;">
              ${off.name}
            </h4>
            <div style="font-size: 12px; font-weight: 700; color: var(--swiggy-orange-hover); margin-bottom: 6px;">
              📍 ${off.restaurant} <span style="color: var(--text-muted); font-weight: 600;">• ${off.distanceLabel}</span>
            </div>
            <p style="font-size: 12.5px; color: var(--text-secondary); line-height: 1.45;">
              ${off.why}
            </p>
          </div>
          <div style="border-top: 1px dashed var(--border-strong); padding-top: 12px; display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap;">
            <div>
              <div style="font-size: 11.5px; font-weight: 700; color: var(--swiggy-green-dark);">${off.savingsLabel}</div>
              <div style="font-size: 19px; font-weight: 800;">
                <span style="font-size: 13px; text-decoration: line-through; color: var(--text-muted); font-weight: 600; margin-right: 6px;">₹${off.origPrice}</span>
                ₹${off.offerPrice}
              </div>
            </div>
            <button
              type="button"
              class="btn-orange claim-mega-btn"
              data-offer-id="${off.id}"
              data-offer-name="${off.name} — ${off.restaurant}"
              data-offer-price="${off.offerPrice}"
              ${unlocked ? '' : 'disabled'}
            >
              ${unlocked ? 'Claim Auto Offer' : '🔒 Upload Day 30 First'}
            </button>
          </div>
        </article>
      `
    ).join('');

    // Secondary Smaller Offers Grid
    const secSubEl = document.getElementById('secondary-offers-subtitle');
    if (secSubEl && secondaryOffers.length) {
      secSubEl.innerHTML = `General healthy dishes outside your daily eating pattern receive a smaller <strong>${secondaryOffers[0].pct}% OFF</strong> compared to your <strong>${schedule.activePct}% OFF</strong> daily-meal matches above:`;
    }

    document.getElementById('secondary-healthy-offers-grid').innerHTML =
      secondaryOffers.map(
        (sec) => `
        <div class="restaurant-partner-row" style="margin-bottom: 0; ${unlocked ? '' : 'opacity: 0.6;'}">
          <div>
            <strong style="font-size: 13.5px;">${sec.name}</strong>
            <div style="font-size: 12px; color: var(--text-muted);">${sec.note}</div>
          </div>
          <div style="text-align: right; flex-shrink: 0;">
            <div style="font-size: 14px; font-weight: 800;">
              <span style="text-decoration: line-through; color: var(--text-muted); font-weight: 600; font-size: 12px;">₹${sec.origPrice}</span>
              ₹${sec.offerPrice}
            </div>
            <button
              type="button"
              class="btn-outline claim-mega-btn"
              data-offer-id="${sec.id}"
              data-offer-name="${sec.name} (${sec.pct}% Healthy Offer)"
              data-offer-price="${sec.offerPrice}"
              style="padding: 5px 10px; font-size: 11px; margin-top: 4px;"
              ${unlocked ? '' : 'disabled'}
            >
              ${unlocked ? `Claim ${sec.pct}% Off` : 'Locked'}
            </button>
          </div>
        </div>
      `
      ).join('');
  }

  // ---------------------------------------------------------------------------
  // 8. ORDER BAG DRAWER
  // ---------------------------------------------------------------------------
  function renderBag() {
    const count = state.bag.reduce((s, i) => s + i.qty, 0);
    const total = state.bag.reduce((s, i) => s + i.price * i.qty, 0);
    document.getElementById('cart-count-badge').textContent = String(count);

    const body = document.getElementById('cart-body');
    const foot = document.getElementById('cart-footer');

    if (!state.bag.length) {
      body.innerHTML = `
        <div style="text-align: center; padding: 44px 14px; color: var(--text-muted); font-size: 13px;">
          <strong style="display: block; color: var(--text-primary); font-size: 15px; margin-bottom: 6px;">
            Aarav’s Bag is empty
          </strong>
          Add recommended meals, activate your monthly subscription, share an order with friends (60% off delivery), or unlock a 30-day huge personalised offer!
        </div>
      `;
      foot.innerHTML = '';
      return;
    }

    body.innerHTML = state.bag
      .map(
        (item) => `
        <div style="padding: 12px; border-radius: 12px; background: var(--bg-subtle); display: flex; justify-content: space-between; align-items: center; gap: 10px;">
          <div>
            ${item.tag ? `<span class="pill-green" style="font-size: 10px;">${item.tag}</span>` : ''}
            <div style="font-size: 13px; font-weight: 800; margin-top: 3px;">${item.name}</div>
            <div style="font-size: 12px; color: var(--text-secondary);">₹${(item.price * item.qty).toLocaleString('en-IN')} (Qty: ${item.qty})</div>
          </div>
          <button
            type="button"
            data-remove-bag="${item.id}"
            style="font-size: 12px; font-weight: 800; color: var(--swiggy-orange-hover);"
          >
            Remove
          </button>
        </div>
      `
      )
      .join('');

    foot.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
        <span style="font-size: 13px; color: var(--text-secondary);">Total Payable</span>
        <strong style="font-size: 19px; font-weight: 800;">₹${total.toLocaleString('en-IN')}</strong>
      </div>
      <button type="button" class="btn-orange" id="checkout-bag-btn" style="width: 100%;">
        Confirm Order • ₹${total.toLocaleString('en-IN')}
      </button>
    `;
  }

  // ---------------------------------------------------------------------------
  // 8B. LIGHT / DARK THEME & SWIGGY HOME <-> STUDENT NUTRIAI VIEW SWITCHER
  // ---------------------------------------------------------------------------
  function setTheme(theme) {
    state.theme = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', state.theme);
    try {
      localStorage.setItem('swiggy_nutriai_theme', state.theme);
    } catch (_) {
      /* ignore storage errors */
    }
    const btn = document.getElementById('theme-toggle-btn');
    if (btn) {
      btn.innerHTML = state.theme === 'dark' ? '☀️ <span>Light</span>' : '🌙 <span>Dark</span>';
      btn.setAttribute('aria-label', state.theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode');
    }
  }

  function setAppView(view) {
    state.activeAppView = view === 'nutriai' ? 'nutriai' : 'home';
    const homeEl = document.getElementById('swiggy-home-view');
    const nutriEl = document.getElementById('nutriai-app-view');
    const navBtn = document.getElementById('nav-student-nutriai-btn');
    const streakPill = document.getElementById('header-streak-pill');

    if (homeEl) homeEl.style.display = state.activeAppView === 'home' ? 'block' : 'none';
    if (nutriEl) nutriEl.style.display = state.activeAppView === 'nutriai' ? 'block' : 'none';
    if (navBtn) navBtn.classList.toggle('active-nutriai', state.activeAppView === 'nutriai');
    if (streakPill) streakPill.style.display = state.activeAppView === 'nutriai' ? 'inline-flex' : 'none';

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderSwiggyHome() {
    const mindGrid = document.getElementById('swiggy-mind-carousel');
    if (mindGrid) {
      mindGrid.innerHTML = SWIGGY_MIND_ITEMS.map(
        (item) => `
          <button type="button" class="mind-item-btn" data-mind-cuisine="${item.cuisine}">
            <div class="mind-plate-wrap">
              <img src="${item.img}" alt="${item.label}" class="mind-plate-img" />
            </div>
            <span class="mind-item-label">${item.label}</span>
          </button>
        `
      ).join('');
    }

    const chainsGrid = document.getElementById('swiggy-top-chains-row');
    if (chainsGrid) {
      chainsGrid.innerHTML = SWIGGY_HOME_RESTAURANTS.map(
        (r) => `
          <article class="swiggy-rest-card" data-home-rest-id="${r.id}">
            <div class="swiggy-rest-img-wrap">
              <img src="${r.img}" alt="${r.name}" class="swiggy-rest-img" />
              <div class="swiggy-rest-gradient"></div>
              <div class="swiggy-rest-offer">${r.offerOverlay}</div>
            </div>
            <div class="swiggy-rest-body">
              <h3 class="swiggy-rest-name">${r.name}</h3>
              <div class="swiggy-rest-meta">
                <span class="swiggy-star-badge">★</span>
                <strong>${r.rating} • ${r.eta}</strong>
              </div>
              <div class="swiggy-rest-sub">${r.cuisine}</div>
              <div class="swiggy-rest-sub">${r.area}</div>
            </div>
          </article>
        `
      ).join('');
    }

    const filtered = SWIGGY_HOME_RESTAURANTS.filter((r) => {
      if (state.homeFilter === 'fast') return r.etaMin <= 20;
      if (state.homeFilter === 'rating') return r.rating >= 4.2;
      if (state.homeFilter === 'veg') return r.pureVeg;
      if (state.homeFilter === 'offers') return r.hasOffer;
      if (state.homeFilter === 'under300') return r.priceForTwo <= 300;
      return true;
    });

    const delGrid = document.getElementById('swiggy-delivery-grid');
    if (delGrid) {
      delGrid.innerHTML = filtered
        .map(
          (r) => `
          <article class="swiggy-rest-card" data-home-rest-id="${r.id}">
            <div class="swiggy-rest-img-wrap">
              <img src="${r.img}" alt="${r.name}" class="swiggy-rest-img" />
              <div class="swiggy-rest-gradient"></div>
              <div class="swiggy-rest-offer">${r.offerOverlay}</div>
            </div>
            <div class="swiggy-rest-body">
              <h3 class="swiggy-rest-name">${r.name}</h3>
              <div class="swiggy-rest-meta">
                <span class="swiggy-star-badge">★</span>
                <strong>${r.rating} • ${r.eta}</strong>
              </div>
              <div class="swiggy-rest-sub">${r.cuisine}</div>
              <div class="swiggy-rest-sub">${r.area}</div>
              <button type="button" class="swiggy-quick-add-btn" data-home-add="${r.id}">
                + Add ${r.signatureDish.split(' ').slice(0, 3).join(' ')} (₹${r.signaturePrice})
              </button>
            </div>
          </article>
        `
        )
        .join('');
    }

    document.querySelectorAll('[data-home-filter]').forEach((chip) => {
      chip.classList.toggle('active', chip.dataset.homeFilter === state.homeFilter);
    });
  }

  // ---------------------------------------------------------------------------
  // 9. EVENT BINDINGS & INIT
  // ---------------------------------------------------------------------------
  function init() {
    // Load saved theme (defaults to crisp Swiggy Light mode)
    try {
      const saved = localStorage.getItem('swiggy_nutriai_theme');
      if (saved === 'dark' || saved === 'light') state.theme = saved;
    } catch (_) {
      /* ignore */
    }
    setTheme(state.theme);

    // Theme toggle button
    const themeBtn = document.getElementById('theme-toggle-btn');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        setTheme(state.theme === 'dark' ? 'light' : 'dark');
      });
    }

    // Top Swiggy Navbar: Click "Student NutriAI" to open NutriAI Live App; Click Swiggy Logo / Back to return Home
    const navNutriBtn = document.getElementById('nav-student-nutriai-btn');
    if (navNutriBtn) {
      navNutriBtn.addEventListener('click', () => setAppView('nutriai'));
    }
    const logoHomeBtn = document.getElementById('swiggy-logo-home-btn');
    if (logoHomeBtn) {
      logoHomeBtn.addEventListener('click', () => setAppView('home'));
    }
    const backToHomeBtn = document.getElementById('back-to-swiggy-home-btn');
    if (backToHomeBtn) {
      backToHomeBtn.addEventListener('click', () => setAppView('home'));
    }

    // Swiggy Homepage interactions (filters, carousels, quick add)
    document.querySelectorAll('[data-home-filter]').forEach((chip) => {
      chip.addEventListener('click', () => {
        state.homeFilter = state.homeFilter === chip.dataset.homeFilter ? 'all' : chip.dataset.homeFilter;
        renderSwiggyHome();
      });
    });

    const mindScrollLeft = document.getElementById('mind-prev-btn');
    const mindScrollRight = document.getElementById('mind-next-btn');
    const mindEl = document.getElementById('swiggy-mind-carousel');
    if (mindScrollLeft && mindEl) mindScrollLeft.addEventListener('click', () => mindEl.scrollBy({ left: -320, behavior: 'smooth' }));
    if (mindScrollRight && mindEl) mindScrollRight.addEventListener('click', () => mindEl.scrollBy({ left: 320, behavior: 'smooth' }));

    const chainPrev = document.getElementById('chains-prev-btn');
    const chainNext = document.getElementById('chains-next-btn');
    const chainEl = document.getElementById('swiggy-top-chains-row');
    if (chainPrev && chainEl) chainPrev.addEventListener('click', () => chainEl.scrollBy({ left: -340, behavior: 'smooth' }));
    if (chainNext && chainEl) chainNext.addEventListener('click', () => chainEl.scrollBy({ left: 340, behavior: 'smooth' }));

    const homeView = document.getElementById('swiggy-home-view');
    if (homeView) {
      homeView.addEventListener('click', (e) => {
        const addBtn = e.target.closest('[data-home-add]');
        if (addBtn) {
          const rest = SWIGGY_HOME_RESTAURANTS.find((r) => r.id === addBtn.dataset.homeAdd);
          if (rest) {
            addToBag({
              id: `home-${rest.id}`,
              name: `${rest.signatureDish} (${rest.name})`,
              price: rest.signaturePrice,
              tag: 'Swiggy Food'
            });
          }
          return;
        }
        const mindBtn = e.target.closest('[data-mind-cuisine]');
        if (mindBtn) {
          showToast(`Showing "${mindBtn.dataset.mindCuisine}" picks — click Student NutriAI in the top bar for AI meal planning!`);
        }
      });
    }

    // 4-Panel Navigation inside Student NutriAI
    document.querySelectorAll('.nav-tab').forEach((tab) => {
      tab.addEventListener('click', () => switchTab(tab.dataset.tab));
    });

    document.getElementById('header-streak-pill').addEventListener('click', () => {
      setAppView('nutriai');
      switchTab('rewards');
    });

    // Panel 1: Veg / Non-Veg ICMR Mode Toggle (Step 1, Before Sliders)
    document.querySelectorAll('[data-diet-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyIcmrModeBaseline(btn.dataset.dietMode);
        renderPlanView();
        renderShareView();
        renderRewardsPanel();
        if (state.fudaiPhase === 'analyzed') renderFudaiPanel();
        showToast(
          state.dietMode === 'veg'
            ? 'Switched to Pure Vegetarian (ICMR Table 1.2a: 72g P • 2,000 Kcal)'
            : 'Switched to Non-Vegetarian (ICMR Table 1.2b: 79g P • 2,000 Kcal)'
        );
      });
    });

    document.getElementById('reset-icmr-baseline-btn').addEventListener('click', () => {
      applyIcmrModeBaseline(state.dietMode);
      renderPlanView();
      renderRewardsPanel();
      if (state.fudaiPhase === 'analyzed') renderFudaiPanel();
      showToast(`Reset sliders to official ICMR ${state.dietMode === 'veg' ? '1.2a Veg' : '1.2b Non-Veg'} 2,000 Kcal plate`);
    });

    // Panel 1: 6 Coupled ICMR-NIN Sliders
    const sliderBindings = [
      { id: 'slider-icmr-kcal', key: 'kcal' },
      { id: 'protein-goal-slider', key: 'protein' },
      { id: 'slider-icmr-cereals', key: 'cereals' },
      { id: 'slider-icmr-fat', key: 'fat' },
      { id: 'slider-icmr-vegfruit', key: 'vegfruit' },
      { id: 'slider-icmr-sugar', key: 'sugar' }
    ];
    sliderBindings.forEach(({ id, key }) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener('input', (e) => {
        handleIcmrSliderChange(key, Number(e.target.value));
        renderPlanView();
        if (state.fudaiPhase === 'analyzed') renderFudaiPanel();
      });
    });

    document.getElementById('recommended-meals-grid').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-add-rec]');
      if (!btn) return;
      const meal = state.currentRecommendedMeals.find((m) => m.id === btn.dataset.addRec);
      if (meal) {
        addToBag({
          id: meal.id,
          name: meal.name,
          price: meal.price,
          tag: `ICMR ${meal.diet === 'veg' ? 'Veg' : 'Non-Veg'} • ${meal.protein}g P`
        });
      }
    });

    // Panel 2: Share Order with Friends
    document.getElementById('share-meal-selector').addEventListener('click', (e) => {
      const card = e.target.closest('[data-share-meal]');
      if (!card) return;
      state.selectedAaravShareMealId = card.dataset.shareMeal;
      renderShareView();
    });

    document.getElementById('friends-selector-bar').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-friend-toggle]');
      if (!btn) return;
      const fid = btn.dataset.friendToggle;
      if (state.invitedFriendIds.includes(fid)) {
        state.invitedFriendIds = state.invitedFriendIds.filter((x) => x !== fid);
      } else {
        state.invitedFriendIds.push(fid);
      }
      renderShareView();
    });

    // Panel 3: FudAI Click Photo (Camera), Upload Photo, Drag & Drop, Analyze Gate
    document.getElementById('open-camera-btn').addEventListener('click', startLiveCamera);
    document.getElementById('capture-shutter-btn').addEventListener('click', captureCameraShutter);
    document.getElementById('cancel-camera-btn').addEventListener('click', () => {
      stopCameraFeed();
      state.fudaiPhase = state.stagedDataUrl ? 'staged' : 'empty';
      renderFudaiPanel();
    });

    document.querySelectorAll('[data-sim-scene]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.simCameraSceneKey = btn.dataset.simScene;
        syncSimSceneChips();
      });
    });

    document.getElementById('toggle-byok-btn').addEventListener('click', () => {
      const drawer = document.getElementById('fudai-byok-drawer');
      drawer.style.display = drawer.style.display === 'none' ? 'block' : 'none';
    });

    // File Upload Input
    document.getElementById('fudai-file-upload').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      stopCameraFeed();
      const reader = new FileReader();
      reader.onload = (ev) => {
        stageImageForAnalysis(ev.target.result, `Uploaded Image (${file.name})`, file.name);
        showToast(`Uploaded "${file.name}" — now click Analyze with FudAI to check protein & earn +50 pts!`);
      };
      reader.readAsDataURL(file);
    });

    // Drag & Drop support on Empty Dropzone
    const dropzone = document.getElementById('fudai-empty-dropzone');
    dropzone.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropzone.classList.add('dragover');
    });
    dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
    dropzone.addEventListener('drop', (e) => {
      e.preventDefault();
      dropzone.classList.remove('dragover');
      const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (!file || !file.type.startsWith('image/')) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        stageImageForAnalysis(ev.target.result, `Dropped Image (${file.name})`, file.name);
        showToast(`Staged "${file.name}" — run FudAI analysis next to earn points!`);
      };
      reader.readAsDataURL(file);
    });

    // Stage Raw Test Photos (strictly unanalyzed — 0 points added until FudAI runs!)
    document.querySelectorAll('[data-stage-raw]').forEach((btn) => {
      btn.addEventListener('click', () => stageRawPreloadedAsset(btn.dataset.stageRaw));
    });

    document
      .getElementById('run-fudai-analysis-btn')
      .addEventListener('click', runFudaiAnalysisAndCreditPoints);

    document.getElementById('clear-staged-photo-btn').addEventListener('click', () => {
      state.stagedDataUrl = null;
      state.lastFudaiResult = null;
      state.fudaiPhase = 'empty';
      document.getElementById('fudai-file-upload').value = '';
      renderFudaiPanel();
    });

    // Panel 4: Claim Auto-Matched Offers & Switch Streak Cycle Preview
    document.getElementById('panel-rewards').addEventListener('click', (e) => {
      const cycleBtn = e.target.closest('[data-preview-upload-days]');
      if (cycleBtn) {
        state.totalUploadDays = Number(cycleBtn.dataset.previewUploadDays);
        renderRewardsPanel();
        const sch = getStreakDiscountSchedule(state.totalUploadDays);
        showToast(`Auto-discount updated to ${sch.activePct}% OFF (${sch.cycleLabel})`);
        return;
      }
      const btn = e.target.closest('.claim-mega-btn');
      if (!btn || btn.disabled) return;
      addToBag({
        id: btn.dataset.offerId,
        name: btn.dataset.offerName,
        price: Number(btn.dataset.offerPrice),
        tag: 'Daily-Meal Auto Offer'
      });
    });

    // Bag Drawer
    const openBag = () => {
      document.getElementById('drawer-backdrop').classList.add('open');
      document.getElementById('cart-drawer').classList.add('open');
    };
    const closeBag = () => {
      document.getElementById('drawer-backdrop').classList.remove('open');
      document.getElementById('cart-drawer').classList.remove('open');
    };

    document.getElementById('open-cart-btn').addEventListener('click', openBag);
    document.getElementById('close-cart-btn').addEventListener('click', closeBag);
    document.getElementById('drawer-backdrop').addEventListener('click', closeBag);

    document.getElementById('cart-body').addEventListener('click', (e) => {
      const rem = e.target.closest('[data-remove-bag]');
      if (!rem) return;
      state.bag = state.bag.filter((i) => i.id !== rem.dataset.removeBag);
      renderBag();
    });

    document.getElementById('cart-footer').addEventListener('click', (e) => {
      if (e.target.closest('#checkout-bag-btn')) {
        state.bag = [];
        renderBag();
        closeBag();
        showToast('Order confirmed for Aarav Sharma (Brahmaputra Hostel B-214)!');
      }
    });

    // Balanced Diet (i) info popover toggle
    const balanceInfoBtn = document.getElementById('balance-info-btn');
    const balanceInfoPop = document.getElementById('balance-info-popover');
    if (balanceInfoBtn && balanceInfoPop) {
      balanceInfoBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = balanceInfoPop.classList.toggle('open');
        balanceInfoBtn.setAttribute('aria-expanded', String(isOpen));
      });
      document.addEventListener('click', (e) => {
        if (!balanceInfoPop.contains(e.target) && e.target !== balanceInfoBtn) {
          balanceInfoPop.classList.remove('open');
          balanceInfoBtn.setAttribute('aria-expanded', 'false');
        }
      });
    }

    // Silent Background Swiggy MCP Product & Restaurant Auto-Search (Zero UI buttons)
    async function hydrateInstamartEssentials() {
      const grid = document.getElementById('instamart-essentials-grid');
      if (!grid || !window.SwiggyBgMCP) return;
      const query = state.dietMode === 'nonveg' ? 'milk eggs sprouts almonds fruit' : 'milk curd sprouts almonds fruit';
      const data = await window.SwiggyBgMCP.searchInstamartProducts(query, state.dietMode);
      const products = (data && Array.isArray(data.products) ? data.products : []).slice(0, 4);
      if (!products.length) return;
      grid.innerHTML = products
        .map(
          (p) => `
          <div class="restaurant-partner-row" style="margin-bottom: 0;">
            <div>
              <strong style="font-size: 13.5px;">${p.name}</strong>
              <div style="font-size: 12px; color: var(--text-muted);">${p.protein}g Protein • ${p.kcal} kcal • ${p.eta}</div>
            </div>
            <div style="text-align: right; flex-shrink: 0;">
              <div style="font-size: 14px; font-weight: 800;">₹${p.price}</div>
              <button
                type="button"
                class="btn-outline add-instamart-btn"
                data-im-id="${p.id}"
                data-im-name="${p.name}"
                data-im-price="${p.price}"
                style="padding: 5px 10px; font-size: 11px; margin-top: 4px;"
              >
                + Add
              </button>
            </div>
          </div>
        `
        )
        .join('');
    }

    async function hydrateBackgroundSwiggyData() {
      if (!window.SwiggyBgMCP) return;
      // 1. Resolve delivery address & past order profile silently
      const [addrData, restData] = await Promise.all([
        window.SwiggyBgMCP.getAddresses(),
        window.SwiggyBgMCP.searchRestaurants({ dietMode: state.dietMode })
      ]);
      window.SwiggyBgMCP.getFoodOrders();

      if (addrData && Array.isArray(addrData.addresses) && addrData.addresses[0]) {
        const locEl = document.querySelector('.swiggy-loc-addr');
        if (locEl) locEl.textContent = addrData.addresses[0].addressLine;
      }

      if (restData && Array.isArray(restData.restaurants) && restData.restaurants.length) {
        SWIGGY_HOME_RESTAURANTS.length = 0;
        restData.restaurants.forEach((r) => SWIGGY_HOME_RESTAURANTS.push(r));
        renderSwiggyHome();
      }

      await hydrateInstamartEssentials();
    }

    // Bind Instamart Essentials "+ Add" buttons
    const imGridEl = document.getElementById('instamart-essentials-grid');
    if (imGridEl) {
      imGridEl.addEventListener('click', (e) => {
        const btn = e.target.closest('.add-instamart-btn');
        if (!btn) return;
        addToBag({
          id: btn.dataset.imId,
          name: btn.dataset.imName,
          price: Number(btn.dataset.imPrice),
          tag: 'Swiggy Instamart'
        });
      });
    }

    // Bind FudAI Instamart gap-fix "+ Add from Instamart" button
    document.getElementById('panel-fudai').addEventListener('click', async (e) => {
      const btn = e.target.closest('#fudai-instamart-add-btn');
      if (!btn) return;
      if (window.SwiggyBgMCP) {
        const data = await window.SwiggyBgMCP.searchInstamartProducts(btn.dataset.imName, state.dietMode);
        const top = data && data.products && data.products[0];
        if (top) {
          addToBag({ id: top.id, name: top.name, price: top.price, tag: 'Swiggy Instamart' });
          return;
        }
      }
      addToBag({
        id: `im-gap-${Date.now()}`,
        name: btn.dataset.imName,
        price: Number(btn.dataset.imPrice),
        tag: 'Swiggy Instamart'
      });
    });

    // Refresh Instamart essentials silently whenever Veg/Non-Veg mode changes
    document.querySelectorAll('[data-diet-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        hydrateInstamartEssentials();
        if (window.SwiggyBgMCP) {
          window.SwiggyBgMCP.searchRestaurants({ dietMode: state.dietMode, vegOnly: state.dietMode === 'veg' });
        }
      });
    });

    // Silently place order via Swiggy Food MCP when user clicks Confirm Order
    document.getElementById('cart-footer').addEventListener('click', (e) => {
      if (e.target.closest('#checkout-bag-btn') && window.SwiggyBgMCP) {
        window.SwiggyBgMCP.placeFoodOrder({ addressId: 'addr_iitg_brahma_b214', confirmedByUser: true });
      }
    });

    renderSwiggyHome();
    renderPlanView();
    renderShareView();
    renderFudaiPanel();
    renderRewardsPanel();
    renderBag();
    setAppView('home'); // Start on authentic Swiggy UI; Student NutriAI opens when selected in top bar
    hydrateBackgroundSwiggyData();
  }

  init();
})();

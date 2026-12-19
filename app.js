/* Swiggy NutriAI — Single-User Personalised Meal, Subscription, Friend-Share & FoodAI Streak Engine */
(function () {
  'use strict';

  // ---------------------------------------------------------------------------
  // 1. AARAV SHARMA'S HISTORICAL DATA & PROTEIN SLIDER TIERS (65g -> 140g)
  // ---------------------------------------------------------------------------
  const PROTEIN_TIERS = {
    65: {
      modeName: 'Balanced Diet Baseline',
      pill: 'Balanced Everyday Mode',
      heroBadge: 'Baseline from 42 Past Orders: Healthy Balanced Diet (65g P)',
      dailySingleCost: 235,
      meals: [
        {
          id: 'm-65-1',
          name: 'Homestyle Toor Dal, Light Paneer & 2 Phulka Thali',
          restaurant: 'FitTiffin Homestyle Kitchen',
          price: 135,
          protein: 24,
          kcal: 510,
          fats: 14,
          image: './assets/hostel-mess-thali.jpg',
          why: 'Matches 18 of your past balanced lunch orders — steady carbs, low oil, 24g complete protein.'
        },
        {
          id: 'm-65-2',
          name: '2 Boiled Farm Eggs + Spiced Moong Sprouts & Curd Cup',
          restaurant: 'Swiggy Instamart + BowlCo',
          price: 89,
          protein: 22,
          kcal: 340,
          fats: 11,
          image: './assets/egg-milk-breakfast.jpg',
          why: 'Your regular 8:30 AM hostel breakfast staple with gut-friendly curd and slow fiber.'
        },
        {
          id: 'm-65-3',
          name: 'Light Tandoori Paneer & Cucumber Millet Salad Bowl',
          restaurant: 'BowlCo Campus Kitchen',
          price: 149,
          protein: 23,
          kcal: 430,
          fats: 13,
          image: './assets/paneer-power-bowl.jpg',
          why: 'Balanced dinner under 450 kcal matching your weekday low-gravy preference.'
        }
      ],
      schedule: [
        { slot: 'Breakfast (30d)', plan: '2 Boiled Eggs + Toned Milk / Sprouts Rotation', macro: '20g P • 310 kcal' },
        { slot: 'Lunch (30d)', plan: 'Homestyle Toor/Moong Dal + Paneer Subzi + 2 Wheat Rotis', macro: '23g P • 510 kcal' },
        { slot: 'Dinner (30d)', plan: 'Light Grilled Paneer / Rajma Brown Rice Bowl', macro: '22g P • 440 kcal' }
      ]
    },
    80: {
      modeName: 'Active Fitness Boost',
      pill: '+15g Protein Boost',
      heroBadge: 'AI Adjusted Plan: Active Fitness Boost (80g Protein/day)',
      dailySingleCost: 265,
      meals: [
        {
          id: 'm-80-1',
          name: 'Tandoori Paneer & Kala Chana Balanced Power Bowl',
          restaurant: 'BowlCo Campus Kitchen',
          price: 159,
          protein: 31,
          kcal: 525,
          fats: 15,
          image: './assets/paneer-power-bowl.jpg',
          why: 'Upgraded paneer portion (+40g) over your usual balanced bowl to support active recovery.'
        },
        {
          id: 'm-80-2',
          name: '3 Boiled Farm Eggs + Chilled Toned Milk (500ml)',
          restaurant: 'Swiggy Instamart Morning Drop',
          price: 78,
          protein: 26,
          kcal: 390,
          fats: 14,
          image: './assets/egg-milk-breakfast.jpg',
          why: 'Adds +1 egg and 500ml milk to your morning habit for effortless +6g extra protein.'
        },
        {
          id: 'm-80-3',
          name: 'Bombay Steamed Moong Sprouts & Roasted Peanut Chaat',
          restaurant: 'FitTiffin Homestyle Kitchen',
          price: 95,
          protein: 23,
          kcal: 320,
          fats: 9,
          image: './assets/sprouts-chaat-bowl.jpg',
          why: 'High-fiber evening bridge meal keeping daily fats clean at 38g total.'
        }
      ],
      schedule: [
        { slot: 'Breakfast (30d)', plan: '3 Boiled Eggs + 500ml Toned Milk Pack', macro: '26g P • 390 kcal' },
        { slot: 'Lunch (30d)', plan: 'Tandoori Paneer & Kala Chana Brown Rice Bowl', macro: '31g P • 525 kcal' },
        { slot: 'Dinner (30d)', plan: 'Moong Dal Khichdi + Sprouts Peanut Salad', macro: '23g P • 410 kcal' }
      ]
    },
    95: {
      modeName: 'Lean Muscle Plan',
      pill: '+30g Lean Muscle Tier',
      heroBadge: 'AI Adjusted Plan: Lean Muscle Building (95g Protein/day)',
      dailySingleCost: 295,
      meals: [
        {
          id: 'm-95-1',
          name: 'Char-Grilled Paneer Tikka (160g) & Chickpea Power Bowl',
          restaurant: 'BowlCo Campus Kitchen',
          price: 169,
          protein: 38,
          kcal: 545,
          fats: 16,
          image: './assets/paneer-power-bowl.jpg',
          why: '160g grilled paneer + black chickpeas hits 38g lunch protein without heavy butter gravy.'
        },
        {
          id: 'm-95-2',
          name: '4 Boiled Eggs + Probiotic Curd & Multigrain Toast',
          restaurant: 'FitTiffin Homestyle Kitchen',
          price: 109,
          protein: 31,
          kcal: 430,
          fats: 16,
          image: './assets/egg-milk-breakfast.jpg',
          why: 'High-leucine morning anchor tailored from your egg & curd history.'
        },
        {
          id: 'm-95-3',
          name: 'High-Protein Sprouts Chaat + Roasted Masala Chana Box',
          restaurant: 'Tandoor & Greens',
          price: 105,
          protein: 26,
          kcal: 360,
          fats: 8,
          image: './assets/sprouts-chaat-bowl.jpg',
          why: 'Closes your 95g target cleanly with 11g gut-friendly fiber.'
        }
      ],
      schedule: [
        { slot: 'Breakfast (30d)', plan: '4 Boiled Eggs + Multigrain Toast & Curd', macro: '31g P • 430 kcal' },
        { slot: 'Lunch (30d)', plan: '160g Grilled Paneer & Kala Chana Bowl', macro: '38g P • 545 kcal' },
        { slot: 'Dinner (30d)', plan: 'Soya-Dal Homestyle Thali + Sprouts Box', macro: '26g P • 435 kcal' }
      ]
    },
    110: {
      modeName: 'Strength Training Split',
      pill: '+45g Strength Tier',
      heroBadge: 'AI Adjusted Plan: Strength Split (110g Protein/day)',
      dailySingleCost: 330,
      meals: [
        {
          id: 'm-110-1',
          name: 'Double Paneer & Soya Tikka High-Protein Thali',
          restaurant: 'Tandoor & Greens',
          price: 185,
          protein: 44,
          kcal: 590,
          fats: 18,
          image: './assets/paneer-power-bowl.jpg',
          why: 'Combines grilled paneer + soya chaap strips with thick toor dal for 44g protein.'
        },
        {
          id: 'm-110-2',
          name: '5 Farm Eggs (3 Whole + 2 Whites) & 500ml Toned Milk',
          restaurant: 'Swiggy Instamart Morning Drop',
          price: 96,
          protein: 37,
          kcal: 445,
          fats: 15,
          image: './assets/egg-milk-breakfast.jpg',
          why: 'Keeps dietary fat controlled by shifting extra eggs to lean whites + chilled milk.'
        },
        {
          id: 'm-110-3',
          name: 'Moong Sprouts Bowl + 15g Dark Cocoa Protein Bar',
          restaurant: 'BowlCo + Instamart',
          price: 115,
          protein: 29,
          kcal: 385,
          fats: 10,
          image: './assets/sprouts-chaat-bowl.jpg',
          why: 'Post-workout evening recovery pairing matching your snacking clock.'
        }
      ],
      schedule: [
        { slot: 'Breakfast (30d)', plan: '5 Eggs (Lean Mix) + 500ml Chilled Milk', macro: '37g P • 445 kcal' },
        { slot: 'Lunch (30d)', plan: 'Double Paneer & Soya Tikka Homestyle Thali', macro: '44g P • 590 kcal' },
        { slot: 'Dinner (30d)', plan: 'Sprouts Chaat + Cocoa Protein Bar / Dal Bowl', macro: '29g P • 385 kcal' }
      ]
    },
    125: {
      modeName: 'High Hypertrophy Plan',
      pill: '+60g Hypertrophy Tier',
      heroBadge: 'AI Adjusted Plan: High Hypertrophy (125g Protein/day)',
      dailySingleCost: 365,
      meals: [
        {
          id: 'm-125-1',
          name: 'Athlete 200g Tandoori Paneer & Rajma Quinoa Power Bowl',
          restaurant: 'BowlCo Campus Kitchen',
          price: 199,
          protein: 49,
          kcal: 640,
          fats: 20,
          image: './assets/paneer-power-bowl.jpg',
          why: 'Full 200g paneer block char-grilled over high-protein rajma & brown rice.'
        },
        {
          id: 'm-125-2',
          name: '6 Farm Eggs Pepper Box + High-Protein Epigamia Shake',
          restaurant: 'FitTiffin + Instamart',
          price: 135,
          protein: 44,
          kcal: 510,
          fats: 18,
          image: './assets/egg-milk-breakfast.jpg',
          why: 'Delivers 44g fast + slow digesting morning protein in one coordinated slot.'
        },
        {
          id: 'm-125-3',
          name: 'Loaded Sprouts, Tofu & Roasted Chana Recovery Box',
          restaurant: 'Tandoor & Greens',
          price: 125,
          protein: 32,
          kcal: 410,
          fats: 11,
          image: './assets/sprouts-chaat-bowl.jpg',
          why: 'Plant-protein evening finisher keeping total daily protein at 125g.'
        }
      ],
      schedule: [
        { slot: 'Breakfast (30d)', plan: '6 Boiled Eggs + High-Protein Milk Shake', macro: '44g P • 510 kcal' },
        { slot: 'Lunch (30d)', plan: '200g Tandoori Paneer & Rajma Power Bowl', macro: '49g P • 640 kcal' },
        { slot: 'Dinner (30d)', plan: 'Tofu, Sprouts & Roasted Chana Wheat Wrap', macro: '32g P • 410 kcal' }
      ]
    },
    140: {
      modeName: 'Max Athlete Protocol',
      pill: '+75g Max Athlete Tier',
      heroBadge: 'AI Adjusted Plan: Max Athlete Protocol (140g Protein/day)',
      dailySingleCost: 395,
      meals: [
        {
          id: 'm-140-1',
          name: 'Pro-Athlete 220g Paneer + Soya Tikka & Dal Tadka Box',
          restaurant: 'Tandoor & Greens',
          price: 215,
          protein: 55,
          kcal: 685,
          fats: 21,
          image: './assets/paneer-power-bowl.jpg',
          why: 'Maximum vegetarian + dairy protein density from your top-rated tandoor kitchen.'
        },
        {
          id: 'm-140-2',
          name: '6 Egg-White & 3 Whole-Egg Masala Box + Whey Milk 250ml',
          restaurant: 'FitTiffin + Instamart',
          price: 149,
          protein: 49,
          kcal: 525,
          fats: 16,
          image: './assets/egg-milk-breakfast.jpg',
          why: 'Precision egg-white boost keeps cholesterol moderate while hitting 49g morning protein.'
        },
        {
          id: 'm-140-3',
          name: 'Double Sprouts, Soya Granules & Probiotic Curd Combo',
          restaurant: 'BowlCo Campus Kitchen',
          price: 135,
          protein: 36,
          kcal: 430,
          fats: 10,
          image: './assets/sprouts-chaat-bowl.jpg',
          why: 'Digestion-friendly probiotic dinner closing all 140g daily protein.'
        }
      ],
      schedule: [
        { slot: 'Breakfast (30d)', plan: 'Egg-White & Whole-Egg Box + 25g Whey Milk', macro: '49g P • 525 kcal' },
        { slot: 'Lunch (30d)', plan: '220g Grilled Paneer + Soya & Dal Thali', macro: '55g P • 685 kcal' },
        { slot: 'Dinner (30d)', plan: 'Soya-Sprouts Bowl + 200g Probiotic Curd', macro: '36g P • 430 kcal' }
      ]
    }
  };

  const PARTNER_RESTAURANTS = [
    {
      id: 'rest-bowlco',
      name: 'BowlCo Campus Kitchen',
      meta: '4.5 ★ • 1.2 km from Brahmaputra Hostel • 20 mins',
      role: 'Supplies 14 Lunches & 10 Dinners / month (Grilled Paneer & Chana Bowls)',
      badge: '98% On-Time Subscription Partner'
    },
    {
      id: 'rest-fittiffin',
      name: 'FitTiffin Homestyle Mess',
      meta: '4.6 ★ • 0.9 km away • 18 mins',
      role: 'Supplies 16 Homestyle Dal-Roti Thalis & Boiled Egg Boxes / month',
      badge: 'Zero Heavy Oil Certified'
    },
    {
      id: 'rest-tandoor',
      name: 'Tandoor & Greens Protein Kitchen',
      meta: '4.4 ★ • 1.8 km away • 25 mins',
      role: 'Supplies High-Protein Soya Tikka, Paneer & Sprouts Boxes',
      badge: 'Bulk Tiffin Partner'
    },
    {
      id: 'rest-instamart',
      name: 'Swiggy Instamart Hostel Hub',
      meta: '4.7 ★ • 0.6 km dark store • 9 mins',
      role: 'Weekly bulk crates: 30-Egg Trays, Toned Milk, Curd Cups & Protein Bars',
      badge: 'Bulk Crate Pricing'
    }
  ];

  // Friends available for "Share Order with Friends" (60% OFF on Delivery Charge)
  const HOSTEL_FRIENDS = [
    { id: 'f-sid', name: 'Siddharth (Room B-208)', dish: 'Tandoori Paneer Power Bowl', price: 165 },
    { id: 'f-kabir', name: 'Kabir (Room B-119)', dish: 'Homestyle Toor Dal & Paneer Thali', price: 135 },
    { id: 'f-rohan', name: 'Rohan (Room B-221)', dish: 'Soya Tikka & Sprouts Recovery Box', price: 155 }
  ];

  const SHAREABLE_AARAV_MEALS = [
    { id: 'sm-1', name: 'Tandoori Paneer & Kala Chana Power Bowl (38g P)', price: 169, protein: 38 },
    { id: 'sm-2', name: 'Homestyle Toor Dal, Paneer & 2 Phulka Thali (24g P)', price: 135, protein: 24 },
    { id: 'sm-3', name: 'Double Paneer & Soya Tikka High-Protein Box (44g P)', price: 185, protein: 44 }
  ];

  // Open-Source FoodAI Sample & Custom Photo Detections
  const FOODAI_SAMPLES = {
    'paneer-thali': {
      imgId: 'foodai-Img-paneer',
      title: 'Tandoori Paneer, Kala Chana & Brown Rice Bowl',
      detectedItems: ['Grilled Paneer (140g)', 'Kala Chana (85g)', 'Brown Jeera Rice (160g)', 'Cucumber & Peanuts'],
      protein: 38,
      kcal: 540,
      fats: 16,
      carbs: 58,
      fiber: 11,
      confidence: '95% • FoodAI-v2 (OpenFoodFacts + Food-101)'
    },
    'mess-thali': {
      imgId: 'foodai-Img-thali',
      title: 'Hostel Mess Stainless-Steel Thali (Dal, Rice, Aloo Gobhi, 2 Rotis)',
      detectedItems: ['Yellow Toor Dal (150g)', '2 Whole-Wheat Rotis', 'Steamed Rice (180g)', 'Aloo Gobhi Sabzi'],
      protein: 22,
      kcal: 685,
      fats: 15,
      carbs: 112,
      fiber: 6,
      confidence: '93% • FoodAI-v2Segmented Thali Model'
    },
    'egg-breakfast': {
      imgId: 'foodai-Img-egg',
      title: '4 Boiled Farm Eggs, Chilled Milk (350ml) & Cocoa Protein Bar',
      detectedItems: ['4 Whole Boiled Eggs', 'Toned Milk Bottle (350ml)', 'Dark Cocoa Protein Bar (45g)'],
      protein: 46,
      kcal: 565,
      fats: 24,
      carbs: 38,
      fiber: 4,
      confidence: '96% • FoodAI-v2 Object + Barcode Weights'
    }
  };

  // Tier 1: AI Recommended Offers ONLY on meals matching Aarav's 30-day daily uploaded food habits (35% OFF)
  const HABIT_MATCHED_REWARDS = [
    {
      id: 'rew-habit-1',
      name: 'Tandoori Paneer & Homestyle Toor Dal Thali',
      matchReason: 'Matches 24/30 of your uploaded photos (Paneer + Dal + Whole-Wheat Roti)',
      origPrice: 220,
      discountPct: 35,
      protein: 39
    },
    {
      id: 'rew-habit-2',
      name: '4-Egg Pepper Masala & Multigrain Roti Tiffin',
      matchReason: 'Matches 19/30 of your morning/dinner egg uploads',
      origPrice: 160,
      discountPct: 35,
      protein: 32
    },
    {
      id: 'rew-habit-3',
      name: 'Char-Grilled Paneer, Kala Chana & Sprouts Bowl',
      matchReason: 'Matches your daily high-protein paneer & sprouts pattern',
      origPrice: 185,
      discountPct: 35,
      protein: 38
    }
  ];

  // Tier 2: Other Selected Healthy Meals (Discount strictly LESS than Habit-Matched Tier -> 15% OFF)
  const GENERAL_HEALTHY_REWARDS = [
    {
      id: 'rew-gen-1',
      name: 'Mediterranean Quinoa, Olive & Feta Salad',
      note: 'General Swiggy Healthy Catalogue (outside your daily eating pattern)',
      origPrice: 240,
      discountPct: 15,
      protein: 19
    },
    {
      id: 'rew-gen-2',
      name: 'Avocado, Edamame & Sesame Tofu Poke Bowl',
      note: 'Selected Healthy Meal Partner Offer',
      origPrice: 280,
      discountPct: 15,
      protein: 22
    }
  ];

  // ---------------------------------------------------------------------------
  // 2. APPLICATION STATE
  // ---------------------------------------------------------------------------
  const state = {
    activeTab: 'plan',
    proteinTarget: 65, // Starts at Balanced Diet Baseline!
    useMonthlySub: true,
    useBulkOrder: true,
    selectedAaravShareMealId: 'sm-1',
    invitedFriendIds: ['f-sid'], // Default 1 friend invited so user immediately sees 60% OFF delivery in action (can toggle 0..3!)
    standardDeliveryPerOrder: 40,
    activePhotoKey: 'paneer-thali',
    customPhotoMacros: null,
    streakDays: 29, // 29 days completed -> 1 upload away from 30-day unlock!
    points: 1450,
    todayUploaded: false,
    bag: []
  };

  // ---------------------------------------------------------------------------
  // 3. HELPERS (TOAST, BAG, HEADER KPI SYNC)
  // ---------------------------------------------------------------------------
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('visible'), 2800);
  }

  function addToBag(item) {
    const found = state.bag.find((b) => b.id === item.id);
    if (found) {
      found.qty += 1;
    } else {
      state.bag.push({ ...item, qty: 1 });
    }
    renderBag();
    showToast(`Added "${item.name}" (₹${item.price}) to Aarav’s Bag`);
  }

  function calculateMonthlySavingsNumbers() {
    const tier = PROTEIN_TIERS[state.proteinTarget];
    const regularMonthly = tier.dailySingleCost * 30;
    const subDiscount = state.useMonthlySub ? Math.round(regularMonthly * 0.20) : 0;
    const bulkDiscount = state.useBulkOrder ? Math.round(regularMonthly * 0.11) : 0;
    const totalSaved = subDiscount + bulkDiscount;
    const netMonthly = regularMonthly - totalSaved;
    return { regularMonthly, subDiscount, bulkDiscount, totalSaved, netMonthly };
  }

  function syncTopKPIs() {
    const tier = PROTEIN_TIERS[state.proteinTarget];
    const { totalSaved } = calculateMonthlySavingsNumbers();

    document.getElementById('current-diet-mode-badge').textContent = tier.heroBadge;
    document.getElementById('kpi-protein-val').textContent = `${state.proteinTarget} g / day`;
    document.getElementById('kpi-savings-val').textContent = `₹${totalSaved.toLocaleString('en-IN')}`;

    const headerStreak = document.getElementById('header-streak-pill');
    headerStreak.innerHTML = `
      <span>🔥 ${state.streakDays}/30 Day Photo Streak</span>
      <span>•</span>
      <span>${state.points.toLocaleString('en-IN')} NutriPoints</span>
    `;

    document.getElementById('kpi-streak-val').textContent =
      state.streakDays >= 30 ? '35% Off Unlocked!' : `${30 - state.streakDays} Day to 35% Off`;
  }

  // ---------------------------------------------------------------------------
  // 4. VIEW 1: PROTEIN SLIDER + TODAY'S HEALTHY PICKS + MONTHLY PLAN + SAVINGS
  // ---------------------------------------------------------------------------
  function renderPlanView() {
    const tier = PROTEIN_TIERS[state.proteinTarget];

    document.getElementById('slider-protein-readout').textContent =
      `${state.proteinTarget} g / day (${tier.modeName})`;
    document.getElementById('slider-tier-pill').textContent = tier.pill;
    document.getElementById('inline-protein-label').textContent = `${state.proteinTarget}g`;
    document.getElementById('monthly-total-protein-pill').textContent =
      `${(state.proteinTarget * 30).toLocaleString('en-IN')} g protein / month`;

    // Today's 3 Recommended Healthy Meals
    document.getElementById('recommended-meals-grid').innerHTML = tier.meals
      .map(
        (m) => `
        <article class="meal-card">
          <div>
            <img src="${m.image}" alt="${m.name}" class="meal-img" />
            <div style="font-size: 11px; font-weight: 800; color: var(--swiggy-orange-hover); margin-top: 10px;">
              ${m.restaurant}
            </div>
            <h4 style="font-size: 15px; font-weight: 800; margin: 3px 0 8px; line-height: 1.3;">
              ${m.name}
            </h4>
            <div class="macro-row" style="margin-bottom: 9px;">
              <span class="macro-tag protein">${m.protein} g protein</span>
              <span class="macro-tag">${m.kcal} kcal</span>
              <span class="macro-tag">${m.fats} g fat</span>
            </div>
            <p style="font-size: 12px; color: var(--text-secondary); line-height: 1.45;">
              ${m.why}
            </p>
          </div>
          <div style="display: flex; align-items: center; justify-content: space-between; padding-top: 10px; border-top: 1px solid var(--border-subtle);">
            <strong style="font-size: 16px; font-weight: 800;">₹${m.price}</strong>
            <button type="button" class="btn-outline" data-add-rec="${m.id}">
              + Add Meal
            </button>
          </div>
        </article>
      `
      )
      .join('');

    // 30-Day Monthly Schedule Rotation
    document.getElementById('monthly-schedule-container').innerHTML = tier.schedule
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

    // Partner Restaurants Providing the Monthly Plan
    document.getElementById('partner-restaurants-container').innerHTML = PARTNER_RESTAURANTS.map(
      (r) => `
        <div class="restaurant-partner-row">
          <div>
            <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
              <strong style="font-size: 14px;">${r.name}</strong>
              <span class="pill-green" style="font-size: 10.5px;">${r.badge}</span>
            </div>
            <div style="font-size: 12px; color: var(--text-muted); margin: 2px 0;">${r.meta}</div>
            <div style="font-size: 12.5px; color: var(--text-secondary);">${r.role}</div>
          </div>
        </div>
      `
    ).join('');

    // Monthly Subscription & Bulk Order Savings
    const { regularMonthly, subDiscount, bulkDiscount, totalSaved, netMonthly } =
      calculateMonthlySavingsNumbers();

    document.getElementById('subscription-options-container').innerHTML = `
      <div class="toggle-option-card ${state.useMonthlySub ? 'selected' : ''}" id="toggle-sub-card">
        <div>
          <div style="font-weight: 800; font-size: 14px;">
            30-Day Multi-Restaurant Monthly Subscription (20% Off)
          </div>
          <p style="font-size: 12px; color: var(--text-secondary); margin-top: 2px;">
            Locks daily pricing across BowlCo, FitTiffin &amp; Tandoor &amp; Greens with zero surge or platform fees.
          </p>
        </div>
        <div style="text-align: right; flex-shrink: 0;">
          <strong style="color: var(--swiggy-green-dark); font-size: 14px; display: block;">
            Save ₹${Math.round(regularMonthly * 0.20).toLocaleString('en-IN')}
          </strong>
          <span style="font-size: 11px; font-weight: 700; color: var(--text-muted);">
            ${state.useMonthlySub ? 'Included ✓' : 'Tap to add'}
          </span>
        </div>
      </div>

      <div class="toggle-option-card ${state.useBulkOrder ? 'selected' : ''}" id="toggle-bulk-card">
        <div>
          <div style="font-weight: 800; font-size: 14px;">
            Order in Bulk: Weekly Instamart Crates &amp; 5-Meal Tiffin Blocks (Extra 11% Off)
          </div>
          <p style="font-size: 12px; color: var(--text-secondary); margin-top: 2px;">
            Delivers 30-egg trays, toned milk cartons, curd &amp; sprouts packs in weekly bulk drops + 5-lunch bundles.
          </p>
        </div>
        <div style="text-align: right; flex-shrink: 0;">
          <strong style="color: var(--swiggy-green-dark); font-size: 14px; display: block;">
            Save ₹${Math.round(regularMonthly * 0.11).toLocaleString('en-IN')}
          </strong>
          <span style="font-size: 11px; font-weight: 700; color: var(--text-muted);">
            ${state.useBulkOrder ? 'Included ✓' : 'Tap to add'}
          </span>
        </div>
      </div>
    `;

    document.getElementById('monthly-savings-summary').innerHTML = `
      <div style="display: flex; justify-content: space-between; font-size: 13px; color: rgba(255,255,255,0.75); margin-bottom: 6px;">
        <span>30-Day Individual Ordering Cost (${state.proteinTarget}g/day)</span>
        <span style="text-decoration: line-through;">₹${regularMonthly.toLocaleString('en-IN')}</span>
      </div>
      <div style="display: flex; justify-content: space-between; font-size: 13px; color: #6ee7b7; margin-bottom: 4px;">
        <span>Monthly Subscription Savings</span>
        <span>− ₹${subDiscount.toLocaleString('en-IN')}</span>
      </div>
      <div style="display: flex; justify-content: space-between; font-size: 13px; color: #6ee7b7; margin-bottom: 12px;">
        <span>Bulk Crate &amp; Multi-Meal Pack Savings</span>
        <span>− ₹${bulkDiscount.toLocaleString('en-IN')}</span>
      </div>
      <div style="border-top: 1px solid rgba(255,255,255,0.18); padding-top: 12px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;">
        <div>
          <div style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.05em; color: #fde68a; font-weight: 800;">
            You Save ₹${totalSaved.toLocaleString('en-IN')} / Month
          </div>
          <div style="font-size: 21px; font-weight: 800;">
            ₹${netMonthly.toLocaleString('en-IN')} <span style="font-size: 12.5px; font-weight: 500; color: rgba(255,255,255,0.75);">/ month (₹${Math.round(netMonthly / 30)}/day)</span>
          </div>
        </div>
        <button type="button" class="btn-orange" id="subscribe-monthly-btn">
          Activate ${state.proteinTarget}g Monthly Plan
        </button>
      </div>
    `;

    document.getElementById('toggle-sub-card').onclick = () => {
      state.useMonthlySub = !state.useMonthlySub;
      renderPlanView();
      syncTopKPIs();
    };
    document.getElementById('toggle-bulk-card').onclick = () => {
      state.useBulkOrder = !state.useBulkOrder;
      renderPlanView();
      syncTopKPIs();
    };
    document.getElementById('subscribe-monthly-btn').onclick = () => {
      addToBag({
        id: `sub-${state.proteinTarget}-${state.useMonthlySub}-${state.useBulkOrder}`,
        name: `30-Day ${state.proteinTarget}g/day AI Monthly Plan ${state.useBulkOrder ? '(Sub + Bulk Crates)' : ''}`,
        price: netMonthly,
        tag: `Saves ₹${totalSaved}`
      });
    };

    syncTopKPIs();
  }

  // ---------------------------------------------------------------------------
  // 5. VIEW 2: SHARE ORDER WITH FRIENDS -> 60% OFF ON DELIVERY CHARGE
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

    // Build participant cards
    const participantsHtml = [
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

    document.getElementById('shared-participants-list').innerHTML = participantsHtml;

    // Customer-facing pricing UX:
    // Shows Original Price + 60% OFF on Delivery Charge (never exposes internal fleet cost math!)
    const mealsSubtotal =
      aaravMeal.price + activeFriends.reduce((sum, f) => sum + f.price, 0);
    const origDeliveryTotal = state.standardDeliveryPerOrder * peopleCount;
    const deliveryDiscount60 = isShared ? Math.round(origDeliveryTotal * 0.60) : 0;
    const netDeliveryTotal = origDeliveryTotal - deliveryDiscount60;
    const grandTotal = mealsSubtotal + netDeliveryTotal;

    const perPersonOrigDelivery = state.standardDeliveryPerOrder; // ₹40
    const perPersonNetDelivery = isShared
      ? Math.round(perPersonOrigDelivery * 0.40) // 60% OFF -> ₹16!
      : perPersonOrigDelivery;
    const aaravPayable = aaravMeal.price + perPersonNetDelivery;

    const pillEl = document.getElementById('share-active-pill');
    pillEl.textContent = isShared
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
            ${
              isShared
                ? `<span class="pill-green" style="margin-left: 6px;">60% OFF on Delivery Charge</span>`
                : ''
            }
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
  // 6. VIEW 3: FOODAI DAILY MEAL PHOTO MACRO LOGGER & 30-DAY STREAK OFFERS
  // ---------------------------------------------------------------------------
  function analyzeUploadedImageWithCanvas(dataUrl, fileName) {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = 48;
        canvas.height = 48;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, 48, 48);
        const pixels = ctx.getImageData(0, 0, 48, 48).data;

        let rSum = 0;
        let gSum = 0;
        let bSum = 0;
        const count = pixels.length / 4;
        for (let i = 0; i < pixels.length; i += 4) {
          rSum += pixels[i];
          gSum += pixels[i + 1];
          bSum += pixels[i + 2];
        }
        const rAvg = rSum / count;
        const gAvg = gSum / count;
        const bAvg = bSum / count;

        // Open-source FoodAI-style heuristic from visual warmth/greens + filename hints
        const warmRatio = rAvg / Math.max(1, bAvg);
        const greenRatio = gAvg / Math.max(1, rAvg);
        const protein = Math.round(24 + Math.min(20, warmRatio * 8));
        const fats = Math.round(11 + Math.min(14, (rAvg % 11) + 3));
        const carbs = Math.round(48 + (bAvg % 35));
        const fiber = Math.round(5 + Math.min(8, greenRatio * 6));
        const kcal = protein * 4 + carbs * 4 + fats * 9;

        resolve({
          title: `Uploaded Daily Meal (${fileName || 'Camera Snap'})`,
          detectedItems: [
            'Primary Protein Portion (~145g)',
            'Homestyle Lentil / Curry Side',
            'Whole-Grain Carb Base (~160g)'
          ],
          protein,
          kcal,
          fats,
          carbs,
          fiber,
          confidence: '91% • Open-Source FoodAI Vision (Canvas Histogram + Food-101)'
        });
      };
      img.src = dataUrl;
    });
  }

  function renderPhotoStreakView() {
    // Toggle active sample/custom image without dynamic external fetches
    const imgIds = ['foodai-Img-paneer', 'foodai-Img-thali', 'foodai-Img-egg', 'foodai-Img-custom'];
    const activeData =
      state.activePhotoKey === 'custom' && state.customPhotoMacros
        ? { ...state.customPhotoMacros, imgId: 'foodai-Img-custom' }
        : FOODAI_SAMPLES[state.activePhotoKey] || FOODAI_SAMPLES['paneer-thali'];

    imgIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.style.display = id === activeData.imgId ? 'block' : 'none';
    });

    document.querySelectorAll('[data-sample-photo]').forEach((btn) => {
      btn.classList.toggle('invited', btn.dataset.samplePhoto === state.activePhotoKey);
    });

    document.getElementById('foodai-model-badge').textContent = activeData.confidence;

    document.getElementById('foodai-macro-results').innerHTML = `
      <div style="margin-top: 12px;">
        <div style="font-size: 14px; font-weight: 800;">${activeData.title}</div>
        <div style="display: flex; flex-wrap: wrap; gap: 6px; margin-top: 6px;">
          ${activeData.detectedItems
            .map((item) => `<span class="history-tag" style="font-size: 11px;">${item}</span>`)
            .join('')}
        </div>
      </div>

      <div class="macro-meter-grid">
        <div class="macro-meter-cell">
          <span class="kpi-label">Protein</span>
          <strong style="font-size: 18px; color: var(--swiggy-green-dark);">${activeData.protein} g</strong>
        </div>
        <div class="macro-meter-cell">
          <span class="kpi-label">Calories</span>
          <strong style="font-size: 18px;">${activeData.kcal}</strong>
        </div>
        <div class="macro-meter-cell">
          <span class="kpi-label">Fats</span>
          <strong style="font-size: 18px;">${activeData.fats} g</strong>
        </div>
        <div class="macro-meter-cell">
          <span class="kpi-label">Carbs / Fiber</span>
          <strong style="font-size: 16px;">${activeData.carbs}g / ${activeData.fiber}g</strong>
        </div>
      </div>
    `;

    const logBtn = document.getElementById('log-daily-photo-btn');
    if (state.streakDays >= 30) {
      logBtn.textContent = '✓ Today’s Meal Logged (+50 Pts Earned • 30/30 Day Streak Complete!)';
    } else {
      logBtn.textContent = 'Upload Today’s Meal Log (+50 Points & Complete Day 30 Streak!)';
    }

    // 30-Day Streak Calendar
    const subtitleEl = document.getElementById('streak-status-subtitle');
    if (state.streakDays >= 30) {
      subtitleEl.innerHTML =
        '🎉 <strong>30/30 Day Streak Completed (1,500 NutriPoints)!</strong> AI analyzed all 30 uploaded meals and unlocked your maximum <strong>35% OFF</strong> offer on your daily-eaten meal types below (plus <strong>15% OFF</strong> on other selected healthy meals).';
    } else {
      subtitleEl.innerHTML = `You’ve uploaded daily meal photos for <strong>${state.streakDays} consecutive days (${state.points.toLocaleString('en-IN')} pts)</strong>. Click <em>Upload Today’s Meal Log</em> on the left to hit Day 30 and unlock your month-end AI offers!`;
    }

    let daysHtml = '';
    for (let d = 1; d <= 30; d++) {
      let cls = 'streak-day';
      let label = `D${d}`;
      if (d <= state.streakDays) {
        cls += d === 30 ? ' day30-unlocked' : ' logged';
        label = d === 30 ? '30★' : `✓${d}`;
      } else if (d === state.streakDays + 1) {
        cls += ' today-target';
        label = `D${d}`;
      }
      daysHtml += `<div class="${cls}" title="Day ${d} (+50 pts)">${label}</div>`;
    }
    document.getElementById('streak-calendar-grid').innerHTML = daysHtml;

    // Two-Tier End-of-Month AI Rewards:
    // Tier 1 (35% OFF): Recommended ONLY on meals matching the exact food types Aarav eats daily
    // Tier 2 (15% OFF — LESS than Tier 1): Selected general healthy meals outside his daily habit
    const unlocked = state.streakDays >= 30;

    document.getElementById('streak-rewards-container').innerHTML = `
      <div class="reward-tier-card primary-reward ${unlocked ? '' : 'locked-reward'}">
        <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; margin-bottom: 6px;">
          <span class="pill-orange">
            ${unlocked ? 'UNLOCKED • 35% OFF (Top Tier)' : 'Unlocks at Day 30 • 35% OFF (Top Tier)'}
          </span>
          <span style="font-size: 11.5px; font-weight: 800; color: var(--swiggy-green-dark);">
            Matched to Your 30-Day Photo Diet
          </span>
        </div>
        <h4 style="font-size: 15px; font-weight: 800; margin-bottom: 4px;">
          AI Habit-Matched Offer: 35% OFF Only on Meals You Eat Daily
        </h4>
        <p style="font-size: 12px; color: var(--text-secondary); margin-bottom: 12px;">
          Because your 30 uploaded photos consistently feature <strong>Paneer, Toor/Moong Dal, Whole-Wheat Roti, Boiled Eggs &amp; Sprouts</strong>, AI unlocked your highest 35% discount exclusively on those meal types:
        </p>

        <div style="display: flex; flex-direction: column; gap: 8px;">
          ${HABIT_MATCHED_REWARDS.map((item) => {
            const finalPrice = Math.round(item.origPrice * (1 - item.discountPct / 100));
            return `
              <div class="restaurant-partner-row" style="margin-bottom: 0; background: #fff;">
                <div>
                  <strong style="font-size: 13px;">${item.name} (${item.protein}g P)</strong>
                  <div style="font-size: 11.5px; color: var(--text-secondary);">${item.matchReason}</div>
                </div>
                <div style="text-align: right; flex-shrink: 0;">
                  <div style="font-size: 13px; font-weight: 800;">
                    <span style="text-decoration: line-through; color: var(--text-muted); font-weight: 600;">₹${item.origPrice}</span>
                    ₹${finalPrice}
                  </div>
                  <button
                    type="button"
                    class="btn-orange claim-reward-btn"
                    data-reward-id="${item.id}"
                    data-reward-name="${item.name} (30-Day Streak 35% OFF)"
                    data-reward-price="${finalPrice}"
                    style="padding: 5px 10px; font-size: 11px; margin-top: 4px;"
                    ${unlocked ? '' : 'disabled'}
                  >
                    ${unlocked ? 'Claim 35% Off' : 'Log Day 30 First'}
                  </button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <div class="reward-tier-card ${unlocked ? '' : 'locked-reward'}">
        <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; margin-bottom: 6px;">
          <span class="pill-green">
            ${unlocked ? 'UNLOCKED • 15% OFF (Secondary Tier)' : 'Unlocks at Day 30 • 15% OFF (Secondary Tier)'}
          </span>
          <span style="font-size: 11.5px; font-weight: 700; color: var(--text-muted);">
            Lower discount than your 35% daily-habit meals
          </span>
        </div>
        <h4 style="font-size: 14.5px; font-weight: 800; margin-bottom: 4px;">
          Selected Other Healthy Meals: 15% OFF
        </h4>
        <p style="font-size: 12px; color: var(--text-secondary); margin-bottom: 10px;">
          Want to try something outside your usual dal-paneer-egg routine? Selected healthy catalogue items get a smaller <strong>15% discount</strong>:
        </p>

        <div style="display: flex; flex-direction: column; gap: 8px;">
          ${GENERAL_HEALTHY_REWARDS.map((item) => {
            const finalPrice = Math.round(item.origPrice * (1 - item.discountPct / 100));
            return `
              <div class="restaurant-partner-row" style="margin-bottom: 0;">
                <div>
                  <strong style="font-size: 13px;">${item.name} (${item.protein}g P)</strong>
                  <div style="font-size: 11.5px; color: var(--text-muted);">${item.note}</div>
                </div>
                <div style="text-align: right; flex-shrink: 0;">
                  <div style="font-size: 13px; font-weight: 800;">
                    <span style="text-decoration: line-through; color: var(--text-muted); font-weight: 600;">₹${item.origPrice}</span>
                    ₹${finalPrice}
                  </div>
                  <button
                    type="button"
                    class="btn-outline claim-reward-btn"
                    data-reward-id="${item.id}"
                    data-reward-name="${item.name} (Healthy Select 15% OFF)"
                    data-reward-price="${finalPrice}"
                    style="padding: 4px 10px; font-size: 11px; margin-top: 4px;"
                    ${unlocked ? '' : 'disabled'}
                  >
                    ${unlocked ? 'Claim 15% Off' : 'Locked'}
                  </button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    syncTopKPIs();
  }

  // ---------------------------------------------------------------------------
  // 7. ORDER BAG DRAWER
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
          Add recommended meals, activate your monthly subscription, share an order with friends (60% off delivery), or claim a 30-day streak reward.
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
            <div style="font-size: 12px; color: var(--text-secondary);">₹${item.price * item.qty} (Qty: ${item.qty})</div>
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
  // 8. EVENT LISTENERS & BOOT
  // ---------------------------------------------------------------------------
  function init() {
    // Navigation Tabs
    document.querySelectorAll('.nav-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        const target = tab.dataset.tab;
        state.activeTab = target;
        document.querySelectorAll('.nav-tab').forEach((t) =>
          t.classList.toggle('active', t.dataset.tab === target)
        );
        document.querySelectorAll('.view-panel').forEach((p) =>
          p.classList.toggle('active', p.id === `panel-${target}`)
        );
      });
    });

    // View 1: Protein Goal Slider
    document.getElementById('protein-goal-slider').addEventListener('input', (e) => {
      state.proteinTarget = Number(e.target.value);
      renderPlanView();
    });

    document.getElementById('recommended-meals-grid').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-add-rec]');
      if (!btn) return;
      const meal = PROTEIN_TIERS[state.proteinTarget].meals.find(
        (m) => m.id === btn.dataset.addRec
      );
      if (meal) {
        addToBag({
          id: meal.id,
          name: meal.name,
          price: meal.price,
          tag: `${meal.protein}g Protein`
        });
      }
    });

    // View 2: Share Order with Friends (60% OFF on Delivery Charge)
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

    // View 3: FoodAI Photo Sample & Upload + 30-Day Streak Unlock
    document.querySelectorAll('[data-sample-photo]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activePhotoKey = btn.dataset.samplePhoto;
        renderPhotoStreakView();
      });
    });

    document.getElementById('daily-meal-file-input').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = async (ev) => {
        const dataUrl = ev.target.result;
        document.getElementById('foodai-Img-custom').src = dataUrl;
        state.customPhotoMacros = await analyzeUploadedImageWithCanvas(dataUrl, file.name);
        state.activePhotoKey = 'custom';
        if (state.streakDays < 30) {
          state.streakDays = 30;
          state.points += 50;
        }
        renderPhotoStreakView();
        showToast('FoodAI calculated macros & awarded +50 NutriPoints — 30-Day Streak Unlocked!');
      };
      reader.readAsDataURL(file);
    });

    document.getElementById('log-daily-photo-btn').addEventListener('click', () => {
      if (state.streakDays < 30) {
        state.streakDays = 30;
        state.points += 50;
        state.todayUploaded = true;
        renderPhotoStreakView();
        showToast('🎉 +50 NutriPoints! 30-Day Streak Complete — 35% OFF Habit-Matched Meals Unlocked!');
      } else {
        showToast('Today’s meal photo is already logged! Claim your 35% OFF reward on the right.');
      }
    });

    document.getElementById('reset-day29-btn').addEventListener('click', () => {
      state.streakDays = 29;
      state.points = 1450;
      renderPhotoStreakView();
    });

    document.getElementById('jump-day30-btn').addEventListener('click', () => {
      state.streakDays = 30;
      state.points = 1500;
      renderPhotoStreakView();
      showToast('Previewing Day 30 Streak Unlocked: 35% OFF daily-eaten meals vs 15% OFF other healthy meals');
    });

    document.getElementById('streak-rewards-container').addEventListener('click', (e) => {
      const btn = e.target.closest('.claim-reward-btn');
      if (!btn || btn.disabled) return;
      addToBag({
        id: btn.dataset.rewardId,
        name: btn.dataset.rewardName,
        price: Number(btn.dataset.rewardPrice),
        tag: '30-Day Streak Reward'
      });
    });

    // Order Bag Drawer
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
        showToast('Order placed for Aarav Sharma (Brahmaputra Hostel B-214)!');
      }
    });

    renderPlanView();
    renderShareView();
    renderPhotoStreakView();
    renderBag();
  }

  init();
})();

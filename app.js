/* Swiggy NutriAI — Single-User Personalised Engine + Strict FudAI Camera/Upload Gate + Separate 30-Day Huge Offers Vault */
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

  // Huge 30-Day Continuous Streak Personalised Offers (Visible in Separate Panel 4!)
  const MEGA_PERSONALISED_OFFERS = [
    {
      id: 'mega-1',
      ribbon: 'FLAT 65% OFF • Daily Habit Match #1',
      name: 'Tandoori Paneer & Homestyle Toor Dal Power Thali (39g P)',
      why: '24 of your 30 continuous FudAI uploads featured Grilled Paneer, Toor Dal & Whole-Wheat Rotis.',
      origPrice: 240,
      offerPrice: 84,
      savingsLabel: 'Save ₹156 per order (Valid on 5 orders)'
    },
    {
      id: 'mega-2',
      ribbon: 'FLAT ₹1,600 OFF • 30-Day Finisher Pass',
      name: 'Next Month Personalised High-Protein Subscription Pass',
      why: 'Extra streak-finisher grant stacked on top of your BowlCo + FitTiffin monthly protein plan.',
      origPrice: 4864,
      offerPrice: 3264,
      savingsLabel: 'Instant ₹1,600 Month-End Loyalty Grant'
    },
    {
      id: 'mega-3',
      ribbon: 'FLAT 60% OFF • Morning Protein Habit',
      name: '6-Egg Pepper Masala, Multigrain Toast & Toned Milk Pack (43g P)',
      why: '19 of your 30 FudAI uploads logged Boiled Farm Eggs & Milk for morning recovery.',
      origPrice: 180,
      offerPrice: 72,
      savingsLabel: 'Save ₹108 per breakfast box'
    },
    {
      id: 'mega-4',
      ribbon: 'FLAT 60% OFF • Evening Recovery Match',
      name: 'Char-Grilled Paneer, Kala Chana & Moong Sprouts Bowl (38g P)',
      why: '17 of your 30 FudAI analyses included Kala Chana & Steamed Moong Sprouts.',
      origPrice: 195,
      offerPrice: 78,
      savingsLabel: 'Save ₹117 per bowl'
    }
  ];

  const SECONDARY_HEALTHY_OFFERS = [
    {
      id: 'sec-1',
      name: 'Mediterranean Quinoa, Olive & Feta Salad (19g P)',
      note: 'General Swiggy Healthy Catalogue (outside your 30-day daily habit profile)',
      origPrice: 240,
      offerPrice: 204,
      pct: 15
    },
    {
      id: 'sec-2',
      name: 'Avocado, Edamame & Sesame Tofu Poke Bowl (22g P)',
      note: 'Selected Healthy Partner Dish (smaller discount than your 60–65% habit matches)',
      origPrice: 280,
      offerPrice: 238,
      pct: 15
    }
  ];

  // ---------------------------------------------------------------------------
  // 2. STRICT APPLICATION STATE
  //    Notice: NO image is pre-uploaded or pre-analyzed! Points start at 0 today
  //    (29/30 continuous days) and ONLY increment after upload + FudAI analysis!
  // ---------------------------------------------------------------------------
  const state = {
    activeTab: 'plan',
    proteinTarget: 65,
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
    totalPoints: 1450,

    cameraStream: null,
    simCameraAnimId: null,
    simCameraSceneKey: 'thali',
    bag: []
  };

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
      <span>${state.continuousStreakDays >= 30 ? '🎉 30/30 Huge Offers Unlocked!' : `🔥 ${state.continuousStreakDays}/30 Continuous Days`}</span>
      <span>•</span>
      <span>${state.totalPoints.toLocaleString('en-IN')} NutriPoints</span>
    `;

    const tabRewardsSub = document.getElementById('tab-rewards-sub');
    if (state.continuousStreakDays >= 30) {
      tabRewardsSub.textContent = '🎉 30/30 UNLOCKED • Claim 65% OFF!';
    } else {
      tabRewardsSub.textContent = `🔒 ${state.continuousStreakDays}/30 Continuous Days (1 upload left)`;
    }
  }

  // ---------------------------------------------------------------------------
  // 4. PANEL 1: PROTEIN SLIDER, MONTHLY PLAN, RESTAURANTS & BULK SAVINGS
  // ---------------------------------------------------------------------------
  function renderPlanView() {
    const tier = PROTEIN_TIERS[state.proteinTarget];
    document.getElementById('slider-protein-readout').textContent =
      `${state.proteinTarget} g / day (${tier.modeName})`;
    document.getElementById('slider-tier-pill').textContent = tier.pill;
    document.getElementById('inline-protein-label').textContent = `${state.proteinTarget}g`;
    document.getElementById('monthly-total-protein-pill').textContent =
      `${(state.proteinTarget * 30).toLocaleString('en-IN')} g protein / month`;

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

    const { regularMonthly, subDiscount, bulkDiscount, totalSaved, netMonthly } =
      calculateMonthlySavingsNumbers();

    document.getElementById('subscription-options-container').innerHTML = `
      <div class="toggle-option-card ${state.useMonthlySub ? 'selected' : ''}" id="toggle-sub-card">
        <div>
          <div style="font-weight: 800; font-size: 14px;">
            30-Day Multi-Restaurant Monthly Subscription (20% Off)
          </div>
          <p style="font-size: 12px; color: var(--text-secondary); margin-top: 2px;">
            Locks daily pricing across BowlCo, FitTiffin &amp; Tandoor &amp; Greens with zero surge fees.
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
            Delivers 30-egg trays, toned milk cartons, curd &amp; sprouts packs in weekly bulk drops.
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
    };
    document.getElementById('toggle-bulk-card').onclick = () => {
      state.useBulkOrder = !state.useBulkOrder;
      renderPlanView();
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
        newlyCredited = true;
      }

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
  // ---------------------------------------------------------------------------
  function renderRewardsPanel() {
    const unlocked = state.continuousStreakDays >= 30;
    const vaultHero = document.getElementById('rewards-vault-hero');

    if (!unlocked) {
      vaultHero.innerHTML = `
        <div class="huge-offer-hero locked">
          <div style="max-width: 700px;">
            <span class="pill-orange">🔒 29 / 30 Continuous Days Uploaded</span>
            <h2 style="font-size: 21px; font-weight: 800; margin: 6px 0 4px;">
              1 More FudAI Photo Analysis Away from Huge 65% OFF Personalised Offers!
            </h2>
            <p style="font-size: 13.5px;">
              You have uploaded and analyzed your meals for <strong>29 continuous days (1,450 NutriPoints)</strong>. Click or upload today’s meal photo in <strong>Panel 3 (FudAI)</strong> so AI verifies your protein intake, awards +50 points, and unlocks your huge month-end offers below!
            </p>
          </div>
          <button type="button" class="btn-orange" id="go-upload-from-vault-btn">
            📷 Go Click / Upload Day 30 Photo →
          </button>
        </div>
      `;
      document.getElementById('go-upload-from-vault-btn').onclick = () => switchTab('fudai');
    } else {
      vaultHero.innerHTML = `
        <div class="huge-offer-hero unlocked">
          <div style="max-width: 720px;">
            <span class="mega-discount-ribbon">🎉 30 / 30 CONTINUOUS DAYS COMPLETE • 1,500 NUTRIPOINTS</span>
            <h2 style="font-size: 22px; font-weight: 800; margin: 8px 0 4px;">
              Huge Month-End Personalised Offers Unlocked for Aarav!
            </h2>
            <p style="font-size: 13.5px; color: rgba(255,255,255,0.82);">
              Based on 30 continuous days of FudAI protein logs, AI unlocked <strong>FLAT 60%–65% OFF &amp; ₹1,600 Subscription Grants</strong> exclusively on the Paneer, Toor Dal, Boiled Egg &amp; Sprouts meals you eat daily!
            </p>
          </div>
          <div style="text-align: right;">
            <div style="font-size: 11px; text-transform: uppercase; color: #fde68a; font-weight: 800;">Max Personalised Savings</div>
            <div style="font-size: 26px; font-weight: 800; color: #6ee7b7;">Up to 65% OFF</div>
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
      ? `Today’s Day 30 FudAI Log: <strong>${state.lastFudaiResult.entry.name} (${state.lastFudaiResult.entry.protein}g protein)</strong>.`
      : 'Day 30 Status: <strong>Awaiting today’s photo upload &amp; FudAI protein analysis</strong>.';

    document.getElementById('thirty-day-fingerprint-box').innerHTML = `
      <div><strong>Continuity Rule:</strong> 0 missed days across ${state.continuousStreakDays} straight days (+50 pts/day after FudAI verification).</div>
      <div style="margin-top: 4px; color: var(--text-secondary);">${latestProteinNote}</div>
    `;

    // Personalisation Taste & Protein Fingerprint Bars
    const habits = [
      { label: 'Grilled Paneer & Homestyle Toor/Moong Dal', days: unlocked ? '25 / 30 days' : '24 / 29 days', pct: 83 },
      { label: 'Boiled Farm Eggs & Chilled Toned Milk', days: unlocked ? '20 / 30 days' : '19 / 29 days', pct: 66 },
      { label: 'Steamed Moong Sprouts & Kala Chana', days: unlocked ? '18 / 30 days' : '17 / 29 days', pct: 60 },
      { label: '30-Day FudAI Average Protein Intake', days: '76.8 g / day avg', pct: 88 }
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

    document.getElementById('mega-tier-status-pill').textContent = unlocked
      ? '🎉 UNLOCKED • 60%–65% OFF Active'
      : '🔒 Complete Day 30 in Tab 3 to Unlock';

    // Huge Personalised Offers Grid
    document.getElementById('mega-personalised-offers-grid').innerHTML = MEGA_PERSONALISED_OFFERS.map(
      (off) => `
        <article class="mega-coupon-card ${unlocked ? '' : 'locked-card'}">
          <div>
            <span class="mega-discount-ribbon">${off.ribbon}</span>
            <h4 style="font-size: 16px; font-weight: 800; margin: 10px 0 6px; line-height: 1.3;">
              ${off.name}
            </h4>
            <p style="font-size: 12.5px; color: var(--text-secondary); line-height: 1.45;">
              <strong>AI Personalisation Match:</strong> ${off.why}
            </p>
          </div>
          <div style="border-top: 1px dashed #fdba74; padding-top: 12px; display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap;">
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
              data-offer-name="${off.name} (30-Day Mega Offer)"
              data-offer-price="${off.offerPrice}"
              ${unlocked ? '' : 'disabled'}
            >
              ${unlocked ? 'Claim Huge Offer' : '🔒 Upload Day 30 First'}
            </button>
          </div>
        </article>
      `
    ).join('');

    // Secondary Smaller Offers Grid (15% OFF)
    document.getElementById('secondary-healthy-offers-grid').innerHTML =
      SECONDARY_HEALTHY_OFFERS.map(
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
              data-offer-name="${sec.name} (15% Healthy Offer)"
              data-offer-price="${sec.offerPrice}"
              style="padding: 5px 10px; font-size: 11px; margin-top: 4px;"
              ${unlocked ? '' : 'disabled'}
            >
              ${unlocked ? 'Claim 15% Off' : 'Locked'}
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
  // 9. EVENT BINDINGS & INIT
  // ---------------------------------------------------------------------------
  function init() {
    // 4-Panel Navigation
    document.querySelectorAll('.nav-tab').forEach((tab) => {
      tab.addEventListener('click', () => switchTab(tab.dataset.tab));
    });

    document.getElementById('header-streak-pill').addEventListener('click', () => {
      switchTab('rewards');
    });

    // Panel 1: Protein Slider & Meal Add
    document.getElementById('protein-goal-slider').addEventListener('input', (e) => {
      state.proteinTarget = Number(e.target.value);
      renderPlanView();
      if (state.fudaiPhase === 'analyzed') renderFudaiPanel();
    });

    document.getElementById('recommended-meals-grid').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-add-rec]');
      if (!btn) return;
      const meal = PROTEIN_TIERS[state.proteinTarget].meals.find((m) => m.id === btn.dataset.addRec);
      if (meal) {
        addToBag({ id: meal.id, name: meal.name, price: meal.price, tag: `${meal.protein}g Protein` });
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

    // Panel 4: Claim Huge 30-Day Personalised Offers
    document.getElementById('panel-rewards').addEventListener('click', (e) => {
      const btn = e.target.closest('.claim-mega-btn');
      if (!btn || btn.disabled) return;
      addToBag({
        id: btn.dataset.offerId,
        name: btn.dataset.offerName,
        price: Number(btn.dataset.offerPrice),
        tag: '30-Day Streak Personalised Offer'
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

    renderPlanView();
    renderShareView();
    renderFudaiPanel();
    renderRewardsPanel();
    renderBag();
  }

  init();
})();

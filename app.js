/* Swiggy NutriAI — Interactive Prototype Engine */
(function () {
  'use strict';

  // ---------------------------------------------------------------------------
  // 1. PERSONAS & LEARNED MEMORY STATE
  // ---------------------------------------------------------------------------
  const PERSONAS = {
    aarav: {
      id: 'aarav',
      name: 'Aarav',
      tag: 'Eggetarian Gym-Goer',
      diet: 'egg',
      proteinGoal: 90,
      dailyBudget: 300,
      skipsCurd: false,
      summary:
        'Aarav (Hostel Block B • Eggetarian): Training legs & back 4x/week, mini-fridge in room, targets 90g protein under ₹300/day.',
      weeklyNote:
        '“You missed your 90g protein target on 3 days this week (Mon, Tue, Wed averaged 51g). Want a 6-pack of farm eggs + 500ml toned milk auto-added via Instamart every Thursday morning for ₹68?”',
      weeklySub:
        'Derived from 14 orders: late dinner orders spike carbs when afternoon classes run past 5 PM.',
      weeklyFixItem: {
        id: 'thu-egg-pack',
        name: 'Thursday Auto-Pack: 6 Farm Eggs + Amul Taaza 500ml',
        price: 68,
        protein: 43,
        kcal: 570,
        channel: 'Instamart'
      },
      learnedSignals: [
        { signal: 'Orders dinner after 9:15 PM on Tue/Thu gym nights', confidence: '94% pattern' },
        { signal: 'Has hostel mini-fridge (unlocks multi-serve milk & boiled egg packs)', confidence: 'Verified' },
        { signal: 'Average spend tightens 28% in final 10 days of month', confidence: '3-month trend' }
      ]
    },
    rohan: {
      id: 'rohan',
      name: 'Rohan',
      tag: 'Vegetarian Gym-Goer (High-Intensity)',
      diet: 'veg',
      proteinGoal: 95,
      dailyBudget: 360,
      skipsCurd: true,
      summary:
        'Rohan (Veg Gym-Goer): Heavy strength block, orders post-workout after 9:30 PM, strictly skips curd, steady ₹360/day mid-month budget.',
      weeklyNote:
        '“You missed protein on 3 days after skipping mess dinner. Since you skip curd, want 200g Fresh Malai Paneer + Roasted Peri-Peri Makhana added Thursday 9:15 PM for ₹98?”',
      weeklySub:
        'AI suppressed all raita/yogurt suggestions after 4 consecutive cart removals.',
      weeklyFixItem: {
        id: 'thu-rohan-paneer',
        name: 'Thursday Fix: ID Fresh Paneer 200g + Roasted Makhana',
        price: 98,
        protein: 39,
        kcal: 640,
        channel: 'Instamart'
      },
      learnedSignals: [
        { signal: 'Orders late post-gym (9:25 PM – 10:05 PM)', confidence: '96% pattern' },
        { signal: 'Consistently skips curd & raita — auto-swapped to soya/paneer/chaas', confidence: 'Learned preference' },
        { signal: 'Prefers smoky tandoori & peri-peri spice profiles', confidence: '11 reorders' }
      ]
    },
    aman: {
      id: 'aman',
      name: 'Aman',
      tag: 'Vegetarian Gym-Goer (Exam Week & Month-End)',
      diet: 'veg-jain',
      proteinGoal: 82,
      dailyBudget: 220,
      skipsCurd: false,
      summary:
        'Aman (Veg Gym-Goer • Exam Week): Same hostel & gym as Rohan, but prefers light Jain/no-onion-garlic meals, loves Greek yogurt/curd, and buys cheaper before month-end (₹220/day).',
      weeklyNote:
        '“Exam week + month-end detected: you missed protein on 3 study nights. Want roasted kala chana + Mother Dairy Probiotic Curd Cup scheduled Thursday 7:45 PM for ₹55?”',
      weeklySub:
        'Keeps glycemic load low to avoid midnight study drowsiness while saving ₹110 vs restaurant bowls.',
      weeklyFixItem: {
        id: 'thu-aman-chana-curd',
        name: 'Thursday Study Pack: Roasted Chana 150g + Probiotic Curd',
        price: 55,
        protein: 29,
        kcal: 430,
        channel: 'Instamart'
      },
      learnedSignals: [
        { signal: 'Orders early at 7:50 PM during exam weeks; avoids heavy gravies', confidence: '91% pattern' },
        { signal: 'Buys 36% cheaper in last 8 days of month (switches to Instamart staples)', confidence: '4-month trend' },
        { signal: 'Frequently opts for Jain / no-onion-garlic prep & extra curd', confidence: '9 reorders' }
      ]
    }
  };

  // ---------------------------------------------------------------------------
  // 2. PILLAR 1 DATA: MENU ITEMS WITH AI INFERRED NUTRITION
  // ---------------------------------------------------------------------------
  const MENU_ITEMS = [
    {
      id: 'menu-power-bowl',
      name: 'Tandoori Paneer Power Bowl',
      price: 165,
      isVeg: true,
      rawDesc:
        'Char-grilled cottage cheese cubes served over spiced brown rice with black chickpeas, cucumber salsa, roasted peanuts and mint chutney.',
      image: './assets/paneer-power-bowl.jpg',
      protein: 38,
      kcal: 540,
      fiber: 11,
      score: 8.9,
      scoreLabel: '8.9/10 Healthy Pick',
      scoreTier: 'high',
      confidence: '93% Confidence',
      channel: 'Swiggy Food',
      breakdown: [
        { item: 'Tandoori Paneer Cubes (est. 135g)', protein: '25 g', kcal: '310 kcal', note: 'Primary dairy protein' },
        { item: 'Spiced Kala Chana & Peanuts (85g)', protein: '9 g', kcal: '115 kcal', note: 'High fiber + slow carbs' },
        { item: 'Brown Jeera Rice + Cucumber (180g)', protein: '4 g', kcal: '115 kcal', note: 'Controlled 1-cup base & minimal oil' }
      ],
      aiVerdict:
        'Strong protein-to-calorie ratio (7g protein per 100 kcal). Tandoori grill avoids deep-fry oil common in gravy paneer dishes.'
    },
    {
      id: 'menu-sprouts-box',
      name: 'Bombay Moong Sprouts & Peanut Chaat Box',
      price: 89,
      isVeg: true,
      rawDesc:
        'Steamed green moong sprouts tossed with roasted groundnuts, pomegranate, tomato, lemon juice and chaat masala.',
      image: './assets/sprouts-chaat-bowl.jpg',
      protein: 19,
      kcal: 285,
      fiber: 9,
      score: 9.4,
      scoreLabel: '9.4/10 Super Clean',
      scoreTier: 'high',
      confidence: '95% Confidence',
      channel: 'Swiggy Food',
      breakdown: [
        { item: 'Steamed Green Moong Sprouts (210g)', protein: '14 g', kcal: '175 kcal', note: 'Zero cooking oil, rich micronutrients' },
        { item: 'Roasted Peanuts (22g)', protein: '5 g', kcal: '110 kcal', note: 'Healthy fats & satiety crunch' }
      ],
      aiVerdict:
        'Zero refined flour or added oil. Ideal exam-week snack with steady energy release and 9g gut-friendly fiber.'
    },
    {
      id: 'menu-egg-tiffin',
      name: 'Hostel Hustler 4-Egg Pepper & Multigrain Box',
      price: 119,
      isVeg: false,
      rawDesc:
        'Four cracked black-pepper boiled eggs paired with toasted multigrain bread soldiers and light herb dip.',
      image: './assets/egg-milk-breakfast.jpg',
      protein: 28,
      kcal: 410,
      fiber: 5,
      score: 8.7,
      scoreLabel: '8.7/10 Lean Protein',
      scoreTier: 'high',
      confidence: '96% Confidence',
      channel: 'Swiggy Food',
      breakdown: [
        { item: '4 Whole Boiled Eggs (200g)', protein: '24 g', kcal: '280 kcal', note: 'Complete amino acid profile' },
        { item: '2 Slices Toasted Multigrain + Dip', protein: '4 g', kcal: '130 kcal', note: 'Moderate complex carbs' }
      ],
      aiVerdict:
        'Best protein-per-rupee cooked breakfast on the menu (4.2₹ per gram of protein) with zero hidden frying oil.'
    },
    {
      id: 'menu-creamy-makhani',
      name: 'Nawabi Creamy Paneer Makhani Rice Bowl',
      price: 229,
      isVeg: true,
      rawDesc:
        'Soft paneer simmered in rich buttery tomato cashew gravy served over aromatic white basmati rice.',
      image: './assets/paneer-power-bowl.jpg',
      protein: 18,
      kcal: 860,
      fiber: 3,
      score: 4.3,
      scoreLabel: '4.3/10 Calorie Heavy',
      scoreTier: 'low',
      confidence: '90% Confidence',
      channel: 'Swiggy Food',
      breakdown: [
        { item: 'Paneer Cubes in Bowl (est. 80g)', protein: '14 g', kcal: '210 kcal', note: 'Smaller paneer share vs gravy' },
        { item: 'Butter + Cream + Cashew Gravy (190g)', protein: '2 g', kcal: '390 kcal', note: '~32g saturated & cooking fats' },
        { item: 'Polished White Basmati Rice (220g)', protein: '2 g', kcal: '260 kcal', note: 'High glycemic load (post-lunch crash)' }
      ],
      aiVerdict:
        'Looks similar to "Power Bowl" by price, but AI flags 320+ extra calories from butter/cream gravy and half the protein.'
    }
  ];

  const DISH_PRESETS = {
    'butter-chicken': {
      name: 'Butter Chicken Kulcha Bowl',
      desc: 'Boneless tandoori chicken simmered in rich butter & cream tomato gravy served with 2 maida butter kulchas (480g)'
    },
    'rajma-chawal': {
      name: 'Homestyle Rajma Chawal',
      desc: 'Slow-cooked red kidney beans curry in light onion-tomato masala served with steamed jeera rice and kachumber salad (450g)'
    },
    'soya-shawarma': {
      name: 'Tandoori Soya Chaap Wheat Roll',
      desc: 'Char-grilled high-protein soya chaap strips wrapped in whole wheat rumali roti with mint yogurt dip and pickled onions (320g)'
    }
  };

  const MESSY_PROMPT_PRESETS = {
    legday:
      'Leg day tomorrow, exam week, ₹300 for the whole day, no onion-garlic, hostel has a mini fridge.',
    allnighter:
      'All-nighter study till 3am, ₹240 max for the whole day, pure veg, only have an electric kettle in hostel.',
    recovery:
      'Pull day hypertrophy, ₹390 budget, lactose-free high protein, back-to-back classes 9am to 5pm.'
  };

  // ---------------------------------------------------------------------------
  // 3. APPLICATION STATE
  // ---------------------------------------------------------------------------
  const state = {
    activeTab: 'nutrition',
    activePersona: 'aarav',
    showAiMenu: true,
    inspectedDishId: 'menu-power-bowl',
    cart: [],
    groupLocked: false,
    weeklyAutoAdded: false,
    simulatedLateOrderAdded: false,
    photoMode: 'thali', // 'thali' | 'menu' | 'custom'
    customPhotoDataUrl: null,
    customPhotoStats: null,
    monthlyBudgetLeft: 1800,
    daysLeftInMonth: 12,
    swaps: [
      {
        id: 'swap-1',
        dayLabel: 'Tonight • Dinner',
        oldName: 'Restaurant Paneer Tikka Rice Bowl',
        oldPrice: 235,
        oldProtein: 28,
        oldChannel: 'Swiggy Food',
        newName: 'Instamart 200g Fresh Paneer + Masala Sprouts Pack',
        newPrice: 115,
        newProtein: 38,
        newChannel: 'Instamart',
        applied: false
      },
      {
        id: 'swap-2',
        dayLabel: 'Tomorrow • Post-Gym',
        oldName: 'Café Cold Coffee Whey Shake + Wrap',
        oldPrice: 260,
        oldProtein: 30,
        oldChannel: 'Swiggy Food',
        newName: '6 Farm Eggs + Amul Protein Buttermilk 2-Pack',
        newPrice: 96,
        newProtein: 39,
        newChannel: 'Instamart',
        applied: false
      },
      {
        id: 'swap-3',
        dayLabel: 'Thu • Lunch',
        oldName: 'Nawabi Dal Makhani & Stuffed Kulcha Thali',
        oldPrice: 220,
        oldProtein: 19,
        oldChannel: 'Swiggy Food',
        newName: 'Campus Homestyle Rajma Brown Rice + Roasted Chana',
        newPrice: 139,
        newProtein: 27,
        newChannel: 'Swiggy Food',
        applied: false
      }
    ]
  };

  // ---------------------------------------------------------------------------
  // 4. UTILITY HELPERS (TOAST, CART, PERSONA HUD)
  // ---------------------------------------------------------------------------
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast-banner');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.remove('visible');
    }, 2800);
  }

  function addToCart(item) {
    const existing = state.cart.find((c) => c.id === item.id);
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({
        id: item.id,
        name: item.name,
        price: item.price,
        protein: item.protein,
        channel: item.channel || 'Swiggy Food',
        qty: 1
      });
    }
    updateCartUI();
    showToast(`Added "${item.name}" (${item.protein}g protein • ₹${item.price}) to tray`);
  }

  function updateCartUI() {
    const totalCount = state.cart.reduce((sum, i) => sum + i.qty, 0);
    const totalPrice = state.cart.reduce((sum, i) => sum + i.price * i.qty, 0);
    const totalProtein = state.cart.reduce((sum, i) => sum + i.protein * i.qty, 0);

    document.getElementById('cart-count-badge').textContent = String(totalCount);
    document.getElementById('hud-tray-summary').textContent = `${totalProtein} g • ₹${totalPrice}`;

    const bodyEl = document.getElementById('cart-items-body');
    const footerEl = document.getElementById('cart-footer-summary');

    if (state.cart.length === 0) {
      bodyEl.innerHTML = `
        <div style="text-align: center; padding: 48px 16px; color: var(--text-muted);">
          <p style="font-weight: 700; font-size: 15px; color: var(--text-primary); margin-bottom: 6px;">
            Your NutriAI Tray is empty
          </p>
          <p style="font-size: 13px;">
            Add enriched dishes, a full ₹290 day plan, or a ₹25 Instamart mess-thali gap fixer to see unified macros.
          </p>
        </div>
      `;
      footerEl.innerHTML = '';
      return;
    }

    bodyEl.innerHTML = state.cart
      .map(
        (item) => `
        <div class="cart-item-row">
          <div>
            <span class="channel-badge ${
              item.channel.includes('Instamart') ? 'channel-instamart' : 'channel-food'
            }" style="margin-bottom: 4px;">
              ${item.channel}
            </span>
            <div style="font-weight: 700; font-size: 13.5px;">${item.name}</div>
            <div style="font-size: 12px; color: var(--text-secondary);">
              ${item.protein * item.qty} g protein • ₹${item.price * item.qty}
            </div>
          </div>
          <div style="display: flex; align-items: center; gap: 8px;">
            <button
              type="button"
              class="preset-chip cart-qty-btn"
              data-cart-action="dec"
              data-cart-id="${item.id}"
              style="padding: 3px 9px; font-weight: 800;"
            >−</button>
            <span style="font-weight: 800; font-size: 13px;">${item.qty}</span>
            <button
              type="button"
              class="preset-chip cart-qty-btn"
              data-cart-action="inc"
              data-cart-id="${item.id}"
              style="padding: 3px 9px; font-weight: 800;"
            >+</button>
          </div>
        </div>
      `
      )
      .join('');

    const persona = PERSONAS[state.activePersona];
    const pctGoal = Math.min(100, Math.round((totalProtein / persona.proteinGoal) * 100));

    footerEl.innerHTML = `
      <div style="margin-bottom: 12px;">
        <div style="display: flex; justify-content: space-between; font-size: 12.5px; font-weight: 700; margin-bottom: 5px;">
          <span>Daily Protein Goal Covered (${persona.name})</span>
          <span style="color: var(--instamart-teal-dark);">${totalProtein}g / ${persona.proteinGoal}g (${pctGoal}%)</span>
        </div>
        <div style="height: 8px; background: var(--bg-subtle); border-radius: 99px; overflow: hidden;">
          <div style="height: 100%; width: ${pctGoal}%; background: var(--instamart-teal);"></div>
        </div>
      </div>
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
        <span style="font-size: 13px; color: var(--text-secondary);">Total Payable (Food + Instamart)</span>
        <strong style="font-size: 18px; font-weight: 800;">₹${totalPrice}</strong>
      </div>
      <button type="button" class="primary-orange-btn" id="checkout-tray-btn" style="width: 100%;">
        Place Coordinated Order • ₹${totalPrice}
      </button>
    `;
  }

  function syncPersonaHUD() {
    const p = PERSONAS[state.activePersona];
    document.querySelectorAll('.persona-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.persona === state.activePersona);
    });
    document.getElementById('persona-summary-line').textContent = p.summary;
    document.getElementById('hud-protein-target').textContent = `${p.proteinGoal} g`;
    document.getElementById('hud-daily-budget').textContent = `₹${p.dailyBudget}`;

    renderPredictPanel();
    renderPhotoPanel();
    updateCartUI();
  }

  // ---------------------------------------------------------------------------
  // 5. PILLAR 1: MISSING MENU NUTRITION AI & CUSTOM ESTIMATOR
  // ---------------------------------------------------------------------------
  function renderMenuPanel() {
    const container = document.getElementById('menu-items-container');
    document.getElementById('toggle-raw-menu').classList.toggle('active', !state.showAiMenu);
    document.getElementById('toggle-ai-menu').classList.toggle('active', state.showAiMenu);

    container.innerHTML = MENU_ITEMS.map((dish) => {
      const scoreClass =
        dish.scoreTier === 'high'
          ? 'score-high'
          : dish.scoreTier === 'mid'
          ? 'score-mid'
          : 'score-low';

      const nutritionRow = state.showAiMenu
        ? `
          <div class="ai-nutrition-strip">
            <span class="macro-pill protein-strong">${dish.protein} g protein</span>
            <span class="macro-pill">${dish.kcal} kcal</span>
            <span class="macro-pill">${dish.fiber} g fiber</span>
            <span class="health-score-badge ${scoreClass}">${dish.scoreLabel}</span>
            <button type="button" class="inspect-link-btn" data-inspect-id="${dish.id}">
              Why these numbers?
            </button>
          </div>
        `
        : `
          <div class="missing-nutrition-notice">
            <span>No protein or calorie info listed by restaurant</span>
          </div>
        `;

      return `
        <article class="menu-item-card">
          <div>
            <div class="menu-item-header">
              <span class="${dish.isVeg ? 'veg-dot' : 'egg-dot'}" title="${
        dish.isVeg ? 'Vegetarian' : 'Contains Egg'
      }"></span>
              <h3 class="menu-item-title">${dish.name}</h3>
            </div>
            <div class="menu-item-price">₹${dish.price}</div>
            <p class="menu-item-desc">${dish.rawDesc}</p>
            ${nutritionRow}
          </div>
          <div class="menu-thumb-col">
            <img src="${dish.image}" alt="${dish.name}" class="menu-thumb" />
            <button type="button" class="add-btn" data-add-menu-id="${dish.id}">
              + Add
            </button>
          </div>
        </article>
      `;
    }).join('');

    renderDishInspector();
  }

  function renderDishInspector() {
    const dish =
      MENU_ITEMS.find((d) => d.id === state.inspectedDishId) || MENU_ITEMS[0];

    document.getElementById('inspector-confidence-tag').textContent = dish.confidence;
    document.getElementById('inspector-dish-title').textContent = `Inspecting: ${dish.name} (₹${dish.price})`;

    const rowsHtml = dish.breakdown
      .map(
        (b) => `
        <tr>
          <td>
            <strong style="display: block; color: var(--text-primary);">${b.item}</strong>
            <span style="color: var(--text-muted); font-size: 11px;">${b.note}</span>
          </td>
          <td style="font-weight: 700; color: var(--instamart-teal-dark);">${b.protein}</td>
          <td style="font-weight: 600;">${b.kcal}</td>
        </tr>
      `
      )
      .join('');

    document.getElementById('inspector-breakdown-body').innerHTML = `
      <div class="inference-box">
        <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 8px;">
          <span class="macro-pill protein-strong">Est. ${dish.protein} g Protein</span>
          <span class="macro-pill">Est. ${dish.kcal} kcal</span>
          <span class="macro-pill">Health Score: ${dish.score}/10</span>
        </div>
        <table class="inference-table">
          <thead>
            <tr>
              <th>Inferred Component &amp; Portion</th>
              <th>Protein</th>
              <th>Energy</th>
            </tr>
          </thead>
          <tbody>
            ${rowsHtml}
          </tbody>
        </table>
      </div>
      <p style="font-size: 12.5px; color: var(--text-secondary); line-height: 1.45;">
        <strong>AI Reasoning:</strong> ${dish.aiVerdict}
      </p>
    `;
  }

  // Natural-language Dish Macro Inference Engine for ANY user-entered dish
  function estimateCustomDish(name, desc) {
    const text = `${name} ${desc}`.toLowerCase();

    // Parse explicit gram weight if mentioned, else default 420g bowl/plate
    const gramMatch = text.match(/(\d{3,4})\s*g/);
    const portionGrams = gramMatch ? Math.min(850, Math.max(200, Number(gramMatch[1]))) : 420;
    const scale = portionGrams / 420;

    let protein = 11;
    let kcal = 360;
    let fiber = 4;
    const factors = [];

    if (/chicken|shawarma|murgh|tikka/.test(text) && !/paneer/.test(text)) {
      protein += 26;
      kcal += 150;
      factors.push('Lean poultry protein base (+26g protein)');
    }
    if (/paneer|cottage cheese/.test(text)) {
      protein += 21;
      kcal += 220;
      factors.push('Paneer cubes ~130g (+21g protein)');
    }
    if (/soya|chaap|tofu/.test(text)) {
      protein += 24;
      kcal += 165;
      factors.push('Textured soya/tofu protein (+24g protein, +5g fiber)');
      fiber += 5;
    }
    if (/egg|omelette|bhurji/.test(text)) {
      protein += 16;
      kcal += 155;
      factors.push('Whole eggs detected (+16g complete protein)');
    }
    if (/chana|chickpea|rajma|dal|sprouts|lentil|moong/.test(text)) {
      protein += 11;
      kcal += 125;
      fiber += 6;
      factors.push('Legumes / sprouts boost (+11g protein, +6g fiber)');
    }
    if (/peanut|almond|cashew/.test(text)) {
      protein += 4;
      kcal += 95;
      fiber += 1;
    }

    let score = 7.6;
    if (/butter|makhani|malai|creamy|cheese|mayo|fried|crispy|kulcha|bhature|maggi/.test(text)) {
      kcal += 250;
      score -= 2.8;
      factors.push('Rich butter/cream/refined-flour cooking fat penalty (+250 kcal)');
    }
    if (/grilled|tandoori|steamed|roasted|brown rice|wheat|multigrain|salad/.test(text)) {
      score += 1.4;
      fiber += 2;
      factors.push('Clean grill/whole-grain preparation bonus (+1.4 health score)');
    }

    protein = Math.round(protein * scale);
    kcal = Math.round(kcal * scale);
    fiber = Math.round(fiber * scale);
    const proteinDensityBonus = protein / (kcal / 100) > 5.5 ? 0.6 : 0;
    score = Math.min(9.7, Math.max(2.8, Number((score + proteinDensityBonus).toFixed(1))));

    const tierClass = score >= 7.8 ? 'score-high' : score >= 5.5 ? 'score-mid' : 'score-low';
    const verdict =
      score >= 7.8
        ? 'High-Protein Clean Pick'
        : score >= 5.5
        ? 'Balanced Everyday Meal'
        : 'Indulgent / High Hidden Fats';

    const outEl = document.getElementById('custom-dish-output');
    outEl.innerHTML = `
      <div class="inference-box" style="margin-bottom: 0;">
        <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; margin-bottom: 8px;">
          <strong style="font-size: 13.5px;">${name} (~${portionGrams}g est.)</strong>
          <span class="health-score-badge ${tierClass}">${score}/10 • ${verdict}</span>
        </div>
        <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 10px;">
          <span class="macro-pill protein-strong">${protein} g protein</span>
          <span class="macro-pill">${kcal} kcal</span>
          <span class="macro-pill">${fiber} g fiber</span>
        </div>
        <div style="font-size: 12px; color: var(--text-secondary);">
          <strong>Inferred Signals:</strong> ${
            factors.length ? factors.join(' • ') : 'Standard homestyle grain + vegetable portion priors applied.'
          }
        </div>
      </div>
    `;
  }

  // ---------------------------------------------------------------------------
  // 6. PILLAR 2: MESSY PROMPT NLP PARSER & FULL-DAY PLANNER
  // ---------------------------------------------------------------------------
  function parseAndBuildDayPlan() {
    const rawPrompt = document.getElementById('messy-prompt-input').value.trim();
    const lower = rawPrompt.toLowerCase();

    // Extract Rupee budget
    const rupeeMatch = rawPrompt.match(/(?:₹|rs\.?|inr)\s*(\d{2,4})/i) || rawPrompt.match(/\b(\d{3})\b/);
    const budgetCap = rupeeMatch ? Math.max(160, Number(rupeeMatch[1])) : 300;

    const isLegOrHeavy = /leg day|pull day|hypertrophy|heavy|gym|workout/.test(lower);
    const isExamOrNight = /exam|all-nighter|study|3am|focus|classes/.test(lower);
    const isNoOnionGarlic = /no onion|garlic|jain/.test(lower);
    const isPureVeg =
      /pure veg|vegetarian|\bveg\b/.test(lower) ||
      PERSONAS[state.activePersona].diet.startsWith('veg');
    const isLactoseFree = /lactose/.test(lower);
    const hasMiniFridge = /fridge/.test(lower);
    const kettleOnly = /kettle/.test(lower) && !hasMiniFridge;

    // Render extracted NLP constraint chips
    const signals = [];
    signals.push(
      isLegOrHeavy
        ? '🏋️ Workout Split: High-Recovery Target (90g Protein)'
        : '🎯 Balanced Daily Maintenance (75g Protein)'
    );
    if (isExamOrNight) {
      signals.push('📚 Exam / Study Mode: Low-Glycemic (Zero Post-Lunch Drowsiness)');
    }
    signals.push(`💰 Daily Wallet Cap: ₹${budgetCap}`);
    if (isNoOnionGarlic) {
      signals.push('🚫🧅 Jain / No Onion-Garlic Kitchen Prep');
    }
    if (isLactoseFree) {
      signals.push('🥛 Lactose-Free Dairy Alternatives');
    } else if (isPureVeg && !/egg/.test(lower)) {
      signals.push('🌿 Vegetarian Macro Sources');
    }
    if (hasMiniFridge) {
      signals.push('🧊 Hostel Mini-Fridge: Chilled Instamart Dairy & Eggs Unlocked');
    } else if (kettleOnly) {
      signals.push('⚡ Electric Kettle Only: Shelf-Stable & Boil-Friendly Picks');
    }

    document.getElementById('parsed-constraints-bar').innerHTML = signals
      .map((s) => `<span class="signal-tag">${s}</span>`)
      .join('');

    // Assemble dynamic 3-slot plan across Swiggy Instamart + Swiggy Food
    let morning, lunch, evening;

    if (budgetCap <= 250 || kettleOnly) {
      morning = {
        id: 'plan-kettle-morn',
        slot: 'Morning • 8:15 AM (Hostel Room)',
        channel: 'Swiggy Instamart (9 mins)',
        name: isPureVeg
          ? 'Roasted Sattu Drink Pack + Peanut Butter Oats Cup'
          : '4 Kettle-Boiled Farm Eggs + Banana Pack',
        price: 68,
        protein: 26,
        kcal: 410,
        image: './assets/egg-milk-breakfast.jpg',
        reason: kettleOnly
          ? 'Works with your hostel electric kettle (zero fridge needed) and sustains focus through morning study.'
          : 'Ultra-high protein-per-rupee morning anchor keeping 72% of your tight budget free for meals.'
      };
      lunch = {
        id: 'plan-kettle-lunch',
        slot: 'Lunch • 1:15 PM (Warm Delivery)',
        channel: 'Swiggy Food (22 mins)',
        name: isNoOnionGarlic
          ? 'Jain Homestyle Rajma & Grilled Paneer Millet Box'
          : 'High-Protein Soya Chaap & Chickpea Wheat Roll',
        price: 109,
        protein: 31,
        kcal: 520,
        image: './assets/paneer-power-bowl.jpg',
        reason:
          'Slow-digesting complex carbs avoid afternoon sleepiness while hitting 31g protein under ₹110.'
      };
      evening = {
        id: 'plan-kettle-eve',
        slot: isExamOrNight ? 'Late Study • 11:30 PM' : 'Evening • 6:30 PM',
        channel: 'Swiggy Instamart (9 mins)',
        name: 'Steamed Moong Sprouts Cup + Roasted Masala Chana',
        price: 55,
        protein: 23,
        kcal: 330,
        image: './assets/sprouts-chaat-bowl.jpg',
        reason: isExamOrNight
          ? 'Crunchy 3 AM all-nighter brain fuel — zero sugar crash, shelf-stable on your study desk.'
          : 'Closes daily fiber and protein gap for just ₹55.'
      };
    } else if (isLactoseFree || budgetCap >= 360) {
      morning = {
        id: 'plan-rec-morn',
        slot: 'Morning • 8:30 AM (Before 9 AM Class)',
        channel: 'Swiggy Instamart (9 mins)',
        name: '6 Boiled Eggs + Almond Milk Protein Shake (Lactose-Free)',
        price: 115,
        protein: 35,
        kcal: 460,
        image: './assets/egg-milk-breakfast.jpg',
        reason:
          'Zero lactose gut discomfort during 9am–5pm lectures; pre-chilled in hostel fridge.'
      };
      lunch = {
        id: 'plan-rec-lunch',
        slot: 'Campus Break • 1:00 PM',
        channel: 'Swiggy Food (24 mins)',
        name: isNoOnionGarlic
          ? 'No-Onion-Garlic Grilled Tofu & Kala Chana Power Bowl'
          : 'Char-Grilled Peri-Peri Tofu & Quinoa Chickpea Bowl',
        price: 169,
        protein: 34,
        kcal: 530,
        image: './assets/paneer-power-bowl.jpg',
        reason:
          'Dairy-free complete plant amino profile engineered for pull-day muscle repair without food coma.'
      };
      evening = {
        id: 'plan-rec-eve',
        slot: 'Post-Workout • 7:15 PM',
        channel: 'Swiggy Instamart (9 mins)',
        name: 'Fresh Sprouts Chaat Box + Dark Cocoa Plant Protein Bar',
        price: 92,
        protein: 26,
        kcal: 370,
        image: './assets/sprouts-chaat-bowl.jpg',
        reason:
          'Instant post-gym leucine & glycogen replenishment within your ₹390 ceiling.'
      };
    } else {
      // Exact flagship ₹300 Leg Day + Exam Week + No Onion-Garlic + Mini Fridge scenario -> ₹290 & 90g protein!
      const usePureVegMorning =
        /pure veg/.test(lower) ||
        (PERSONAS[state.activePersona].diet.startsWith('veg') && !/egg/.test(lower) && rawPrompt !== MESSY_PROMPT_PRESETS.legday);

      morning = usePureVegMorning
        ? {
            id: 'plan-std-morn-veg',
            slot: 'Morning • 8:00 AM (Mini-Fridge Stock)',
            channel: 'Swiggy Instamart (9 mins)',
            name: 'Epigamia High-Protein Milk + Roasted Peanuts & Tone Milk 500ml',
            price: 78,
            protein: 28,
            kcal: 430,
            image: './assets/egg-milk-breakfast.jpg',
            reason:
              'Stored cold in your hostel mini-fridge overnight so you fuel leg-day recovery before morning revision.'
          }
        : {
            id: 'plan-std-morn',
            slot: 'Morning • 8:00 AM (Mini-Fridge Stock)',
            channel: 'Swiggy Instamart (9 mins)',
            name: '4 Boiled Farm Eggs + Chilled Toned Milk (500ml)',
            price: 68,
            protein: 29,
            kcal: 420,
            image: './assets/egg-milk-breakfast.jpg',
            reason:
              'Mini-fridge keeps milk chilled overnight; 29g complete protein + choline for exam-week memory at ₹2.3/g protein.'
          };

      lunch = {
        id: 'plan-std-lunch',
        slot: 'Lunch • 1:15 PM (Fresh Kitchen Prep)',
        channel: 'Swiggy Food (24 mins)',
        name: isNoOnionGarlic
          ? 'No-Onion-Garlic Tandoori Paneer & Kala Chana Power Bowl'
          : 'Tandoori Paneer & Kala Chana Brown Rice Power Bowl',
        price: 142,
        protein: 37,
        kcal: 535,
        image: './assets/paneer-power-bowl.jpg',
        reason: isNoOnionGarlic
          ? 'Verified Jain-safe ginger-cumin marinade (zero onion/garlic) over low-GI brown rice so you don’t feel sleepy studying.'
          : 'High-protein char-grilled paneer + slow-release brown rice prevents afternoon exam fatigue.'
      };

      evening = {
        id: 'plan-std-eve',
        slot: 'Evening Study • 6:30 PM',
        channel: 'Swiggy Instamart (9 mins)',
        name: 'Fresh Moong Sprouts Cup + 15g Cocoa Protein Bar',
        price: 80,
        protein: 24,
        kcal: 345,
        image: './assets/sprouts-chaat-bowl.jpg',
        reason:
          'Zero-prep brain & leg-recovery snack delivered in 9 mins; naturally onion-garlic free and rich in fiber.'
      };
    }

    const slots = [morning, lunch, evening];
    const totalCost = slots.reduce((s, x) => s + x.price, 0);
    const totalProtein = slots.reduce((s, x) => s + x.protein, 0);
    const totalKcal = slots.reduce((s, x) => s + x.kcal, 0);
    const savings = Math.max(0, budgetCap - totalCost);

    document.getElementById('day-plan-summary-banner').innerHTML = `
      <div>
        <div style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.05em; color: rgba(255,255,255,0.7); font-weight: 700;">
          Coordinated Swiggy Food + Instamart Full-Day Plan
        </div>
        <div style="font-size: 20px; font-weight: 800; margin-top: 2px;">
          ${totalProtein} g Total Protein • ₹${totalCost} Total (${
      savings > 0 ? `₹${savings} under your ₹${budgetCap} cap` : `Within ₹${budgetCap} target`
    }) • ${totalKcal} kcal
        </div>
      </div>
      <button type="button" class="primary-orange-btn" id="add-full-day-plan-btn">
        Add All 3 Meals to Tray (₹${totalCost})
      </button>
    `;

    document.getElementById('day-plan-cards-container').innerHTML = slots
      .map(
        (item) => `
        <article class="slot-card">
          <div>
            <div style="display: flex; justify-content: space-between; align-items: center; gap: 6px; margin-bottom: 6px;">
              <span class="slot-time">${item.slot}</span>
              <span class="channel-badge ${
                item.channel.includes('Instamart') ? 'channel-instamart' : 'channel-food'
              }">${item.channel}</span>
            </div>
            <h3 style="font-size: 15.5px; font-weight: 800; line-height: 1.3;">${item.name}</h3>
            <img src="${item.image}" alt="${item.name}" class="slot-dish-img" />
            <div style="display: flex; gap: 7px; flex-wrap: wrap; margin-bottom: 10px;">
              <span class="macro-pill protein-strong">${item.protein} g protein</span>
              <span class="macro-pill">${item.kcal} kcal</span>
              <span class="macro-pill" style="font-weight: 800;">₹${item.price}</span>
            </div>
            <div class="slot-reason">
              <strong>Why AI picked this:</strong> ${item.reason}
            </div>
          </div>
          <button
            type="button"
            class="add-btn day-slot-add-btn"
            data-slot-id="${item.id}"
            data-slot-name="${item.name}"
            data-slot-price="${item.price}"
            data-slot-protein="${item.protein}"
            data-slot-channel="${item.channel}"
          >
            + Add Item (₹${item.price})
          </button>
        </article>
      `
      )
      .join('');

    document.getElementById('add-full-day-plan-btn').onclick = () => {
      slots.forEach((s) =>
        addToCart({
          id: s.id,
          name: s.name,
          price: s.price,
          protein: s.protein,
          channel: s.channel.includes('Instamart') ? 'Instamart' : 'Swiggy Food'
        })
      );
      showToast(`Full Day Plan (${totalProtein}g protein • ₹${totalCost}) added to Unified Tray!`);
    };
  }

  // ---------------------------------------------------------------------------
  // 7. PILLAR 3: AI LEARNS & PREDICTS (ROHAN VS AMAN, GROUP OF 3, WEEKLY NOTE)
  // ---------------------------------------------------------------------------
  function renderPredictPanel() {
    const compareEl = document.getElementById('rohan-aman-comparison');
    compareEl.innerHTML = `
      <div class="student-card ${state.activePersona === 'rohan' ? 'highlighted' : ''}">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
          <div>
            <span class="veg-dot" style="vertical-align: middle; margin-right: 5px;"></span>
            <strong style="font-size: 16px;">Rohan • Vegetarian Gym-Goer</strong>
          </div>
          <button type="button" class="preset-chip" data-switch-persona="rohan">
            ${state.activePersona === 'rohan' ? 'Active Profile ✓' : 'Preview Rohan'}
          </button>
        </div>
        <p style="font-size: 12.5px; color: var(--text-secondary);">
          Mid-month ₹360/day budget • Heavy evening lifts • <strong>Skips curd</strong> • Orders post-9:30 PM
        </p>
        <ul class="habit-list">
          <li><span>9:35 PM Tonight’s AI Pick</span><strong>Smoky Tandoori Soya &amp; Paneer Wrap (41g P • ₹189)</strong></li>
          <li><span>Curd / Raita Rule</span><strong style="color: var(--swiggy-orange-hover);">Suppressed → Swapped to Mint Hummus</strong></li>
          <li><span>Instamart Backup</span><strong>Whey Drink + Peri-Peri Makhana (₹135)</strong></li>
        </ul>
      </div>

      <div class="student-card ${state.activePersona === 'aman' ? 'highlighted' : ''}">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
          <div>
            <span class="veg-dot" style="vertical-align: middle; margin-right: 5px;"></span>
            <strong style="font-size: 16px;">Aman • Vegetarian Gym-Goer</strong>
          </div>
          <button type="button" class="preset-chip" data-switch-persona="aman">
            ${state.activePersona === 'aman' ? 'Active Profile ✓' : 'Preview Aman'}
          </button>
        </div>
        <p style="font-size: 12.5px; color: var(--text-secondary);">
          Month-end tight ₹220/day • <strong>Exam week</strong> (no onion-garlic) • Loves probiotic curd • Orders 7:50 PM
        </p>
        <ul class="habit-list">
          <li><span>7:50 PM Tonight’s AI Pick</span><strong>Jain Moong Dal Khichdi + Paneer Bhurji (32g P • ₹139)</strong></li>
          <li><span>Curd / Gut Rule</span><strong style="color: var(--instamart-teal-dark);">+200g Mother Dairy Curd Cup (₹25)</strong></li>
          <li><span>Exam Focus Guard</span><strong>Low-oil, low-GI carbs (zero midnight drowsiness)</strong></li>
        </ul>
      </div>
    `;

    // Hostel Group-of-3 Prediction
    const activeP = PERSONAS[state.activePersona];
    const peers = [
      {
        name: `${activeP.name} (You • Room B-214)`,
        habit: 'Usual window: 9:12 PM – 9:30 PM • High-Protein Bowl',
        match: state.groupLocked ? 'Locked In ✓' : 'Ready to join'
      },
      {
        name: 'Siddharth M. (Room B-208 • 40m away)',
        habit: 'Ordered BowlCo 4 of last 5 Thursdays at 9:18 PM',
        match: '93% time match'
      },
      {
        name: 'Kabir S. (Room B-119 • 120m away)',
        habit: 'Post-gym dinner pattern detected (9:10 PM avg)',
        match: '89% time match'
      }
    ];

    document.getElementById('group-peers-container').innerHTML = peers
      .map(
        (peer) => `
        <div class="peer-row">
          <div>
            <strong style="display: block; color: var(--text-primary);">${peer.name}</strong>
            <span style="font-size: 12px; color: var(--text-secondary);">${peer.habit}</span>
          </div>
          <span class="channel-badge ${
            state.groupLocked ? 'channel-instamart' : 'channel-food'
          }">${peer.match}</span>
        </div>
      `
      )
      .join('');

    const joinBtn = document.getElementById('join-group-order-btn');
    const statusText = document.getElementById('group-status-text');
    if (state.groupLocked) {
      joinBtn.textContent = '9:15 PM Group Locked ✓';
      statusText.textContent =
        'Group of 3 formed! ₹38 delivery waived + ₹45 Trio Protein discount applied automatically.';
    } else {
      joinBtn.textContent = 'Lock My 9:15 PM Slot';
      statusText.textContent = '2 nearby hostelmates predicted active • Auto-dispatches at 9:15 PM';
    }

    // Weekly Note & Learned Signals
    document.getElementById('weekly-ai-note-copy').textContent = activeP.weeklyNote;
    document.getElementById('weekly-ai-note-sub').textContent = activeP.weeklySub;

    const weeklyBtn = document.getElementById('accept-weekly-fix-btn');
    weeklyBtn.textContent = state.weeklyAutoAdded
      ? 'Thursday Auto-Add Scheduled ✓'
      : `Yes, Auto-Add Thursdays (₹${activeP.weeklyFixItem.price})`;

    const signals = [...activeP.learnedSignals];
    if (state.simulatedLateOrderAdded) {
      signals.unshift({
        signal: 'New Signal Learned Just Now: 10:10 PM study snack → Pre-warming low-carb Instamart tray at 9:55 PM',
        confidence: 'Live update'
      });
    }

    document.getElementById('active-learned-signals-list').innerHTML = signals
      .map(
        (s) => `
        <li>
          <span>${s.signal}</span>
          <span class="feature-tag">${s.confidence}</span>
        </li>
      `
      )
      .join('');
  }

  // ---------------------------------------------------------------------------
  // 8. PILLAR 4: PHOTO-TO-PLAN (HOSTEL MESS THALI, MENU, OR UPLOADED IMAGE)
  // ---------------------------------------------------------------------------
  function renderPhotoPanel() {
    const activeP = PERSONAS[state.activePersona];
    const thaliImg = document.getElementById('scanner-thali-img');
    const menuImg = document.getElementById('scanner-menu-img');
    const customImg = document.getElementById('scanner-custom-img');
    const hotspotsEl = document.getElementById('scanner-hotspots-layer');
    const stageTitle = document.getElementById('scanner-stage-title');
    const scorePill = document.getElementById('scanner-score-pill');
    const analysisEl = document.getElementById('photo-analysis-panel');

    document
      .getElementById('scan-sample-thali-btn')
      .classList.toggle('active', state.photoMode === 'thali');
    document
      .getElementById('scan-sample-menu-btn')
      .classList.toggle('active', state.photoMode === 'menu');

    thaliImg.style.display = state.photoMode === 'thali' ? 'block' : 'none';
    menuImg.style.display = state.photoMode === 'menu' ? 'block' : 'none';
    customImg.style.display = state.photoMode === 'custom' ? 'block' : 'none';

    if (state.photoMode === 'thali') {
      stageTitle.textContent = 'Detected: Hostel Mess Lunch Thali (5 Compartments)';
      scorePill.textContent = '22 g Protein • Low Fiber (4g)';

      hotspotsEl.innerHTML = `
        <span class="hotspot-pin" style="top: 38%; left: 72%;">Yellow Toor Dal • 7g P</span>
        <span class="hotspot-pin" style="top: 23%; left: 50%;">Aloo Gobhi • 3g P (Low fiber)</span>
        <span class="hotspot-pin" style="top: 66%; left: 30%;">2 Wheat Rotis • 6g P</span>
        <span class="hotspot-pin" style="top: 72%; left: 61%;">White Rice • 4g P (Carb spike)</span>
        <span class="hotspot-pin" style="top: 38%; left: 26%;">Pickle • High sodium</span>
      `;

      const primaryAddon = activeP.skipsCurd
        ? {
            id: 'addon-rohan-chana',
            name: 'Roasted Masala Chana (100g) + Spiced Chaas',
            price: 28,
            protein: 14,
            fiber: 7,
            note: `Personalised for Rohan: Since you skip curd, NutriAI swapped the standard ₹25 curd cup to crunchy roasted chana + chaas.`
          }
        : {
            id: 'addon-curd-cup',
            name: 'Mother Dairy Classic Curd Cup (200g)',
            price: 25,
            protein: 8,
            fiber: 0,
            note: 'Fixes the dry carb-heavy mess thali with +8g complete dairy protein, gut probiotics, and slower glycemic absorption for ₹25.'
          };

      analysisEl.innerHTML = `
        <div class="card-section-title">
          <span>AI Plate Score: 5.4 / 10 (Carb-Heavy Mess Plate)</span>
          <span class="channel-badge channel-instamart">Instamart 9-Min Fix</span>
        </div>
        <p class="card-section-sub">
          Your hostel thali gives <strong>690 kcal</strong> and <strong>112g carbs</strong>, but only <strong>22 g protein</strong> and <strong>4 g fiber</strong> — leaving a 12–15g lunch protein gap.
        </p>

        <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 12px;">
          <span class="macro-pill">Plate Protein: 22 g</span>
          <span class="macro-pill">Fiber: 4 g (Low)</span>
          <span class="macro-pill">Carbs: 112 g (High)</span>
        </div>

        <div class="gap-fix-card">
          <div style="font-size: 11px; font-weight: 800; text-transform: uppercase; color: var(--instamart-teal-dark); letter-spacing: 0.04em;">
            Recommended 1-Item Instamart Gap Fixer
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center; gap: 10px; margin: 6px 0;">
            <strong style="font-size: 16px;">Add ${primaryAddon.name} — ₹${primaryAddon.price}</strong>
            <span class="macro-pill protein-strong">+${primaryAddon.protein} g protein</span>
          </div>
          <p style="font-size: 12.5px; color: var(--text-secondary); margin-bottom: 12px;">
            ${primaryAddon.note}
          </p>
          <div style="display: flex; gap: 8px; flex-wrap: wrap;">
            <button type="button" class="secondary-teal-btn" id="add-primary-gapfix-btn">
              + Add to Instamart Tray (₹${primaryAddon.price})
            </button>
            <button type="button" class="preset-chip" id="add-alt-fiber-fix-btn" style="background: #fff;">
              Or add Sprouted Moong Cup • ₹35 (+11g P, +6g Fiber)
            </button>
          </div>
        </div>
      `;

      document.getElementById('add-primary-gapfix-btn').onclick = () =>
        addToCart({
          id: primaryAddon.id,
          name: primaryAddon.name,
          price: primaryAddon.price,
          protein: primaryAddon.protein,
          channel: 'Instamart'
        });

      document.getElementById('add-alt-fiber-fix-btn').onclick = () =>
        addToCart({
          id: 'addon-moong-cup',
          name: 'Fresh Sprouted Moong & Cucumber Cup (150g)',
          price: 35,
          protein: 11,
          channel: 'Instamart'
        });
    } else if (state.photoMode === 'menu') {
      stageTitle.textContent = 'Detected: Hostel Night Canteen Printed Menu (6 Items)';
      scorePill.textContent = 'OCR + Macro Overlay Ready';

      hotspotsEl.innerHTML = `
        <span class="hotspot-pin" style="top: 39%; left: 32%;">Masala Maggi ₹40 • 6g P (Carb Trap)</span>
        <span class="hotspot-pin" style="top: 51%; left: 71%;">Double Egg Roll ₹75 • 17g P</span>
        <span class="hotspot-pin" style="top: 59%; left: 34%;">Paneer Bhurji Roll ₹95 • 21g P ★ Best</span>
        <span class="hotspot-pin" style="top: 73%; left: 68%;">Veg Fried Rice ₹80 • 7g P</span>
      `;

      analysisEl.innerHTML = `
        <div class="card-section-title">
          <span>Night Canteen Menu OCR Ranking</span>
          <span class="channel-badge channel-instamart">Smart Pairing</span>
        </div>
        <p class="card-section-sub">
          Printed canteen menus only show ₹40–₹95 prices. NutriAI scored all 6 dishes for your ${activeP.name} profile:
        </p>

        <ul class="habit-list" style="margin-top: 0;">
          <li>
            <span><strong>1. Paneer Bhurji Roll (₹95)</strong> • Best Veg Protein</span>
            <span class="health-score-badge score-high">21g P • 7.9/10</span>
          </li>
          <li>
            <span><strong>2. Double Egg Roll (₹75)</strong> • Best Value/g</span>
            <span class="health-score-badge score-high">17g P • 7.6/10</span>
          </li>
          <li>
            <span><strong>3. Dal Tadka + 3 Roti (₹85)</strong> • Low Protein Density</span>
            <span class="health-score-badge score-mid">13g P • 6.8/10</span>
          </li>
          <li>
            <span><strong>Avoid: Masala Maggi (₹40)</strong> • Refined Maida + Sodium</span>
            <span class="health-score-badge score-low">6g P • 3.2/10</span>
          </li>
        </ul>

        <div class="gap-fix-card">
          <strong style="font-size: 14.5px; display: block; margin-bottom: 4px;">
            Order Paneer Bhurji Roll at Canteen + Add ₹25 Instamart Amul Pro Buttermilk
          </strong>
          <p style="font-size: 12.5px; color: var(--text-secondary); margin-bottom: 10px;">
            Turns a ₹95 night-canteen roll into a balanced <strong>30 g protein</strong> recovery meal for ₹120 total.
          </p>
          <button type="button" class="secondary-teal-btn" id="add-menu-buttermilk-btn">
            + Add Amul Protein Buttermilk (₹25)
          </button>
        </div>
      `;

      document.getElementById('add-menu-buttermilk-btn').onclick = () =>
        addToCart({
          id: 'addon-amul-buttermilk',
          name: 'Amul High-Protein Spiced Buttermilk (200ml)',
          price: 25,
          protein: 9,
          channel: 'Instamart'
        });
    } else if (state.photoMode === 'custom' && state.customPhotoDataUrl) {
      customImg.src = state.customPhotoDataUrl;
      const stats = state.customPhotoStats || { protein: 20, fiber: 4, kcal: 610 };
      stageTitle.textContent = 'Analyzed Uploaded Meal / Menu Photo';
      scorePill.textContent = `${stats.protein} g Protein • ${stats.fiber}g Fiber`;

      hotspotsEl.innerHTML = `
        <span class="hotspot-pin" style="top: 35%; left: 46%;">Main Portion • Est. ${stats.protein - 6}g P</span>
        <span class="hotspot-pin" style="top: 68%; left: 58%;">Carb Base • Est. ${stats.kcal - 210} kcal</span>
      `;

      analysisEl.innerHTML = `
        <div class="card-section-title">
          <span>Custom Photo Nutrition Estimate</span>
          <span class="channel-badge channel-instamart">Live Vision Scan</span>
        </div>
        <p class="card-section-sub">
          Estimated <strong>${stats.protein} g protein</strong>, <strong>${stats.kcal} kcal</strong>, and <strong>${stats.fiber} g fiber</strong> from visual portion &amp; color distribution.
        </p>
        <div class="gap-fix-card">
          <strong style="font-size: 15px; display: block; margin-bottom: 5px;">
            Suggested Instamart Gap-Fixer: Add Curd Cup (₹25) + Roasted Peanuts (₹20)
          </strong>
          <p style="font-size: 12.5px; color: var(--text-secondary); margin-bottom: 10px;">
            Boosts your meal from ${stats.protein}g to <strong>${stats.protein + 14}g protein</strong> in 9 minutes.
          </p>
          <button type="button" class="secondary-teal-btn" id="add-custom-photo-fix-btn">
            + Add ₹25 Curd Cup via Instamart
          </button>
        </div>
      `;

      document.getElementById('add-custom-photo-fix-btn').onclick = () =>
        addToCart({
          id: 'addon-curd-cup',
          name: 'Mother Dairy Classic Curd Cup (200g)',
          price: 25,
          protein: 8,
          channel: 'Instamart'
        });
    }
  }

  // ---------------------------------------------------------------------------
  // 9. PILLAR 5: BUDGET-SAVER MODE (MONTHLY PACE GUARD, SVG CHART, SMART SWAPS)
  // ---------------------------------------------------------------------------
  function renderBudgetPanel() {
    const budget = state.monthlyBudgetLeft;
    const days = state.daysLeftInMonth;
    const safeDailyPace = Math.round(budget / days);

    document.getElementById('days-left-readout').textContent = `${days} days`;
    document.getElementById('budget-daily-allowance-badge').textContent = `₹${safeDailyPace} / day safe pace`;

    const totalSwapSavings = state.swaps
      .filter((s) => s.applied)
      .reduce((sum, s) => sum + (s.oldPrice - s.newPrice), 0);

    // Baseline un-swapped trajectory is ₹200 over pace across the window
    const baselineOverrun = 200;
    const netOverPace = baselineOverrun - totalSwapSavings * 2; // recurring weekly effect across remaining days
    const isOverPace = netOverPace > 0;

    const alertContainer = document.getElementById('budget-pace-alert-container');
    if (isOverPace) {
      const projectedRunOutDaysEarly = Math.max(1, Math.min(days - 1, Math.ceil(netOverPace / Math.max(80, safeDailyPace)) + 1));
      alertContainer.innerHTML = `
        <div class="pace-alert-banner over-pace">
          <div>
            <strong style="font-size: 15px; display: block;">
              Early Pace Warning: You’re ₹${netOverPace} over pace for your ₹${budget.toLocaleString('en-IN')} monthly balance
            </strong>
            <span style="font-size: 13px;">
              At current ordering velocity, your food budget runs out <strong>${projectedRunOutDaysEarly} days before month-end</strong>. Apply 1–2 protein-preserving swaps on the right.
            </span>
          </div>
          <span class="health-score-badge score-mid">₹${safeDailyPace}/day target</span>
        </div>
      `;
    } else {
      const buffer = Math.abs(netOverPace);
      alertContainer.innerHTML = `
        <div class="pace-alert-banner on-pace">
          <div>
            <strong style="font-size: 15px; display: block;">
              Back on Track! Smart swaps recovered ₹${totalSwapSavings * 2} across remaining days (+₹${buffer} safety buffer)
            </strong>
            <span style="font-size: 13px;">
              Your ₹${budget.toLocaleString('en-IN')} lasts all ${days} remaining days while actually increasing daily protein.
            </span>
          </div>
          <span class="health-score-badge score-high">Protected till Month-End ✓</span>
        </div>
      `;
    }

    // Render SVG Burn-down Trajectory Chart
    renderBudgetSvgChart(budget, days, isOverPace, netOverPace);

    // Render Smart Swaps List
    const swapsEl = document.getElementById('budget-swaps-list');
    swapsEl.innerHTML = state.swaps
      .map((s) => {
        const saved = s.oldPrice - s.newPrice;
        const extraProtein = s.newProtein - s.oldProtein;
        return `
          <div class="swap-row ${s.applied ? 'swapped' : ''}">
            <div>
              <span style="font-size: 11px; font-weight: 800; color: var(--text-muted); text-transform: uppercase;">
                ${s.dayLabel} (Current)
              </span>
              <div style="font-size: 13px; font-weight: 700; ${
                s.applied ? 'text-decoration: line-through; color: var(--text-muted);' : ''
              }">${s.oldName}</div>
              <div style="font-size: 12px; color: var(--text-secondary);">
                ₹${s.oldPrice} • ${s.oldProtein}g protein
              </div>
            </div>

            <div style="font-weight: 800; color: var(--instamart-teal-dark); font-size: 16px;">→</div>

            <div>
              <span class="channel-badge ${
                s.newChannel === 'Instamart' ? 'channel-instamart' : 'channel-food'
              }" style="margin-bottom: 3px;">
                AI Swap • Save ₹${saved} (+${extraProtein}g P)
              </span>
              <div style="font-size: 13px; font-weight: 800; color: var(--text-primary);">
                ${s.newName}
              </div>
              <div style="font-size: 12px; color: var(--instamart-teal-dark); font-weight: 700;">
                ₹${s.newPrice} • ${s.newProtein}g protein
              </div>
            </div>

            <div>
              <button
                type="button"
                class="${s.applied ? 'preset-chip' : 'add-btn'} toggle-swap-btn"
                data-swap-id="${s.id}"
              >
                ${s.applied ? 'Swapped ✓' : 'Swap'}
              </button>
            </div>
          </div>
        `;
      })
      .join('');
  }

  function renderBudgetSvgChart(budget, days, isOverPace, netOverPace) {
    const w = 540;
    const h = 210;
    const padL = 52;
    const padR = 20;
    const padT = 18;
    const padB = 34;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;

    // Safe linear burn-down from budget -> 0 at day `days`
    const xAt = (d) => padL + (d / days) * plotW;
    const yAt = (val) => padT + (1 - Math.max(0, val) / budget) * plotH;

    // Unswapped path runs out early
    const unswappedDaily = budget / days + (200 / Math.max(3, days / 2));
    const currDaily = isOverPace
      ? budget / days + netOverPace / Math.max(3, days / 2)
      : (budget - Math.abs(netOverPace)) / days;

    let currentPts = [];
    for (let d = 0; d <= days; d++) {
      const rem = Math.max(0, budget - currDaily * d);
      currentPts.push(`${xAt(d).toFixed(1)},${yAt(rem).toFixed(1)}`);
    }

    let unswappedPts = [];
    for (let d = 0; d <= days; d++) {
      const rem = Math.max(0, budget - unswappedDaily * d);
      unswappedPts.push(`${xAt(d).toFixed(1)},${yAt(rem).toFixed(1)}`);
    }

    const safeLine = `${xAt(0)},${yAt(budget)} ${xAt(days)},${yAt(0)}`;

    document.getElementById('budget-svg-chart-container').innerHTML = `
      <svg viewBox="0 0 ${w} ${h}" style="width: 100%; height: auto; display: block;" role="img" aria-label="Monthly budget burn-down chart">
        <!-- Horizontal grid lines -->
        <line x1="${padL}" y1="${yAt(budget)}" x2="${w - padR}" y2="${yAt(budget)}" stroke="#e9e9eb" stroke-width="1" />
        <line x1="${padL}" y1="${yAt(budget * 0.5)}" x2="${w - padR}" y2="${yAt(budget * 0.5)}" stroke="#e9e9eb" stroke-width="1" stroke-dasharray="4 4" />
        <line x1="${padL}" y1="${yAt(0)}" x2="${w - padR}" y2="${yAt(0)}" stroke="#d4d5d9" stroke-width="1.5" />

        <!-- Y-axis labels -->
        <text x="${padL - 8}" y="${yAt(budget) + 4}" text-anchor="end" font-size="11" fill="#7e808c" font-weight="600">₹${budget}</text>
        <text x="${padL - 8}" y="${yAt(budget * 0.5) + 4}" text-anchor="end" font-size="11" fill="#7e808c" font-weight="600">₹${Math.round(budget / 2)}</text>
        <text x="${padL - 8}" y="${yAt(0) + 4}" text-anchor="end" font-size="11" fill="#7e808c" font-weight="600">₹0</text>

        <!-- Safe Linear Pace Reference -->
        <polyline
          fill="none"
          stroke="#9ca3af"
          stroke-width="2"
          stroke-dasharray="5 5"
          points="${safeLine}"
        />

        <!-- Original Over-Pace Baseline (faint red when swaps applied) -->
        ${
          !isOverPace
            ? `<polyline fill="none" stroke="#fca5a5" stroke-width="2" points="${unswappedPts.join(' ')}" />`
            : ''
        }

        <!-- Active Projected Wallet Curve -->
        <polyline
          fill="none"
          stroke="${isOverPace ? '#e23744' : '#1ba672'}"
          stroke-width="3.2"
          stroke-linecap="round"
          stroke-linejoin="round"
          points="${currentPts.join(' ')}"
        />

        <!-- X-axis labels -->
        <text x="${padL}" y="${h - 10}" font-size="11" fill="#535665" font-weight="700">Today</text>
        <text x="${xAt(Math.round(days / 2))}" y="${h - 10}" text-anchor="middle" font-size="11" fill="#7e808c">Day ${Math.round(days / 2)}</text>
        <text x="${w - padR}" y="${h - 10}" text-anchor="end" font-size="11" fill="#535665" font-weight="700">Day ${days} (Month-End)</text>
      </svg>
      <div style="display: flex; gap: 16px; flex-wrap: wrap; font-size: 12px; color: var(--text-secondary); margin-top: 6px;">
        <span><strong style="color: ${isOverPace ? '#e23744' : '#1ba672'};">●</strong> Your Projected Wallet Curve</span>
        <span><strong style="color: #9ca3af;">- -</strong> Ideal ₹${Math.round(budget / days)}/day Safe Pace</span>
      </div>
    `;
  }

  // ---------------------------------------------------------------------------
  // 10. EVENT BINDINGS & INITIALIZATION
  // ---------------------------------------------------------------------------
  function initEvents() {
    // Pillar Tab Switching
    document.querySelectorAll('.pillar-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        const target = tab.dataset.tab;
        state.activeTab = target;
        document.querySelectorAll('.pillar-tab').forEach((t) =>
          t.classList.toggle('active', t.dataset.tab === target)
        );
        document.querySelectorAll('.pillar-panel').forEach((p) =>
          p.classList.toggle('active', p.id === `panel-${target}`)
        );
      });
    });

    // Top Persona Switcher
    document.querySelectorAll('.persona-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activePersona = btn.dataset.persona;
        state.weeklyAutoAdded = false;
        syncPersonaHUD();
        parseAndBuildDayPlan();
        showToast(`Switched AI Personalisation Profile to ${PERSONAS[state.activePersona].name}`);
      });
    });

    // Pillar 1: Toggle Raw vs AI Enriched Menu
    document.getElementById('toggle-raw-menu').addEventListener('click', () => {
      state.showAiMenu = false;
      renderMenuPanel();
    });
    document.getElementById('toggle-ai-menu').addEventListener('click', () => {
      state.showAiMenu = true;
      renderMenuPanel();
    });

    // Pillar 1: Menu clicks (Inspect & Add)
    document.getElementById('menu-items-container').addEventListener('click', (e) => {
      const inspectBtn = e.target.closest('[data-inspect-id]');
      if (inspectBtn) {
        state.inspectedDishId = inspectBtn.dataset.inspectId;
        renderDishInspector();
        return;
      }
      const addBtn = e.target.closest('[data-add-menu-id]');
      if (addBtn) {
        const dish = MENU_ITEMS.find((d) => d.id === addBtn.dataset.addMenuId);
        if (dish) addToCart(dish);
      }
    });

    // Pillar 1: Custom Dish Presets & Form Submit
    document.querySelectorAll('[data-dish-preset]').forEach((chip) => {
      chip.addEventListener('click', () => {
        const preset = DISH_PRESETS[chip.dataset.dishPreset];
        if (!preset) return;
        document.getElementById('custom-dish-name').value = preset.name;
        document.getElementById('custom-dish-desc').value = preset.desc;
        estimateCustomDish(preset.name, preset.desc);
      });
    });

    document.getElementById('custom-dish-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('custom-dish-name').value.trim();
      const desc = document.getElementById('custom-dish-desc').value.trim();
      if (name) estimateCustomDish(name, desc);
    });

    // Pillar 2: Messy Request Presets & Generate Button
    document.querySelectorAll('[data-prompt-preset]').forEach((chip) => {
      chip.addEventListener('click', () => {
        const promptText = MESSY_PROMPT_PRESETS[chip.dataset.promptPreset];
        if (promptText) {
          document.getElementById('messy-prompt-input').value = promptText;
          parseAndBuildDayPlan();
        }
      });
    });

    document
      .getElementById('generate-day-plan-btn')
      .addEventListener('click', parseAndBuildDayPlan);

    document.getElementById('day-plan-cards-container').addEventListener('click', (e) => {
      const slotBtn = e.target.closest('.day-slot-add-btn');
      if (!slotBtn) return;
      addToCart({
        id: slotBtn.dataset.slotId,
        name: slotBtn.dataset.slotName,
        price: Number(slotBtn.dataset.slotPrice),
        protein: Number(slotBtn.dataset.slotProtein),
        channel: slotBtn.dataset.slotChannel.includes('Instamart') ? 'Instamart' : 'Swiggy Food'
      });
    });

    // Pillar 3: Persona Compare Preview, Group Order Lock, Weekly Note
    document.getElementById('rohan-aman-comparison').addEventListener('click', (e) => {
      const switchBtn = e.target.closest('[data-switch-persona]');
      if (!switchBtn) return;
      state.activePersona = switchBtn.dataset.switchPersona;
      state.weeklyAutoAdded = false;
      syncPersonaHUD();
      parseAndBuildDayPlan();
      showToast(`Activated ${PERSONAS[state.activePersona].name}'s Vegetarian Gym Profile`);
    });

    document.getElementById('join-group-order-btn').addEventListener('click', () => {
      state.groupLocked = !state.groupLocked;
      renderPredictPanel();
      if (state.groupLocked) {
        showToast('Locked 9:15 PM Hostel Group of 3 — ₹38 delivery waived + ₹45 Trio discount!');
      }
    });

    document.getElementById('accept-weekly-fix-btn').addEventListener('click', () => {
      const fix = PERSONAS[state.activePersona].weeklyFixItem;
      state.weeklyAutoAdded = true;
      addToCart(fix);
      renderPredictPanel();
    });

    document.getElementById('simulate-habit-btn').addEventListener('click', () => {
      state.simulatedLateOrderAdded = true;
      renderPredictPanel();
      showToast('AI Memory Updated: Late-night 10:10 PM study snack pattern recorded');
    });

    // Pillar 4: Photo-to-Plan Switchers & Custom Upload
    document.getElementById('scan-sample-thali-btn').addEventListener('click', () => {
      state.photoMode = 'thali';
      renderPhotoPanel();
    });

    document.getElementById('scan-sample-menu-btn').addEventListener('click', () => {
      state.photoMode = 'menu';
      renderPhotoPanel();
    });

    document.getElementById('photo-upload-input').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        state.customPhotoDataUrl = ev.target.result;
        // Derive deterministic realistic macro estimate from image size/bytes
        const seed = (file.size % 13) + 17;
        state.customPhotoStats = {
          protein: seed,
          fiber: (file.size % 5) + 3,
          kcal: 520 + (file.size % 190)
        };
        state.photoMode = 'custom';
        renderPhotoPanel();
        showToast('Analyzed uploaded photo & matched ₹25 Instamart protein add-on');
      };
      reader.readAsDataURL(file);
    });

    // Pillar 5: Budget-Saver Inputs & Swaps
    document.getElementById('monthly-budget-input').addEventListener('input', (e) => {
      const val = Number(e.target.value);
      if (val >= 300) {
        state.monthlyBudgetLeft = val;
        renderBudgetPanel();
      }
    });

    document.getElementById('days-left-input').addEventListener('input', (e) => {
      state.daysLeftInMonth = Number(e.target.value);
      renderBudgetPanel();
    });

    document.getElementById('budget-swaps-list').addEventListener('click', (e) => {
      const btn = e.target.closest('.toggle-swap-btn');
      if (!btn) return;
      const swap = state.swaps.find((s) => s.id === btn.dataset.swapId);
      if (!swap) return;
      swap.applied = !swap.applied;
      renderBudgetPanel();
      if (swap.applied) {
        showToast(`Swapped to "${swap.newName}" — saved ₹${swap.oldPrice - swap.newPrice} & gained +${swap.newProtein - swap.oldProtein}g protein!`);
      }
    });

    document.getElementById('apply-all-swaps-btn').addEventListener('click', () => {
      state.swaps.forEach((s) => {
        s.applied = true;
      });
      renderBudgetPanel();
      showToast('All 3 protein-preserving swaps applied — monthly budget is back on safe pace!');
    });

    // Cart Drawer Open / Close / Quantity Adjust
    const openCart = () => {
      document.getElementById('cart-backdrop').classList.add('open');
      document.getElementById('cart-drawer').classList.add('open');
    };
    const closeCart = () => {
      document.getElementById('cart-backdrop').classList.remove('open');
      document.getElementById('cart-drawer').classList.remove('open');
    };

    document.getElementById('open-cart-btn').addEventListener('click', openCart);
    document.getElementById('close-cart-btn').addEventListener('click', closeCart);
    document.getElementById('cart-backdrop').addEventListener('click', closeCart);

    document.getElementById('cart-items-body').addEventListener('click', (e) => {
      const btn = e.target.closest('.cart-qty-btn');
      if (!btn) return;
      const item = state.cart.find((c) => c.id === btn.dataset.cartId);
      if (!item) return;
      if (btn.dataset.cartAction === 'inc') {
        item.qty += 1;
      } else {
        item.qty -= 1;
        if (item.qty <= 0) {
          state.cart = state.cart.filter((c) => c.id !== item.id);
        }
      }
      updateCartUI();
    });

    document.getElementById('cart-footer-summary').addEventListener('click', (e) => {
      if (e.target.closest('#checkout-tray-btn')) {
        const totalProtein = state.cart.reduce((s, i) => s + i.protein * i.qty, 0);
        const totalPrice = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
        state.cart = [];
        updateCartUI();
        closeCart();
        showToast(`Order Confirmed! ${totalProtein}g protein across Food & Instamart for ₹${totalPrice}`);
      }
    });
  }

  // Boot Prototype
  initEvents();
  renderMenuPanel();
  estimateCustomDish(
    document.getElementById('custom-dish-name').value,
    document.getElementById('custom-dish-desc').value
  );
  parseAndBuildDayPlan();
  syncPersonaHUD();
  renderBudgetPanel();
})();

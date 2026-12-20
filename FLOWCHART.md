# Swiggy Student NutriAI — End-to-End Prototype Flowchart

Complete visual map of how the **Swiggy Student NutriAI** prototype works from landing on Swiggy Home through background **Swiggy MCP** discovery, **ICMR/IFCT** meal balancing, **FudAI** photo analysis, **nearby restaurant matching**, and **every discount & offer tier**.

---

## 1. Complete Core User Journey & Background Architecture

```mermaid
flowchart TD
    A["User Opens Swiggy App (Light / Dark Mode)"] --> B["Swiggy Home UI\nWhat's on your mind? • Top Chains • Filters"]
    A -. "Silent Background MCP" .-> MCP1["food:get_addresses\nfood:get_food_orders\nfood:search_restaurants\nim:search_products"]
    MCP1 -. "Hydrates live address,\nrestaurants & Instamart staples" .-> B

    B --> C["User Clicks 'Student NutriAI' in Top Navbar"]
    C --> D["Student NutriAI Live App\nHi Aarav, Your AI Meal Plan"]

    D --> P1["Tab 1: Meal Plan & Sliders"]
    D --> P2["Tab 2: Share with Friends"]
    D --> P3["Tab 3: Scan Meal Photo (FudAI)"]
    D --> P4["Tab 4: 30-Day Rewards Vault"]

    %% PANEL 1
    P1 --> P1A["Select Pure Veg or Non-Veg\n+ Adjust 6 Nutrition Sliders"]
    P1A --> P1B["Background ICMR-NIN & IFCT Engine\nBalances Protein, Fat ≤30%, Fibre, Sugar ≤25g"]
    P1B --> P1C["Live '99% Balanced' Score\n+ 'i' Info Breakdown Popover"]
    P1B --> P1D["Auto-Ranked Swiggy Meals\n+ Instamart Essentials (10-12 min)"]
    P1B --> P1E["Recurring Plan & Meal/Time Customiser\nMonthly (30d) / Weekly Daily (7d) / Weekly Alternate / Every Friday Night\n+ Breakfast / Lunch / Dinner Toggles & Daily Delivery Times"]
    P1E --> P1F["Automatic Skipped-Meal Price Cut\n+ Subscription Savings (14%-20% Off) + Bulk/Friday Perk (8%-11% Off)"]

    %% PANEL 2
    P2 --> P2A["Select Meal + Add 1+ Hostel Friends"]
    P2A --> P2B["Auto-Apply 60% OFF on Delivery Charge\n(Clean Bill: Original Price + 60% Off Delivery)"]

    %% PANEL 3
    P3 --> P3A["Click Camera or Upload Daily Meal Photo"]
    P3A --> P3B["FudAI Multi-Dish Classifier\n18-Dish HSV + MobileNet / BYOK Gemini\n+ Dish & Gram Calibration"]
    P3B --> P3C{"Strict Points Gate\nImage Uploaded AND Analyzed?"}
    P3C -- "Yes" --> P3D["Credit +50 NutriPoints\n29/30 -> 30/30 Continuous Days\nAppend Meal to Daily History"]
    P3B --> P3E["Detect Protein / Fibre Gap\nSilent im:search_products -> + Add from Instamart"]

    %% PANEL 4
    P3D --> P4
    P4 --> P4A["Background Habit & Restaurant Matcher\nReads 30+ Days of Daily Meals + Veg/Non-Veg Mode"]
    P4A --> P4B["Auto-Apply Capped Streak Offers (<= 4.0% GOV Burn)\nFirst 30d: 65% (up to ₹100) -> 40% (₹75) -> 38% (₹70) -> 36% (₹65)\nMOV ₹270 • Partner Co-Funded + Secondary Tier (10-15% Off)"]

    %% CART & CHECKOUT
    P1D --> BAG["Aarav's Swiggy Bag\nSilent food:update_food_cart & im:update_cart"]
    P1F --> BAG
    P2B --> BAG
    P3E --> BAG
    P4B --> BAG
    BAG --> CHK["Explicit User Confirmation\nfood:place_food_order"]
```

---

## 2. How Background Restaurant Finding & Offer Tiering Works

```mermaid
flowchart LR
    subgraph Inputs ["1. Background User Data (Silent)"]
        H1["Past Swiggy Orders\n(food:get_food_orders)"]
        H2["Daily FudAI Photo Logs\n& User Dish Corrections"]
        H3["Active Diet Filter\n(Pure Veg vs Non-Veg)"]
    end

    subgraph HabitEngine ["2. Daily Habit Aggregation"]
        F1["Tally Dish & Category Frequency\n(Paneer/Dal, Thali, Eggs, Sprouts, Chicken)"]
        F2["Boost Today's Fresh FudAI Upload\nSelect Top 3 Daily Meal Habits"]
    end

    subgraph RestMatch ["3. Best Nearby Restaurant Scoring"]
        R1["Fetch Open Nearby Restaurants\n(food:search_restaurants / Nearby Catalogue)"]
        R2["Score Every Candidate Menu Item:\n• Exact Dish Match (+60)\n• Category Similarity (+35)\n• Proximity / Distance km (+20 max)\n• Restaurant Rating & Price"]
        R3["Pick #1 Highest-Scoring\nNearby Restaurant per Habit"]
    end

    subgraph DiscountTier ["4. Automatic Progressive Discount"]
        T1["Calculate Upload Cycle\ncycleIndex = floor((totalUploadDays - 1) / 30)"]
        T2["Cycle 1 (First 30 Days):\n65% OFF (up to ₹100 · MOV ₹270 · Partner Co-Funded)\n+ ₹1,600 Monthly Pass Grant"]
        T3["Cycle 2 (Days 31-60): 40% OFF (up to ₹75)\nCycle 3 (Days 61-90): 38% OFF (up to ₹70)\nCycle 4 (Days 91-120): 36% OFF (up to ₹65)\nLocks Swiggy Burn <= 4.0% GOV"]
        T4["Non-Habit Healthy Meals:\nLower Secondary Tier (10%-15% OFF)"]
    end

    H1 --> F1
    H2 --> F1
    H3 --> F1
    F1 --> F2 --> R1 --> R2 --> R3 --> T1
    T1 --> T2
    T1 --> T3
    T1 --> T4
```

---

## 3. Summary of All Offer & Discount Types in the Prototype

| Offer Category | Where It Appears | Trigger / Condition | Discount / Price Cut Applied Automatically |
| --- | --- | --- | --- |
| **30-Day Streak Cycle 1 (Habit-Matched)** | Tab 4 (Rewards Vault) | 30 continuous days of FudAI-verified meal uploads | **65% OFF (up to ₹100 · MOV ₹270 · Partner Co-Funded)** + **₹1,600 OFF** Monthly Pass |
| **Post-30-Day Tapered Streak Cycles** | Tab 4 (Rewards Vault) | After first 30 days are over (Days 31–60, 61–90, 91–120…) | **40% (up to ₹75) → 38% (up to ₹70) → 36% (up to ₹65)** · MOV ₹270 · Partner Co-Funded (≤ 4.0% GOV burn) |
| **Secondary Healthy Catalogue** | Tab 4 (Rewards Vault) | General healthy dishes outside user's daily eating pattern | **10%–15% OFF** (always lower than habit-matched tier) |
| **Friend-Share Delivery Discount** | Tab 2 (Share with Friends) | Sharing order with 1+ hostel friends (2+ people total) | **60% OFF on Delivery Charge** (`₹40 → ₹16`/person) |
| **Monthly Plan (All 30 Days)** | Tab 1 (Customise Plan) | All 30 days recurring subscription | **20% Subscription Off** + **11% Bulk Weekly Crate Off** |
| **Weekly — Daily Plan (7 Days/Wk)** | Tab 1 (Customise Plan) | 7 days/week recurring subscription (28d/mo) | **18% Subscription Off** + **11% Bulk Weekly Crate Off** |
| **Weekly — Alternate Days Plan** | Tab 1 (Customise Plan) | Mon / Wed / Fri / Sun recurring (16d/mo) | **16% Subscription Off** + **11% Bulk Weekly Crate Off** |
| **Every Friday Night Plan** | Tab 1 (Customise Plan) | 4 Friday night dinners / month | **14% Subscription Off** + **8% Friday Zero-Surge Perk** |
| **Skipped-Meal Automatic Price Cut** | Tab 1 (Meal & Time Customiser) | Unchecking Breakfast (26%), Lunch (39%), or Dinner (35%) | **Full price of skipped meal(s) cut automatically** + custom daily delivery time per active meal |
| **Swiggy Home Restaurant Offers** | Swiggy Home UI | Standard restaurant promos (`ITEMS AT ₹129`, `50% OFF`, etc.) | Applied on standard Swiggy restaurant cards |

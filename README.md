# Swiggy NutriAI — Single-User Personalised Meal Plan, FudAI Protein Scanner & 30-Day Huge Offers

Working interactive prototype built specifically for **Aarav Sharma (Brahmaputra Hostel, Room B-214)** across 4 dedicated modules:

## 4 Core Modules

1. **Veg / Non-Veg Dietary Mode + 6 ICMR-NIN 'My Plate for the Day' Sliders → AI Auto-Selected Swiggy Meals, Monthly Plan & Bulk Savings**
   - **Step 1 (Before Sliders) — Pure Vegetarian vs Non-Vegetarian Selector**: Switches between official **ICMR-NIN Table 1.2a Vegetarian (`2,000 Kcal`, `72g P`, `66g Fat`, `250g Cereals/Millets`, `85g Pulses`, `300ml Milk/Curd`, `35g Nuts`)** and **ICMR-NIN Table 1.2b Non-Vegetarian (`2,000 Kcal`, `79g P`, `67g Fat`, `260g Cereals/Millets`, `70g Chicken/Fish/Eggs + 55g Pulses`, `300ml Milk/Curd`, `30g Nuts`)**.
   - **Step 2 — 6 Coupled ICMR Nutrient & Food-Group Sliders**: *Daily Energy (`1,600–2,800 Kcal`)*, *Daily Protein (`55–145g`)*, *Cereals & Millets (`150–360g`)*, *Total Fat Cap (`40–90g`, ≤30% energy)*, *Vegetables, GLV & Whole Fruits (`300–750g`, excluding potato & avoiding fruit juices)*, and *Added Sugar Limit (`0–30g`, auto-reducing cereals when sugar increases per ICMR Table 1.2 footnote)*.
   - **Background ICMR & IFCT Auto-Balancing Engine (Tables 1.2–1.5)**: Computes food-group weights, dietary fibre, Calcium, Iron, Zinc, Magnesium, Vitamin C, Folate (B9), and Vitamin D3 silently in the background to auto-rank and portion-scale the best Swiggy meals, map **Verified Partner Restaurants**, and calculate **Monthly Subscription (20% off) + Bulk Weekly ICMR Crate (11% off)** rupee savings.

2. **Share Order with Friends (`60% OFF on Delivery Charge`)**
   - Lets Aarav add 1 or more hostel friends to share an order.
   - Clean customer-facing receipt shows **Original Meals Price + 60% OFF on Delivery Charge** (`~~₹40~~ ₹16` per person / `−60%` off combined delivery charge).

3. **Click or Upload Meal Photo + FudAI Open-Source Protein Analyzer ([`fudai-engine.js`](./fudai-engine.js))**
   - Integrates the open-source **Fud AI** nutrition contract ([`apoorvdarshan/fud-ai`](https://github.com/apoorvdarshan/fud-ai), MIT License):
     - **Click Photo (Live Camera)**: WebRTC camera capture with multi-scene simulated table viewfinder fallback when no webcam is attached.
     - **Upload Meal Photo**: File picker + drag-and-drop image upload + optional FudAI meal note input.
     - **Image-Dependent Multi-Dish Classification**: Extracts a `96×96` center-plate HSV colour histogram, stainless-steel rim ratio, and spatial edge-texture density (enhanced automatically with TensorFlow.js `MobileNetV2` when reachable, or live **BYOK Gemini 2.5 Flash** multimodal vision when an API key is provided) to rank an **18-dish Indian & common food database** (IFCT / OpenFoodFacts) and scale portion weight by plate coverage.
     - **Review & Edit Before Logging**: Displays top-4 visual candidate chips with confidence %, a full 18-dish selector, and a live gram-weight adjuster that recalculates `FoodEntry` macros and Fud AI's `Diet Quality Score (0–100)` without double-crediting daily points.
   - **Strict Points Gate**: Starts at `0 / +50 Pts` today (`29/30 Continuous Days`). Points (`+50 NutriPoints`) and the `30/30` streak completion are credited **only after** a meal image has been clicked/uploaded **and** analyzed by FudAI.

4. **Separate 30-Day Continuous Streak & Huge Personalised Offers Panel**
   - Dedicated top-level panel displaying the **30-Day Continuous Upload Calendar** and Aarav's 30-day FudAI protein & taste fingerprint.
   - Completing 30 continuous days of FudAI-verified uploads unlocks **Huge Personalised Offers** (**FLAT 60%–65% OFF** & **₹1,600 OFF Monthly Protein Subscription Pass**) exclusively on Aarav's daily-eaten meal types, alongside a smaller **15% OFF** tier on general healthy catalogue items.

## Running Locally

```bash
npm run dev
# or: python3 -m http.server 8080
```

Open `http://localhost:8080` in your browser.

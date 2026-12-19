# Swiggy NutriAI — Single-User Personalised Meal Plan, FudAI Protein Scanner & 30-Day Huge Offers

Working interactive prototype built specifically for **Aarav Sharma (Brahmaputra Hostel, Room B-214)** across 4 dedicated modules:

## 4 Core Modules

1. **Previous-Data Balanced Diet Baseline → Protein Slider (`65g` to `140g/day`), Monthly Plan & Bulk Savings**
   - Starts with a **Balanced Diet (`65g/day`)** baseline inferred from Aarav's 42 past Swiggy orders (*grilled paneer bowls, homestyle toor/moong dal, wheat rotis, boiled eggs, and sprouts*).
   - Sliding the **Daily Protein Target** higher dynamically updates today's healthy dishes, builds a **30-Day Monthly Meal Plan**, maps **Verified Partner Restaurants** (*BowlCo Campus Kitchen*, *FitTiffin Homestyle Mess*, *Tandoor & Greens*, and *Swiggy Instamart Hostel Hub*), and calculates **Monthly Subscription (20% off) + Bulk Weekly Crate (11% off)** rupee savings.

2. **Share Order with Friends (`60% OFF on Delivery Charge`)**
   - Lets Aarav add 1 or more hostel friends to share an order.
   - Clean customer-facing receipt shows **Original Meals Price + 60% OFF on Delivery Charge** (`~~₹40~~ ₹16` per person / `−60%` off combined delivery charge).

3. **Click or Upload Meal Photo + FudAI Open-Source Protein Analyzer ([`fudai-engine.js`](./fudai-engine.js))**
   - Integrates the open-source **Fud AI** nutrition contract ([`apoorvdarshan/fud-ai`](https://github.com/apoorvdarshan/fud-ai), MIT License):
     - **Click Photo (Live Camera)**: WebRTC camera capture with interactive canvas viewfinder fallback.
     - **Upload Meal Photo**: File picker + drag-and-drop image upload.
     - **FudAI Protein Analysis**: Computes `FoodEntry` macros (grams as source of truth, **Protein Intake**, Calories, Fats, Carbs, Fiber) + Fud AI's `Diet Quality Score (0–100)`, with optional BYOK Gemini multimodal key support.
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

# Swiggy NutriAI — AI Healthy Meal Personalisation Prototype

Working interactive prototype for **Swiggy Food + Swiggy Instamart** introducing AI-powered healthy meal personalisation tailored to Indian college students, hostelers, and fitness-conscious users.

## 5 Core AI Capabilities Implemented

1. **AI Creates the Nutrition Data That Doesn't Exist**
   - Converts unlabeled restaurant dishes (e.g., *"Power Bowl"* with zero macro numbers) into transparent protein, calorie, fiber, and `1–10` Health Score badges by decomposing ingredient weights, cooking methods, and hidden oil/butter.
   - Includes a **Standard Swiggy Menu vs. NutriAI Enriched Menu** live toggle, per-dish decomposition inspector, and an interactive **Live Custom Dish Estimator**.

2. **AI Understands Messy Requests & Plans the Full Day**
   - Parses unstructured natural-language prompts like:
     > *"Leg day tomorrow, exam week, ₹300 for the whole day, no onion-garlic, hostel has a mini fridge."*
   - Builds a coordinated Morning + Lunch + Evening schedule across **Swiggy Instamart** (10-min hostel cold storage basics like eggs/milk/sprouts/bars) and **Swiggy Food** (no-onion-garlic grilled paneer power bowl), hitting **90g protein for ₹290** with explicit reasoning for every item.

3. **AI Learns Habits & Predicts Group Orders**
   - Demonstrates how two vegetarian gym-goers (**Rohan** vs. **Aman**) receive completely different plans due to learned ordering hours (`> 9:15 PM`), disliked ingredients (`skips curd`), exam schedules, and month-end wallet sensitivity.
   - **Proactive Hostel Group-of-3 Prediction**: Identifies 3 nearby hostelmates ordering high-protein dinner around `9:15 PM` to unlock ₹0 delivery and bundle discounts before anyone asks.
   - **Weekly Order History Digest**: Flags missed protein days (*"You missed protein on 3 days. Want eggs added Thursday?"*) with 1-tap auto-scheduling.

4. **Photo-to-Plan (Hostel Mess Thali & Canteen Menu Scanner)**
   - Scores a hostel mess stainless-steel thali (*"22 g protein, low fiber"*) or printed night-canteen menu — or any user-uploaded meal photo — and recommends a single **₹25–₹30 Swiggy Instamart add-on** (like curd cup or roasted chana/buttermilk when curd is skipped) to close the nutrition gap.

5. **Budget-Saver Mode**
   - Tracks remaining monthly allowance (e.g., *"₹1,800 left for the month"* across 12 days), triggers early pace warnings (*"You're ₹200 over pace"*), plots a live burn-down trajectory, and recommends protein-preserving swaps before the user runs out.

## Running Locally

Serve the static files using any HTTP server:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

# Swiggy NutriAI — Single-User Personalised Healthy Meal & Streak Prototype

Working interactive prototype built for a single specific user (**Aarav Sharma • Brahmaputra Hostel, Room B-214**) trained on his past 42 Swiggy orders.

## Core Features Implemented

1. **Previous-Data Balanced Diet Baseline → Interactive Protein Slider (`65g` to `140g/day`)**
   - Starts by recommending **Balanced Diet** options tailored from Aarav's order history (*homestyle toor/moong dal, grilled paneer bowls, whole-wheat rotis, farm eggs, and sprouts*).
   - Sliding the **Daily Protein Target** higher dynamically updates today's recommended meals, generates a **30-Day Monthly Meal Plan**, and maps the **Verified Local Partner Restaurants** (*BowlCo Campus Kitchen*, *FitTiffin Homestyle Mess*, *Tandoor & Greens*, and *Swiggy Instamart Hostel Hub*) available to supply them.

2. **AI Monthly Subscription & Bulk-Order Savings Calculator**
   - Calculates exact monthly savings versus ordering single daily meals when combining a **30-Day Multi-Restaurant Subscription (20% off)** and **Weekly Bulk Crates & 5-Meal Tiffin Blocks (extra 11% off)**.

3. **Share Order with Friends — Clean 60% OFF on Delivery Charge**
   - Lets Aarav add 1 or more hostel friends to share an order.
   - Displays a clean customer-facing bill showing **Original Meals Price + 60% OFF on Delivery Charge** (`~~₹40~~ ₹16` per person / `−60%` off combined delivery fee) without exposing internal fleet cost math.

4. **Open-Source FoodAI Daily Meal Photo Scanner & 30-Day Streak Dual-Tier Rewards**
   - Uses an open-source **Food-101 + OpenFoodFacts NutriVision** client-side pipeline (including live HTML5 `<canvas>` analysis on user-uploaded photos) to calculate **Protein, Calories, Fats, Carbs, and Fiber**.
   - Awards **+50 NutriPoints** each day a meal photo is uploaded.
   - Completing a **30-Day Upload Streak** unlocks two distinct month-end AI reward tiers:
     - **35% OFF (Maximum Personalised Tier)**: Recommended by AI **only** on meals matching the exact food types Aarav eats daily across his 30 uploaded photos (*Paneer & Dal Thali, 4-Egg Multigrain Box, Grilled Paneer & Sprouts Bowl*).
     - **15% OFF (Secondary Healthy Tier)**: A smaller discount on other selected healthy meals outside his daily eating habit (*Mediterranean Quinoa Salad, Avocado Tofu Poke Bowl*).

## Running Locally

```bash
npm run dev
# or: python3 -m http.server 8080
```

Open `http://localhost:8080` in your browser.

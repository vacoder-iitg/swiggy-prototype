# Swiggy — Food Delivery & Student NutriAI Feature Prototype

Working interactive Swiggy prototype featuring the authentic Swiggy Home UI, **Light & Dark Mode** toggle, and a dedicated **`Student NutriAI`** top-navbar feature built specifically for **Aarav Sharma (Brahmaputra Hostel, Room B-214)**. Clicking **`Student NutriAI`** in the Swiggy top navigation bar reveals the live NutriAI experience across 4 dedicated modules:

## 4 Core Modules (Inside `Student NutriAI`)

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

4. **Background Daily-Meal → Best Nearby Restaurant → Tiered 65% / 40% / 38%… Offers Vault**
   - Runs silently in the background using Aarav's daily logged meals (seeded history + live FudAI uploads) and active Veg/Non-Veg preference to automatically find the **best nearby restaurant** serving each daily meal or similar dish.
   - **Progressive Auto-Discount Schedule**: Applies **65% OFF** during the first 30 days of uploading, then automatically transitions to **40% OFF**, **38% OFF**, **36% OFF**, etc. in subsequent 30-day cycles, while keeping general healthy catalogue offers at a strictly lower tier.

## Swiggy MCP Integration (`server.js` + `swiggy-mcp-client.js`)

Connects directly to Swiggy's official Streamable HTTP MCP servers (`POST https://mcp.swiggy.com/food` and `POST https://mcp.swiggy.com/im`) using JSON-RPC 2.0 (`initialize`, `tools/list`, `tools/call`) with **OAuth 2.1 + PKCE (S256) + Dynamic Client Registration** on `http://localhost:8080`, plus a built-in **Swiggy MCP Sandbox Mode** returning the exact `{ result: { structuredContent: { success, data }, content } }` contract so the prototype works end-to-end with zero setup.

| User Journey Step | Swiggy MCP Server & Tools Used |
| --- | --- |
| **1. Onboarding & Baseline** | `food:get_addresses` (resolve hostel address) + `food:get_food_orders` (analyze past orders) |
| **2. Veg/Non-Veg & Sliders** | `food:search_restaurants` + `food:search_menu` (match open kitchens & estimate dish protein/calories) |
| **3. Custom Weekly / Friday Plans** | `im:search_products` (bulk weekly milk/nuts/fruit/egg crates) + AI auto-reduced subscription pricing |
| **4. FudAI Meal Photo Gap-Fix** | `im:search_products` → `im:update_cart` (1-click Instamart curd/sprouts add-on to fix protein gaps) |
| **5. 30-Day Streak & Share Offers** | `food:fetch_food_coupons` → `food:apply_food_coupon` (65% → 40% → 38% streak offers & 60% off delivery share) |
| **6. Checkout & Tracking** | `food:update_food_cart` → explicit user confirmation → `food:place_food_order` |

Click **`⚡ Swiggy MCP`** in the top navbar at any time to connect via live **Swiggy OAuth 2.1**, run a 1-click **Full MCP Journey**, or inspect live JSON-RPC `structuredContent` traces.

## Running Locally

```bash
npm run dev
# Starts Node.js Swiggy MCP Bridge + Frontend at http://localhost:8080
```

Open `http://localhost:8080` in your browser.


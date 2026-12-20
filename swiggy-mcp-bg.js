/**
 * Silent Background Swiggy MCP Service (`window.SwiggyBgMCP`)
 *
 * Runs invisibly behind the consumer UI — zero MCP buttons, zero popups, zero debug UI.
 * Automatically invokes Swiggy Food (/food) and Instamart (/im) MCP tools via /api/mcp/call
 * and feeds real discovered restaurants, Instamart products, addresses, and coupons directly
 * into the Swiggy Homepage, Weekly Crate / Plan cards, FudAI Gap-Fix add-ons, and Bag.
 */
(function () {
  const FALLBACK_IM_PRODUCTS = [
    { id: 'im-curd', name: 'Amul Masti Dahi / Curd (200g)', price: 25, protein: 8, kcal: 120, eta: '11 mins', diet: 'veg', tags: ['curd', 'dahi', 'dairy', 'gap', 'crate', 'milk'] },
    { id: 'im-milk', name: 'Amul Taaza Toned Milk (500ml)', price: 28, protein: 15, kcal: 290, eta: '11 mins', diet: 'veg', tags: ['milk', 'dairy', 'crate'] },
    { id: 'im-sprouts', name: 'Fresh Green Moong Sprouts (250g)', price: 42, protein: 18, kcal: 195, eta: '12 mins', diet: 'veg', tags: ['sprouts', 'moong', 'gap', 'crate', 'fibre'] },
    { id: 'im-eggs', name: 'Farm Fresh Brown Eggs (12 Pack)', price: 118, protein: 72, kcal: 840, eta: '12 mins', diet: 'nonveg', tags: ['egg', 'eggs', 'crate', 'protein'] },
    { id: 'im-almonds', name: 'California Almonds & Pumpkin Seeds (100g)', price: 125, protein: 21, kcal: 575, eta: '11 mins', diet: 'veg', tags: ['nuts', 'almonds', 'crate'] },
    { id: 'im-banana', name: 'Fresh Robusta Bananas (6 pcs)', price: 45, protein: 7, kcal: 530, eta: '10 mins', diet: 'veg', tags: ['fruit', 'banana', 'crate'] },
    { id: 'im-bar', name: 'Yoga Bar 20g Protein Bar (Choco Almond)', price: 65, protein: 20, kcal: 240, eta: '10 mins', diet: 'veg', tags: ['protein', 'bar', 'gap', 'snack'] }
  ];

  async function callBgTool(server, name, args = {}) {
    try {
      const resp = await fetch('/api/mcp/call', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ server, name, arguments: args })
      });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const json = await resp.json();
      return json.rpc && json.rpc.result && json.rpc.result.structuredContent
        ? json.rpc.result.structuredContent.data
        : null;
    } catch (_) {
      // Static-hosting graceful fallback
      if (server === 'im' && name === 'search_products') {
        const diet = args.dietMode || 'veg';
        const q = String(args.query || '').toLowerCase();
        const byDiet = diet === 'veg' ? FALLBACK_IM_PRODUCTS.filter((p) => p.diet === 'veg') : FALLBACK_IM_PRODUCTS;
        const tokens = q.split(/\s+/).filter((t) => t.length > 2);
        const matched = tokens.length
          ? byDiet.filter((p) => tokens.some((tok) => p.name.toLowerCase().includes(tok) || p.tags.includes(tok)))
          : byDiet;
        return { products: matched.length ? matched : byDiet.slice(0, 4) };
      }
      return null;
    }
  }

  window.SwiggyBgMCP = {
    getAddresses: () => callBgTool('food', 'get_addresses', {}),
    getFoodOrders: () => callBgTool('food', 'get_food_orders', { limit: 42 }),
    searchRestaurants: (args) => callBgTool('food', 'search_restaurants', args),
    fetchFoodCoupons: (args) => callBgTool('food', 'fetch_food_coupons', args),
    updateFoodCart: (items) => callBgTool('food', 'update_food_cart', { items }),
    placeFoodOrder: (args) => callBgTool('food', 'place_food_order', args),
    searchInstamartProducts: (query, dietMode = 'veg') =>
      callBgTool('im', 'search_products', { query, dietMode }),
    updateInstamartCart: (items) => callBgTool('im', 'update_cart', { items })
  };
})();

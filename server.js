/**
 * Swiggy Student NutriAI — Local Server & Official Swiggy MCP Bridge
 *
 * Zero-dependency Node.js 22 HTTP server that:
 * 1. Serves the Swiggy NutriAI web app (index.html, styles.css, app.js, fudai-engine.js, swiggy-mcp-client.js, assets/)
 * 2. Bridges the frontend to Swiggy's official Streamable HTTP MCP servers:
 *    - Food:      POST https://mcp.swiggy.com/food
 *    - Instamart: POST https://mcp.swiggy.com/im
 *    - Dineout:   POST https://mcp.swiggy.com/dineout
 *    - Scenes:    POST https://mcp.swiggy.com/scenes
 * 3. Supports OAuth 2.1 + PKCE (S256) + Dynamic Client Registration on http://localhost:8080
 *    as well as direct Bearer token auth (mcp:tools) and automatic Swiggy MCP Sandbox Mode
 *    returning the exact { result: { structuredContent: { success, data }, content } } contract.
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const PORT = Number(process.env.PORT || 8080);
const ROOT_DIR = __dirname;

const SWIGGY_MCP_ENDPOINTS = {
  food: 'https://mcp.swiggy.com/food',
  im: 'https://mcp.swiggy.com/im',
  dineout: 'https://mcp.swiggy.com/dineout',
  scenes: 'https://mcp.swiggy.com/scenes'
};

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon'
};

// In-memory Swiggy MCP OAuth session (localhost prototype scope)
const mcpSession = {
  mode: 'sandbox', // 'sandbox' | 'live'
  accessToken: process.env.SWIGGY_MCP_TOKEN || null,
  connectedAt: null,
  oauthState: null,
  pkceVerifier: null,
  clientId: null,
  tokenEndpoint: null,
  liveTools: {
    food: [],
    im: []
  },
  sandboxCartFood: [],
  sandboxCartIm: []
};

if (mcpSession.accessToken) {
  mcpSession.mode = 'live';
  mcpSession.connectedAt = new Date().toISOString();
}

function base64Url(buf) {
  return buf.toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function createPkcePair() {
  const verifier = base64Url(crypto.randomBytes(32));
  const challenge = base64Url(crypto.createHash('sha256').update(verifier).digest());
  return { verifier, challenge };
}

function sendJson(res, status, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  });
  res.end(body);
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 1024 * 1024) {
        reject(new Error('Payload too large'));
      }
    });
    req.on('end', () => {
      if (!raw.trim()) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error('Invalid JSON body'));
      }
    });
    req.on('error', reject);
  });
}

// ---------------------------------------------------------------------------
// REAL SWIGGY MCP STREAMABLE HTTP JSON-RPC 2.0 CLIENT
// ---------------------------------------------------------------------------
async function sendSwiggyJsonRpc(serverKey, method, params, token) {
  const url = SWIGGY_MCP_ENDPOINTS[serverKey];
  if (!url) throw new Error(`Unknown Swiggy MCP server: ${serverKey}`);

  const payload = {
    jsonrpc: '2.0',
    id: crypto.randomUUID(),
    method,
    params: params || {}
  };

  const headers = {
    'Content-Type': 'application/json',
    Accept: 'application/json'
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  const resp = await fetch(url, {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(12000)
  });

  if (!resp.ok) {
    const errText = await resp.text().catch(() => '');
    throw new Error(`Swiggy MCP ${serverKey} HTTP ${resp.status}: ${errText.slice(0, 160)}`);
  }

  const data = await resp.json();
  if (data.error) {
    throw new Error(data.error.message || `Swiggy MCP JSON-RPC error (${data.error.code})`);
  }
  return data;
}

async function initializeLiveMcpSession(token) {
  const discovered = { food: [], im: [] };
  for (const srv of ['food', 'im']) {
    await sendSwiggyJsonRpc(
      srv,
      'initialize',
      {
        protocolVersion: '2025-03-26',
        capabilities: { tools: {} },
        clientInfo: { name: 'swiggy-student-nutriai', version: '1.0.0' }
      },
      token
    );
    const listRes = await sendSwiggyJsonRpc(srv, 'tools/list', {}, token);
    discovered[srv] = (listRes.result && listRes.result.tools ? listRes.result.tools : []).map((t) => t.name);
  }
  return discovered;
}

// ---------------------------------------------------------------------------
// SWIGGY MCP SANDBOX EXECUTOR (Exact Official Swiggy MCP Tool Contract)
// Returns { jsonrpc: "2.0", id, result: { structuredContent: { success, data }, content } }
// ---------------------------------------------------------------------------
function executeSandboxMcpTool(serverKey, toolName, args = {}) {
  const wrap = (data, summaryText) => ({
    jsonrpc: '2.0',
    id: crypto.randomUUID(),
    result: {
      structuredContent: {
        success: true,
        server: `mcp.swiggy.com/${serverKey}`,
        tool: toolName,
        mode: 'sandbox',
        data
      },
      content: [{ type: 'text', text: summaryText }]
    }
  });

  if (serverKey === 'food') {
    switch (toolName) {
      case 'get_addresses':
        return wrap(
          {
            addresses: [
              {
                addressId: 'addr_iitg_brahma_b214',
                label: 'Hostel',
                name: 'Aarav Sharma',
                addressLine: 'Brahmaputra Hostel, Room B-214, IIT Guwahati, Assam 781039',
                lat: 26.1878,
                lng: 91.6916,
                isDefault: true
              }
            ],
            pagination: { page: 1, pageSize: 10, total: 1 }
          },
          'Resolved default Swiggy delivery address: Brahmaputra Hostel B-214, IIT Guwahati.'
        );

      case 'get_food_orders':
        return wrap(
          {
            totalAnalyzed: 42,
            recentOrders: [
              { orderId: 'SWG-99421', restaurant: 'BowlCo High-Protein Kitchen', item: 'Tandoori Paneer & Kala Chana Power Bowl', price: 169, date: '2 days ago', diet: 'veg' },
              { orderId: 'SWG-99108', restaurant: 'FitTiffin Campus Kitchen', item: 'Homestyle Toor Dal, Palak & 3 Phulka Thali', price: 139, date: '4 days ago', diet: 'veg' },
              { orderId: 'SWG-98812', restaurant: 'BowlCo High-Protein Kitchen', item: 'Herb-Grilled Chicken, Egg & Millet Bowl', price: 179, date: '6 days ago', diet: 'nonveg' },
              { orderId: 'SWG-98455', restaurant: 'Mahaveer Restaurant', item: 'Moong Sprouts & Roasted Chana Chaat Box', price: 129, date: '8 days ago', diet: 'veg' }
            ],
            habitSummary: ['Grilled Paneer & Dal (18 orders)', 'Boiled Eggs & Milk (14 orders)', 'Moong Sprouts & Kala Chana (10 orders)']
          },
          'Fetched 42 past Swiggy Food orders for Aarav Sharma to build personalized nutrition baseline.'
        );

      case 'search_restaurants': {
        const isVeg = args.vegOnly === true || args.dietMode === 'veg';
        const allRests = [
          { restaurantId: 'rest_bowlco', name: 'BowlCo High-Protein Kitchen', status: 'OPEN', rating: 4.6, etaMins: 18, distanceKm: 0.6, pureVeg: false, cuisines: ['Healthy', 'High-Protein Bowls', 'Salads'], avgPrice: 175 },
          { restaurantId: 'rest_mahaveer', name: 'Mahaveer Restaurant', status: 'OPEN', rating: 4.3, etaMins: 17, distanceKm: 0.8, pureVeg: true, cuisines: ['North Indian', 'South Indian', 'Thali'], avgPrice: 155 },
          { restaurantId: 'rest_fittiffin', name: 'FitTiffin Campus Kitchen', status: 'OPEN', rating: 4.5, etaMins: 20, distanceKm: 0.9, pureVeg: true, cuisines: ['Homestyle', 'Dal', 'Balanced Meals'], avgPrice: 145 },
          { restaurantId: 'rest_madhuris', name: 'Madhuris Rasoi', status: 'OPEN', rating: 4.4, etaMins: 24, distanceKm: 1.2, pureVeg: true, cuisines: ['Indian', 'Tandoor', 'Rajma'], avgPrice: 165 },
          { restaurantId: 'rest_ujala', name: 'Ujala Restaurant', status: 'OPEN', rating: 4.2, etaMins: 26, distanceKm: 1.4, pureVeg: false, cuisines: ['North Indian', 'Tandoor', 'Chicken'], avgPrice: 210 }
        ];
        const filtered = isVeg ? allRests.filter((r) => r.pureVeg || r.restaurantId === 'rest_bowlco') : allRests;
        return wrap(
          { addressId: args.addressId || 'addr_iitg_brahma_b214', query: args.query || 'healthy high protein', restaurants: filtered },
          `Found ${filtered.length} open Swiggy restaurants near Brahmaputra Hostel (${isVeg ? 'Pure Veg filter' : 'All diets'}).`
        );
      }

      case 'search_menu':
      case 'get_restaurant_menu': {
        const diet = args.dietMode || 'veg';
        const items = diet === 'nonveg'
          ? [
              { itemId: 'nv_1', restaurant: 'BowlCo High-Protein Kitchen', name: 'Herb-Grilled Chicken, Egg & Millet Power Bowl', price: 179, estimatedProteinG: 42, estimatedKcal: 620, veg: false },
              { itemId: 'nv_2', restaurant: 'FitTiffin Campus Kitchen', name: '4-Egg Pepper Masala, Multigrain Toast & Toned Milk', price: 149, estimatedProteinG: 36, estimatedKcal: 510, veg: false },
              { itemId: 'nv_3', restaurant: 'Ujala Restaurant', name: 'Tandoori Chicken Tikka & Homestyle Dal Tadka Box', price: 205, estimatedProteinG: 46, estimatedKcal: 640, veg: false }
            ]
          : [
              { itemId: 'v_1', restaurant: 'BowlCo High-Protein Kitchen', name: 'Tandoori Paneer & Kala Chana Power Bowl', price: 169, estimatedProteinG: 38, estimatedKcal: 590, veg: true },
              { itemId: 'v_2', restaurant: 'FitTiffin Campus Kitchen', name: 'Homestyle Toor Dal, Palak GLV & 3 Phulka Thali', price: 139, estimatedProteinG: 26, estimatedKcal: 540, veg: true },
              { itemId: 'v_3', restaurant: 'Mahaveer Restaurant', name: 'Moong Sprouts, Paneer & Curd Recovery Bowl', price: 149, estimatedProteinG: 31, estimatedKcal: 460, veg: true }
            ];
        return wrap(
          { query: args.query || 'high protein balanced meal', items },
          `Returned ${items.length} Swiggy menu items enriched with NutriAI protein & calorie estimates.`
        );
      }

      case 'fetch_food_coupons': {
        const pct = Number(args.streakPct || 65);
        return wrap(
          {
            coupons: [
              { code: `NUTRISTREAK${pct}`, title: `FLAT ${pct}% OFF • Daily Meal Streak Match`, maxDiscount: 220, eligible: true },
              { code: 'HOSTELSHARE60', title: '60% OFF on Delivery Charge (2+ Friends)', maxDiscount: 72, eligible: true }
            ]
          },
          `Fetched 2 eligible Swiggy Food coupons (NUTRISTREAK${pct} & HOSTELSHARE60).`
        );
      }

      case 'apply_food_coupon':
        return wrap(
          { code: args.couponCode || 'NUTRISTREAK65', applied: true, discountAmount: args.discountAmount || 156 },
          `Applied Swiggy coupon ${args.couponCode || 'NUTRISTREAK65'} successfully.`
        );

      case 'update_food_cart': {
        const items = Array.isArray(args.items) ? args.items : [];
        mcpSession.sandboxCartFood = items;
        const subtotal = items.reduce((s, i) => s + Number(i.price || 0) * Number(i.qty || 1), 0);
        return wrap(
          {
            cartId: 'cart_food_aarav_01',
            items,
            subtotal,
            withinSwiggyMcpCap: subtotal <= 1000,
            capLimit: 1000,
            confirmationRequired: true
          },
          `Updated Swiggy Food cart (${items.length} items, ₹${subtotal}). Explicit user confirmation required before place_food_order.`
        );
      }

      case 'get_food_cart': {
        const subtotal = mcpSession.sandboxCartFood.reduce((s, i) => s + Number(i.price || 0) * Number(i.qty || 1), 0);
        return wrap(
          { cartId: 'cart_food_aarav_01', items: mcpSession.sandboxCartFood, subtotal, capLimit: 1000 },
          `Current Swiggy Food cart has ${mcpSession.sandboxCartFood.length} items (₹${subtotal}).`
        );
      }

      case 'place_food_order': {
        const orderId = `SWG-MCP-${Math.floor(100000 + Math.random() * 900000)}`;
        mcpSession.sandboxCartFood = [];
        return wrap(
          { orderId, status: 'CONFIRMED', paymentMode: 'COD (Swiggy MCP v1)', etaMins: 22, address: 'Brahmaputra Hostel B-214' },
          `Placed Swiggy Food order ${orderId} after explicit user confirmation. ETA 22 mins.`
        );
      }

      case 'track_food_order':
        return wrap(
          { orderId: args.orderId || 'SWG-MCP-482190', status: 'PREPARING', etaMins: 19, riderAssigned: true },
          'Order is being prepared at BowlCo High-Protein Kitchen. ETA 19 mins.'
        );

      default:
        return wrap({ echoArgs: args }, `Executed Food MCP tool "${toolName}" in sandbox mode.`);
    }
  }

  if (serverKey === 'im') {
    switch (toolName) {
      case 'search_products': {
        const q = String(args.query || 'protein curd milk sprouts').toLowerCase();
        const catalog = [
          { productId: 'im_curd_200', name: 'Amul Masti Dahi / Curd Pouch (200g)', price: 25, proteinG: 8, category: 'dairy', etaMins: 11 },
          { productId: 'im_milk_500', name: 'Amul Taaza Toned Milk (500ml)', price: 28, proteinG: 15, category: 'dairy', etaMins: 11 },
          { productId: 'im_sprouts_250', name: 'Fresh Green Moong Sprouts Pack (250g)', price: 42, proteinG: 18, category: 'sprouts', etaMins: 12 },
          { productId: 'im_eggs_12', name: 'Farm Fresh Brown Eggs (12 Pack)', price: 118, proteinG: 72, category: 'eggs', etaMins: 12 },
          { productId: 'im_almonds_100', name: 'California Almonds & Pumpkin Seeds (100g)', price: 125, proteinG: 21, category: 'nuts', etaMins: 11 },
          { productId: 'im_banana_6', name: 'Fresh Robusta Bananas (6 pcs)', price: 45, proteinG: 7, category: 'fruit', etaMins: 10 },
          { productId: 'im_protein_bar', name: 'Yoga Bar 20g Protein Bar (Choco Almond)', price: 65, proteinG: 20, category: 'protein', etaMins: 10 }
        ];
        const matched = catalog.filter(
          (p) =>
            q.split(/\s+/).some((tok) => tok.length > 2 && (p.name.toLowerCase().includes(tok) || p.category.includes(tok)))
        );
        const products = matched.length ? matched : catalog.slice(0, 4);
        return wrap(
          { query: args.query || 'healthy add-ons', minOrderValue: 99, products },
          `Found ${products.length} Swiggy Instamart products deliverable in 10–12 mins.`
        );
      }

      case 'update_cart': {
        const items = Array.isArray(args.items) ? args.items : [];
        mcpSession.sandboxCartIm = items;
        const subtotal = items.reduce((s, i) => s + Number(i.price || 0) * Number(i.qty || 1), 0);
        return wrap(
          { cartId: 'cart_im_aarav_01', items, subtotal, minOrderValue: 99, meetsMinOrder: subtotal >= 99 },
          `Updated Swiggy Instamart cart (${items.length} items, ₹${subtotal}).`
        );
      }

      case 'get_cart': {
        const subtotal = mcpSession.sandboxCartIm.reduce((s, i) => s + Number(i.price || 0) * Number(i.qty || 1), 0);
        return wrap(
          { cartId: 'cart_im_aarav_01', items: mcpSession.sandboxCartIm, subtotal, minOrderValue: 99 },
          `Current Swiggy Instamart cart has ${mcpSession.sandboxCartIm.length} items (₹${subtotal}).`
        );
      }

      default:
        return wrap({ echoArgs: args }, `Executed Instamart MCP tool "${toolName}" in sandbox mode.`);
    }
  }

  return wrap({ echoArgs: args }, `Executed ${serverKey}:${toolName} in sandbox mode.`);
}

// ---------------------------------------------------------------------------
// HTTP SERVER ROUTER
// ---------------------------------------------------------------------------
const server = http.createServer(async (req, res) => {
  const urlObj = new URL(req.url, `http://localhost:${PORT}`);
  const pathname = urlObj.pathname;

  // 1. Swiggy MCP Status Endpoint
  if (pathname === '/api/mcp/status' && req.method === 'GET') {
    return sendJson(res, 200, {
      mode: mcpSession.mode,
      connected: true,
      liveAuthenticated: mcpSession.mode === 'live' && Boolean(mcpSession.accessToken),
      connectedAt: mcpSession.connectedAt,
      endpoints: SWIGGY_MCP_ENDPOINTS,
      oauthRedirectUri: `http://localhost:${PORT}/api/mcp/oauth/callback`,
      scopes: ['mcp:tools', 'mcp:resources', 'mcp:prompts'],
      tools: {
        food: mcpSession.liveTools.food.length
          ? mcpSession.liveTools.food
          : [
              'get_addresses',
              'get_food_orders',
              'search_restaurants',
              'search_menu',
              'get_restaurant_menu',
              'fetch_food_coupons',
              'apply_food_coupon',
              'update_food_cart',
              'get_food_cart',
              'place_food_order',
              'track_food_order'
            ],
        im: mcpSession.liveTools.im.length
          ? mcpSession.liveTools.im
          : ['get_addresses', 'search_products', 'update_cart', 'get_cart']
      }
    });
  }

  // 2. Connect with Direct Swiggy MCP OAuth Bearer Token (mcp:tools)
  if (pathname === '/api/mcp/token' && req.method === 'POST') {
    try {
      const { token } = await readJsonBody(req);
      if (!token || typeof token !== 'string' || token.trim().length < 10) {
        return sendJson(res, 400, { error: 'Please provide a valid Swiggy MCP OAuth Bearer token.' });
      }
      const cleanToken = token.trim().replace(/^Bearer\s+/i, '');
      const discovered = await initializeLiveMcpSession(cleanToken);
      mcpSession.accessToken = cleanToken;
      mcpSession.mode = 'live';
      mcpSession.connectedAt = new Date().toISOString();
      mcpSession.liveTools = discovered;
      return sendJson(res, 200, {
        ok: true,
        mode: 'live',
        discoveredTools: discovered
      });
    } catch (err) {
      return sendJson(res, 502, {
        error: `Could not reach live mcp.swiggy.com with that token: ${err.message}`,
        hint: 'Ensure your machine has outbound access to mcp.swiggy.com and a valid OAuth 2.1 Bearer token.'
      });
    }
  }

  // 3. Disconnect Live Token (return to Sandbox MCP mode)
  if (pathname === '/api/mcp/disconnect' && req.method === 'POST') {
    mcpSession.accessToken = null;
    mcpSession.mode = 'sandbox';
    mcpSession.connectedAt = null;
    mcpSession.liveTools = { food: [], im: [] };
    return sendJson(res, 200, { ok: true, mode: 'sandbox' });
  }

  // 4. Start Official Swiggy MCP OAuth 2.1 + PKCE + Dynamic Client Registration
  if (pathname === '/api/mcp/oauth/start' && req.method === 'POST') {
    try {
      const metaResp = await fetch('https://mcp.swiggy.com/.well-known/oauth-authorization-server', {
        signal: AbortSignal.timeout(8000)
      });
      if (!metaResp.ok) throw new Error(`OAuth metadata HTTP ${metaResp.status}`);
      const meta = await metaResp.json();

      const redirectUri = `http://localhost:${PORT}/api/mcp/oauth/callback`;
      let clientId = mcpSession.clientId;

      if (!clientId && meta.registration_endpoint) {
        const regResp = await fetch(meta.registration_endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            client_name: 'Swiggy Student NutriAI Prototype',
            redirect_uris: [redirectUri],
            grant_types: ['authorization_code'],
            response_types: ['code'],
            token_endpoint_auth_method: 'none'
          }),
          signal: AbortSignal.timeout(8000)
        });
        if (!regResp.ok) throw new Error(`Dynamic Client Registration HTTP ${regResp.status}`);
        const regData = await regResp.json();
        clientId = regData.client_id;
        mcpSession.clientId = clientId;
      }

      const { verifier, challenge } = createPkcePair();
      const stateVal = base64Url(crypto.randomBytes(16));
      mcpSession.pkceVerifier = verifier;
      mcpSession.oauthState = stateVal;
      mcpSession.tokenEndpoint = meta.token_endpoint;

      const authUrl = new URL(meta.authorization_endpoint);
      authUrl.searchParams.set('response_type', 'code');
      authUrl.searchParams.set('client_id', clientId);
      authUrl.searchParams.set('redirect_uri', redirectUri);
      authUrl.searchParams.set('scope', 'mcp:tools mcp:resources mcp:prompts');
      authUrl.searchParams.set('state', stateVal);
      authUrl.searchParams.set('code_challenge', challenge);
      authUrl.searchParams.set('code_challenge_method', 'S256');

      return sendJson(res, 200, { ok: true, authorizationUrl: authUrl.toString() });
    } catch (err) {
      return sendJson(res, 502, {
        error: `OAuth 2.1 discovery to mcp.swiggy.com failed: ${err.message}`,
        fallbackMode: 'sandbox',
        hint: 'When running in a restricted sandbox without outbound access to mcp.swiggy.com, Sandbox MCP Mode automatically serves the exact Swiggy MCP JSON-RPC contract.'
      });
    }
  }

  // 5. OAuth 2.1 PKCE Callback on http://localhost:8080/api/mcp/oauth/callback
  if (pathname === '/api/mcp/oauth/callback' && req.method === 'GET') {
    const code = urlObj.searchParams.get('code');
    const stateVal = urlObj.searchParams.get('state');
    if (!code || stateVal !== mcpSession.oauthState || !mcpSession.tokenEndpoint) {
      res.writeHead(400, { 'Content-Type': 'text/html; charset=utf-8' });
      return res.end('<h3>Invalid or expired Swiggy MCP OAuth callback.</h3><a href="/">Return to Swiggy NutriAI</a>');
    }
    try {
      const form = new URLSearchParams({
        grant_type: 'authorization_code',
        code,
        redirect_uri: `http://localhost:${PORT}/api/mcp/oauth/callback`,
        client_id: mcpSession.clientId,
        code_verifier: mcpSession.pkceVerifier
      });
      const tokResp = await fetch(mcpSession.tokenEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: form.toString(),
        signal: AbortSignal.timeout(10000)
      });
      const tokJson = await tokResp.json();
      if (!tokJson.access_token) throw new Error('No access_token returned');
      const discovered = await initializeLiveMcpSession(tokJson.access_token);
      mcpSession.accessToken = tokJson.access_token;
      mcpSession.mode = 'live';
      mcpSession.connectedAt = new Date().toISOString();
      mcpSession.liveTools = discovered;
      res.writeHead(302, { Location: '/?mcp=connected' });
      return res.end();
    } catch (err) {
      res.writeHead(502, { 'Content-Type': 'text/html; charset=utf-8' });
      return res.end(`<h3>Swiggy MCP Token Exchange Failed: ${err.message}</h3><a href="/">Return</a>`);
    }
  }

  // 6. Unified Swiggy MCP Tool Call Endpoint (Live JSON-RPC -> Sandbox Fallback)
  if (pathname === '/api/mcp/call' && req.method === 'POST') {
    const started = Date.now();
    try {
      const { server: serverKey = 'food', name, arguments: toolArgs = {} } = await readJsonBody(req);
      if (!name) return sendJson(res, 400, { error: 'Missing MCP tool name.' });

      if (mcpSession.mode === 'live' && mcpSession.accessToken) {
        try {
          const liveRpc = await sendSwiggyJsonRpc(
            serverKey,
            'tools/call',
            { name, arguments: toolArgs },
            mcpSession.accessToken
          );
          return sendJson(res, 200, {
            mode: 'live',
            server: serverKey,
            endpoint: SWIGGY_MCP_ENDPOINTS[serverKey],
            latencyMs: Date.now() - started,
            rpc: liveRpc
          });
        } catch (liveErr) {
          // Graceful fallback to sandbox contract if live upstream times out or rejects
          const fallbackRpc = executeSandboxMcpTool(serverKey, name, toolArgs);
          return sendJson(res, 200, {
            mode: 'sandbox_fallback',
            warning: liveErr.message,
            server: serverKey,
            endpoint: SWIGGY_MCP_ENDPOINTS[serverKey],
            latencyMs: Date.now() - started,
            rpc: fallbackRpc
          });
        }
      }

      const sandboxRpc = executeSandboxMcpTool(serverKey, name, toolArgs);
      return sendJson(res, 200, {
        mode: 'sandbox',
        server: serverKey,
        endpoint: SWIGGY_MCP_ENDPOINTS[serverKey],
        latencyMs: Date.now() - started,
        rpc: sandboxRpc
      });
    } catch (err) {
      return sendJson(res, 400, { error: err.message });
    }
  }

  // 7. Static File Serving for Prototype Frontend
  let filePath = pathname === '/' ? '/index.html' : pathname;
  filePath = path.normalize(filePath).replace(/^(\.\.[/\\])+/, '');
  const absPath = path.join(ROOT_DIR, filePath);

  if (!absPath.startsWith(ROOT_DIR)) {
    res.writeHead(403);
    return res.end('Forbidden');
  }

  fs.stat(absPath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('Not found');
    }
    const ext = path.extname(absPath).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
    fs.createReadStream(absPath).pipe(res);
  });
});

server.listen(PORT, () => {
  console.log(`Swiggy Student NutriAI + Swiggy MCP Bridge running at http://localhost:${PORT}`);
  console.log(`MCP Mode: ${mcpSession.mode} (Endpoints: /food, /im, /dineout, /scenes)`);
});

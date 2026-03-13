#!/usr/bin/env node
/**
 * Smoke test for TheThirdEye API (NestJS).
 * Run with: npm run test:api (or node scripts/smoke-test-api.js)
 * Requires backend running on PORT 4000 (or API_URL).
 */
const base = process.env.API_URL || 'http://localhost:4000';

async function run() {
  let ok = 0;
  let fail = 0;

  async function get(path) {
    try {
      const res = await fetch(`${base}${path}`);
      const text = await res.text();
      return { status: res.status, body: text };
    } catch (e) {
      return { status: 0, error: String(e.message) };
    }
  }

  async function post(path, body) {
    try {
      const res = await fetch(`${base}${path}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const text = await res.text();
      return { status: res.status, body: text };
    } catch (e) {
      return { status: 0, error: String(e.message) };
    }
  }

  // Health
  const h = await get('/health');
  if (h.status === 200 && h.body && h.body.includes('ok')) {
    console.log('GET /health OK');
    ok++;
  } else {
    console.log('GET /health FAIL', h.status, h.error || h.body);
    fail++;
  }

  // API info
  const api = await get('/api');
  if (api.status === 200 && api.body && api.body.includes('TheThirdEye')) {
    console.log('GET /api OK');
    ok++;
  } else {
    console.log('GET /api FAIL', api.status, api.error || api.body?.slice(0, 80));
    fail++;
  }

  // Auth roles (no auth required)
  const roles = await get('/api/auth/roles');
  if (roles.status === 200 && roles.body && roles.body.includes('roles')) {
    console.log('GET /api/auth/roles OK');
    ok++;
  } else {
    console.log('GET /api/auth/roles FAIL', roles.status, roles.error || roles.body?.slice(0, 80));
    fail++;
  }

  // Register + me (use token from register for /me since script has no cookie jar)
  const email = `smoke-${Date.now()}@test.local`;
  const reg = await post('/api/auth/register', { email, password: 'password123', name: 'Smoke' });
  if (reg.status !== 201 || !reg.body || !reg.body.includes('user')) {
    console.log('POST /api/auth/register FAIL', reg.status, reg.body?.slice(0, 120));
    fail++;
  } else {
    console.log('POST /api/auth/register OK');
    ok++;
    let token;
    try {
      token = JSON.parse(reg.body).token;
    } catch (_) {}
    if (token) {
      const meRes = await fetch(`${base}/api/auth/me`, { headers: { Authorization: `Bearer ${token}` } });
      const meBody = await meRes.text();
      if (meRes.status === 200 && meBody.includes('user')) {
        console.log('GET /api/auth/me (Bearer) OK');
        ok++;
      } else {
        console.log('GET /api/auth/me FAIL', meRes.status);
        fail++;
      }
    } else {
      console.log('GET /api/auth/me SKIP (no token in response)');
    }
  }

  console.log('');
  console.log(`Smoke test: ${ok} passed, ${fail} failed`);
  process.exit(fail > 0 ? 1 : 0);
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});

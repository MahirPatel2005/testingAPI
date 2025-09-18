// tests/api-six.spec.ts
import { test, expect } from '@playwright/test';

const BASE = process.env.BASE_URL || 'http://localhost:3000';

// 1. GET /api/companies/count
test('GET /api/companies/count', async ({ request }) => {
  const r1 = await request.get(`${BASE}/api/companies/count`);
  expect(r1.ok()).toBeTruthy();
  const all = await r1.json();
  expect(typeof all.total).toBe('number');

  const r2 = await request.get(`${BASE}/api/companies/count?name=Microsoft`);
  const filtered = await r2.json();
  expect(filtered.total).toBeLessThanOrEqual(all.total);

  const r3 = await request.get(`${BASE}/api/companies/count?name=NoSuchCompanyXYZ`);
  const none = await r3.json();
  expect(none.total).toBe(0);
});

// 2. GET /api/companies/top-paid
test('GET /api/companies/top-paid', async ({ request }) => {
  const r1 = await request.get(`${BASE}/api/companies/top-paid`);
  const list = await r1.json();
  expect(list.length).toBeLessThanOrEqual(5);
  for (let i = 1; i < list.length; i++) {
    expect(list[i - 1].salaryBand.base).toBeGreaterThanOrEqual(list[i].salaryBand.base);
  }

  const r2 = await request.get(`${BASE}/api/companies/top-paid?limit=10`);
  const list2 = await r2.json();
  expect(list2.length).toBeLessThanOrEqual(10);
});

// 3. GET /api/companies/by-skill/:skill
test('GET /api/companies/by-skill/:skill', async ({ request }) => {
  const r1 = await request.get(`${BASE}/api/companies/by-skill/DSA`);
  const r2 = await request.get(`${BASE}/api/companies/by-skill/dsa`);
  const a1 = await r1.json();
  const a2 = await r2.json();
  expect(a1.length).toBe(a2.length);

  const r3 = await request.get(`${BASE}/api/companies/by-skill/NoSkillXYZ`);
  const none = await r3.json();
  expect(none.length).toBe(0);
});

// 4. GET /api/companies/by-location/:location
test('GET /api/companies/by-location/:location', async ({ request }) => {
  const r1 = await request.get(`${BASE}/api/companies/by-location/Hyderabad`);
  const r2 = await request.get(`${BASE}/api/companies/by-location/hyderabad`);
  const a1 = await r1.json();
  const a2 = await r2.json();
  expect(a1.length).toBe(a2.length);

  const r3 = await request.get(`${BASE}/api/companies/by-location/NoWhereVille`);
  const none = await r3.json();
  expect(none.length).toBe(0);
});

// 5. GET /api/companies/headcount-range
test('GET /api/companies/headcount-range', async ({ request }) => {
  const r1 = await request.get(`${BASE}/api/companies/headcount-range?min=1000`);
  if (r1.ok()) {
    const list = await r1.json();
    for (const c of list) {
      expect(c.headcount).toBeGreaterThanOrEqual(1000);
    }
  }

  const r2 = await request.get(`${BASE}/api/companies/headcount-range?min=100&max=2000`);
  if (r2.ok()) {
    const list = await r2.json();
    for (const c of list) {
      expect(c.headcount).toBeGreaterThanOrEqual(100);
      expect(c.headcount).toBeLessThanOrEqual(2000);
    }
  }

  const r3 = await request.get(`${BASE}/api/companies/headcount-range?min=abc`);
  expect([400, 200]).toContain(r3.status());
});

// 6. GET /api/companies/benefit/:benefit
test('GET /api/companies/benefit/:benefit', async ({ request }) => {
  const r1 = await request.get(`${BASE}/api/companies/benefit/Insurance`);
  const list = await r1.json();
  for (const c of list) {
    const has = (c.benefits || []).some((b: string) => b.toLowerCase().includes('insurance'));
    expect(has).toBeTruthy();
  }

  const r2 = await request.get(`${BASE}/api/companies/benefit/insurance`);
  const a2 = await r2.json();
  expect(list.length).toBe(a2.length);

  const r3 = await request.get(`${BASE}/api/companies/benefit/NoSuchBenefitXYZ`);
  const none = await r3.json();
  expect(none.length).toBe(0);
});

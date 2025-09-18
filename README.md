Perfect — thanks for showing me the format you want 🙌.
Here’s a rewritten `README.md` for **your Companies API project** that follows that exact style, but adapted to the **6 endpoints** you have:

`
# Next.js (App Router) — Companies API

A minimal Next.js project (App Router) that exposes six API endpoints backed by a MongoDB `companies` collection and a Playwright test suite that verifies the API behavior.

This README explains how to seed the database, run the Next.js app, run Playwright tests, and what each test case validates.

---

# Quick overview

* Framework: Next.js (App Router: `app/api/*/route.js`)
* DB: MongoDB (collection `companies`) — connection string in `lib/mongodb.js` or `MONGODB_URI` env var
* Tests: Playwright (`@playwright/test`) located in `tests/api-six.spec.ts`
* Main routes implemented:

  * `GET /api/companies/count` — returns total companies with optional filters
  * `GET /api/companies/top-paid` — returns companies sorted by salary
  * `GET /api/companies/by-skill/:skill` — filter companies by required skill
  * `GET /api/companies/by-location/:location` — filter companies by location
  * `GET /api/companies/headcount-range` — filter companies by headcount range
  * `GET /api/companies/benefit/:benefit` — filter companies by benefits offered

---

# Files of interest (location)

* `lib/mongodb.js` — MongoDB connection helper
* `lib/db.js` — returns the `companies` collection
* `app/api/companies/count/route.js` — count handler
* `app/api/companies/top-paid/route.js` — top-paid handler
* `app/api/companies/by-skill/[skill]/route.js` — by-skill handler
* `app/api/companies/by-location/[location]/route.js` — by-location handler
* `app/api/companies/headcount-range/route.js` — headcount-range handler
* `app/api/companies/benefit/[benefit]/route.js` — benefit handler
* `tests/api-six.spec.ts` — Playwright tests (6 test cases, one per API)
* `playwright.config.ts` — Playwright configuration
* `package.json` — scripts (dev, test, etc.)

---

# Before you start

1. Clone or copy the repository into a local folder.
2. Confirm Node.js (v18+) and `npm` are installed locally.
3. Ensure your MongoDB Atlas cluster allows your IP and that the `companies` collection has documents.

---

# Quick start (one-off instructions)

1. Install dependencies:

   ```bash
   npm install
3. Start Next.js in development:

   ```bash
   npm run dev
   ```

   * Server runs at `http://localhost:3000` by default.

4. Run Playwright tests:

   ```bash
   npx run test
   ```

   * Playwright uses `baseURL: http://localhost:3000` from `playwright.config.ts`.
   * Tests will fail if the Next.js dev server is not running.

5. View Playwright HTML report (optional):

   ```bash
   npx playwright show-report
   ```

---

# API endpoints and examples

1. `GET /api/companies/count`

   * Description: Returns total companies with optional filters (`name`, `location`, `skill`).
   * Example:

     ```bash
     curl "http://localhost:3000/api/companies/count?name=Microsoft" | jq
     ```

2. `GET /api/companies/top-paid`

   * Description: Returns companies sorted by base salary, highest first.
   * Query param: `limit` (default 5, max 50)
   * Example:

     ```bash
     curl "http://localhost:3000/api/companies/top-paid?limit=10" | jq
     ```

3. `GET /api/companies/by-skill/:skill`

   * Description: Returns companies requiring a given skill (case-insensitive).
   * Example:

     ```bash
     curl "http://localhost:3000/api/companies/by-skill/DSA" | jq
     ```

4. `GET /api/companies/by-location/:location`

   * Description: Returns companies in the given location (case-insensitive).
   * Example:

     ```bash
     curl "http://localhost:3000/api/companies/by-location/Hyderabad" | jq
     ```

5. `GET /api/companies/headcount-range`

   * Description: Returns companies with headcount within range.
   * Query params: `min` (default 0), `max` (optional)
   * Example:

     ```bash
     curl "http://localhost:3000/api/companies/headcount-range?min=1000&max=5000" | jq
     ```

6. `GET /api/companies/benefit/:benefit`

   * Description: Returns companies that provide the given benefit (case-insensitive, partial match).
   * Example:

     ```bash
     curl "http://localhost:3000/api/companies/benefit/Insurance" | jq
     ```

---

# Playwright test cases (what is validated)

`tests/api-six.spec.ts` contains **6 Playwright tests**, one per API.

Test cases:

1. **Count companies**

   * Calls `GET /api/companies/count`
   * Validates total is a number, filters reduce count, and non-existing name returns 0

2. **Top paid companies**

   * Calls `GET /api/companies/top-paid`
   * Validates ≤5 results by default, sorted descending by base salary
   * Validates `limit` parameter

3. **By skill**

   * Calls `GET /api/companies/by-skill/:skill`
   * Validates companies include the skill, works case-insensitively, empty for non-existing

4. **By location**

   * Calls `GET /api/companies/by-location/:location`
   * Validates correct location, case-insensitive, empty for non-existing

5. **Headcount range**

   * Calls `GET /api/companies/headcount-range`
   * Validates `>= min`, between `min` and `max`
   * Invalid input (`min=abc`) handled gracefully (400 or fallback)

6. **By benefit**

   * Calls `GET /api/companies/benefit/:benefit`
   * Validates company benefits include the term, partial & case-insensitive match
   * Empty array for non-existing benefit

---

# Troubleshooting

* **Tests fail with 404 or connection errors**
  → Ensure `npm run dev` is running on port 3000.

* **No companies returned**
  → Seed your MongoDB `companies` collection with sample data.

* **Invalid URI / auth errors**
  → Update your MongoDB Atlas URI in `MONGODB_URI` env var.

* **Playwright HTML report not found**
  → Run tests with `--reporter=html` first, then `npx playwright show-report`.

---

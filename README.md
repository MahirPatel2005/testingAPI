# Next.js App Router — Companies API (MongoDB) + Playwright tests

This repository provides Next.js API routes that **read from a MongoDB Atlas database** (database: `test`, collection: `companies`).

## Important

- The code includes `lib/mongodb.js` which reads `MONGODB_URI` from environment or uses the provided connection string.
- Make sure your machine can access the Atlas cluster network (allow your IP in Atlas) before running.

## Quick start

1. Install dependencies:
   ```
   npm install
   ```

2. Set environment (optional, you can also hardcode in lib/mongodb.js if you already provided it):
   ```
   export MONGODB_URI="your-mongodb-uri"
   ```

3. Start the Next.js app (runs at http://localhost:3000):
   ```
   npm run dev
   ```

4. In another terminal, run Playwright tests:
   ```
   npm run test:playwright
   ```

If tests fail because the database is empty, seed the `test.companies` collection with sample documents or use the provided `data/companies-sample.json` to insert sample data.

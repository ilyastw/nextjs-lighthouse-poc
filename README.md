# Next.js + Lighthouse CI — White Box Testing POC

Proof of concept demonstrating Lighthouse white box (server-rendered) performance testing integrated into a Next.js project using `@lhci/cli`.

## Stack

- [Next.js](https://nextjs.org) (App Router, TypeScript)
- [@lhci/cli](https://github.com/GoogleChrome/lighthouse-ci) — Lighthouse CI runner

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Running Lighthouse CI

Build the app and run the full Lighthouse CI audit:

```bash
npm run build
npm run lhci
```

Lighthouse will start the production server, run 3 audits against the homepage, and assert metric thresholds defined in `lighthouserc.js`.

## Lighthouse Configuration

See [`lighthouserc.js`](lighthouserc.js) for the full config. Key thresholds:

| Metric | Threshold |
|--------|-----------|
| LCP    | ≤ 2500 ms |
| FCP    | ≤ 1800 ms |
| CLS    | ≤ 0.1     |
| TBT    | ≤ 200 ms  |

## Local Results (Phase 3)

| Category      | Score |
|---------------|-------|
| Performance   | 97    |
| Accessibility | 100   |
| SEO           | 100   |

| Metric | Value   | Threshold  | Status |
|--------|---------|------------|--------|
| LCP    | 2517 ms | ≤ 2500 ms  | warn   |
| FCP    | 915 ms  | ≤ 1800 ms  | pass   |
| CLS    | 0       | ≤ 0.1      | pass   |
| TBT    | 44 ms   | ≤ 200 ms   | pass   |
| SI     | 915 ms  | —          | —      |
| TTFB   | 5 ms    | —          | —      |

## Project Structure

```
lighthouserc.js      # Lighthouse CI configuration & thresholds
scripts/lhci-report.js  # Helper script for report parsing
.lighthouseci/       # Generated reports (gitignored)
app/                 # Next.js App Router source
```

## CI Integration

GitHub Actions workflow is planned in `.github/workflows/lighthouse.yml` (Phase 4).
Steps: checkout → Node 20 → `npm ci` → `npm run build` → `lhci autorun`.

# Conduit Playwright Assignment

This repository contains a Playwright test framework (TypeScript) implementing required scenarios.

## Setup
```bash
npm install
npx playwright install
```

## Run tests
```bash
# quick run
npm test

# headed
npm run test:headed

# show html report
npm run test:report
```

Notes:
- Tests use Playwright test runner and are configured to run in Chromium, Firefox, and WebKit.
- API preconditions use Playwright's `request` fixture.
- Storage state/session management: sample pattern included. For long-lived auth reuse, persist storageState to `storageState.json`.

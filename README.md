# EAApp Playwright Test Framework

This repository contains a Playwright (TypeScript) test scaffold for the EA Employee App (`http://eaapp.somee.com/`) using the Page Object Model.

## What is included

- `playwright.config.ts` — Playwright configuration, reads `EAAPP_BASE_URL` env var for different environments
- `tests/playwright/pages` — Page Object classes (Home, Login, Register, Employee pages)
- `tests/playwright/specs` — Example specs using the POM
- `tests/playwright/testdata` — JSON test data (sample employee data)
- `tests/eaapp_testcases.*` — Manual testcases exported earlier (JSON / CSV / MD)

## Prerequisites

- Node.js >= 16
- Windows PowerShell (commands below are for PowerShell)

## Quick setup

Open PowerShell in the repository root (`d:\workspace\playwright-mcp-server`) and run:

```powershell
npm install
npm run install:playwright
```

This will install dependencies and Playwright browsers.

## Run tests

Set the target environment URL using the `EAAPP_BASE_URL` environment variable. Example (PowerShell):

```powershell
$env:EAAPP_BASE_URL = "http://eaapp.somee.com/"
npm test
```

Run headed (visible browser):

```powershell
$env:EAAPP_BASE_URL = "http://eaapp.somee.com/"
npm run test:headed
```

Run tests only in Chromium with debug:

```powershell
$env:EAAPP_BASE_URL = "http://eaapp.somee.com/"
npm run test:debug
```

Show the HTML report after a run:

```powershell
npm run test:report
```

## Project structure

- `tests/playwright/pages` — Page objects, each exposes navigation and action helpers
- `tests/playwright/specs` — Tests written using `@playwright/test` and POMs
- `tests/playwright/testdata` — Test data used by specs

## How to extend

- Add new POM classes under `tests/playwright/pages` for other pages.
- Add test data in `tests/playwright/testdata` and import it in specs.
- Keep selectors in POMs as single source of truth.
- Add environment-specific configs by setting `EAAPP_BASE_URL` to staging/qa/prod.

## Notes

- Tests assume the application is reachable and uses a clean test environment.
- For destructive tests (create/delete), use unique prefixes (e.g., `Auto_<timestamp>`) and cleanup steps.

If you want, I can:
- Add CI workflow (GitHub Actions) to run tests on commits.
- Create more POM methods (Edit, Delete flows) and more specs to cover all manual testcases.

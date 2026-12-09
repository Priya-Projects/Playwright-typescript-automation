# Playwright + TypeScript UI Test Automation

![Playwright tests](https://github.com/Priya-Projects/Playwright-typescript-automation/actions/workflows/playwright.yml/badge.svg)

UI test automation built with **Playwright** and **TypeScript**, running against [Sauce Demo](https://www.saucedemo.com), a public practice e-commerce site.

## Tech stack

| Tool | Purpose |
|---|---|
| Playwright Test | Test runner, assertions, reporting |
| TypeScript | Test code |
| Node.js (LTS) | Runtime |
| GitHub Actions | CI pipeline |

## What is tested
- **Login**: valid user, locked-out user, data-driven invalid logins
- **Inventory**: product count, sorting by price and name
- **Cart**: add, remove, badge count
- **Locators and lists** (learning tests): `locators.spec.ts`, `list.spec.ts`, `services.spec.ts`

## Project structure

```
.
├── tests/                     # Test files (*.spec.ts), they only describe the scenario
├── pages/                     # Page Objects: locators + actions per page
│   ├── LoginPage.ts
│   ├── InventoryPage.ts
│   └── CartPage.ts
├── fixtures/
│   └── test-fixtures.ts       # Custom test object: page objects + logged-in setup
├── data/
│   └── users.ts               # Test users (public demo credentials)
├── playwright.config.ts       # baseURL, testIdAttribute, reporter, projects
├── tsconfig.json
└── package.json               # Dependencies and scripts
```

### How the pieces fit

Tests import `test` from `fixtures/test-fixtures.ts` instead of `@playwright/test`. A test asks for what it needs (`loginPage`, `cartPage`, or `loggedInInventory` for a user already logged in), and Playwright creates it. Locators live only in the page objects, so a UI change is fixed in one place.
## Setup

```powershell
# 1. Clone the repository
git clone https://github.com/Priya-Projects/Playwright-typescript-automation.git
cd Playwright-typescript-automation

# 2. Install dependencies
npm ci

# 3. Download the Playwright browsers
npx playwright install
```

## Running the tests

Run all tests (headless):

```powershell
npm test
```

Run with a visible browser:

```powershell
npm run test:headed
```

Run only the smoke tests (tagged `@smoke`):

```powershell
npm run test:smoke
```

Run a single file:

```powershell
npx playwright test tests/login.spec.ts
```

Open the HTML report after a run:

```powershell
npm run report
```

## Key features

- Page Object Model and custom fixtures (`test.extend`)
- `baseURL` and `testIdAttribute: 'data-test'` set once in the config
- Data-driven tests and `@smoke` tags
- Locators based on user-facing attributes: `getByRole`, `getByText`, `getByTestId`
- Web-first assertions with Playwright's automatic waiting and retry
- HTML report with screenshots and traces for failed tests

## Roadmap

- [x] Page Object Model
- [x] Fixtures for shared setup (login)
- [x] CI pipeline (GitHub Actions)
- [ ] Faster login with saved `storageState`
- [ ] Combined API + UI test

## Related project

[Robot Framework UI + API automation](https://github.com/Priya-Projects/Robot-PlaywrightUI-api-automation): the same site and API tested with Robot Framework, Browser Library and RequestsLibrary, with a GitHub Actions pipeline.
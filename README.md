# Angular QA Automation - Radiology Protocol Manager

[![Playwright Tests](https://github.com/KateKatze/angular-qa-automation/actions/workflows/playwright.yml/badge.svg)](https://github.com/KateKatze/angular-qa-automation/actions/workflows/playwright.yml)

## Project Overview

A hands-on QA automation project focused on testing an Angular web application using Playwright and Vitest.

The application simulates a simple radiology protocol management form. The main goal of this project is to explore modern web technologies, automated testing, maintainable test architecture, and software quality practices.

## Tech Stack

| Technology | Purpose |
|---|---|
| Angular | Frontend framework |
| TypeScript | Application and test development |
| Tailwind CSS | UI styling |
| Playwright | End-to-end testing |
| Vitest | Unit and component testing |
| Prettier | Code formatting |
| Git & GitHub | Version control |
| GitHub Actions | CI workflow configuration |

## Application Features

- Radiology protocol name input
- Reactive form state using Angular Signals
- Input validation using computed signals
- Prevention of empty and whitespace-only submissions
- Prevention of repeated submission through the UI
- Form reset and state restoration

## Testing Strategy

### End-to-End Testing - Playwright

- Initial application state verification
- Positive testing (happy path)
- Negative testing (invalid input)
- Parameterized testing
- State transition testing
- Cross-browser testing

### Unit Tests (Vitest)

- Isolated testing of protocol name validation
- Positive and negative test cases
- Parameterized testing with `it.each()`
- Empty and whitespace-only input validation
- Pure function testing without Angular TestBed or DOM interaction

### Component Testing - Vitest

- Component initialization
- DOM rendering verification
- User interaction simulation
- Component state and UI updates

## Test Architecture

The project applies the following test automation patterns and practices:

- **Page Object Model (POM):** separation of page interactions and test logic.
- **Parameterized Testing:** execution of the same test scenario with different input values.
- **Test Data Management:** separation of test data from test implementation.
- **Test Isolation:** initialization of an independent page state before each E2E test.
- **DRY:** reduction of duplicated code.
- **Separation of Concerns:** separation of responsibilities between test data, page objects, and test specifications.
- **Auto-waiting and retrying assertions:** synchronization using Playwright's built-in mechanisms.
- Shared test data across unit and E2E tests
- Separation of validation logic from UI components
- Pure functions for improved testability

## Project Structure

```text
├── e2e/
│   ├── pages/
│   │   └── protocol.page.ts
│   └── protocol.spec.ts
├── test-data/
│   └── protocol.data.ts
├── src/
│   └── app/
│       ├── app.ts
│       ├── app.html
│       ├── app.spec.ts
│       ├── protocol.validation.ts
│       └── protocol.validation.spec.ts
├── .github/
│   └── workflows/
│       └── playwright.yml
├── playwright.config.ts
├── package.json
└── README.md
```

## Getting Started

Install project dependencies:

```bash
npm ci
```

Install Playwright browsers:

```bash
npx playwright install
```

Start the development server:

```bash
npm start
```

Open http://localhost:4200/ in your browser.

## Running Tests

### Unit and Component Tests - Vitest

```bash
npm test
```

Run tests once without watch mode:

```bash
npm test -- --watch=false
```

### End-to-End Tests

Run all configured browser projects:

```bash
npx playwright test
```

Run Chromium tests only:

```bash
npx playwright test --project=chromium
```

Run tests in interactive UI mode:

```bash
npx playwright test --ui
```

Open the HTML test report:

```bash
npx playwright show-report
```

## Code Quality

Check test code formatting:

```bash
npx prettier --check "e2e/**/*.ts" "src/app/*.spec.ts" "test-data/*.ts"
```

## Production Build

```bash
npm run build
```

The generated build artifacts are stored in the `dist/` directory.

## Local Test Results

| Test suite                |    Passed |
| :------------------------ | --------: |
| Playwright — Chromium     |       7/7 |
| Playwright — Firefox      |       7/7 |
| Playwright — WebKit       |       7/7 |
| Vitest — Component Tests  |       3/3 |
| Vitest — Unit Tests       |       5/5 |
| **Total test executions** | **29/29** |

Production build: successful.

## Continuous Integration

A GitHub Actions workflow is configured for Playwright test execution.

## Project Purpose

This project was created as a practical learning and portfolio project to strengthen skills in frontend development, automated software testing, test design, debugging, and maintainable test architecture.
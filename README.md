# 🎭 Playwright Practice Software Testing

[![Playwright Tests](https://img.shields.io/badge/Playwright-45ba4b?style=for-the-badge&logo=playwright&logoColor=white)](https://playwright.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?style=for-the-badge&logo=github-actions&logoColor=white)](https://github.com/features/actions)
[![Prettier](https://img.shields.io/badge/Prettier-F7B93E?style=for-the-badge&logo=prettier&logoColor=black)](https://prettier.io/)

An end-to-end test automation framework for the **Practice Software Testing** web application, built with **Playwright** and **TypeScript**.

This project demonstrates scalable test automation architecture, including the **Page Object Model (POM)**, custom dependency injection fixtures, dynamic test data generation, and automated **CI/CD** execution.

---

## 🛠️ Tech Stack

| Category | Technology |
| :--- | :--- |
| **Language** | TypeScript |
| **Test Framework** | Playwright Test |
| **Test Data** | Faker.js |
| **Design Patterns** | Page Object Model (POM), Custom Fixtures |
| **Testing Layers** | Unit Testing, UI Testing, Smoke Testing |
| **CI/CD** | GitHub Actions |
| **Reporting** | Playwright HTML Report, Trace Viewer |
| **Code Formatting** | Prettier |

---

## 🏗️ Framework Architecture

The project follows a modular, maintainable structure that separates test logic from page selectors and utilities:

    playwright-practice-software-testing/
    ├── .github/workflows/   # GitHub Actions CI/CD pipelines
    ├── components/          # Reusable UI components (Header, Navigation, etc.)
    ├── fixtures/            # Custom Playwright fixtures for POM initialization
    ├── pages/               # Page Object classes representing app pages
    ├── tests/               # Test suites grouped by type and user state
    │   ├── smoke/           # Auth setup, guest UI, and authenticated UI tests
    │   └── unit/            # Unit tests for utilities and helpers
    ├── types/               # TypeScript interfaces and custom data types
    ├── utils/               # Data generators, validators, and helper functions
    └── playwright.config.ts # Global Playwright configuration and projects

---

## 🧪 Test Coverage

**69 discovered test cases** organized across **10 test files**:

| Test Suite | Tests | Scope & Coverage |
| :--- | :---: | :--- |
| **Unit Tests** | `30` | Input validation, user generation utilities, async helpers |
| **Guest UI Tests** | `33` | Authentication flows, header navigation, login & registration validation |
| **Authenticated UI Tests** | `5` | User account overview and protected route navigation |
| **Setup** | `1` | Automated test user creation and session state persistence |

---

## 🚀 Getting Started

### 1. Installation

Clone the repository and install dependencies along with Playwright browsers:

    git clone https://github.com/alyonaMol/playwright-practice-software-testing.git
    cd playwright-practice-software-testing
    npm install
    npx playwright install

### 2. Running Tests

    # Run the entire test suite
    npm test

    # Run specific project suites
    npx playwright test --project=unit-tests
    npx playwright test --project=guest-tests
    npx playwright test --project=authenticated-tests

### 3. Reports & Debugging

    # Open the interactive HTML test report
    npm run report

    # Launch Playwright UI Mode for step-by-step execution
    npm run test:ui

    # Run tests in Debug Mode with Playwright Inspector
    npm run test:debug

---

## ⚙️ CI/CD Pipeline

The repository uses **GitHub Actions** to trigger automated test runs on every `push` and `pull_request` to `main` or `master`.

* **Parallel Jobs:** Runs `Unit Tests` and `Guest UI Tests` independently for fast feedback.
* **Diagnostic Artifacts:** Automatically uploads HTML reports, screenshots, videos, and Playwright traces whenever a job fails.

> **Note:** API-dependent registration tests and non-English localization checks are temporarily excluded from the CI guest job due to external environment constraints. Authenticated UI tests are configured locally and scheduled for upcoming CI integration.

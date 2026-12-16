Playwright Practice Software Testing

A test automation framework for the Practice Software Testing application, built with Playwright and TypeScript.

The project demonstrates practical automation skills, including Page Object Model, custom fixtures, data-driven testing, reusable test data, and CI/CD integration.

🛠️ Tech Stack

Language: TypeScript

Framework: Playwright Test

Test Data: Faker.js

Architecture: Page Object Model (POM), Custom Fixtures

Test Types: Unit Testing, UI Testing, Smoke Testing

CI/CD: GitHub Actions

Reporting: Playwright HTML Report

Code Quality: Prettier

🏗️ Framework Architecture

The framework follows a modular structure:

Pages: Page Object classes for application pages.

Components: Reusable UI components.

Fixtures: Custom fixtures for page object initialization.

Tests: Separate suites for unit, guest UI, and authenticated UI testing.

Utils: Reusable functions for validation, user generation, and test data handling.

Types: TypeScript interfaces and types.

🧪 Test Coverage

69 discovered test cases across 10 test files.

Test Suite

Tests

Coverage

Unit Tests

30

Validation, user utilities, async operations

Guest UI Tests

33

Authentication, navigation, login, registration

Authenticated UI Tests

5

Account overview and navigation

Setup

1

Test user registration and authentication

🚀 Getting Started

Installation

git clone https://github.com/alyonaMol/playwright-practice-software-testing.git

cd playwright-practice-software-testing

npm install

npx playwright install

Run Tests

# Run all tests
npm test

# Run unit tests
npx playwright test --project=unit-tests

# Run guest UI tests
npx playwright test --project=guest-tests

# Run authenticated UI tests
npx playwright test --project=authenticated-tests

Reports and Debugging

# Open HTML report
npm run report

# Run in UI mode
npm run test:ui

# Run in debug mode
npm run test:debug

⚙️ CI/CD

GitHub Actions runs automated tests on pushes and pull requests targeting main or master.

The pipeline includes two independent jobs:

Unit Tests

Guest UI Tests

Test reports and diagnostic artifacts are uploaded when a job fails.

Note: API-dependent registration tests and non-English language tests are temporarily excluded from the CI guest test job due to external environment restrictions. Authenticated UI tests are configured but are not yet included in CI.

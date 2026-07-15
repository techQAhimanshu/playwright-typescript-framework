# Playwright TypeScript Automation Framework

## Project Overview

This is a Playwright automation framework built using TypeScript following the Page Object Model (POM). The framework supports Excel-driven test execution, reusable page objects, custom fixtures, Allure reporting, and data-driven testing.

---

## Tech Stack

- Playwright
- TypeScript
- Node.js
- Excel (xlsx)
- Allure Report

---

## Framework Features

- Page Object Model (POM)
- Excel Data-Driven Testing
- Custom Fixtures
- Reusable Base Page
- Allure Reporting
- Screenshot on Failure
- Video Recording on Failure
- Trace on Failure
- Environment Configuration
- Modular Folder Structure

---

## Project Structure

```
playwright-typescript-framework
│
├── config
├── data
├── fixtures
├── pages
├── reports
├── test-data
│   └── excel
├── tests
│   ├── login
│   ├── registration
│   ├── products
│   ├── cart
│   ├── checkout
│   └── contactus
├── types
├── utils
├── playwright.config.ts
├── package.json
└── README.md
```

---

## Test Modules

- Login
- Registration
- Products
- Cart
- Checkout
- Contact Us

---

## Install

```bash
npm install
```

---

## Run All Tests

```bash
npx playwright test
```

---

## Run Login Tests

```bash
npx playwright test tests/login
```

---

## Run Registration Tests

```bash
npx playwright test tests/registration
```

---

## Run Products Tests

```bash
npx playwright test tests/products
```

---

## Run Cart Tests

```bash
npx playwright test tests/cart
```

---

## Run Checkout Tests

```bash
npx playwright test tests/checkout
```

---

## Run Contact Us Tests

```bash
npx playwright test tests/contactus
```

---

## Generate Allure Report

```bash
allure generate allure-results --clean
```

```bash
allure open
```

---

## Author

Automation Framework developed using Playwright + TypeScript for learning and interview preparation.
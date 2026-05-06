# Playwright Tests — Demoblaze

Automated E2E tests for demoblaze.com using Page Object Model (POM).

## What is tested

- Login with valid credentials
- Login with empty fields
- Add product to cart
- Place order (full checkout flow)

## Stack

- Playwright
- JavaScript
- Page Object Model (POM)

## How to run

npm install
npx playwright test

## Project structure

pages/ — Page Object classes (LoginPage, CartPage, ProductPage)
tests/ — Test specs (login.spec.js, cart.spec.js)

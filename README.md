# 🚀 Playwright CMS Automation Testing

An automated UI testing framework built with **Playwright** and **TypeScript** to ensure the quality and reliability of the CMS platform. 

## 🎯 Key Features
* **Page Object Model (POM) Architecture:** Enhances code maintainability and reusability by separating UI locators from test logic.
* **Global Authentication State:** Optimizes test execution time by logging in once and reusing the session cookie (`playwright/.auth`) across all test cases.
* **Multi-Environment Support:** Dynamically switches between environments (Dev, Staging, Prod) without code changes using `BASE_URL` environment variables.
* **CI/CD Integration:** Fully automated pipeline via **GitHub Actions**.
  * Triggered automatically on code pushes.
  * Secrets management for secure credentials handling.
  * Generates and uploads HTML reports as artifacts upon completion.

## 🛠️ Technology Stack
* **Framework:** Playwright Test
* **Language:** TypeScript
* **CI/CD:** GitHub Actions
* **Reporting:** Playwright HTML Reporter

## 📂 Project Structure
* `pages/` - Contains Page Object classes (e.g., `LoginPage.ts`, `RetryPage.ts`).
* `tests/` - Contains test specifications and global setup (`auth.setup.ts`).
* `playwright.config.ts` - Centralized Playwright configuration.
* `.github/workflows/` - CI/CD pipeline definitions.

## 🚀 How to Run Locally

1. **Install dependencies:**
   ```bash
   npm install
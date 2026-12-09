import { expect, type Locator, type Page } from '@playwright/test';
import type { User } from '../data/users';

/**
 * Page Object for the Sauce Demo login page.
 * Locators live here once; tests only call meaningful actions like login().
 */
export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    // getByTestId reads the data-test attribute (set in playwright.config.ts)
    this.usernameInput = page.getByTestId('username');
    this.passwordInput = page.getByTestId('password');
    this.loginButton = page.getByTestId('login-button');
    this.errorMessage = page.getByTestId('error');
  }

  async goto() {
    await this.page.goto('/'); // uses baseURL from the config
  }

  async loginWith(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async login(user: User) {
    await this.loginWith(user.username, user.password);
  }

  async expectError(message: string | RegExp) {
    await expect(this.errorMessage).toContainText(message);
  }
}

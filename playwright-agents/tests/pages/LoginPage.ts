import { expect, Locator, Page } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.locator('input[name="user_name"]');
    this.passwordInput = page.locator('input[name="user_password"]');
    this.loginButton = page.locator('input[type="submit"]');
  }

  async goto() {
    await this.page.goto('http://localhost:8888/index.php?module=Users&action=Login');
    await expect(this.usernameInput).toBeVisible();
    await expect(this.passwordInput).toBeVisible();
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
    await this.page.waitForURL(/module=Home/);
  }

  async loginWithInvalidCredentials(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async clearFields() {
    await this.usernameInput.fill('');
    await this.passwordInput.fill('');
  }
}

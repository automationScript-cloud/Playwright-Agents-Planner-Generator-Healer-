import { expect, Locator, Page } from '@playwright/test';

export class DashboardPage {
  readonly page: Page;
  readonly contactsNavLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.contactsNavLink = page.locator('a[href="index.php?module=Contacts&action=index"]');
  }

  async expectLoaded() {
    await expect(this.page).toHaveURL(/module=Home/);
    await expect(this.page.locator('a[href*="module=Home"]').first()).toBeVisible();
    await expect(this.page.getByText('Pending Activities')).toBeVisible();
    await expect(this.page.getByText('Key Metrics')).toBeVisible();
    await expect(this.contactsNavLink).toBeVisible();
  }

  async navigateToContacts() {
    await this.contactsNavLink.click();
    await this.page.waitForURL(/module=Contacts/);
  }
}

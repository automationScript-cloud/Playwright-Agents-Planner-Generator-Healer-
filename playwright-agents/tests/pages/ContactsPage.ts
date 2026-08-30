import { expect, Locator, Page } from '@playwright/test';

export type ContactData = {
  firstName: string;
  lastName: string;
  title?: string;
  organization?: string;
  email?: string;
  phone?: string;
  assignedTo?: string;
};

export class ContactsPage {
  readonly page: Page;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly saveButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchInput = page.locator('input[name="search_text"]');
    this.searchButton = page.locator('input[type="submit"][value*="Search"]');
    this.saveButton = page.locator('input[name="button"][value*="Save"]').first();
  }

  async goto() {
    await this.page.goto('http://localhost:8888/index.php?module=Contacts&action=index');
    await expect(this.searchInput).toBeVisible();
  }

  async expectLoaded() {
    await expect(this.page).toHaveURL(/module=Contacts/);
    await expect(this.page.getByRole('link', { name: 'Contact Id' }).first()).toBeVisible();
    await expect(this.searchInput).toBeVisible();
  }

  async searchContact(value: string) {
    await this.searchInput.fill(value);
    await this.searchInput.press('Enter');
    await expect(this.page.locator('body')).toContainText(value);
  }

  async openNewContactForm() {
    await this.page.goto('http://localhost:8888/index.php?module=Contacts&action=EditView');
    await expect(this.page.locator('input[name="firstname"]')).toBeVisible();
  }

  async createContact(contactData: ContactData) {
    await this.openNewContactForm();
    await this.page.locator('input[name="firstname"]').fill(contactData.firstName);
    await this.page.locator('input[name="lastname"]').fill(contactData.lastName);
    if (contactData.title) await this.page.locator('input[name="title"]').fill(contactData.title);
    const organizationField = this.page.locator('input[name="account_name"]');
    if (contactData.organization && await organizationField.isEditable().catch(() => false)) {
      await organizationField.fill(contactData.organization);
    }
    if (contactData.email) await this.page.locator('input[name="email"]').fill(contactData.email);
    if (contactData.phone) await this.page.locator('input[name="phone"]').fill(contactData.phone);
    if (contactData.assignedTo) {
      await this.page.locator('select[name="assigned_user_id"]').selectOption({ label: contactData.assignedTo });
    }
    await this.saveButton.click();
    await this.page.waitForURL(/module=Contacts/);
    await this.page.goto('http://localhost:8888/index.php?module=Contacts&action=index');
    await expect(this.page.locator('body')).toContainText(contactData.firstName);
  }

  async editContact(contactText: string, updates: Partial<ContactData>) {
    await this.searchContact(contactText);
    const row = this.page.locator('tr').filter({ hasText: contactText }).first();
    await row.locator('a[href*="action=EditView"]').first().click();
    if (updates.firstName) await this.page.locator('input[name="firstname"]').fill(updates.firstName);
    if (updates.lastName) await this.page.locator('input[name="lastname"]').fill(updates.lastName);
    const organizationField = this.page.locator('input[name="account_name"]');
    if (updates.organization && await organizationField.isEditable().catch(() => false)) {
      await organizationField.fill(updates.organization);
    }
    if (updates.email) await this.page.locator('input[name="email"]').fill(updates.email);
    if (updates.phone) await this.page.locator('input[name="phone"]').fill(updates.phone);
    if (updates.title) await this.page.locator('input[name="title"]').fill(updates.title);
    await this.saveButton.click();
    await this.page.waitForURL(/module=Contacts/);
  }

  async deleteContact(contactText: string) {
    await this.searchContact(contactText);
    const deleteLink = this.page.locator('a[href*="confirmdelete"]').filter({ hasText: /del/i }).first();
    this.page.once('dialog', async dialog => { await dialog.accept(); });
    await deleteLink.click();
    await this.page.waitForLoadState('networkidle');
  }
}

import { expect, test } from '@playwright/test';
import { LoginPage } from './pages/LoginPage.ts';
import { ContactsPage } from './pages/ContactsPage.ts';


const contactData = {
  firstName: 'Playwright',
  lastName: 'Contact',
  title: 'QA Engineer',
  organization: 'Automation Labs',
  email: 'playwright.contact@example.com',
  phone: '9876543210',
  assignedTo: 'Administrator',
};

test.describe('CRM contacts management', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('admin', 'admin');
  });

  test('creates a valid contact and confirms it appears in the list', async ({ page }) => {
    const contactsPage = new ContactsPage(page);

    await contactsPage.goto();
    await contactsPage.createContact(contactData);
    await expect(page.locator('body')).toContainText(contactData.firstName);
    await expect(page.locator('body')).toContainText(contactData.lastName);
  });

  test('searches for a contact by name and verifies the filtered result', async ({ page }) => {
    const contactsPage = new ContactsPage(page);

    await contactsPage.goto();
    await contactsPage.searchContact('Sachin');
    await expect(page.locator('body')).toContainText('Sachin');
  });

  test('edits an existing contact and verifies updated data', async ({ page }) => {
    const contactsPage = new ContactsPage(page);

    await contactsPage.goto();
    await contactsPage.editContact('Sachin', {
      firstName: 'Sachin',
      lastName: 'Updated',
      email: 'updated.sachin@example.com',
    });
  });

  test('deletes a contact after confirmation', async ({ page }) => {
    const contactsPage = new ContactsPage(page);

    await contactsPage.goto();
    await contactsPage.createContact(contactData);
    await contactsPage.deleteContact(contactData.firstName);
  });
});

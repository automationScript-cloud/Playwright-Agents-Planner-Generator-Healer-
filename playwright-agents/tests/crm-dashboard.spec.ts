import { expect, test } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';
import { DashboardPage } from './pages/DashboardPage';
import { ContactsPage } from './pages/ContactsPage';


test.describe('CRM dashboard overview', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('admin', 'admin');
  });

  test('shows the dashboard widgets and supports navigation to Contacts', async ({ page }) => {
    const dashboardPage = new DashboardPage(page);
    const contactsPage = new ContactsPage(page);

    await dashboardPage.expectLoaded();
    await expect(page.getByText('Pending Activities')).toBeVisible();
    await expect(page.getByText('Key Metrics')).toBeVisible();
    await expect(page.getByText('Home Page Dashboard')).toBeVisible();

    await dashboardPage.navigateToContacts();
    await contactsPage.expectLoaded();
  });
});

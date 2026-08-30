import { expect, test } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';
import { DashboardPage } from './pages/DashboardPage';


test.describe('CRM login and authentication', () => {
  test('logs in with valid admin credentials and lands on the Home dashboard', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);

    await loginPage.goto();
    await loginPage.login('admin', 'admin');

    await dashboardPage.expectLoaded();
    await expect(page.getByText('Administrator')).toBeVisible();
  });

  test('rejects invalid credentials and keeps the user on the login page', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.loginWithInvalidCredentials('admin', 'wrongpass');

    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(page).not.toHaveURL(/module=Home/);
    await expect(page).toHaveURL(/index\.php/);
  });

  test('prevents submission when username or password is blank', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.clearFields();
    await loginPage.loginButton.click();

    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(page).not.toHaveURL(/module=Home/);
    await expect(page).toHaveURL(/index\.php/);
  });
});

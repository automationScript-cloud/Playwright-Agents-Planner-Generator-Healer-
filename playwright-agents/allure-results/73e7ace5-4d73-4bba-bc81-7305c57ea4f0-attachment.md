# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: crm-login.spec.ts >> CRM login and authentication >> rejects invalid credentials and keeps the user on the login page
- Location: tests\crm-login.spec.ts:18:7

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected pattern: /module=Users&action=Login|action=Login/
Received string:  "http://localhost:8888/index.php"
Timeout: 5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    14 × locator resolved to <html>…</html>
       - unexpected value "http://localhost:8888/index.php"

```

```yaml
- table:
  - rowgroup:
    - row "logo vtiger":
      - cell "logo vtiger":
        - img "logo"
        - link "vtiger":
          - /url: http://www.vtiger.com
    - row "Get more out of vtiger CRM Outlook Plugin Exchange Connector vtiger iPhone Application vtiger iPhone Application vtiger Android Application vtiger Android Application Powered by vtiger CRM - 5.4.0 User Name Password You must specify a valid username and password. Login Read License | Privacy Policy | © 2004- 2026":
      - cell "Get more out of vtiger CRM Outlook Plugin Exchange Connector vtiger iPhone Application vtiger iPhone Application vtiger Android Application vtiger Android Application":
        - table:
          - rowgroup:
            - row "Get more out of vtiger CRM":
              - cell "Get more out of vtiger CRM"
            - row "Outlook Plugin Exchange Connector":
              - cell "Outlook Plugin":
                - link "Outlook Plugin":
                  - /url: http://www.vtiger.com/crm/official-add-ons/#Outlook
                  - img "Outlook Plugin"
              - cell "Exchange Connector":
                - link "Exchange Connector":
                  - /url: http://www.vtiger.com/crm/official-add-ons/#Exchange
                  - img "Exchange Connector"
            - row "vtiger iPhone Application vtiger iPhone Application vtiger Android Application vtiger Android Application":
              - cell "vtiger iPhone Application vtiger iPhone Application":
                - link "vtiger iPhone Application vtiger iPhone Application":
                  - /url: http://itunes.apple.com/us/app/vtiger-crm-mobile/id381259792?mt=8
                  - img "vtiger iPhone Application"
                  - img "vtiger iPhone Application"
              - cell "vtiger Android Application vtiger Android Application":
                - link "vtiger Android Application vtiger Android Application":
                  - /url: https://market.android.com/details?id=com.vtiger.apps.gvtigerpro&feature=search_result
                  - img "vtiger Android Application"
                  - img "vtiger Android Application"
      - cell "Powered by vtiger CRM - 5.4.0 User Name Password You must specify a valid username and password. Login Read License | Privacy Policy | © 2004- 2026":
        - text: Powered by vtiger CRM - 5.4.0 User Name
        - textbox
        - text: Password
        - textbox
        - text: You must specify a valid username and password.
        - button "Login"
        - link "Read License":
          - /url: javascript:mypopup()
        - text: "|"
        - link "Privacy Policy":
          - /url: http://www.vtiger.com/products/crm/privacy_policy.html
        - text: "| © 2004- 2026"
    - row "Connect with us Facebook Twitter Linkedin Videos Manuals Forums Blogs":
      - cell "Connect with us Facebook Twitter Linkedin Videos Manuals Forums Blogs":
        - text: Connect with us
        - link "Facebook":
          - /url: http://www.facebook.com/pages/vtiger/226866697333578?sk=app_143539149057867
          - img "Facebook"
        - link "Twitter":
          - /url: http://twitter.com/#!/vtigercrm
          - img "Twitter"
        - link "Linkedin":
          - /url: http://www.linkedin.com/company/1270573?trk=tyah
          - img "Linkedin"
        - link "Videos":
          - /url: http://www.youtube.com/user/vtigercrm
          - img "Videos"
        - link "Manuals":
          - /url: http://wiki.vtiger.com/
          - img "Manuals"
        - link "Forums":
          - /url: http://forums.vtiger.com/
          - img "Forums"
        - link "Blogs":
          - /url: http://blogs.vtiger.com/
          - img "Blogs"
```

# Test source

```ts
  1  | import { expect, test } from '@playwright/test';
  2  | import { LoginPage } from './pages/LoginPage';
  3  | import { DashboardPage } from './pages/DashboardPage';
  4  | 
  5  | 
  6  | test.describe('CRM login and authentication', () => {
  7  |   test('logs in with valid admin credentials and lands on the Home dashboard', async ({ page }) => {
  8  |     const loginPage = new LoginPage(page);
  9  |     const dashboardPage = new DashboardPage(page);
  10 | 
  11 |     await loginPage.goto();
  12 |     await loginPage.login('admin', 'admin');
  13 | 
  14 |     await dashboardPage.expectLoaded();
  15 |     await expect(page.getByText('Administrator')).toBeVisible();
  16 |   });
  17 | 
  18 |   test('rejects invalid credentials and keeps the user on the login page', async ({ page }) => {
  19 |     const loginPage = new LoginPage(page);
  20 | 
  21 |     await loginPage.goto();
  22 |     await loginPage.loginWithInvalidCredentials('admin', 'wrongpass');
  23 | 
  24 |     await expect(loginPage.usernameInput).toBeVisible();
  25 |     await expect(loginPage.passwordInput).toBeVisible();
> 26 |     await expect(page).toHaveURL(/module=Users&action=Login|action=Login/);
     |                        ^ Error: expect(page).toHaveURL(expected) failed
  27 |   });
  28 | 
  29 |   test('prevents submission when username or password is blank', async ({ page }) => {
  30 |     const loginPage = new LoginPage(page);
  31 | 
  32 |     await loginPage.goto();
  33 |     await loginPage.clearFields();
  34 |     await loginPage.loginButton.click();
  35 | 
  36 |     await expect(loginPage.usernameInput).toBeVisible();
  37 |     await expect(loginPage.passwordInput).toBeVisible();
  38 |     await expect(page).toHaveURL(/module=Users&action=Login|action=Login/);
  39 |   });
  40 | });
  41 | 
```
const { chromium } = require('@playwright/test');
(async() => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto('http://localhost:8888/index.php?module=Users&action=Login');
  await page.locator('input[name="user_name"]').fill('admin');
  await page.locator('input[name="user_password"]').fill('admin');
  await page.locator('input[type="submit"]').click();
  await page.waitForURL(/module=Home/);

  console.log('HOME URL:', page.url());
  console.log('HOME link count', await page.locator('a[href*="module=Home"]').count());
  console.log('Home link texts', await page.locator('a[href*="module=Home"]').allTextContents());
  console.log('Text home count', await page.getByText('Home').count());

  await page.goto('http://localhost:8888/index.php?module=Contacts&action=index');
  console.log('CONTACTS URL:', page.url());
  console.log('search_text count', await page.locator('input[name="search_text"]').count());
  console.log('search values', await page.locator('input[name="search_text"]').evaluateAll(nodes => nodes.map(n => ({value: n.value, type: n.type, name: n.name, outerHTML: n.outerHTML.slice(0,200)}))));
  console.log('submit search count', await page.locator('input[type="submit"]').count());
  console.log('submit search texts', await page.locator('input[type="submit"]').evaluateAll(nodes => nodes.map(n => ({value: n.value, name: n.name, type: n.type, outerHTML: n.outerHTML.slice(0,200)}))));

  await page.goto('http://localhost:8888/index.php?module=Contacts&action=EditView');
  console.log('NEW CONTACT action page');
  console.log('acc_name count', await page.locator('input[name="account_name"]').count());
  console.log('acc_name attrs', await page.locator('input[name="account_name"]').evaluateAll(nodes => nodes.map(n => ({readOnly: n.readOnly, value: n.value, name: n.name, type: n.type, className: n.className, disabled: n.disabled, outerHTML: n.outerHTML.slice(0,300)}))));
  console.log('firstname count', await page.locator('input[name="firstname"]').count());
  console.log('lastname count', await page.locator('input[name="lastname"]').count());
  console.log('button save count', await page.locator('input[name="button"]').count());
  console.log('button save values', await page.locator('input[name="button"]').evaluateAll(nodes => nodes.map(n => ({value: n.value, name: n.name, type: n.type, outerHTML: n.outerHTML.slice(0,200)}))));

  await browser.close();
})();

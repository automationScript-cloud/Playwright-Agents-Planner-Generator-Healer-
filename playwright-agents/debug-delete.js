const { chromium } = require('@playwright/test');
(async() => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto('http://localhost:8888/index.php?module=Users&action=Login');
  await page.locator('input[name="user_name"]').fill('admin');
  await page.locator('input[name="user_password"]').fill('admin');
  await page.locator('input[type="submit"]').click();
  await page.waitForURL(/module=Home/);

  await page.goto('http://localhost:8888/index.php?module=Contacts&action=EditView');
  await page.locator('input[name="firstname"]').fill('Playwright');
  await page.locator('input[name="lastname"]').fill('Contact');
  await page.locator('input[name="title"]').fill('QA Engineer');
  const org = page.locator('input[name="account_name"]');
  if (await org.count() && await org.evaluateAll(nodes => nodes.some(n => !n.readOnly && !n.disabled))) {
    await org.fill('Automation Labs');
  }
  await page.locator('input[name="email"]').fill('playwright.contact@example.com');
  await page.locator('input[name="phone"]').fill('9876543210');
  await page.locator('select[name="assigned_user_id"]').selectOption({ label: 'Administrator' });
  await page.locator('input[name="button"][value*="Save"]').first().click();
  await page.waitForURL(/module=Contacts/);
  await page.goto('http://localhost:8888/index.php?module=Contacts&action=index');
  await page.locator('input[name="search_text"]').fill('Playwright');
  await page.locator('input[name="search_text"]').press('Enter');
  await page.waitForTimeout(2000);

  const rows = await page.locator('tr').evaluateAll(nodes => nodes.map(node => ({
    text: (node.textContent || '').replace(/\s+/g,' ').trim(),
    html: node.outerHTML.slice(0, 400)
  }).filter(x => x.text && x.text.includes('Playwright'))));
  console.log(JSON.stringify(rows, null, 2));

  const anchors = await page.locator('a').evaluateAll(nodes => nodes.map(n => ({
    href: n.href, text: (n.textContent || '').trim(), title: n.title || '', onclick: n.getAttribute('onclick') || '', outer: n.outerHTML.slice(0, 220)
  })).filter(n => n.href || n.onclick || n.title || /Delete|Edit|detail/i.test(n.text) || /Delete|Edit/i.test(n.title)));
  console.log('ANCHORS', JSON.stringify(anchors.slice(0, 80), null, 2));
  await browser.close();
})();

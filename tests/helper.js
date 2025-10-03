import { expect, test } from '@playwright/test';

// ===== Page Utils =====
export async function waitForTimeout(page, timeout) {
    await page.waitForTimeout(timeout);
}

export async function waitAndClick(page, selector) {
  await page.waitForSelector(selector);
  await page.click(selector);
}

export async function doubleClick(page, selector) {
  await page.waitForSelector(selector);
  await page.doubleClick(selector);
}

export async function waitAndType(page, selector, text) {
  await page.waitForSelector(selector);
  await page.fill(selector, text);
}

export async function getText(page, selector) {
  await page.waitForSelector(selector);
  return page.textContent(selector);
}

export async function getCount(page, selector) {
  await page.waitForSelector(selector);
  return page.locator(selector).count();
}

export async function selectDropdownByValue(page, selector, value) {
  await page.waitForSelector(selector);
  await page.selectOption(selector, { value });
}

export async function selectDropdownByLabel(page, selector, label) {
  await page.waitForSelector(selector);
  await page.selectOption(selector, { label });
}

export async function selectCustomDropdown(page, dropdownSelector, optionText) {
  await page.waitForSelector(dropdownSelector);
  await page.click(dropdownSelector);

  const option = page.locator(`text="${optionText}"`);
  await option.waitFor();
  await option.click();
}







// ===== Navigation =====
export async function gotoAndWait(page, url) {
  await page.goto(url, { waitUntil: 'networkidle' });
}

export async function login(page, username, password) {
  await waitAndType(page, '#username', username);
  await waitAndType(page, '#password', password);
  await waitAndClick(page, '#loginButton');
  await page.waitForURL('**/dashboard');
}






// ===== Assertion =====
export async function expectVisible(page, selector, timeout = 30000) {
  await expect(page.locator(selector)).toBeVisible({timeout});
}

export async function expectHidden(page, selector, timeout = 30000) {
  await expect(page.locator(selector)).toBeHidden({timeout});
}

export async function expectText(page, selector, text, timeout = 30000) {
  await expect(page.locator(selector)).toHaveText(text, {timeout});
}

export async function expectContainsText(page, selector, text, timeout = 30000) {
  await expect(page.locator(selector)).toContainText(text, {timeout});
}

export async function expectValue(page, selector, value, timeout = 30000) {
  await expect(page.locator(selector)).toHaveValue(value, {timeout});
}

export async function expectAttribute(page, selector, attr, value, timeout = 30000) {
  await expect(page.locator(selector)).toHaveAttribute(attr, value, {timeout});
}

export async function expectUrl(page, url) {
  await expect(page).toHaveURL(url, {timeout});
}

export async function expectTitle(page, title, timeout ) {
  await expect(page).toHaveTitle(title, {timeout});
}






// ===== Wait Until Helper =====
export async function waitUntilVisible(page, selector) {
  await page.waitForSelector(selector, { state: 'visible' });
}

export async function waitFor(page, selector, attribute) {
  await page.waitForSelector(selector, attribute);
}

export async function waitUntilHidden(page, selector) {
  await page.waitForSelector(selector, { state: 'hidden' });
}

export async function waitUntilDetached(page, selector) {
  await page.waitForSelector(selector, { state: 'detached' });
}

export async function waitUntilText(page, selector, text) {
  await expect(page.locator(selector)).toHaveText(text);
}

export async function waitUntilContainsText(page, selector, text) {
  await expect(page.locator(selector)).toContainText(text);
}

export async function waitUntilValue(page, selector, value) {
  await expect(page.locator(selector)).toHaveValue(value);
}

export async function waitUntilUrl(page, urlPart) {
  await page.waitForURL(`**/${urlPart}`);
}

export async function waitUntilCondition(page, fn) {
  await page.waitForFunction(fn);
}






// ===== Debugging =====
export async function screenshot(page, name) {
    await test.step(`[Screenshot] "${name}"`, async () => {
      await page.screenshot({ path: `screenshots/${name}.png`, fullPage: true });
    });
}

export async function screenshot_info(page, title) {
    await test.step(`[Screenshot] "${title}"`, async () => {
      await test.info().attach(`${title}`, { body: await page.screenshot(), contentType: 'image/png'});
    });
}





// ===== DATA HELPER =====

export function randomEmail() {
  return `test_${Date.now()}@example.com`;
}

export function randomString(length = 8) {
  return Math.random().toString(36).substring(2, 2 + length);
}

export function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function randomDouble(min, max) {
  return Math.random() * (max - min) + min;
}

export function randomNumber(min, max, trailingZero = false) {
  const num = randomInt(min, max);
  if (trailingZero) {
    const maxLength = max.toString().length;
    return num.toString().padStart(maxLength, '0');
  }
  return num;
}

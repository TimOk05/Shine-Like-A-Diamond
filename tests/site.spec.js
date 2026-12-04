import { test, expect } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
const screenshots = join(tmpdir(), 'shine-like-a-diamond-qa');

for (const width of [390, 768, 1440]) {
  test(`layout, assets and navigation at ${width}px`, async ({ page }) => {
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
    page.on('requestfailed', request => errors.push(request.url() + ': ' + request.failure().errorText));
    page.on('response', response => { if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`); });
    await page.setViewportSize({ width, height: 1000 });
    await page.goto('./');
    await page.evaluate(async () => {
      await document.fonts.ready;
      document.querySelectorAll('img').forEach(image => { image.loading = 'eager'; });
      await Promise.all([...document.images].map(image => image.decode()));
    });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    expect(await page.evaluate(() => {
      const heading = getComputedStyle(document.querySelector('h1'));
      return document.fonts.check('16px Manrope') && document.fonts.check(`${heading.fontWeight} ${heading.fontSize} ${heading.fontFamily}`);
    })).toBe(true);
    await expect(page.locator('h1')).toHaveText('A little sparkle.A little moretime for you.');
    await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', 'noindex, nofollow');
    await mkdir(screenshots, { recursive: true });
    await page.screenshot({ path: join(screenshots, `page-${width}.png`), fullPage: true });
    if (width < 651) {
      const menu = page.getByRole('button', { name: 'Open menu' });
      await menu.click();
      await expect(page.locator('#main-nav')).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(menu).toBeFocused();
      await expect(menu).toHaveAttribute('aria-expanded', 'false');
      await menu.click();
    }
    await page.locator('#main-nav').getByRole('link', { name: 'Our areas' }).click();
    await expect(page).toHaveURL(/#areas$/);
    expect(await page.locator('#areas-title').evaluate(element => element.getBoundingClientRect().top)).toBeGreaterThan(78);
    if (width < 651) await expect(page.locator('.menu-toggle')).toHaveAttribute('aria-expanded', 'false');
    await page.locator('summary').first().click();
    await expect(page.locator('details').first()).toHaveAttribute('open', '');
    await page.locator('summary').first().press('Enter');
    await expect(page.locator('details').first()).not.toHaveAttribute('open', '');
    expect(errors).toEqual([]);
  });
}

test('comparison works with keyboard and touch-style pointer input', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('./');
  const slider = page.getByRole('slider');
  await slider.focus();
  await slider.press('ArrowRight');
  await expect(slider).toHaveValue('51');
  await slider.press('Home');
  await expect(slider).toHaveValue('0');
  await slider.press('End');
  await expect(slider).toHaveValue('100');
  await slider.click({ position: { x: 90, y: 120 } });
  expect(Number(await slider.inputValue())).toBeGreaterThan(10);
  expect(Number(await slider.inputValue())).toBeLessThan(50);
  await expect(slider).toHaveAttribute('aria-valuetext', /% before image visible/);
});

test('enquiry validates, previews safely, copies and closes without sending', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.setViewportSize({ width: 390, height: 844 });
  const submissions = [];
  page.on('request', request => { if (request.method() !== 'GET') submissions.push(request.url()); });
  await page.goto('./');
  await page.getByRole('link', { name: 'Focus on the details' }).click();
  await expect(page.locator('#priority')).toHaveValue('Kitchens and bathrooms');
  await page.getByRole('button', { name: 'Prepare my enquiry' }).click();
  await expect(page.locator('#name')).toBeFocused();
  await expect(page.locator('#name-error')).toHaveText('Please tell us your first name.');
  await expect(page.locator('#area-error')).toBeVisible();
  await page.locator('#name').fill('   ');
  await page.getByRole('button', { name: 'Prepare my enquiry' }).click();
  await expect(page.locator('#name')).toHaveAttribute('aria-invalid', 'true');
  await page.locator('#name').fill('Demo visitor');
  await page.locator('#area').fill('Lincoln');
  await page.locator('#details').fill('Two bedrooms. This is a local QA example.');
  await page.getByRole('button', { name: 'Prepare my enquiry' }).click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await expect(page.locator('#message-preview')).toHaveValue(/Demo visitor.*Lincoln/);
  await expect(page.locator('#message-preview')).toHaveValue(/kitchens and bathrooms/);
  await page.getByRole('button', { name: 'Copy message', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Message copied', exact: true })).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain('Two bedrooms.');
  await page.screenshot({ path: join(screenshots, 'enquiry-mobile.png') });
  await page.keyboard.press('Escape');
  await expect(dialog).not.toBeVisible();
  await expect(page.getByRole('button', { name: 'Prepare my enquiry' })).toBeFocused();
  await page.getByRole('button', { name: 'Prepare my enquiry' }).click();
  await page.getByRole('button', { name: 'Close enquiry preview' }).click();
  await expect(dialog).not.toBeVisible();
  expect(submissions).toEqual([]);
  expect(await page.evaluate(() => localStorage.length + sessionStorage.length)).toBe(0);
});

test('keyboard skip link, focus visibility and mobile navigation', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('./');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#main$/);
  await page.getByRole('button', { name: 'Open menu' }).focus();
  await page.keyboard.press('Enter');
  await page.keyboard.press('Tab');
  await expect(page.locator('#main-nav a').first()).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#cleaning$/);
  expect(await page.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches)).toBe(true);
});

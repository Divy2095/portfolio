import { test, expect } from '@playwright/test';

test('content, keyboard navigation, and local assets work', async ({ page }) => {
  const failures: string[] = [];
  page.on('pageerror', error => failures.push(error.message));
  page.on('response', response => {
    if (response.status() >= 400) failures.push(response.url());
  });
  await page.goto('./');
  await page.evaluate(() => document.fonts.ready);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Divy Dedaniya.');
  await expect(page.locator('.wordmark')).toHaveText('D1vy');
  const favicon = page.locator('link[rel="icon"]');
  await expect(favicon).toHaveAttribute('href', './favicon-d.svg');
  const iconResponse = await page.request.get((await favicon.getAttribute('href'))!);
  expect(iconResponse.ok()).toBe(true);
  expect(await iconResponse.text()).toContain('>D</text>');
  await expect(page.locator('.role, .discord')).toHaveCount(0);
  await expect(page.locator('.intro')).not.toContainText('curious by default');
  await expect(page.getByRole('link', { name: 'ScriptIndia' })).toHaveAttribute('href', 'https://scriptindia.in/');
  await expect(page.locator('#contact')).not.toContainText('Discord');
  await expect(page.locator('.intro a')).toHaveCount(2);
  await expect(page.getByRole('link', { name: 'Resume (opens in a new tab)' })).toHaveAttribute(
    'href', 'https://github.com/Divy2095/Resume/blob/main/DivyDedaniya_Resume.pdf',
  );
  await expect(page.locator('.intro')).not.toContainText("hello, i'm divy");
  await expect(page.locator('.intro-copy')).toHaveText('Web and System enthusiast');
  await expect(page.locator('.about-copy')).toContainText('ICT (Information and Communication) student at Marwadi University.');
  await expect(page.locator('.about-copy')).toContainText('Interested in web, systems, and open-source technology.');
  await expect(page.locator('main > .section h2')).toHaveText([
    '01 / About me', '02 / Experience', '03 / Projects', "04 / Let's connect",
  ]);
  await expect(page.locator('#about')).not.toContainText('CGPA');
  await expect(page.locator('.skills, .highlights')).toHaveCount(0);
  await expect(page.locator('#contact')).not.toContainText('Have a project in mind');
  await expect(page.locator('.project')).toHaveCount(3);
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  for (const link of await page.locator('a[href^="#"]').all()) {
    const href = await link.getAttribute('href');
    await expect(page.locator(href!)).toHaveCount(1);
  }
  expect(await page.evaluate(() => document.fonts.check('14px "JetBrains Mono"'))).toBe(true);
  expect(failures).toEqual([]);
});

test('name types once without shifting layout and respects reduced motion', async ({ page }) => {
  await page.goto('./');
  await page.evaluate(() => document.fonts.ready);
  const heading = page.locator('h1');
  await expect(page.locator('.typewriter')).toHaveCSS('animation-timing-function', 'linear');
  const before = await heading.boundingBox();
  await page.locator('.typewriter').evaluate(async element => {
    await Promise.all(element.getAnimations().map(animation => animation.finished));
  });
  expect(await heading.boundingBox()).toEqual(before);
  await expect(page.locator('.typewriter')).toHaveCSS('clip-path', 'inset(0px 0% 0px 0px)');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('.typewriter')).toHaveCSS('animation-name', 'none');
  await expect(heading).toHaveText('Divy Dedaniya.');
});

test('small screens have no horizontal overflow and contact stays usable', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.goto('./');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.getByRole('navigation').getByRole('link', { name: 'contact' }).click();
  await expect(page.locator('.email-link')).toBeInViewport();
  await expect(page.locator('.email-link')).toHaveAttribute('href', 'mailto:divydedaniya@gmail.com');
});

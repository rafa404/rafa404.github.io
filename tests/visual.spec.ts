import { expect, test } from '@playwright/test';

const routes = [
  { path: '/', name: 'home' },
  { path: '/profile/', name: 'profile' },
  { path: '/research/', name: 'research' },
  { path: '/publications/', name: 'publications-index' },
  { path: '/mentorship/', name: 'research-guidance' },
  { path: '/publications/2026-icpr-fed-ccg-osteosarcoma/', name: 'publication' },
  { path: '/publications/fedhisto-past-arxiv-2026/', name: 'fedhisto-preprint' },
];

for (const route of routes) {
  test(`${route.name} visual record`, async ({ page }, testInfo) => {
    test.setTimeout(60_000);
    await page.goto(route.path, { waitUntil: 'load' });
    if (route.name === 'research') await page.locator('.architecture-disclosure > summary').click();
    await page.locator('img').evaluateAll((images) => {
      images.forEach((image) => { (image as HTMLImageElement).loading = 'eager'; });
    });
    await page.evaluate(async () => {
      await document.fonts.ready;
    });
    await page.evaluate(async () => {
      const step = Math.max(300, Math.floor(window.innerHeight * 0.72));
      for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
        window.scrollTo(0, y);
        await new Promise((resolve) => window.setTimeout(resolve, 35));
      }
    });
    await page.waitForFunction(() => Array.from(document.images).every((image) => image.complete), undefined, { timeout: 30_000 });
    await page.locator('img').evaluateAll(async (images) => {
      await Promise.all(images.map(async (image) => {
        const element = image as HTMLImageElement;
        if (element.decode) await element.decode().catch(() => undefined);
      }));
    });
    const failedImages = await page.locator('img').evaluateAll((images) => images
      .map((image) => image as HTMLImageElement)
      .filter((image) => image.naturalWidth === 0)
      .map((image) => image.currentSrc || image.src));
    expect(failedImages).toEqual([]);
    await expect(page.locator('h1')).toBeVisible();
    await page.evaluate(async () => {
      document.documentElement.style.scrollBehavior = 'auto';
      document.body.style.scrollBehavior = 'auto';
      if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      await new Promise((resolve) => window.setTimeout(resolve, 200));
    });
    await page.screenshot({
      path: `test-results/visual/${testInfo.project.name}-${route.name}.png`,
      fullPage: true,
      animations: 'disabled',
    });
    if (route.name === 'home') {
      await page.screenshot({
        path: `test-results/visual/${testInfo.project.name}-home-viewport.png`,
        animations: 'disabled',
      });
      await page.locator('.profile-portrait').screenshot({
        path: `test-results/visual/${testInfo.project.name}-profile-portrait.png`,
        animations: 'disabled',
      });
    }
    if (route.name === 'research') {
      await page.locator('.plate-image').last().screenshot({
        path: `test-results/visual/${testInfo.project.name}-architecture-swin.png`,
        animations: 'disabled',
      });
    }
    if (route.name === 'publication') {
      await page.locator('.plate-image').first().screenshot({
        path: `test-results/visual/${testInfo.project.name}-architecture-detail.png`,
        animations: 'disabled',
      });
    }
  });
}

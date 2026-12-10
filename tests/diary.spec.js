import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import JSZip from 'jszip';
import { readFile } from 'node:fs/promises';

const PRESET = 'Kodak Portra 400 (135)';

async function openApp(page) {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('#film-datalist option')).toHaveCount(12);
  return errors;
}

async function startRoll(page, film = PRESET, frames) {
  await page.locator('#camera').fill('Konica Hexar AF');
  await page.locator('#lens').fill('35mm f/2');
  await page.locator('#film').fill(film);
  if (frames) await page.locator('#frames').fill(String(frames));
  await page.locator('#i18n-startShootingBtn').click();
  await expect(page.locator('#shooting-screen')).toHaveClass(/active/);
}

async function setRange(page, selector, value) {
  await page.locator(selector).evaluate((element, nextValue) => {
    element.value = String(nextValue);
    element.dispatchEvent(new Event('input', { bubbles: true }));
  }, value);
}

async function finishRoll(page) {
  await page.locator('#finish-roll-btn').click();
  await page.locator('#modal-confirm-btn').click();
  await expect(page.locator('#welcome-screen')).toHaveClass(/active/);
}

async function savedRolls(page) {
  return page.evaluate(() => JSON.parse(localStorage.getItem('savedRolls_v2') || '[]'));
}

async function referenceCount(page) {
  return page.evaluate(() => new Promise((resolve, reject) => {
    const request = indexedDB.open('film_diary_db');
    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      const db = request.result;
      const count = db.transaction('refs', 'readonly').objectStore('refs').count();
      count.onsuccess = () => resolve(count.result);
      count.onerror = () => reject(count.error);
    };
  }));
}

test('cold start and custom film creation work with empty storage', async ({ page }) => {
  const errors = await openApp(page);
  await startRoll(page, 'My Test Film', 2);
  await expect(page.locator('#shot-number-heading')).toHaveText('Shot 1');
  expect((await savedRolls(page))[0].shots).toHaveLength(2);
  await finishRoll(page);
  await page.reload();
  await expect(page.locator('#film-datalist option[value="My Test Film"]')).toHaveCount(1);
  expect(errors).toEqual([]);
});

test('copy previous copies exposure without replacing notes or time', async ({ page }) => {
  await openApp(page);
  await startRoll(page);
  await setRange(page, '#shutter-slider', 5);
  await setRange(page, '#aperture-slider', 6);
  await setRange(page, '#iso-slider', 5);
  await setRange(page, '#ev-slider', 10);
  await page.locator('#next-shot-btn').click();
  await page.locator('#shot-notes').fill('Shot-specific note');
  const secondTime = await page.locator('#shot-date').inputValue();
  await page.locator('#copy-prev-btn').click();

  await expect(page.locator('#shutter-value')).toHaveText('1/500');
  await expect(page.locator('#aperture-value')).toHaveText('f/2.8');
  await expect(page.locator('#iso-value')).toHaveText('400');
  await expect(page.locator('#ev-value')).toHaveText('0');
  const shots = (await savedRolls(page))[0].shots;
  expect(shots[1]).toMatchObject({ shutter: '1/500', aperture: 'f/2.8', iso: '400', ev: '0', notes: 'Shot-specific note' });
  expect(await page.locator('#shot-date').inputValue()).toBe(secondTime);
});

test('TXT, CSV and ZIP include shots that only contain exposure settings', async ({ page }, testInfo) => {
  await openApp(page);
  await startRoll(page);
  await setRange(page, '#shutter-slider', 5);
  await setRange(page, '#aperture-slider', 6);
  await setRange(page, '#iso-slider', 5);
  await setRange(page, '#ev-slider', 10);
  await page.locator('#next-shot-btn').click();
  await page.locator('#shot-notes').fill('Портрет, боковой свет');
  await finishRoll(page);
  await page.locator('#view-rolls-btn').click();
  await expect(page.locator('#rolls-list .badge').first()).toHaveText('✅ 2/36');

  const txtDownload = page.waitForEvent('download');
  await page.locator('.export-txt-btn').click();
  const txt = await readFile(await (await txtDownload).path(), 'utf8');
  expect(txt).toContain('Shot 1:');
  expect(txt).toContain('Shot 2:');
  expect(txt).toContain('Портрет, боковой свет');

  const csvDownload = page.waitForEvent('download');
  await page.locator('.export-csv-btn').click();
  const csv = await readFile(await (await csvDownload).path(), 'utf8');
  expect(csv.trim().split(/\r?\n/)).toHaveLength(3);
  expect(csv).toContain('1/500');

  const zipDownload = page.waitForEvent('download');
  await page.locator('.export-zip-btn').click();
  const zipPath = testInfo.outputPath('roll.zip');
  await (await zipDownload).saveAs(zipPath);
  const zip = await JSZip.loadAsync(await readFile(zipPath));
  const roll = JSON.parse(await zip.file('roll.json').async('string'));
  expect(roll.shots).toHaveLength(36);
  expect(roll.shots[0]).toMatchObject({ shutter: '1/500', aperture: 'f/2.8', iso: '400', ev: '0' });

  await page.locator('#import-zip-input').setInputFiles(zipPath);
  await expect(page.locator('#rolls-list > div')).toHaveCount(2);
  const rolls = await savedRolls(page);
  expect(rolls[0].id).not.toBe(rolls[1].id);
});

test('deleting a roll also deletes its reference photos', async ({ page }) => {
  await openApp(page);
  await startRoll(page);
  const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=', 'base64');
  await page.locator('#shot-ref-input').setInputFiles({ name: 'reference.png', mimeType: 'image/png', buffer: png });
  await expect(page.locator('#shot-ref-preview-wrapper')).toBeVisible();
  expect(await referenceCount(page)).toBe(1);
  await finishRoll(page);
  await page.locator('#view-rolls-btn').click();
  await page.locator('.delete-roll-btn').click();
  await page.locator('#modal-confirm-btn').click();
  await expect(page.locator('#rolls-list')).toContainText('No saved rolls yet.');
  expect(await referenceCount(page)).toBe(0);
});

test('user and imported text is rendered as text, never executable HTML', async ({ page }) => {
  await openApp(page);
  await page.evaluate(() => { window.__diaryXss = false; });
  const payload = '<img src=x onerror="window.__diaryXss=true">';
  await startRoll(page, payload, 1);
  await finishRoll(page);
  await page.locator('#view-rolls-btn').click();
  await expect(page.locator('#rolls-list')).toContainText(payload);
  await expect(page.locator('#rolls-list img')).toHaveCount(0);
  expect(await page.evaluate(() => window.__diaryXss)).toBe(false);

  const zip = new JSZip();
  zip.file('roll.json', JSON.stringify({
    id: 42, camera: 'Imported', lens: '50mm', filmName: payload, totalFrames: 1,
    shots: [{ shotNumber: 1, notes: payload, location: { lat: 'invalid', lon: 20 } }]
  }));
  await page.locator('#import-zip-input').setInputFiles({ name: 'import.zip', mimeType: 'application/zip', buffer: await zip.generateAsync({ type: 'nodebuffer' }) });
  await expect(page.locator('#rolls-list > div')).toHaveCount(2);
  await expect(page.locator('#rolls-list img')).toHaveCount(0);
  expect(await page.evaluate(() => window.__diaryXss)).toBe(false);
  const imported = (await savedRolls(page)).find(roll => roll.id === 42);
  expect(imported.shots[0].location).toBeNull();
});

test('375px shooting screen has no horizontal overflow and 44px buttons', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await openApp(page);
  await startRoll(page);
  const metrics = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    pageWidth: document.documentElement.scrollWidth,
    nowRight: document.getElementById('shot-date-now-btn').getBoundingClientRect().right,
    tooSmall: [...document.querySelectorAll('button')].filter(button => button.getClientRects().length).map(button => ({ id: button.id || button.textContent, height: button.getBoundingClientRect().height })).filter(button => button.height < 43.99)
  }));
  expect(metrics.pageWidth).toBe(metrics.viewport);
  expect(metrics.nowRight).toBeLessThanOrEqual(metrics.viewport);
  expect(metrics.tooSmall).toEqual([]);
});

test('map uses local Leaflet with CSS markers and safe popups', async ({ page }) => {
  await page.route('https://*.tile.openstreetmap.org/**', route => route.abort());
  await openApp(page);
  await startRoll(page, 'Map Test Film', 1);
  await finishRoll(page);
  await page.evaluate(() => {
    const rolls = JSON.parse(localStorage.getItem('savedRolls_v2'));
    rolls[0].shots[0].location = { lat: 55.751244, lon: 37.618423 };
    rolls[0].shots[0].notes = '<img src=x onerror="window.__mapXss=true">';
    localStorage.setItem('savedRolls_v2', JSON.stringify(rolls));
  });
  await page.reload();
  await page.evaluate(() => { window.__mapXss = false; });
  await page.locator('#view-rolls-btn').click();
  await page.locator('.map-roll-btn').click();
  await expect(page.locator('#map-modal')).toBeVisible();
  await expect(page.locator('.shot-map-marker')).toBeVisible();
  await page.locator('.shot-map-marker').click();
  await expect(page.locator('.leaflet-popup-content')).toContainText('<img src=x onerror="window.__mapXss=true">');
  await expect(page.locator('.leaflet-popup-content img')).toHaveCount(0);
  expect(await page.evaluate(() => window.__mapXss)).toBe(false);
});

test('dialogs support Escape, focus return, and both themes pass WCAG AA audit', async ({ page }) => {
  await openApp(page);
  let audit = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  expect(audit.violations).toEqual([]);
  await page.locator('#theme-toggle').click();
  await expect(page.locator('html')).toHaveClass('dark');
  await page.waitForTimeout(300);
  audit = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  expect(audit.violations).toEqual([]);

  await startRoll(page);
  await page.locator('#finish-roll-btn').click();
  await expect(page.locator('#confirmation-modal')).toBeVisible();
  await expect(page.locator('#modal-cancel-btn')).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(page.locator('#confirmation-modal')).toBeHidden();
  await expect(page.locator('#finish-roll-btn')).toBeFocused();
});

test('offline reload immediately after first visit retains layout and ZIP support', async ({ page, context }) => {
  await openApp(page);
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.waitForFunction(() => !!navigator.serviceWorker.controller);
  const cdp = await context.newCDPSession(page);
  await cdp.send('Network.clearBrowserCache');
  await context.setOffline(true);
  await page.reload();
  await expect(page.locator('#welcome-screen')).toHaveClass(/active/);
  expect(await page.evaluate(() => typeof JSZip)).toBe('function');
  expect(await page.locator('#welcome-screen .card').first().evaluate(element => getComputedStyle(element).borderRadius)).toBe('20px');
  await startRoll(page);
  await finishRoll(page);
  await page.locator('#view-rolls-btn').click();
  const download = page.waitForEvent('download');
  await page.locator('.export-zip-btn').click();
  expect((await (await download).suggestedFilename())).toMatch(/\.zip$/);
});

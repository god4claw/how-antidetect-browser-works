/*
 * report.mjs — собирает raw/*.json в компактную сводку для статьи.
 * Ничего не запускает и не измеряет заново.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const RAW = path.join(ROOT, 'raw');
const read = async (name) => JSON.parse(await fs.readFile(path.join(RAW, name), 'utf8'));
const meta = await read('run-metadata.json');
const runs = [];
for (const name of ['context-alpha', 'context-beta', 'profile-alpha', 'profile-beta']) runs.push(await read(`${name}.json`));

const stateOf = (r) => (r.kind === 'persistent-profile' ? r.secondLaunch.stateAfterRelaunch : r.afterReload);
const beforeOf = (r) => (r.kind === 'persistent-profile' ? r.firstLaunch.beforeWrite : r.beforeWrite);
const rows = runs.map((r) => ({
  run: r.run,
  kind: r.kind,
  before: beforeOf(r),
  after: stateOf(r),
  digest: r.digest,
  relaunchRuleHolds: r.kind === 'persistent-profile'
    ? r.firstLaunch.digest === r.secondLaunch.digest
    : null,
}));

const fp = runs[0].fingerprint;
const fp2 = runs.find((r) => r.run === 'profile-alpha').fingerprint;
const countNative = (f) => Object.values(f.native).filter((v) => v.native === true).length;
const nativeNames = Object.keys(fp.native);
const summary = {
  meta,
  conclusion: {
    uniqueDigestsAcrossAllFinalRuns: new Set(rows.map((r) => r.digest)).size,
    allFingerprintObjectsByteEqual: runs.every((r) => JSON.stringify(r.fingerprint) === JSON.stringify(fp)),
    persistentFirstAndSecondLaunchEqual: runs
      .filter((r) => r.kind === 'persistent-profile')
      .every((r) => r.firstLaunch.digest === r.secondLaunch.digest),
    contextsStartedWithoutEachOthersState: rows.filter((r) => r.kind === 'ephemeral-context').every((r) => r.before.documentCookie === null && r.before.localStorageMarker === null && r.before.indexedDbMarker === null),
  },
  rows,
  fingerprint: {
    userAgent: fp.nav.userAgent,
    uaPlatform: fp.nav.platform,
    languages: fp.nav.languages,
    webdriver: fp.nav.webdriver,
    hardwareConcurrency: fp.nav.hardwareConcurrency,
    deviceMemory: fp.nav.deviceMemory,
    maxTouchPoints: fp.nav.maxTouchPoints,
    uaDataBrands: fp.uaData?.brands,
    uaDataPlatform: fp.uaData?.platform,
    uaDataPlatformVersion: fp.uaData?.hev?.platformVersion,
    uaFullVersion: fp.uaData?.hev?.uaFullVersion,
    screen: fp.screen,
    canvas: fp.canvas,
    webgl1: fp.webgl1,
    webgl2: fp.webgl2,
    webgpu: fp.webgpu,
    audio: fp.audio,
    fonts: fp.fonts,
    intl: fp.intl,
    native: { count: countNative(fp), total: nativeNames.length, names: nativeNames },
    windowChromeKeys: fp.windowChromeKeys,
    media: fp.media,
    voices: fp.voices,
  },
};

await fs.writeFile(path.join(RAW, 'summary.json'), JSON.stringify(summary, null, 2) + '\n', 'utf8');

const short = (d) => d.slice(0, 16) + '…';
const lines = [
  '# Сводка стенда profile-boundaries',
  '',
  `Chrome ${meta.chromeVersion}, Playwright ${meta.playwrightCore}, headless=${meta.headless}. Снято ${meta.collectedAt}.`,
  '',
  '| Прогон | Метка | Cookie / localStorage / IndexedDB после reload или перезапуска | SHA-256 портрета |',
  '|---|---|---|---|',
  ...rows.map((r) => `| \`${r.run}\` | \`${r.after.documentCookie?.replace('pbg_session=', '')}\` | \`${r.after.localStorageMarker}\` / \`${r.after.localStorageMarker}\` / \`${r.after.indexedDbMarker}\` | \`${short(r.digest)}\` |`),
  '',
  'Серверный заголовок `Cookie`:',
  '',
  ...rows.map((r) => `- \`${r.run}\`: \`${r.after.serverCookieHeader}\`; до первой записи — \`${r.before.documentCookie ?? 'пусто'}\``),
  '',
  `Уникальных SHA-256 среди финальных запусков: **${summary.conclusion.uniqueDigestsAcrossAllFinalRuns}**.`,
  `Полные объекты отпечатка совпадают побайтно: **${summary.conclusion.allFingerprintObjectsByteEqual}**.`,
  `Первый и второй запуск каждого постоянного профиля дают одинаковый SHA-256: **${summary.conclusion.persistentFirstAndSecondLaunchEqual}**.`,
  '',
  '## Стенограмма отпечатка (первый прогон)',
  '',
  '```json',
  JSON.stringify({
    userAgent: fp.nav.userAgent,
    uaData: { brands: fp.uaData.brands, platform: fp.uaData.platform, platformVersion: fp.uaData.hev.platformVersion, uaFullVersion: fp.uaData.hev.uaFullVersion },
    languages: fp.nav.languages,
    webdriver: fp.nav.webdriver,
    hardwareConcurrency: fp.nav.hardwareConcurrency,
    deviceMemory: fp.nav.deviceMemory,
    screen: fp.screen,
    canvas: fp.canvas,
    webgl1: { unmaskedVendor: fp.webgl1.unmaskedVendor, unmaskedRenderer: fp.webgl1.unmaskedRenderer, params: fp.webgl1.params, extensionCount: fp.webgl1.extensionCount, extensionsHash: fp.webgl1.extensionsHash },
    webgpu: fp.webgpu,
    audio: fp.audio,
    fonts: { count: fp.fonts.count, checked: fp.fonts.checked, hash: fp.fonts.hash },
    intl: fp.intl,
    nativeAll: fp.native,
  }, null, 2),
  '```',
  '',
  'Иллюстративный прогон headless-браузера под автоматизацией. Это не эталон «чистого» браузера и не доказательство невидимости: здесь намеренно видны `HeadlessChrome` в UA, `navigator.webdriver=true` и следы окружения. Сравниваются только профили и их хранилища.',
  '',
];
await fs.writeFile(path.join(ROOT, 'SUMMARY.md'), lines.join('\n'), 'utf8');
console.log(`Wrote raw/summary.json and SUMMARY.md; unique=${summary.conclusion.uniqueDigestsAcrossAllFinalRuns}`);

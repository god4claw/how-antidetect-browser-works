/*
 * collect.mjs — стенд «границы профиля».
 *
 * Один локальный Chromium (Google Chrome, headless) и три сравнения:
 *   1) два изолированных BrowserContext в одном запущенном браузере;
 *   2) два постоянных профиля (разные user-data-dir), каждый перезапущен дважды;
 *   3) снимок поверхностей до/после — одинаков ли «портрет железа» у всех.
 *
 * Скрипт не обходит защиты и не подменяет отпечаток. Все страницы — локальный
 * http://127.0.0.1; наружу браузер не ходит, кроме обычных служебных запросов
 * самого Chrome, которые не используются в измерениях.
 */
import fs from 'node:fs/promises';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { chromium } from 'playwright-core';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const RAW = path.join(ROOT, 'raw');
const PROBE = await fs.readFile(path.join(ROOT, 'probe.js'), 'utf8');
const PWC_PKG = createRequire(import.meta.url)('playwright-core/package.json');
const CHROME_CHANNEL = process.env.PBG_CHANNEL || 'chrome';
const HEADLESS = process.env.PBG_HEADFUL !== '1';
const sha256 = (value) => crypto.createHash('sha256').update(value).digest('hex');
const digest = (fingerprint) => sha256(JSON.stringify(fingerprint));

const HTML = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>profile-boundaries: local stand</title></head>
<body><p>Local stand. Data is collected by collect.mjs through Playwright; this page has no visible content of its own.</p></body></html>`;

const server = http.createServer((req, res) => {
  if (req.url === '/whoami') {
    res.writeHead(200, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' });
    res.end(JSON.stringify({ cookie: req.headers.cookie || null }));
    return;
  }
  res.writeHead(200, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' });
  res.end(HTML);
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const port = server.address().port;
const ORIGIN = `http://127.0.0.1:${port}`;

// Одинаковые параметры окна во всех прогонах: проверяем изоляцию, а не окружение.
const CONTEXT_OPTIONS = {
  viewport: { width: 1280, height: 720 },
  screen: { width: 1920, height: 1080 },
  deviceScaleFactor: 1,
  locale: 'en-US',
  timezoneId: 'America/New_York',
  colorScheme: 'light',
  reducedMotion: 'no-preference',
};
const LAUNCH_OPTIONS = {
  channel: CHROME_CHANNEL,
  headless: HEADLESS,
};

async function gotoLocal(page) {
  await page.goto(ORIGIN, { waitUntil: 'load' });
}

// Чтение состояния: document.cookie, localStorage, IndexedDB и то, что реально
// пришло в заголовке Cookie на сервер. Последнее — независимая проверка.
async function readState(page) {
  return page.evaluate(async () => {
    const idb = await new Promise((resolve) => {
      const req = indexedDB.open('pbg', 1);
      req.onupgradeneeded = () => req.result.createObjectStore('kv');
      req.onerror = () => resolve({ error: String(req.error) });
      req.onsuccess = () => {
        const db = req.result;
        const get = db.transaction('kv', 'readonly').objectStore('kv').get('marker');
        get.onsuccess = () => { resolve(get.result ?? null); db.close(); };
        get.onerror = () => { resolve({ error: String(get.error) }); db.close(); };
      };
    });
    const who = await (await fetch('/whoami', { cache: 'no-store' })).json();
    return {
      documentCookie: document.cookie || null,
      serverCookieHeader: who.cookie,
      localStorageMarker: localStorage.getItem('pbg_marker'),
      indexedDbMarker: idb,
    };
  });
}

async function writeState(page, marker) {
  await page.evaluate(async (value) => {
    document.cookie = `pbg_session=${value}; Max-Age=2592000; Path=/; SameSite=Lax`;
    localStorage.setItem('pbg_marker', value);
    await new Promise((resolve, reject) => {
      const req = indexedDB.open('pbg', 1);
      req.onupgradeneeded = () => req.result.createObjectStore('kv');
      req.onerror = () => reject(req.error);
      req.onsuccess = () => {
        const db = req.result;
        const tx = db.transaction('kv', 'readwrite');
        tx.objectStore('kv').put(value, 'marker');
        tx.oncomplete = () => { db.close(); resolve(); };
        tx.onerror = () => { db.close(); reject(tx.error); };
      };
    });
  }, marker);
}

const meta = {
  collectedAt: new Date().toISOString(),
  node: process.version,
  os: `${os.platform()} ${os.release()} ${os.arch()}`,
  playwrightCore: PWC_PKG.version,
  browserChannel: CHROME_CHANNEL,
  headless: HEADLESS,
  origin: 'local loopback only',
  contextOptions: CONTEXT_OPTIONS,
  markers: { alpha: 'alpha', beta: 'beta' },
  note: 'Метки alpha/beta — тестовые строки. Хеши и идентификаторы — эфемерные значения стенда, не персональные данные.',
};

await fs.mkdir(RAW, { recursive: true });
const raws = [];

async function probe(page) {
  const fingerprint = await page.evaluate(PROBE);
  return { digest: digest(fingerprint), fingerprint };
}

try {
  // ---------- Опыт 1. Два изолированных контекста одного браузера ----------
  {
    const browser = await chromium.launch(LAUNCH_OPTIONS);
    meta.chromeVersion = browser.version();
    for (const key of ['alpha', 'beta']) {
      const context = await browser.newContext(CONTEXT_OPTIONS);
      const page = await context.newPage();
      await gotoLocal(page);
      const beforeWrite = await readState(page);
      await writeState(page, key);
      await page.reload({ waitUntil: 'load' });
      const afterReload = await readState(page);
      const measured = await probe(page);
      const record = {
        run: `context-${key}`,
        kind: 'ephemeral-context',
        label: key,
        method: 'browser.newContext() в одном запущенном Chrome; контекст закрывается после прогона',
        beforeWrite,
        afterReload,
        digest: measured.digest,
        fingerprint: measured.fingerprint,
      };
      await fs.writeFile(path.join(RAW, `${record.run}.json`), JSON.stringify(record, null, 2) + '\n', 'utf8');
      raws.push(record);
      await context.close();
    }
    await browser.close();
  }

  // ---------- Опыт 2. Два постоянных профиля, каждый перезапущен ----------
  for (const key of ['alpha', 'beta']) {
    const dir = await fs.mkdtemp(path.join(os.tmpdir(), `pbg-${key}-`));
    let context;
    try {
      context = await chromium.launchPersistentContext(dir, { ...CONTEXT_OPTIONS, ...LAUNCH_OPTIONS });
      meta.chromeVersion ||= context.browser()?.version();
      let page = context.pages()[0] || await context.newPage();
      await gotoLocal(page);
      const beforeWrite = await readState(page);
      await writeState(page, key);
      await page.reload({ waitUntil: 'load' });
      const afterWrite = await readState(page);
      const first = await probe(page);
      await context.close();
      context = null;

      context = await chromium.launchPersistentContext(dir, { ...CONTEXT_OPTIONS, ...LAUNCH_OPTIONS });
      page = context.pages()[0] || await context.newPage();
      await gotoLocal(page);
      const relaunch = await readState(page);
      const second = await probe(page);
      await context.close();
      context = null;

      const record = {
        run: `profile-${key}`,
        kind: 'persistent-profile',
        label: key,
        method: 'launchPersistentContext(userDataDir) дважды для одного каталога; каталог создан во временной папке ОС и удалён после опыта',
        firstLaunch: { beforeWrite, afterWrite, digest: first.digest, fingerprint: first.fingerprint },
        secondLaunch: { stateAfterRelaunch: relaunch, digest: second.digest, fingerprint: second.fingerprint },
        digest: second.digest,
        fingerprint: second.fingerprint,
      };
      await fs.writeFile(path.join(RAW, `${record.run}.json`), JSON.stringify(record, null, 2) + '\n', 'utf8');
      raws.push(record);
    } finally {
      await context?.close().catch(() => {});
      await fs.rm(dir, { recursive: true, force: true }).catch(() => {});
    }
  }

  meta.digests = Object.fromEntries(raws.map((r) => [r.run, r.digest]));
  meta.firstLaunchDigests = Object.fromEntries(
    raws.filter((r) => r.kind === 'persistent-profile').map((r) => [r.run, r.firstLaunch.digest]),
  );
  meta.uniqueDigests = [...new Set(Object.values(meta.digests))];
  await fs.writeFile(path.join(RAW, 'run-metadata.json'), JSON.stringify(meta, null, 2) + '\n', 'utf8');

  console.log(`Chrome ${meta.chromeVersion} · Playwright ${meta.playwrightCore} · headless=${HEADLESS}`);
  for (const r of raws) {
    const state = r.kind === 'persistent-profile' ? r.secondLaunch.stateAfterRelaunch : r.afterReload;
    console.log(`${r.run}: cookie=${state.documentCookie} localStorage=${state.localStorageMarker} idb=${state.indexedDbMarker} digest=${r.digest.slice(0, 16)}…`);
  }
  console.log(`Unique fingerprints across all runs: ${meta.uniqueDigests.length}`);
} finally {
  await new Promise((resolve) => server.close(resolve));
}

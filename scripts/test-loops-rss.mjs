import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import ts from 'typescript';
async function load(path) {
  const src = await readFile(new URL(path, import.meta.url), 'utf8');
  const output = ts.transpileModule(src, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
  return import('data:text/javascript;base64,' + Buffer.from(output).toString('base64'));
}
const { LOOP_VISUALIZER, selectFlashIndices } = await load('../src/apps/loops/loopVisualizer.ts');
const { fetchFeedArticles, resolveRssTransportUrl } = await load('../src/system/widgets/services/rssService.ts');
test('Loops uses native reference threshold, FFT and flash duration', () => {
  assert.equal(LOOP_VISUALIZER.fftSize, 2048);
  assert.equal(LOOP_VISUALIZER.smoothing, 0.9);
  assert.equal(LOOP_VISUALIZER.flashMs, 300);
  const samples = new Uint8Array(2048).fill(166);
  assert.deepEqual(selectFlashIndices(samples, 216, 212, () => 0), []);
  samples[0] = 167; samples[14] = 255; samples[210] = 255;
  assert.deepEqual(selectFlashIndices(samples, 216, 212, () => 0), [0, 14, 210]);
  assert.deepEqual(selectFlashIndices(samples, 216, 212, () => 0.99), [13, 27]);
});
test('RSS fallback preserves valid empty feeds and reports non-feed failures', async () => {
  const originalFetch = globalThis.fetch;
  const originalParser = globalThis.DOMParser;
  const calls = [];
  const source = { id: 'fixture', url: 'http://example.invalid/feed', category: 'test', title: 'Fixture', enabled: true };
  let valid = true;
  globalThis.DOMParser = class {
    parseFromString() { return { documentElement: {localName: valid ? 'rss' : 'html'}, querySelector: () => null, querySelectorAll: () => [] }; }
  };
  globalThis.fetch = async (url) => {
    calls.push(url);
    if (url.startsWith('https://example.invalid')) return new Response('<rss><channel/></rss>');
    return new Response('', {status: 503});
  };
  try {
    assert.deepEqual(await fetchFeedArticles(source), []);
    assert.equal(calls[1], 'https://example.invalid/feed');
    valid = false;
    assert.equal(await fetchFeedArticles(source), null);
    assert.ok(calls.some(url => url.includes('proxy.cors.dev')));
  } finally {
    globalThis.fetch = originalFetch;
    if (originalParser) globalThis.DOMParser = originalParser; else delete globalThis.DOMParser;
  }
});


test('publisher transport corrections preserve source identities and use exact Warframe tag whitespace', async () => {
  const pg = 'http://www.playground.ru/rss/news.xml';
  const goha = 'https://www.goha.ru/rss/:Warframe';
  assert.equal(resolveRssTransportUrl(pg), 'https://www.playground.ru/rss/news.xml');
  assert.equal(resolveRssTransportUrl(goha), 'https://www.goha.ru/rss/:Warframe%20');
  assert.equal(resolveRssTransportUrl('https://www.goha.ru/rss/%3AWarframe'), 'https://www.goha.ru/rss/:Warframe%20');
  assert.equal(resolveRssTransportUrl('https://www.goha.ru/rss/:Warframe%20'), 'https://www.goha.ru/rss/:Warframe%20');
  assert.equal(resolveRssTransportUrl('https://www.goha.ru/rss/news'), 'https://www.goha.ru/rss/news');
  const originalFetch = globalThis.fetch;
  const calls = [];
  globalThis.fetch = async (url) => {
    calls.push(url);
    return new Response(JSON.stringify({ status: 'ok', items: [{ title: 'Test news', link: 'https://www.goha.ru/test', pubDate: '2026-11-30T12:00:00Z' }] }));
  };
  try {
    const source = { id: 'warframe', url: goha, category: 'Ивенты', title: 'GoHa Warframe', enabled: true };
    const articles = await fetchFeedArticles(source);
    assert.equal(new URL(calls[0]).searchParams.get('rss_url'), 'https://www.goha.ru/rss/:Warframe%20');
    assert.equal(articles[0].sourceUrl, goha);
    assert.equal(articles[0].category, 'Ивенты');
  } finally { globalThis.fetch = originalFetch; }
});

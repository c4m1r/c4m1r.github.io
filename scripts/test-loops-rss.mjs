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
const { fetchFeedArticles } = await load('../src/system/widgets/services/rssService.ts');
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
    assert.ok(calls.some(url => url.includes('corsproxy.io')));
  } finally {
    globalThis.fetch = originalFetch;
    if (originalParser) globalThis.DOMParser = originalParser; else delete globalThis.DOMParser;
  }
});

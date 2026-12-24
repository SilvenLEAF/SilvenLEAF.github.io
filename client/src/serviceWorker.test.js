// @vitest-environment node
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { describe, expect, test, vi } from 'vitest';

function worker() {
  const handlers = {};
  const offline = new Response('offline document', { headers: { 'content-type': 'text/html' } });
  const cache = { add: vi.fn(async () => {}), match: vi.fn(async () => offline) };
  const caches = { open: vi.fn(async () => cache), keys: vi.fn(async () => ['silvenleaf-offline-v0', 'silvenleaf-offline-v1', 'another-app-cache', 'version-1']), delete: vi.fn(async () => true) };
  const network = vi.fn();
  const self = { registration: { scope: 'https://example.test/' }, addEventListener: (name, callback) => { handlers[name] = callback; } };
  runInNewContext(readFileSync(new URL('../public/serviceWorker.js', import.meta.url), 'utf8'), { self, caches, fetch: network, URL, Request, Response });
  return { handlers, cache, caches, network, offline };
}

describe('offline service worker', () => {
  test('installs the offline page and removes only its own old caches', async () => {
    const { handlers, cache, caches } = worker();
    let work;
    handlers.install({ waitUntil: promise => { work = promise; } });
    await work;
    expect(cache.add.mock.calls[0][0].url).toBe('https://example.test/offline.html');
    handlers.activate({ waitUntil: promise => { work = promise; } });
    await work;
    expect(caches.delete.mock.calls).toEqual([['silvenleaf-offline-v0']]);
  });

  test('serves the offline page only for failed navigation requests', async () => {
    const { handlers, network, offline } = worker();
    const online = new Response('online');
    network.mockResolvedValueOnce(online).mockRejectedValueOnce(new Error('offline'));
    let response;
    handlers.fetch({ request: { mode: 'navigate' }, respondWith: promise => { response = promise; } });
    expect(await response).toBe(online);
    handlers.fetch({ request: { mode: 'navigate' }, respondWith: promise => { response = promise; } });
    expect(await response).toBe(offline);
    const respondWith = vi.fn();
    handlers.fetch({ request: { mode: 'no-cors', destination: 'image' }, respondWith });
    expect(respondWith).not.toHaveBeenCalled();
  });
});

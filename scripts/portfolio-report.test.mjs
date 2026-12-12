import assert from 'node:assert/strict';
import test from 'node:test';
import events from '../netlify/functions/portfolio-report.mjs';

const deploy = {
  context: 'production', branch: 'claude/design-overhaul-beauty-011CUp4KnRxvU9c8qWeS4B3u',
  state: 'ready', manual: false, publishedAt: '2026-12-12T12:00:00Z', commitRef: 'b'.repeat(40),
};

test('only a published production Git deploy can request a report', async (t) => {
  const key = 'HMND_REPORT_DISPATCH_TOKEN';
  const original = process.env[key];
  t.after(() => {
    if (original === undefined) delete process.env[key];
    else process.env[key] = original;
  });
  const send = t.mock.method(globalThis, 'fetch', async () => new Response(null, { status: 204 }));
  delete process.env[key];
  await events.deploySucceeded({ deploy });
  process.env[key] = 'fixture';
  for (const changes of [
    { context: 'deploy-preview' }, { context: 'branch-deploy' }, { branch: 'other' },
    { manual: true }, { state: 'error' }, { publishedAt: null }, { commitRef: null },
    { commitRef: 'abc1234' }, { commitRef: 'z'.repeat(40) },
  ]) await events.deploySucceeded({ deploy: { ...deploy, ...changes } });
  assert.equal(send.mock.callCount(), 0);

  await events.deploySucceeded({ deploy });
  assert.equal(send.mock.callCount(), 1);
  const [url, options] = send.mock.calls[0].arguments;
  assert.equal(url, 'https://api.github.com/repos/Jc-hammond/hmnd-studios/actions/workflows/linear-production.yml/dispatches');
  assert.equal(options.method, 'POST');
  assert.equal(options.headers.Authorization, 'Bearer fixture');
  assert.deepEqual(JSON.parse(options.body), {
    ref: 'main', inputs: { site: 'portfolio', commit: deploy.commitRef },
  });

  send.mock.mockImplementation(async () => new Response('private details', { status: 403 }));
  await assert.rejects(events.deploySucceeded({ deploy }), {
    message: 'Portfolio report dispatch failed (HTTP 403)',
  });
});

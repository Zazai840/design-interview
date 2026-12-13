// node --test tests/host.test.mjs
// Intent: without Lavish, a round is served on this computer, opens in the browser, and the
// person's answers come back to the agent as they wrote them.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { chmodSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { request } from 'node:http';
import { networkInterfaces, tmpdir } from 'node:os';
import { delimiter, join, resolve } from 'node:path';

const host = resolve(import.meta.dirname, '../skills/design-interview/host.mjs');
const round = resolve(import.meta.dirname, '../skills/design-interview/layouts/deck.html');

// Stands in for the system's browser opener, so no real browser opens.
const bin = mkdtempSync(join(tmpdir(), 'host-test-'));
for (const name of ['open', 'xdg-open']) {
  writeFileSync(join(bin, name), '#!/bin/sh\nprintf %s "$1" > "$OPENED"\n');
  chmodSync(join(bin, name), 0o755);
}
process.on('exit', () => rmSync(bin, { recursive: true, force: true }));

async function start() {
  const opened = join(bin, 'url-' + Math.random());
  const child = spawn(process.execPath, [host, round], { env: { ...process.env, PATH: bin + delimiter + process.env.PATH, OPENED: opened } });
  let out = '', err = '';
  child.stdout.on('data', (d) => { out += d; });
  const url = await new Promise((done, fail) => {
    child.stderr.on('data', (d) => { err += d; const m = err.match(/open (http:\S+)\n/); if (m) done(m[1]); });
    child.on('exit', () => fail(new Error(err)));
  });
  // A host that fails to stop fails the test instead of hanging it.
  const hung = setTimeout(() => child.kill(), 10000);
  hung.unref();
  const exit = new Promise((done) => child.on('close', done));
  return { child, url, opened, exit, out: () => out };
}

function send(url, method, path, body) {
  return new Promise((done, fail) => {
    const req = request(new URL(url), { method, path, agent: false }, (res) => {
      let text = '';
      res.on('data', (d) => { text += d; });
      res.on('end', () => done({ status: res.statusCode, text }));
    });
    req.on('error', fail);
    req.end(body);
  });
}

test('the host listens on 127.0.0.1, opens the browser there and serves the round', { skip: process.platform === 'win32' }, async () => {
  const h = await start();
  try {
    assert.match(h.url, /^http:\/\/127\.0\.0\.1:\d+\/[0-9a-f]{32}\/$/);
    for (let i = 0; i < 100 && !existsSync(h.opened); i++) await new Promise((r) => setTimeout(r, 20));
    assert.equal(readFileSync(h.opened, 'utf8'), h.url);
    const page = await send(h.url, 'GET', new URL(h.url).pathname);
    assert.equal(page.status, 200);
    assert.ok(page.text.includes('id="round"'));
    // Nothing answers on this computer's network addresses.
    const { port } = new URL(h.url);
    for (const i of Object.values(networkInterfaces()).flat().filter((i) => i.family === 'IPv4' && !i.internal)) {
      await assert.rejects(send(`http://${i.address}:${port}/`, 'GET', '/'), i.address);
    }
  } finally { h.child.kill(); }
});

test('only the secret link reads the round or answers it', { skip: process.platform === 'win32' }, async () => {
  const h = await start();
  try {
    const base = new URL(h.url).pathname;
    const wrong = '/' + '0'.repeat(32) + '/';
    const paths = ['/', base, base.slice(0, -1), base + 'answers', base + 'x', base + 'answers?x', '/answers', wrong, wrong + 'answers'];
    for (const method of ['GET', 'HEAD', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH']) {
      for (const path of paths) {
        if (path === base && method === 'GET') continue;
        if (path === base + 'answers' && method === 'POST') continue;
        const res = await send(h.url, method, path, method === 'POST' ? '{"text":"intruder"}' : undefined);
        assert.equal(res.status, 404, method + ' ' + path);
      }
    }
    assert.equal((await send(h.url, 'POST', base + 'answers', 'not json')).status, 400);
    assert.equal(h.out(), '');
    assert.equal(h.child.exitCode, null);
  } finally { h.child.kill(); }
});

// Seeded generator: the same cases every run.
function rng(seed) {
  return (n) => { seed = (seed * 48271) % 2147483647; return seed % n; };
}
const PIECES = ['Round 7 · Feel', 'picked: Count, then recent', 'said: "', '"', '\\', '\n', '\r\n', '\t', ',', ': ', '  ', 'prompts[1]{', 'status: feedback', ',body,round-answers,',
  '</script>', 'é', '日本語', '🎯', '\u0000', '\u0007', ' ', '[home screen: \'2,418\' (.hero) - bigger]', 'x'.repeat(5000)];

test('the printed prompt decodes back to exactly what the page sent', { skip: process.platform === 'win32' }, async () => {
  const pick = rng(Number(process.env.SEED) || 20261213);
  const words = () => Array.from({ length: pick(12) }, () => PIECES[pick(PIECES.length)]).join('');
  for (let n = 0; n < (Number(process.env.CASES) || 60); n++) {
    const text = words();
    const data = { round: 1 + pick(13), answers: Array.from({ length: pick(4) }, (_, i) => ({ id: 'q' + i, picked: words(), said: words() })) };
    const h = await start();
    const res = await send(h.url, 'POST', new URL(h.url).pathname + 'answers', JSON.stringify({ text, data }));
    assert.equal(res.status, 204);
    assert.equal(await h.exit, 0);
    const lines = h.out().split('\n');
    assert.deepEqual(lines.slice(0, 4), ['session:', '  file: ' + round, '  status: feedback', 'prompts[1]{uid,prompt,selector,tag,text}:']);
    const row = lines[4].match(/^  "",("(?:[^"\\]|\\.)*"),body,round-answers,Round (\d+) answers$/);
    assert.ok(row, 'case ' + n + ': ' + lines[4].slice(0, 200));
    const prompt = JSON.parse(row[1]);
    const marker = text + '\n\nContext data:\n';
    assert.equal(prompt.slice(0, marker.length), marker);
    assert.deepEqual(JSON.parse(prompt.slice(marker.length)), data);
    assert.equal(Number(row[2]), data.round);
  }
});

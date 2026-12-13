// node host.mjs design/rounds/round-N.html
// For computers without lavish-axi: serve one round, open it in the browser, wait for Send,
// print the answers the way `lavish-axi poll` does, and stop.
import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { spawn } from 'node:child_process';
import { randomBytes } from 'node:crypto';

const file = resolve(process.argv[2] || '');
let page;
try { page = readFileSync(file, 'utf8'); } catch {
  console.error('Usage: node host.mjs <round.html>. Could not read: ' + file);
  process.exit(2);
}

function open(url) {
  const [cmd, args] = process.platform === 'darwin' ? ['open', [url]]
    : process.platform === 'win32' ? ['cmd', ['/c', 'start', '""', url]]
    : ['xdg-open', [url]];
  // A missing opener is not fatal: the link is printed for the person to open.
  spawn(cmd, args, { stdio: 'ignore', detached: true, windowsVerbatimArguments: true }).on('error', () => {}).unref();
}

// The random path keeps other web pages and local users from reading the round or answering it.
const base = '/' + randomBytes(16).toString('hex') + '/';
const hook = `<head><script>window.diHost=function(text,data){return fetch('answers',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({text:text,data:data})}).then(function(r){if(!r.ok)throw new Error(r.status)})}</script>`;

const server = createServer((req, res) => {
  if (req.method === 'GET' && req.url === base) {
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' });
    return res.end(page.replace('<head>', () => hook));
  }
  if (req.method !== 'POST' || req.url !== base + 'answers') return res.writeHead(404).end();
  const chunks = [];
  let size = 0;
  req.on('data', (c) => { size += c.length; if (size > 1e6) req.destroy(); else chunks.push(c); });
  req.on('end', () => {
    let body;
    try { body = JSON.parse(Buffer.concat(chunks).toString('utf8')); } catch {}
    if (typeof body?.text !== 'string') return res.writeHead(400).end();
    const prompt = body.text + '\n\nContext data:\n' + JSON.stringify(body.data, null, 2);
    res.writeHead(204).end(() => {
      process.stdout.write([
        'session:',
        '  file: ' + file,
        '  status: feedback',
        'prompts[1]{uid,prompt,selector,tag,text}:',
        `  "",${JSON.stringify(prompt)},body,round-answers,Round ${Number(body.data?.round)} answers`,
        'next_step: "Log these answers in design/answers.md as files.md sets out."',
        '',
      ].join('\n'));
      server.close();
      server.closeAllConnections?.();
    });
  });
});

server.on('error', (e) => {
  console.error(`Could not start a local host (${e.message}). Opening the file instead: use Copy answers and paste them into the chat.\n${file}`);
  open(pathToFileURL(file).href);
  process.exitCode = 1;
});

server.listen(0, '127.0.0.1', () => {
  const url = `http://127.0.0.1:${server.address().port}${base}`;
  console.error(`Waiting for answers. If no browser opened, open ${url}`);
  open(url);
});

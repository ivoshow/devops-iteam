import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
const files = new Map([
  ['/', ['index.html', 'text/html']], ['/index.html', ['index.html', 'text/html']],
  ['/app.js', ['app.js', 'text/javascript']], ['/status.js', ['status.js', 'text/javascript']],
  ['/style.css', ['style.css', 'text/css']]
]);
createServer(async (req, res) => {
  const path = new URL(req.url, 'http://localhost').pathname;
  const file = files.get(path);
  if (!file) { res.writeHead(404); res.end('Not found'); return; }
  try {
    const bytes = await readFile(new URL(`../src/${file[0]}`, import.meta.url));
    res.writeHead(200, { 'Content-Type': `${file[1]}; charset=utf-8` }); res.end(bytes);
  } catch { res.writeHead(500); res.end('Server error'); }
}).listen(5173, '127.0.0.1', () => console.log('http://localhost:5173'));

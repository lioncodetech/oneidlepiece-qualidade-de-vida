// Local fixture only. No requests to the game and no access to an account.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

const html = await readFile(new URL('./fixture.html', import.meta.url));
const script = await readFile(new URL('../provisoes.js', import.meta.url));
createServer((req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.url === '/jogar') {
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.end(html);
  } else if (req.url === '/provisoes.js') {
    res.setHeader('Content-Type', 'text/javascript; charset=utf-8');
    res.end(script);
  } else {
    res.writeHead(404).end();
  }
}).listen(48271, '127.0.0.1', () => console.log('http://127.0.0.1:48271/jogar'));
process.stdin.resume();
process.stdin.on('data', () => process.exit(0));

import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { createCarolHandler } from '../api/carol.js';
const root = normalize(process.cwd());
const publicRoot = join(root, 'public');
const port = Number(process.env.PORT || 4173);
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webp': 'image/webp',
  '.png': 'image/png'
};

createServer(async (request, response) => {
  if (new URL(request.url || '/', `http://127.0.0.1:${port}`).pathname === '/api/carol') {
    await createCarolHandler({ allowLive: false })(request, response);
    return;
  }
  try {
    const url = new URL(request.url || '/', `http://127.0.0.1:${port}`);
    let pathname = decodeURIComponent(url.pathname);
    if (pathname === '/') pathname = '/index.html';
    const relative = pathname.replace(/^\/+/, '');
    const target = normalize(join(publicRoot, relative));
    if (!target.startsWith(publicRoot + '\\') && target !== publicRoot) {
      response.writeHead(403).end('Forbidden');
      return;
    }
    const info = await stat(target);
    if (!info.isFile()) throw new Error('Not found');
    const body = await readFile(target);
    response.writeHead(200, {
      'Content-Type': types[extname(target).toLowerCase()] || 'application/octet-stream',
      'Cache-Control': 'no-store'
    });
    response.end(body);
  } catch (error) {
    console.error(error.message);
    response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('Not found');
  }
}).listen(port, '127.0.0.1', () => {
  console.log(`A Gitmas Carol local report: http://127.0.0.1:${port}/report.html?fixture=complete`);
});

import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { pathToFileURL } from 'node:url';
import { createCarolHandler } from '../api/carol.js';

const contentTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.ttf': 'font/ttf',
  '.ico': 'image/x-icon',
  '.webmanifest': 'application/manifest+json'
};

export function createLocalServer() {
  const publicRoot = join(normalize(process.cwd()), 'public');
  const handleCarolRequest = createCarolHandler({ allowLive: false });

  return createServer(async (request, response) => {
    if (new URL(request.url || '/', 'http://127.0.0.1').pathname === '/api/carol') {
      await handleCarolRequest(request, response);
      return;
    }
    try {
      const url = new URL(request.url || '/', 'http://127.0.0.1');
      let pathname = decodeURIComponent(url.pathname);
      if (pathname === '/') {
        pathname = '/index.html';
      }
      const relative = pathname.replace(/^\/+/, '');
      const target = normalize(join(publicRoot, relative));
      if (!target.startsWith(publicRoot + sep) && target !== publicRoot) {
        response.writeHead(403).end('Forbidden');
        return;
      }
      const info = await stat(target);
      if (!info.isFile()) {
        throw new Error('Not found');
      }
      const body = await readFile(target);
      response.writeHead(200, {
        'Content-Type': contentTypes[extname(target).toLowerCase()] || 'application/octet-stream',
        'Cache-Control': 'no-store'
      });
      response.end(body);
    } catch (error) {
      console.error(error.message);
      response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      response.end('Not found');
    }
  });
}

export function startLocalServer(port = Number(process.env.PORT || 4173)) {
  return createLocalServer().listen(port, '127.0.0.1', () => {
    console.log(`A Gitmas Carol: http://127.0.0.1:${port}/`);
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  startLocalServer();
}

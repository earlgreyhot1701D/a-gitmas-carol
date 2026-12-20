import { readFileSync as read, writeFileSync as write } from 'node:fs';
const url = new URL(process.argv[2]);
if (url.protocol !== 'https:' || url.href !== url.origin + '/') {
  throw Error('Use the HTTPS production origin without a path or credentials');
}
const base = url.origin;
const index = 'public/index.html';
let html = read(index, 'utf8');
for (const key of ['head', 'about']) {
  const start = '<!-- gitmas:' + key + ' -->',
    end = '<!-- /gitmas:' + key + ' -->';
  if (
    html.split(start).length !== 2 ||
    html.split(end).length !== 2 ||
    html.indexOf(start) > html.indexOf(end)
  ) {
    throw Error('Check ' + key + ' markers');
  }
  const content = read('partials/' + key + '.html', 'utf8').replaceAll('ORIGIN', base);
  html =
    html.slice(0, html.indexOf(start)) +
    start +
    '\n' +
    content +
    '\n' +
    html.slice(html.indexOf(end));
}
write(index, html);
write(
  'public/robots.txt',
  'User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: ' + base + '/sitemap.xml\n'
);
write(
  'public/sitemap.xml',
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>' +
    base +
    '/</loc></url></urlset>\n'
);

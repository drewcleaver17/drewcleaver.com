import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { JSDOM } from 'jsdom';

const origin = 'https://drewcleaver.com';
const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');
// Update only from an owner-supplied master PDF, alongside profile.resumeFile.
const master = 'e341136fe99228351e2a2614890b91334f5169c5bcc25f1a817788d29de69e38';
const resume = '/Drew-Cleaver-Resume.pdf?v=' + master.slice(0, 12);

export function checkResumeLinks(html, file) {
  for (const [, href] of html.matchAll(/<a\b[^>]*\bhref=["']([^"']*Drew-Cleaver-Resume\.pdf[^"']*)["']/gi)) {
    assert.equal(href, resume, 'Unversioned or stale résumé link in ' + file);
  }
}

export function checkProfessionalSite(root, sitemap) {
  const read = path => readFileSync(join(root, path));
  assert.equal(sha256(read('Drew-Cleaver-Resume.pdf')), master, 'The public PDF must match the approved master.');
  assert.equal(read('CNAME').toString().trim(), 'drewcleaver.com');
  assert(read('robots.txt').toString().includes('Sitemap: ' + origin + '/sitemap.xml'));
  const routes = ['/', '/about/', '/services/', '/contact/', '/hello/', '/privacy/'];
  const listed = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
  for (const url of listed) {
    assert(url.startsWith(origin + '/nhi/') ||
      [...routes, '/buildmine/', '/buildmine/publish/'].some(path => url === origin + path),
      'Unexpected discovery through sitemap: ' + url);
  }

  const pages = new Map();
  for (const route of routes) {
    const url = origin + route;
    const { document: doc } = new JSDOM(read(route + 'index.html'), { url }).window;
    pages.set(route, doc);
    assert(listed.includes(url), 'Missing sitemap entry for ' + route);
    assert.equal(doc.querySelector('link[rel="canonical"]')?.href, url);
    assert.equal(doc.querySelector('meta[property="og:url"]')?.content, url);
    assert.doesNotMatch(doc.querySelector('meta[name="robots"]')?.content || '', /noindex/i);
    assert(doc.title.includes('Drew Cleaver') && doc.querySelector('meta[name="description"]')?.content, route);
    const image = doc.querySelector('meta[property="og:image"]')?.content;
    assert(image?.startsWith(origin + '/') && existsSync(join(root, new URL(image).pathname)), 'Missing share image for ' + route);
    const fonts = [...doc.querySelectorAll('link[rel="preload"][as="font"]')];
    assert.deepEqual(fonts.map(font => font.getAttribute('href')), ['/type/hanken-grotesk.woff2'], route);
    assert.equal(read(fonts[0].getAttribute('href')).subarray(0, 4).toString(), 'wOF2');
    assert.equal(doc.querySelectorAll('h1').length, 1, route);
    assert.equal(doc.querySelectorAll('main').length, 1, route);
    const ids = [...doc.querySelectorAll('[id]')].map(node => node.id);
    assert.equal(ids.length, new Set(ids).size, 'Duplicate ID on ' + route);
    assert.doesNotMatch(doc.documentElement.textContent, /pay.what.you.want|founder.advisory|\$40,000|\$75M\+ in long.term/i, route);
    assert(doc.querySelector('a[href="' + resume + '"]'), 'Missing résumé on ' + route);
    for (const a of doc.querySelectorAll('a[href]')) {
      const target = new URL(a.href);
      if (target.origin !== origin) continue;
      assert.doesNotMatch(target.pathname, /^\/(?:moon|fkl|youtube|lab|cleaver2028|preview|p)(?:\/|$)/, route);
      const path = decodeURIComponent(target.pathname);
      assert(existsSync(join(root, path.endsWith('/') ? path + 'index.html' : path)), 'Broken link on ' + route + ' to ' + path);
    }
  }
  for (const [route, doc] of pages) {
    for (const a of doc.querySelectorAll('a[href*="#"]')) {
      const target = new URL(a.href);
      if (target.origin === origin && pages.has(target.pathname) && target.hash) {
        assert(pages.get(target.pathname).getElementById(decodeURIComponent(target.hash.slice(1))), 'Broken fragment from ' + route + ' to ' + a.href);
      }
    }
  }
  const home = pages.get('/');
  for (const href of ['/about/', '/services/', '/contact/', '/hello/', '/buildmine/', resume]) {
    assert(home.querySelector('a[href="' + href + '"]'), 'Missing homepage link to ' + href);
  }
  assert(home.querySelector('footer a[href="' + resume + '"]'), 'Missing shared footer résumé.');
  const evidence = new JSDOM(read('/portfolio/higher-hangers/index.html')).window.document;
  assert(evidence.querySelector('main a[href="' + resume + '"]'), 'Missing portfolio résumé evidence.');

  for (const route of ['/tesloco/', '/specteslacup/']) {
    assert([...pages.values()].some(doc => doc.querySelector('main a[href="' + route + '"]')), 'Archive lost its entry point: ' + route);
    assert.match(read(route + 'index.html').toString(), /name="robots" content="noindex, nofollow"/);
  }
  const archive = JSON.parse(readFileSync(new URL('../src/data/website-archives.json', import.meta.url), 'utf8'));
  for (const entry of archive) assert.equal(sha256(read(entry.path)), entry.preserved_sha256, entry.path);
  for (const doc of pages.values()) doc.defaultView.close();
  evidence.defaultView.close();
}

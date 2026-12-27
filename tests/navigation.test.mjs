import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import test from 'node:test';

for (const cn of [false, true]) {
  const dir = cn ? 'dist-cn' : 'dist';
  const base = cn ? '/me/' : '/';
  const site = cn ? 'https://itskai.cn' : 'https://kailiu.me';
  test(dir + ' navigation, metadata and assets', () => {
    for (const icon of ['favicon.svg', 'favicon.ico']) assert.ok(statSync(dir + '/' + icon).size);
    for (const path of ['', 'about/']) {
      const html = readFileSync(dir + '/' + path + 'index.html', 'utf8');
      const links = [...html.matchAll(/<a\b[^>]*?\bhref="([^"]+)"/g)].map(m => m[1]);
      const expected = path
        ? [base, ...(cn ? ['/dev/', '/ours/', '/'] : ['https://kailiu.dev', 'https://ours.page'])]
        : [base + 'about/'];
      for (const href of [...expected, 'mailto:hello@kailiu.me']) {
        assert.ok(links.includes(href), path + ' missing ' + href);
      }
      assert.ok(html.includes('rel="canonical" href="' + site + base + path + '"'));
      assert.ok(html.includes('rel="icon" href="' + base + 'favicon.svg"'));
      assert.equal((html.match(/<h1\b/g) || []).length, 1);
      assert.ok(html.includes('prefers-color-scheme: light'));
      assert.ok(html.includes('prefers-color-scheme: dark'));
      console.log(dir + '/' + path, 'HTML (bytes):', Buffer.byteLength(html));
    }
  });
}

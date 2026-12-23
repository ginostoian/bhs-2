import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const read = (path) => fs.readFile(new URL(`../../${path}`, import.meta.url), 'utf8');
// These modules are ES syntax in a CommonJS package, so load them from source.
const load = async (path) => import(`data:text/javascript;base64,${Buffer.from(await read(path)).toString('base64')}`);

test('Lead keeps every attribution field in one definition', async () => {
  const source = await read('models/Lead.js');
  assert.equal(source.match(/^\s{4}attribution:/gm)?.length, 1, 'a second attribution key silently replaces the first');
  const block = source.slice(source.indexOf('    attribution: {'), source.indexOf('    },', source.indexOf('    attribution: {')));
  const paths = [...block.matchAll(/^\s{6}(\w+):/gm)].map((m) => m[1]);
  for (const field of ['source', 'medium', 'campaign', 'landingPath', 'firstLandingPath', 'utmSource', 'utmCampaign', 'referrer', 'acquisitionCost'])
    assert.ok(paths.includes(field), `${field} is missing from the Lead schema`);
});

test('one sitemap, without embeds or merged guides', async () => {
  const config = require('../../next-sitemap.config.js');
  assert.equal(config.generateIndexSitemap, false);
  assert.ok(config.exclude.includes('/embed/*'));
  await assert.rejects(read('public/sitemap-0.xml'));
  const xml = await read('public/sitemap.xml');
  assert.match(xml, /<urlset/);
  assert.doesNotMatch(xml, /sitemap-0|\/embed\/|planning-permission-loft-conversion|loft-conversion-vs-house/);
  assert.match(await read('public/robots.txt'), /Sitemap: https:\/\/bhstudio\.co\.uk\/sitemap\.xml/);
});

test('area pages are written separately and make no unsupported promise', async () => {
  const { areaDetails } = await load('libs/areaDetails.js');
  const locations = require('../../libs/london-locations.json');
  assert.equal(Object.keys(areaDetails).length, locations.length);
  const text = (a) => [a.title, a.description, a.h1, a.lead, ...a.sections.flatMap((s) => [s.heading, ...s.body, ...(s.points ?? []).flat()]), ...a.faqs.flat()].join(' ').toLowerCase();
  const phrases = (t) => { const w = t.match(/[a-z0-9£']+/g); return new Set(w.slice(4).map((_, i) => w.slice(i, i + 5).join(' '))); };
  const entries = Object.entries(areaDetails);
  for (const [slug, area] of entries) {
    assert.doesNotMatch(text(area), /fixed price|insurance-backed|trustmark|checkatrade|luxury|!/, slug);
    const mine = phrases(text(area));
    for (const [other, b] of entries) {
      if (other === slug) continue;
      const theirs = phrases(text(b));
      const shared = [...mine].filter((p) => theirs.has(p)).length / mine.size;
      assert.ok(shared < 0.1, `${slug} shares ${Math.round(shared * 100)}% of its phrases with ${other}`);
    }
  }
  for (const slug of ['chelsea', 'kensington', 'notting-hill', 'dalston']) {
    assert.equal(areaDetails[slug].showJobs, false);
    assert.ok(areaDetails[slug].reviews.length >= 3);
  }
});

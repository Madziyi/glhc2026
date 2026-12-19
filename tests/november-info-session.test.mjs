import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');
const html = read('../src/pages/index.astro');

test('past November event and its calendar are not promoted on the page', () => {
  for (const term of ['NovemberInfoSession','november-event','Nov 26','Add to Calendar','Open in Google Maps']) assert.ok(!html.includes(term));
  assert.ok(html.includes('Round 2 is underway.'));
});

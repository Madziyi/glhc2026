import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');
const html = read('../src/pages/index.astro');

test('old event registration buttons and fallback are not on the public page', () => {
  assert.ok(!html.includes('Attend the Info Session'));
  assert.ok(!html.includes('info-session-options'));
  assert.ok(!html.includes('november-info-session'));
  assert.ok(html.includes('href="#challenge">What’s the challenge?'));
});

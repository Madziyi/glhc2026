import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');
const html = read('../src/pages/index.astro');
const bootstrap = read('../src/scripts/glhc003/bootstrap.js');
test('closed submissions are shown before JS and cannot reopen via countdown', () => {
  assert.ok(html.includes('Round 1 submissions are closed. Round 2 is underway.'));
  assert.ok(!html.includes('data-opens-at'));
  assert.ok(!html.includes('Idea Submissions OPEN'));
  assert.ok(!bootstrap.includes('initSubmissionCountdown'));
  assert.ok(!bootstrap.includes('window.GLHC_CONFIG'));
});

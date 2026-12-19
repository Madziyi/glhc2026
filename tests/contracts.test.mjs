import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');
const html = read('../src/pages/index.astro');

test('chapter content and lake experience remain intact', () => {
  const ids = ['invitation','surface','crossing','science','challenge','how-it-works','registration'];
  let prior = -1;
  for (const id of ids) {
    const at=html.indexOf('id="' + id + '"');
    assert.ok(at>prior,id+' must preserve reading order');
    prior=at;
  }
  assert.ok(html.includes('class="challenge-round round-two"'));
  assert.ok(html.includes('Receive a project budget.'));
  assert.ok(html.includes('CASH Prizes'));
  assert.ok(html.includes('No prototype required.'));
  assert.ok(html.includes('id="buoy-canvas"'));
});

test('Round 2 is current and the challenge explanation is the primary action', () => {
  assert.ok(html.includes('Round 1 submissions are closed. Round 2 is underway.'));
  assert.equal(html.split('href="#challenge">What’s the challenge?').length-1,3);
  assert.ok(html.includes('Submissions Closed · December 3, 2026'));
});

test('no expired submission or info-session controls are rendered', () => {
  for (const term of ['data-submission-trigger','data-info-session-trigger','data-event-trigger',
    'submission-dialog','submission-options','info-session-dialog','info-session-options',
    'november-event-dialog','NovemberInfoSession','Submit an idea today',
    'Download the proposal template','luma.com','Nov 26','November 26','mailto:',
    'data-register','submission-opening']) assert.ok(!html.includes(term),'old CTA found: '+term);
});

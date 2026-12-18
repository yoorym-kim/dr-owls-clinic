const test = require('node:test');
const assert = require('node:assert');
const { handle } = require('../scripts/clinic');

const start = { hook_event_name: 'SessionStart' };

test('인사는 하루에 한 번', () => {
  const state = {};
  assert.ok(handle(start, new Date(2026, 11, 18, 9), state));
  assert.strictEqual(handle(start, new Date(2026, 11, 18, 15), state), null);
  assert.ok(handle(start, new Date(2026, 11, 19, 9), state));
});

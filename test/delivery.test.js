const test = require('node:test');
const assert = require('node:assert');
const { deliver } = require('../src/route');
test('delivers within the SLA', async () => {
  const start = Date.now();
  await deliver('email');
  assert.ok(Date.now() - start < 50, `delivery took ${Date.now() - start}ms`);
});

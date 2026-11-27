const test = require('node:test');
const assert = require('node:assert');
const { route } = require('../src/route');
test('routes high-priority alerts to pager', () => { assert.strictEqual(route({ priority: 'high', channel: 'sms' }), 'pager'); });
test('routes sms alerts to sms', () => { assert.strictEqual(route({ priority: 'low', channel: 'sms' }), 'sms'); });
test('defaults to email', () => { assert.strictEqual(route({ priority: 'low' }), 'email'); });

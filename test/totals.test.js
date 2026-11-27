const test = require('node:test');
const assert = require('node:assert');
const { lineTotal, invoiceTotal } = require('../src/totals');
test('line total multiplies price by quantity', () => { assert.strictEqual(lineTotal({ unitPrice: 2.5, qty: 4 }), 10); });
test('line total rounds half cents up', () => { assert.strictEqual(lineTotal({ unitPrice: 0.335, qty: 3 }), 1.01); });
test('invoice total applies tax', () => { assert.strictEqual(invoiceTotal([{ unitPrice: 19.99, qty: 1 }], 0.21), 24.19); });

function roundCents(x) { return Math.round((x + Number.EPSILON) * 100) / 100; }
function lineTotal(line) { return roundCents(line.unitPrice * line.qty); }
function invoiceTotal(lines, taxRate) {
  const net = lines.reduce((s, l) => s + lineTotal(l), 0);
  return roundCents(net * (1 + taxRate));
}
module.exports = { roundCents, lineTotal, invoiceTotal };

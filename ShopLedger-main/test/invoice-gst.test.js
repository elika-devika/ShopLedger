var assert = require('node:assert/strict');
var test = require('node:test');

var db = require('../data/db.json');
var invoice = require('../lib/invoice');
var pricing = require('../lib/pricing');
var reports = require('../lib/reports');

test('invoice and ledger use the same mixed-HSN percentage-coupon figures', function () {
  var order = {
    coupon: 'SAVE10',
    items: [
      { id: 1, sku: 'GRN-001', name: 'Rice', hsn: '1006', price: 640, qty: 1 },
      { id: 12, sku: 'BEV-003', name: 'Sherbet', hsn: '2106', price: 180, qty: 2 }
    ]
  };

  var ledger = pricing.computeTotals(order.items, order.coupon);
  var accountant = invoice.computeInvoiceFigures(order);

  assert.equal(accountant.subtotal, ledger.subtotal);
  assert.equal(accountant.discount, ledger.discount);
  assert.equal(accountant.tax, ledger.tax);
  assert.equal(accountant.total, ledger.total);
  assert.deepEqual(
    accountant.rows.map(function (row) { return row.gstPercent; }),
    ledger.lines.map(function (line) { return line.gstPercent; })
  );
});

test('invoice applies HSN slabs and flat coupons consistently', function () {
  var order = {
    coupon: 'FLAT50',
    items: [
      { sku: 'DRY-002', name: 'Butter', hsn: '0405', price: 260, qty: 1 },
      { sku: 'BEV-001', name: 'Tea', hsn: '0902', price: 140, qty: 1 }
    ]
  };

  var ledger = pricing.computeTotals(order.items, order.coupon);
  var accountant = invoice.computeInvoiceFigures(order);

  assert.equal(accountant.discount, 50);
  assert.equal(accountant.tax, ledger.tax);
  assert.equal(accountant.total, ledger.total);
  assert.deepEqual(
    accountant.rows.map(function (row) { return row.gstPercent; }),
    [12, 18]
  );
});

test('invoice falls back to the configured default GST rate for unknown HSN', function () {
  var order = {
    coupon: '',
    items: [
      { sku: 'OTHER', name: 'Unknown item', hsn: '9999', price: 100, qty: 1 }
    ]
  };

  var accountant = invoice.computeInvoiceFigures(order);
  assert.equal(accountant.rows[0].gstPercent, 18);
  assert.equal(accountant.tax, 18);
  assert.equal(accountant.total, 118);
});

test('all eight existing active orders reconcile with the invoice', function () {
  var reconciliation = reports.getGstReconciliation(db);

  assert.equal(reconciliation.totalChecked, 8);
  assert.equal(reconciliation.mismatchCount, 0);
  assert.equal(reconciliation.totalDelta, 0);

  reconciliation.rows.forEach(function (row) {
    assert.equal(row.matched, true, 'Order #' + row.orderId + ' did not reconcile');
  });
});

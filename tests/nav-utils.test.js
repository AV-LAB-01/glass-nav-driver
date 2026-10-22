// Glass NAV DRIVER — pure-logic tests (node --test).
// Run from the app dir: node --test tests/nav-utils.test.js
const assert = require('assert');
const test = require('node:test');
const NU = require('../nav-utils.js');

test('module exports expected surface', () => {
  assert.ok(NU);
  assert.strictEqual(typeof NU.formatEta, 'function');
  assert.strictEqual(typeof NU.formatSpeed, 'function');
  assert.strictEqual(typeof NU.routeProgressPct, 'function');
  assert.strictEqual(typeof NU.haversine, 'function');
  assert.strictEqual(NU.EARTH_R, 6371000);
});

test('formatEta mirrors V3 inline thresholds', () => {
  assert.strictEqual(NU.formatEta(0), '<1 min');
  assert.strictEqual(NU.formatEta(30), '<1 min');
  assert.strictEqual(NU.formatEta(59), '<1 min');
  assert.strictEqual(NU.formatEta(60), '1 min');
  assert.strictEqual(NU.formatEta(90), '2 min');      // round(1.5)=2
  assert.strictEqual(NU.formatEta(125), '2 min');     // round(2.08)=2
  assert.strictEqual(NU.formatEta(3600), '1h 0m');    // round(60)=60 -> not <60 -> 1h 0m
  assert.strictEqual(NU.formatEta(3700), '1h 2m');    // round(61.67)=62 -> 1h 2m
  assert.strictEqual(NU.formatEta(3599), '1h 0m');    // round(59.98)=60 -> 1h 0m
  assert.strictEqual(NU.formatEta(7382), '2h 3m');    // round(123.03)=123 -> 2h 3m
});

test('formatSpeed mirrors metric/imperial', () => {
  assert.strictEqual(NU.formatSpeed(10, 'metric'), 36);      // 10*3.6=36
  assert.strictEqual(NU.formatSpeed(10, 'imperial'), 22);   // round(22.37)=22
  assert.strictEqual(NU.formatSpeed(0, 'metric'), 0);
  assert.strictEqual(NU.formatSpeed(14, 'metric'), 50);      // round(50.4)=50
  assert.strictEqual(NU.formatSpeed(27.777, 'metric'), 100); // round(99.997)=100
});

test('routeProgressPct clamps 0..100 without rounding', () => {
  assert.strictEqual(NU.routeProgressPct(50, 100), 50);
  assert.strictEqual(NU.routeProgressPct(0, 100), 0);
  assert.strictEqual(NU.routeProgressPct(200, 100), 100);    // clamp high
  assert.strictEqual(NU.routeProgressPct(-10, 100), 0);     // clamp low
  assert.strictEqual(NU.routeProgressPct(75, 200), 37.5);   // no rounding (matches inline)
  assert.ok(Math.abs(NU.routeProgressPct(1, 3) - 100/3) < 1e-9);
});

test('haversine matches V3 inline', () => {
  assert.strictEqual(NU.haversine(0, 0, 0, 0), 0);           // same point
  var london = [51.5074, -0.1278];
  var paris = [48.8566, 2.3522];
  var d = NU.haversine(london[0], london[1], paris[0], paris[1]);
  assert.ok(d > 340000 && d < 347000, 'London->Paris ~' + Math.round(d / 1000) + 'km');
  assert.strictEqual(Math.round(NU.haversine(0, 0, 0, 90) / 1000), 10008); // quarter circumference
});

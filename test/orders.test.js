import { test } from 'node:test';
import assert from 'node:assert/strict';
import { totalForCustomer, latestOrder } from '../src/orders.js';

const ORDERS = [
  { id: 'a1', customerId: 7, amount: 20, placedAt: 100 },
  { id: 'b2', customerId: 7, amount: 5, placedAt: 300 },
  { id: 'c3', customerId: 9, amount: 50, placedAt: 200 },
];

test('totals only the given customer', () => {
  assert.equal(totalForCustomer(ORDERS, 7), 25);
});

test('skips orders missing an amount', () => {
  const orders = [
    { id: 'a1', customerId: 'c1', amount: 10 },
    { id: 'a2', customerId: 'c1' },
  ];
  assert.equal(totalForCustomer(orders, 'c1'), 10);
});

test('finds the most recent order', () => {
  assert.equal(latestOrder(ORDERS), 'b2');
});

test('returns null when there are no orders', () => {
  assert.equal(latestOrder([]), null);
});

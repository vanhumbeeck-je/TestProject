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

test('rounds decimal amounts to the nearest cent', () => {
  const orders = [
    { id: 'a1', customerId: 7, amount: 0.1, placedAt: 100 },
    { id: 'b2', customerId: 7, amount: 0.2, placedAt: 200 },
  ];
  assert.equal(totalForCustomer(orders, 7), 0.3);
});

test('finds the most recent order', () => {
  assert.equal(latestOrder(ORDERS), 'b2');
});

test('returns null when there are no orders', () => {
  assert.equal(latestOrder([]), null);
});

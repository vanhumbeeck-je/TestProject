/** Helpers for working with a customer's orders. */

export function totalForCustomer(orders, customerId) {
  const total = orders
    .filter((order) => order.customerId === customerId)
    .reduce((sum, order) => sum + order.amount, 0);
  return Math.round(total * 100) / 100;
}

export function latestOrder(orders) {
  if (orders.length === 0) {
    return null;
  }
  const sorted = [...orders].sort((a, b) => b.placedAt - a.placedAt);
  return sorted[0].id;
}

/** Helpers for working with a customer's orders. */

export function totalForCustomer(orders, customerId) {
  return orders
    .filter((order) => order.customerId === customerId)
    .reduce((sum, order) => sum + order.amount, 0);
}

export function latestOrder(orders) {
  if (orders.length === 0) {
    return null;
  }
  const sorted = [...orders].sort((a, b) => b.placedAt - a.placedAt);
  return sorted[0].id;
}

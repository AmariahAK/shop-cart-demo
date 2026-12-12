// Cart totals for the shop checkout.

export function subtotal(items) {
  return items.reduce((sum, item) => sum + item.price * item.qty, 0);
}

// A discount code takes a percentage off the subtotal.
export function applyDiscount(total, percent) {
  return total - total * percent / 100;
}

export function cartTotal(items, discountPercent = 0) {
  const total = applyDiscount(subtotal(items), discountPercent);
  return Math.round(total * 100) / 100;
}

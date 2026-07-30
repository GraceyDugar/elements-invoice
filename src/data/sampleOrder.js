// Sample order data. In a real app this would come from your database
// (e.g. right after an order is placed, or when a customer views their
// order status page, or when they download a copy of their invoice).

export const sampleOrder = {
  orderNumber: "ORD-20482",
  orderDate: "July 30, 2026",
  customer: {
    name: "Priya Nandakumar",
    email: "priya@example.com",
    address: "142 MG Road, Bengaluru, KA 560001, India",
  },
  company: {
    name: "Northwind Supply Co.",
    email: "billing@northwindsupply.com",
    address: "500 Market Street, San Francisco, CA 94105",
  },
  items: [
    { name: "Wireless Mechanical Keyboard", qty: 1, price: 89.0 },
    { name: "USB-C Hub (7-in-1)", qty: 2, price: 34.5 },
    { name: "Laptop Stand — Aluminum", qty: 1, price: 45.0 },
  ],
  shipping: 12.0,
  taxRate: 0.08,
  currency: "$",
  status: "Confirmed",
};

export function computeTotals(order) {
  const subtotal = order.items.reduce((sum, i) => sum + i.qty * i.price, 0);
  const tax = subtotal * order.taxRate;
  const total = subtotal + tax + order.shipping;
  return { subtotal, tax, total };
}

export function formatMoney(amount, currency) {
  return `${currency}${amount.toFixed(2)}`;
}

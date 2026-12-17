export function formatCurrency(cents) {
  return "$" + (cents / 100).toFixed(2);
}

export function toCents(dollarString) {
  const amount = Number(dollarString);

  if (!Number.isFinite(amount) || amount <= 0) {
    throw new Error("Please enter a positive amount.");
  }

  return Math.round(amount * 100);
}
export function formatCOP(value) {
  return '$' + Math.round(value).toLocaleString('es-CO');
}

export function calculateWeightPrice(pricePerLb, unit, qty) {
  if (unit === 'lb') return pricePerLb * qty;
  if (unit === 'kg') return pricePerLb * 2 * qty;
  return (pricePerLb / 500) * qty;
}
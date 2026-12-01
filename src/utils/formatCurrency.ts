/**
 * Formats an integer or decimal numeric amount into Indian Rupees (INR).
 */
export function formatInr(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Calculates percentage discount between original and current price.
 */
export function calculateDiscountPercent(originalPrice?: number, currentPrice?: number): number | null {
  if (!originalPrice || !currentPrice || originalPrice <= currentPrice) {
    return null;
  }
  return Math.round(((originalPrice - currentPrice) / originalPrice) * 100);
}


export type Currency = 'USD' | 'INR' | 'AED';

export const currencyRates: Record<Currency, number> = {
  USD: 1,
  INR: 83,
  AED: 3.67,
};

export const servicePrices: Record<string, Record<Currency, number>> = {
  'social-management': { USD: 300, INR: 25000, AED: 1100 },
  'short-form-reels': { USD: 200, INR: 18000, AED: 735 },
  'growth-distribution': { USD: 150, INR: 12000, AED: 550 },
  'real-estate-package': { USD: 400, INR: 35000, AED: 1470 },
  'website-development': { USD: 181, INR: 15000, AED: 663 },
};

export const formatPrice = (amount: number, currency: Currency) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
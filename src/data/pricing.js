/**
 * Single source of truth for package prices, deliverables and the
 * country -> currency mapping. Edit prices here only.
 *
 * Shared by the React app, scripts/prerender.js (one HTML variant per
 * currency) and middleware.js (picks the variant by visitor country).
 *
 * PKR prices are confirmed local tiers, NOT a conversion from USD.
 * GBP and EUR are converted from USD (1 USD = £0.7821 / €0.9354 on
 * 22 Dec 2026) and rounded to the nearest 5.
 */
export const CURRENCIES = {
  USD: {
    symbol: '$',
    monthly: { starter: 490, growth: 990, authority: 1990 },
    first: { starter: 294, growth: 594, authority: 1194 },
    note: 'Prices in USD. First month 40% off.'
  },
  GBP: {
    symbol: '£',
    monthly: { starter: 385, growth: 775, authority: 1555 },
    first: { starter: 230, growth: 465, authority: 935 },
    note: 'Prices in GBP. First month 40% off.'
  },
  EUR: {
    symbol: '€',
    monthly: { starter: 460, growth: 925, authority: 1860 },
    first: { starter: 275, growth: 555, authority: 1115 },
    note: 'Prices in EUR. First month 40% off.'
  },
  PKR: {
    symbol: 'Rs ',
    monthly: { starter: 15000, growth: 30000, authority: 50000 },
    first: { starter: 9000, growth: 18000, authority: 30000 },
    note: 'Pakistan pricing in PKR. First month 40% off.'
  }
};

/** Same deliverables in every currency. */
export const PLANS = [
  {
    id: 'starter',
    name: 'Starter',
    features: [
      '8 reels edited',
      '8 creatives: posts, stories, carousels',
      'Website updates',
      'Monthly content plan'
    ]
  },
  {
    id: 'growth',
    name: 'Growth',
    featured: true,
    features: [
      '16 reels edited',
      '16 creatives: posts, stories, carousels',
      'Website managed for you',
      'Monthly content plan',
      'Priority support'
    ]
  },
  {
    id: 'authority',
    name: 'Authority',
    features: [
      '30 reels edited',
      '30 creatives: posts, stories, carousels',
      'Full website management',
      'Content strategy, planned monthly',
      'Priority support, fast replies'
    ]
  }
];

const EU_COUNTRIES = new Set(
  'AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE'.split(' ')
);

export function currencyForCountry(country) {
  const code = (country || '').toUpperCase();
  if (!code) return null;
  if (code === 'PK') return 'PKR';
  if (code === 'GB') return 'GBP';
  return EU_COUNTRIES.has(code) ? 'EUR' : 'USD';
}

/** Test overrides: ?country=PK or ?currency=PKR. */
export function currencyFromQuery(searchParams) {
  const currency = (searchParams.get('currency') || '').toUpperCase();
  if (Object.hasOwn(CURRENCIES, currency)) return currency;
  return currencyForCountry(searchParams.get('country'));
}

export function formatPrice(currency, planId, period = 'monthly') {
  const { symbol, [period]: prices } = CURRENCIES[currency];
  return `${symbol}${prices[planId].toLocaleString('en-US')}`;
}

/** Fill price tokens in copy: {{growth}} = monthly, {{growth.first}} = first month. */
export function localizePrices(text, currency) {
  return text.replace(/\{\{(starter|growth|authority)(\.first)?\}\}/g, (_, planId, first) =>
    formatPrice(currency, planId, first ? 'first' : 'monthly')
  );
}

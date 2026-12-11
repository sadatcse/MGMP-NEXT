// Single source of truth for membership pricing.
// Used by the signup form, JSON-LD Offer markup, llms.txt, Markdown pages and agent tools.

export const PRICE_CURRENCY = 'BDT';

export const membershipPlans = [
  { id: 'adm_reg', name: 'Admission Fee + Regular Monthly Fee', price: 6000, note: 'Admission Fee (BDT 3,500) + Regular Monthly Fee (BDT 2,500)', tag: 'STANDARD' },
  { id: 'day', name: 'Daily (No Admission)', price: 600, note: 'Single Day Pass' },
  { id: 'week', name: 'Weekly (No Admission)', price: 2000, note: 'Save BDT 500', tag: 'PROMO' },
  { id: 'month', name: 'Monthly (No Admission)', price: 5000, note: 'Save BDT 1,000', tag: 'POPULAR' },
  { id: '3month', name: '3 Months (No Admission)', price: 9000, note: 'Quarterly Package' },
  { id: '6month', name: '6 Months (No Admission)', price: 16000, note: 'Half-Yearly Package' },
  { id: '1year', name: '1 Year (No Admission)', price: 28000, note: 'Annual Best Value', tag: 'BEST VALUE' },
];

export const formatBdt = (amount) => `${PRICE_CURRENCY} ${amount.toLocaleString('en-US')}`;

export const RATES: Record<string, [number, string]> = {
  SGD: [1, "SGD"],
  MYR: [3.45, "MYR"],
  USD: [0.74, "USD"],
  CNY: [5.35, "CNY"],
  JPY: [116, "JPY"],
};

export type CurrencyCode = keyof typeof RATES;
export const CURRENCIES = Object.keys(RATES) as CurrencyCode[];

/** "SGD 1,234" — always mono, always tabular. */
export function money(sgd: number, currency: CurrencyCode): string {
  const [rate, code] = RATES[currency] ?? RATES.SGD;
  return `${code} ${Math.round(sgd * rate).toLocaleString("en-SG")}`;
}

/** Card price line: "From SGD 68" / "Free". */
export function fromLabel(sgd: number, currency: CurrencyCode): string {
  if (!sgd) return "Free";
  return `From ${money(sgd, currency)}`;
}

/** Stripe Singapore: 3.4% + S$0.50 per transaction. */
export const feesFor = (subtotal: number) => (subtotal ? subtotal * 0.034 + 0.5 : 0);

export const sgd = (n: number) => `S$${Math.round(n).toLocaleString("en-SG")}`;

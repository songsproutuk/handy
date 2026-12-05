import { applyPercent, poundsToPence } from "./format.ts";

export function addVat(netPounds: number, rate: number) {
  const net = poundsToPence(netPounds);
  const vat = applyPercent(net, rate);
  return { net: net / 100, vat: vat / 100, gross: (net + vat) / 100 };
}

export function removeVat(grossPounds: number, rate: number) {
  const gross = poundsToPence(grossPounds);
  const net = Math.round((gross * 100) / (100 + rate));
  return { net: net / 100, vat: (gross - net) / 100, gross: gross / 100 };
}

export function percentOf(percent: number, amount: number): number {
  return (amount * percent) / 100;
}

export function whatPercent(part: number, whole: number): number | null {
  if (whole === 0) return null;
  return (part / whole) * 100;
}

export function percentChange(from: number, to: number): number | null {
  if (from === 0) return null;
  return ((to - from) / Math.abs(from)) * 100;
}

export function discountPrice(was: number, percent: number) {
  const saving = (was * percent) / 100;
  return { now: was - saving, saving };
}

export function splitBill(total: number, people: number, tipPercent: number, roundTo10p: boolean) {
  const withTip = Math.round(total * (1 + tipPercent / 100) * 100);
  const safePeople = Math.max(1, Math.round(people));
  const base = Math.floor(withTip / safePeople);
  const leftover = withTip - base * safePeople;
  if (!roundTo10p) {
    return { each: base / 100, leftover: leftover / 100, extra: 0, people: safePeople };
  }
  const each = Math.ceil(withTip / safePeople / 10) * 10;
  return { each: each / 100, leftover: 0, extra: (each * safePeople - withTip) / 100, people: safePeople };
}

export type PriceUnit = "g" | "kg" | "ml" | "l" | "each";

export function unitBase(amount: number, unit: PriceUnit): { kind: "mass" | "volume" | "count"; base: number } {
  if (unit === "kg") return { kind: "mass", base: amount * 1000 };
  if (unit === "g") return { kind: "mass", base: amount };
  if (unit === "l") return { kind: "volume", base: amount * 1000 };
  if (unit === "ml") return { kind: "volume", base: amount };
  return { kind: "count", base: amount };
}

export function monthlyLoan(principal: number, annualPercent: number, years: number) {
  const months = Math.round(years * 12);
  if (months < 1) return null;
  if (annualPercent <= 0) {
    const monthly = Math.round((principal / months) * 100) / 100;
    return { monthly, total: Math.round(monthly * months * 100) / 100, interest: Math.round((monthly * months - principal) * 100) / 100, months };
  }
  const rate = annualPercent / 100 / 12;
  const growth = (1 + rate) ** months;
  const monthly = (principal * rate * growth) / (growth - 1);
  const rounded = Math.round(monthly * 100) / 100;
  const total = Math.round(rounded * months * 100) / 100;
  return { monthly: rounded, total, interest: Math.round((total - principal) * 100) / 100, months };
}

export function futureSavings(initial: number, monthly: number, annualPercent: number, years: number) {
  const months = Math.round(years * 12);
  const rate = annualPercent / 100 / 12;
  if (rate === 0) return Math.round((initial + monthly * months) * 100) / 100;
  const growth = (1 + rate) ** months;
  return Math.round((initial * growth + monthly * ((growth - 1) / rate)) * 100) / 100;
}

export function wages(hourly: number, hoursPerWeek: number, daysPerWeek: number) {
  const yearly = hourly * hoursPerWeek * 52;
  const dailyHours = daysPerWeek > 0 ? hoursPerWeek / daysPerWeek : 0;
  return {
    hourly,
    daily: hourly * dailyHours,
    weekly: hourly * hoursPerWeek,
    monthly: yearly / 12,
    yearly,
  };
}

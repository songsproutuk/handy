import { ukTax, type TaxBand } from "../config/uk-tax-2026-27.ts";
import { applyPercent, poundsToPence } from "./format.ts";

export type RegionId = keyof typeof ukTax.regions;
export type StudentPlan = "none" | keyof typeof ukTax.studentLoans;
export type PensionMode = "none" | "sacrifice" | "relief";

export type TakeHomeInput = {
  salary: number;
  region: RegionId;
  pensionMode: PensionMode;
  pensionPercent: number;
  studentPlan: StudentPlan;
  postgraduate: boolean;
};

export type TakeHomeResult = {
  gross: number;
  payForTax: number;
  pensionFromPay: number;
  pensionPot: number;
  pensionTopUp: number;
  personalAllowance: number;
  incomeTax: number;
  nationalInsurance: number;
  studentLoan: number;
  postgraduateLoan: number;
  takeHome: number;
  monthly: number;
};

function fromPence(pence: number): number {
  return pence / 100;
}

export function personalAllowancePence(incomePence: number): number {
  const standard = poundsToPence(ukTax.personalAllowance);
  const start = poundsToPence(ukTax.allowanceTaperStart);
  if (incomePence <= start) return standard;
  const reduction = Math.floor((incomePence - start) / 2);
  return Math.max(0, standard - reduction);
}

export function incomeTaxPence(taxablePence: number, bands: readonly TaxBand[]): number {
  let tax = 0;
  let cursor = 0;
  for (const band of bands) {
    const top = band.upTo == null ? taxablePence : Math.min(taxablePence, poundsToPence(band.upTo));
    const slice = Math.max(0, top - cursor);
    tax += applyPercent(slice, band.rate);
    cursor = top;
    if (cursor >= taxablePence) break;
  }
  return tax;
}

export function nationalInsurancePence(payPence: number): number {
  const lower = poundsToPence(ukTax.ni.primaryThreshold);
  const upper = poundsToPence(ukTax.ni.upperEarningsLimit);
  if (payPence <= lower) return 0;
  const main = Math.min(payPence, upper) - lower;
  const extra = Math.max(0, payPence - upper);
  return applyPercent(main, ukTax.ni.mainRate) + applyPercent(extra, ukTax.ni.upperRate);
}

export function loanPence(payPence: number, thresholdPounds: number, rate: number): number {
  const threshold = poundsToPence(thresholdPounds);
  if (payPence <= threshold) return 0;
  return applyPercent(payPence - threshold, rate);
}

export function takeHome(input: TakeHomeInput): TakeHomeResult {
  const gross = poundsToPence(input.salary);
  const percent = input.pensionMode === "none" ? 0 : Math.max(0, input.pensionPercent);
  const pensionPot = applyPercent(gross, percent);
  const sacrifice = input.pensionMode === "sacrifice" ? pensionPot : 0;
  const reliefPay = input.pensionMode === "relief" ? applyPercent(pensionPot, 80) : 0;
  const reliefTopUp = input.pensionMode === "relief" ? pensionPot - reliefPay : 0;
  const payForTax = gross - sacrifice;
  const allowance = personalAllowancePence(payForTax);
  const taxable = Math.max(0, payForTax - allowance);
  const tax = incomeTaxPence(taxable, ukTax.regions[input.region].bands);
  const ni = nationalInsurancePence(payForTax);
  const plan = input.studentPlan === "none" ? null : ukTax.studentLoans[input.studentPlan];
  const student = plan ? loanPence(payForTax, plan.threshold, plan.rate) : 0;
  const postgrad = input.postgraduate
    ? loanPence(payForTax, ukTax.postgraduate.threshold, ukTax.postgraduate.rate)
    : 0;
  const home = payForTax - tax - ni - student - postgrad - reliefPay;
  return {
    gross: fromPence(gross),
    payForTax: fromPence(payForTax),
    pensionFromPay: fromPence(sacrifice + reliefPay),
    pensionPot: fromPence(pensionPot),
    pensionTopUp: fromPence(reliefTopUp),
    personalAllowance: fromPence(allowance),
    incomeTax: fromPence(tax),
    nationalInsurance: fromPence(ni),
    studentLoan: fromPence(student),
    postgraduateLoan: fromPence(postgrad),
    takeHome: fromPence(home),
    monthly: fromPence(Math.round(home / 12)),
  };
}

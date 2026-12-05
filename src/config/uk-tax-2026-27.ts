/**
 * UK tax figures for 2026/27 (6 April 2026 to 5 April 2027).
 * The take-home pay and VAT tools read only this file.
 * Replace the numbers when a new tax year starts, and update TAX_YEAR.
 *
 * Checked against GOV.UK in December 2026:
 * - https://www.gov.uk/income-tax-rates
 * - https://www.gov.uk/guidance/rates-and-thresholds-for-employers-2026-to-2027
 * - https://www.gov.uk/government/publications/budget-2026-overview-of-tax-legislation-and-rates-ootlar/annex-a-rates-and-allowances
 * - https://www.gov.uk/guidance/special-rules-for-student-loans
 *
 * Income tax bands are taxable income: pay left after the personal allowance.
 * `upTo` is the top of the band in pounds. null means there is no top.
 * National Insurance uses the yearly thresholds published for 2026/27.
 * A real payslip is worked out by pay period, so it can differ by a few pounds.
 */
export const TAX_YEAR = "2026/27";
export const TAX_YEAR_RANGE = "6 April 2026 to 5 April 2027";

export type TaxBand = { upTo: number | null; rate: number };

export const ukTax = {
  year: TAX_YEAR,
  range: TAX_YEAR_RANGE,
  personalAllowance: 12570,
  allowanceTaperStart: 100000,
  regions: {
    rest: {
      label: "England, Wales and Northern Ireland",
      bands: [
        { upTo: 37700, rate: 20 },
        { upTo: 125140, rate: 40 },
        { upTo: null, rate: 45 },
      ] as TaxBand[],
    },
    scotland: {
      label: "Scotland",
      bands: [
        { upTo: 3967, rate: 19 },
        { upTo: 16956, rate: 20 },
        { upTo: 31092, rate: 21 },
        { upTo: 62430, rate: 42 },
        { upTo: 125140, rate: 45 },
        { upTo: null, rate: 48 },
      ] as TaxBand[],
    },
  },
  ni: {
    primaryThreshold: 12570,
    upperEarningsLimit: 50270,
    mainRate: 8,
    upperRate: 2,
  },
  studentLoans: {
    plan1: { label: "Plan 1", threshold: 26900, rate: 9 },
    plan2: { label: "Plan 2", threshold: 29385, rate: 9 },
    plan4: { label: "Plan 4 (Scotland)", threshold: 33795, rate: 9 },
    plan5: { label: "Plan 5", threshold: 25000, rate: 9 },
  },
  postgraduate: { label: "Postgraduate loan", threshold: 21000, rate: 6 },
  vat: [
    { id: "standard", label: "Standard 20%", rate: 20 },
    { id: "reduced", label: "Reduced 5%", rate: 5 },
    { id: "zero", label: "Zero 0%", rate: 0 },
  ],
};

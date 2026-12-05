import { describe, expect, it } from "vitest";
import { addVat, monthlyLoan, removeVat, splitBill } from "./money.ts";
import { mpgUkToLitres } from "./units.ts";

describe("everyday maths", () => {
  it("adds and removes 20% VAT in pence", () => {
    expect(addVat(100, 20)).toEqual({ net: 100, vat: 20, gross: 120 });
    expect(removeVat(100, 20)).toEqual({ net: 83.33, vat: 16.67, gross: 100 });
  });

  it("splits a bill and rounds up to 10p", () => {
    expect(splitBill(90, 3, 0, false).each).toBe(30);
    expect(splitBill(100, 3, 0, false)).toMatchObject({ each: 33.33, leftover: 0.01 });
    expect(splitBill(100, 3, 0, true)).toMatchObject({ each: 33.4, extra: 0.2 });
  });

  it("estimates a loan repayment", () => {
    const result = monthlyLoan(10000, 5, 2);
    expect(result?.monthly).toBeGreaterThan(430);
    expect(result?.monthly).toBeLessThan(450);
  });

  it("converts UK miles per gallon", () => {
    expect(mpgUkToLitres(40)).toBeCloseTo(7.062, 2);
  });
});

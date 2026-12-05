import { describe, expect, it } from "vitest";
import { takeHome } from "./tax.ts";

const base = {
  region: "rest" as const,
  pensionMode: "none" as const,
  pensionPercent: 0,
  studentPlan: "none" as const,
  postgraduate: false,
};

describe("take-home pay 2026/27", () => {
  it("taxes £35,000 in England, Wales and Northern Ireland", () => {
    const result = takeHome({ ...base, salary: 35000 });
    expect(result.incomeTax).toBe(4486);
    expect(result.nationalInsurance).toBe(1794.4);
    expect(result.takeHome).toBe(28719.6);
    expect(result.monthly).toBe(2393.3);
  });

  it("uses the higher rate band at £60,000", () => {
    const result = takeHome({ ...base, salary: 60000 });
    expect(result.incomeTax).toBe(11432);
    expect(result.nationalInsurance).toBe(3210.6);
    expect(result.takeHome).toBe(45357.4);
  });

  it("tapers the personal allowance at £110,000", () => {
    const result = takeHome({ ...base, salary: 110000 });
    expect(result.personalAllowance).toBe(7570);
    expect(result.incomeTax).toBe(33432);
    expect(result.nationalInsurance).toBe(4210.6);
  });

  it("removes the personal allowance at £130,000", () => {
    const result = takeHome({ ...base, salary: 130000 });
    expect(result.personalAllowance).toBe(0);
    expect(result.incomeTax).toBe(44703);
  });

  it("uses Scottish bands at £35,000", () => {
    const result = takeHome({ ...base, salary: 35000, region: "scotland" });
    expect(result.incomeTax).toBe(4501.07);
    expect(result.nationalInsurance).toBe(1794.4);
    expect(result.takeHome).toBe(28704.53);
  });

  it("reduces tax and National Insurance for salary sacrifice", () => {
    const result = takeHome({ ...base, salary: 35000, pensionMode: "sacrifice", pensionPercent: 5 });
    expect(result.pensionPot).toBe(1750);
    expect(result.incomeTax).toBe(4136);
    expect(result.nationalInsurance).toBe(1654.4);
    expect(result.takeHome).toBe(27459.6);
  });

  it("takes relief-at-source pension from take-home pay", () => {
    const result = takeHome({ ...base, salary: 35000, pensionMode: "relief", pensionPercent: 5 });
    expect(result.pensionFromPay).toBe(1400);
    expect(result.pensionTopUp).toBe(350);
    expect(result.incomeTax).toBe(4486);
    expect(result.takeHome).toBe(27319.6);
  });

  it("deducts a Plan 2 student loan", () => {
    const result = takeHome({ ...base, salary: 35000, studentPlan: "plan2" });
    expect(result.studentLoan).toBe(505.35);
    expect(result.takeHome).toBe(28214.25);
  });
});

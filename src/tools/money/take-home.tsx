import { useState } from "react";
import { SelectField, TextField } from "../../components/controls.tsx";
import { ukTax } from "../../config/uk-tax-2026-27.ts";
import { formatGBP, parseNumber } from "../../lib/format.ts";
import { takeHome, type PensionMode, type RegionId, type StudentPlan } from "../../lib/tax.ts";

export default function TakeHomePay() {
  const [salary, setSalary] = useState("35000");
  const [region, setRegion] = useState<RegionId>("rest");
  const [pensionMode, setPensionMode] = useState<PensionMode>("none");
  const [pensionPercent, setPensionPercent] = useState("5");
  const [studentPlan, setStudentPlan] = useState<StudentPlan>("none");
  const [postgraduate, setPostgraduate] = useState(false);
  const pay = parseNumber(salary);
  const result = pay != null && pay >= 0
    ? takeHome({
        salary: pay,
        region,
        pensionMode,
        pensionPercent: parseNumber(pensionPercent) ?? 0,
        studentPlan,
        postgraduate,
      })
    : null;

  return (
    <div className="stack">
      <p className="notice">Tax year {ukTax.year} ({ukTax.range}). {ukTax.regions[region].label}. This is an estimate for an employee, not advice.</p>
      <TextField id="salary" label="Yearly pay before tax (£)" inputMode="decimal" value={salary} onChange={setSalary} />
      <SelectField id="region" label="Where you pay income tax" value={region} onChange={(value) => setRegion(value as RegionId)} options={[{ value: "rest", label: ukTax.regions.rest.label }, { value: "scotland", label: ukTax.regions.scotland.label }]} />
      <SelectField id="pension" label="Pension" value={pensionMode} onChange={(value) => setPensionMode(value as PensionMode)} options={[{ value: "none", label: "No pension" }, { value: "sacrifice", label: "Salary sacrifice" }, { value: "relief", label: "Relief at source" }]} />
      {pensionMode !== "none" ? <TextField id="pension-percent" label="Pension, percent of pay" inputMode="decimal" value={pensionPercent} onChange={setPensionPercent} hint={pensionMode === "relief" ? "You pay 80% of this from your take-home. The scheme claims the other 20%." : "Taken off before tax and National Insurance."} /> : null}
      <SelectField id="loan" label="Student loan" value={studentPlan} onChange={(value) => setStudentPlan(value as StudentPlan)} options={[{ value: "none", label: "None" }, ...Object.entries(ukTax.studentLoans).map(([value, item]) => ({ value, label: item.label }))]} />
      <label className="check">
        <input type="checkbox" checked={postgraduate} onChange={(event) => setPostgraduate(event.target.checked)} />
        Postgraduate loan as well
      </label>
      {result ? (
        <div className="result" data-testid="result">
          <span className="muted">Take-home each month</span>
          <strong className="big">{formatGBP(result.monthly)}</strong>
          <p>{formatGBP(result.takeHome)} a year</p>
          <p>Income tax {formatGBP(result.incomeTax)}</p>
          <p>National Insurance {formatGBP(result.nationalInsurance)}</p>
          <p>Student loan {formatGBP(result.studentLoan)}</p>
          {postgraduate ? <p>Postgraduate loan {formatGBP(result.postgraduateLoan)}</p> : null}
          {result.pensionFromPay > 0 ? <p>From your pay into the pension {formatGBP(result.pensionFromPay)}{result.pensionTopUp > 0 ? `, plus ${formatGBP(result.pensionTopUp)} claimed by the scheme` : ""}</p> : null}
          <p className="muted">Personal allowance used: {formatGBP(result.personalAllowance)}. A different tax code, bonus or benefit will change this.</p>
        </div>
      ) : <p className="error" role="alert">Type a yearly salary.</p>}
      <details>
        <summary>Rates used for {ukTax.year}</summary>
        <p>Personal allowance {formatGBP(ukTax.personalAllowance)}, reduced by £1 for every £2 over {formatGBP(ukTax.allowanceTaperStart)}.</p>
        <p>National Insurance {ukTax.ni.mainRate}% between {formatGBP(ukTax.ni.primaryThreshold)} and {formatGBP(ukTax.ni.upperEarningsLimit)}, then {ukTax.ni.upperRate}%.</p>
        <p>Student loans: Plan 1 {formatGBP(ukTax.studentLoans.plan1.threshold)}, Plan 2 {formatGBP(ukTax.studentLoans.plan2.threshold)}, Plan 4 {formatGBP(ukTax.studentLoans.plan4.threshold)}, Plan 5 {formatGBP(ukTax.studentLoans.plan5.threshold)}, all at 9%. Postgraduate {formatGBP(ukTax.postgraduate.threshold)} at 6%.</p>
        <p className="muted">Payroll rounds by pay period, so a payslip can differ by a few pounds. Higher-rate pension relief is not claimed here. Figures live in src/config/uk-tax-2026-27.ts.</p>
      </details>
    </div>
  );
}

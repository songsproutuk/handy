import { useState } from "react";
import { TextField } from "../../components/controls.tsx";
import { formatGBP, parseNumber } from "../../lib/format.ts";
import { monthlyLoan } from "../../lib/money.ts";

export default function LoanRepayment() {
  const [amount, setAmount] = useState("10000");
  const [rate, setRate] = useState("5");
  const [years, setYears] = useState("2");
  const principal = parseNumber(amount);
  const apr = parseNumber(rate);
  const term = parseNumber(years);
  const result = principal != null && apr != null && term != null && principal > 0 && apr >= 0 && term > 0 ? monthlyLoan(principal, apr, term) : null;
  return (
    <div className="stack">
      <TextField id="loan-amount" label="Amount borrowed (£)" inputMode="decimal" value={amount} onChange={setAmount} />
      <TextField id="apr" label="Interest each year (%)" inputMode="decimal" value={rate} onChange={setRate} />
      <TextField id="years" label="Years" inputMode="decimal" value={years} onChange={setYears} />
      {result ? (
        <div className="result" data-testid="result">
          <span className="muted">Each month</span>
          <strong className="big">{formatGBP(result.monthly)}</strong>
          <p>Total paid {formatGBP(result.total)}</p>
          <p>Interest {formatGBP(result.interest)}</p>
        </div>
      ) : <p className="error" role="alert">Type the amount, the rate and how many years.</p>}
      <p className="notice">A simple estimate. It is not a loan offer, and fees or a changing rate are not included.</p>
    </div>
  );
}

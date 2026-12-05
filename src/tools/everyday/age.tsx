import { useState } from "react";
import { ageParts, daysBetween, formatLongUK, formatUKDate, nextBirthday, parseISODate, startOfToday } from "../../lib/dates.ts";

export default function AgeCalculator() {
  const [value, setValue] = useState("1990-06-15");
  const dob = parseISODate(value);
  const today = startOfToday();
  const future = dob ? daysBetween(today, dob) > 0 : false;
  const age = dob && !future ? ageParts(dob, today) : null;
  const birthday = dob ? nextBirthday(dob, today) : null;
  return (
    <div className="stack">
      <label className="field">Date of birth
        <input type="date" aria-label="Date of birth" value={value} onChange={(event) => setValue(event.target.value)} />
      </label>
      <div className="result" data-testid="result">
        {!dob ? <p>Choose a real date.</p> : future ? <p>That date is in the future.</p> : age && birthday ? (
          <>
            <strong className="big">{age.years} years</strong>
            <p>{age.months} months and {age.days} days</p>
            {daysBetween(today, birthday) === 0 ? <p>It’s your birthday today.</p> : <p>Next birthday: {formatLongUK(birthday)} ({formatUKDate(birthday)}), in {daysBetween(today, birthday)} days.</p>}
            {dob.getMonth() === 1 && dob.getDate() === 29 ? <p className="muted">In a year that is not a leap year, 29 February is shown as 1 March.</p> : null}
          </>
        ) : null}
      </div>
    </div>
  );
}

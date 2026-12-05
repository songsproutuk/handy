import { useState } from "react";
import { SelectField } from "../../components/controls.tsx";
import { shoeSizes } from "../../lib/units.ts";

export default function ShoeSize() {
  const [uk, setUk] = useState("8");
  const chosen = shoeSizes.find((item) => item.uk === uk) ?? shoeSizes[0];
  return (
    <div className="stack">
      <SelectField id="uk-size" label="UK size" value={uk} onChange={setUk} options={shoeSizes.map((item) => ({ value: item.uk, label: `UK ${item.uk}` }))} />
      {chosen ? (
        <div className="result" data-testid="result">
          <p><strong>EU {chosen.eu}</strong></p>
          <p>US men {chosen.usMen}</p>
          <p>US women {chosen.usWomen}</p>
        </div>
      ) : null}
      <p className="notice">A rough guide used by many UK shops. Brands differ, so check the maker’s chart if the fit matters.</p>
    </div>
  );
}

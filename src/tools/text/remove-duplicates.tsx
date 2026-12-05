import { useState } from "react";
import { AreaField, GoButton } from "../../components/controls.tsx";
import { removeDuplicateLines } from "../../lib/text.ts";

export default function RemoveDuplicates() {
  const [text, setText] = useState("");
  const [ignoreCase, setIgnoreCase] = useState(true);
  return (
    <div className="stack">
      <AreaField id="dupes" label="Your list" value={text} onChange={setText} />
      <label className="check">
        <input type="checkbox" checked={ignoreCase} onChange={(event) => setIgnoreCase(event.target.checked)} />
        Treat capital letters as the same
      </label>
      <GoButton onClick={() => setText(removeDuplicateLines(text, ignoreCase))}>Remove duplicates</GoButton>
    </div>
  );
}

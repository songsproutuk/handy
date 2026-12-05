import { useMemo, useState } from "react";
import { AreaField, GoButton, TextField } from "../../components/controls.tsx";
import { splitThread } from "../../lib/text.ts";

export default function ThreadSplit() {
  const [text, setText] = useState("");
  const [limit, setLimit] = useState("280");
  const [numbered, setNumbered] = useState(true);
  const parts = useMemo(() => splitThread(text, Number(limit) || 280, numbered), [text, limit, numbered]);
  return (
    <div className="stack">
      <AreaField id="thread" label="Your post" value={text} onChange={setText} />
      <TextField id="limit" label="Characters each" type="number" inputMode="numeric" min={20} value={limit} onChange={setLimit} />
      <label className="check">
        <input type="checkbox" checked={numbered} onChange={(event) => setNumbered(event.target.checked)} />
        Number the parts
      </label>
      {parts.length > 0 ? (
        <div className="stack" data-testid="result">
          {parts.map((part, index) => (
            <article key={`${index}-${part.slice(0, 12)}`} className="result" data-testid="part">
              <p style={{ overflowWrap: "anywhere" }}>{part}</p>
              <p className="muted">{part.length} characters</p>
              <GoButton className="stop" onClick={() => void navigator.clipboard.writeText(part)}>Copy part {index + 1}</GoButton>
            </article>
          ))}
        </div>
      ) : <p className="notice">Paste a long post and it will be split on whole words.</p>}
    </div>
  );
}

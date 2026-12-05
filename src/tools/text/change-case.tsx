import { useState } from "react";
import { AreaField, GoButton } from "../../components/controls.tsx";
import { changeCase } from "../../lib/text.ts";

const modes = [
  ["lower", "lower case"],
  ["upper", "UPPER CASE"],
  ["sentence", "Sentence case"],
  ["title", "Title Case"],
] as const;

export default function ChangeCase() {
  const [text, setText] = useState("");
  return (
    <div className="stack">
      <AreaField id="case-text" label="Your text" value={text} onChange={setText} />
      <div className="button-row">
        {modes.map(([mode, label]) => (
          <GoButton key={mode} className="stop" onClick={() => setText(changeCase(text, mode))}>{label}</GoButton>
        ))}
      </div>
    </div>
  );
}

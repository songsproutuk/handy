import { useState } from "react";
import { AreaField } from "../../components/controls.tsx";
import { characterLimits } from "../../config/social.ts";

export default function CharacterCounter() {
  const [text, setText] = useState("");
  return (
    <div className="stack">
      <AreaField id="post" label="Your post" value={text} onChange={setText} />
      <div className="stack" data-testid="result">
        {characterLimits.map((limit) => {
          const left = limit.max - text.length;
          return (
            <p key={limit.id} data-testid={`limit-${limit.id}`}>
              <strong>{limit.name}:</strong> {left < 0 ? `${Math.abs(left)} over` : `${left} left`}
              {limit.note ? <span className="muted"> · {limit.note}</span> : null}
            </p>
          );
        })}
      </div>
      <p className="notice">Limits change. These are the usual caps, and a few are reported by guides rather than an official help page. You can update them in the social config.</p>
    </div>
  );
}

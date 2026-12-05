import { useState } from "react";
import { AreaField } from "../../components/controls.tsx";
import { countText, readingMinutes } from "../../lib/text.ts";

export default function ReadingTime() {
  const [text, setText] = useState("");
  const { words } = countText(text);
  return (
    <div className="stack">
      <AreaField id="reading" label="Your text" value={text} onChange={setText} />
      <div className="result" data-testid="result">
        <p><strong className="big">{readingMinutes(words, 200)}</strong> to read</p>
        <p>{readingMinutes(words, 130)} to say aloud</p>
        <p className="muted">{words} words. Reading is about 200 words a minute, speaking about 130.</p>
      </div>
    </div>
  );
}

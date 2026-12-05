import { useState } from "react";
import { AreaField } from "../../components/controls.tsx";
import { countText } from "../../lib/text.ts";

export default function WordCount() {
  const [text, setText] = useState("");
  const counts = countText(text);
  return (
    <div className="stack">
      <AreaField id="words" label="Your text" value={text} onChange={setText} />
      <div className="stats" data-testid="result">
        <div className="stat"><b data-testid="words">{counts.words}</b> words</div>
        <div className="stat"><b>{counts.characters}</b> characters</div>
        <div className="stat"><b>{counts.sentences}</b> sentences</div>
        <div className="stat"><b>{counts.paragraphs}</b> paragraphs</div>
      </div>
    </div>
  );
}

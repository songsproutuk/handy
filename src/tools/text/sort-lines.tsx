import { useState } from "react";
import { AreaField, GoButton } from "../../components/controls.tsx";
import { sortLines } from "../../lib/text.ts";

export default function SortLines() {
  const [text, setText] = useState("");
  return (
    <div className="stack">
      <AreaField id="list" label="Your list" value={text} onChange={setText} hint="One item on each line." />
      <div className="button-row">
        <GoButton onClick={() => setText(sortLines(text, "az"))}>A to Z</GoButton>
        <GoButton className="stop" onClick={() => setText(sortLines(text, "za"))}>Z to A</GoButton>
        <GoButton className="stop" onClick={() => setText(sortLines(text, "short"))}>Shortest first</GoButton>
        <GoButton className="stop" onClick={() => setText(sortLines(text, "shuffle"))}>Shuffle</GoButton>
      </div>
    </div>
  );
}

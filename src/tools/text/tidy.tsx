import { useState } from "react";
import { AreaField, GoButton } from "../../components/controls.tsx";
import { joinLines, tidyBlankLines, tidySpaces } from "../../lib/text.ts";

export default function TidyText() {
  const [text, setText] = useState("");
  return (
    <div className="stack">
      <AreaField id="tidy-text" label="Your text" value={text} onChange={setText} />
      <GoButton onClick={() => setText(tidySpaces(text))}>Remove extra spaces</GoButton>
      <GoButton className="stop" onClick={() => setText(tidyBlankLines(text))}>Remove blank lines</GoButton>
      <GoButton className="stop" onClick={() => setText(joinLines(text))}>Join lines into a paragraph</GoButton>
    </div>
  );
}

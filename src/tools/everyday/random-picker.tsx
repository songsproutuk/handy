import { useState } from "react";
import { AreaField, GoButton } from "../../components/controls.tsx";
import { secureInt } from "../../lib/text.ts";

export default function RandomPicker() {
  const [text, setText] = useState("Alex\nSam\nJordan");
  const [picked, setPicked] = useState("");
  const names = text.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);

  return (
    <div className="stack">
      <AreaField id="names" label="Names" value={text} onChange={setText} hint="One name on each line." />
      <GoButton disabled={names.length === 0} onClick={() => setPicked(names[secureInt(names.length)] ?? "")}>Pick one</GoButton>
      <GoButton className="stop" disabled={names.length === 0} onClick={() => setText(shuffle(names).join("\n"))}>Shuffle the list</GoButton>
      {picked ? <p className="result" data-testid="result"><strong className="big">{picked}</strong></p> : null}
    </div>
  );
}

function shuffle(items: string[]) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swap = secureInt(index + 1);
    [copy[index], copy[swap]] = [copy[swap]!, copy[index]!];
  }
  return copy;
}

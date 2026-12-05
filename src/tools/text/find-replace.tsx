import { useState } from "react";
import { AreaField, GoButton, TextField } from "../../components/controls.tsx";

export default function FindReplace() {
  const [text, setText] = useState("");
  const [find, setFind] = useState("");
  const [replace, setReplace] = useState("");
  const [note, setNote] = useState("");

  function run() {
    if (!find) {
      setNote("Type the text you want to find.");
      return;
    }
    const parts = text.split(find);
    setText(parts.join(replace));
    setNote(`Replaced ${parts.length - 1}.`);
  }

  return (
    <div className="stack">
      <AreaField id="find-text" label="Your text" value={text} onChange={setText} />
      <TextField id="find" label="Find" value={find} onChange={setFind} />
      <TextField id="replace" label="Replace with" value={replace} onChange={setReplace} />
      <GoButton onClick={run}>Replace all</GoButton>
      {note ? <p className="result" data-testid="result">{note}</p> : null}
    </div>
  );
}

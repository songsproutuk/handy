import { useState } from "react";
import { AreaField, GoButton } from "../../components/controls.tsx";

export default function ReadAloud() {
  const [text, setText] = useState("");
  const [status, setStatus] = useState("Ready when you are.");

  function speak() {
    if (!text.trim()) {
      setStatus("Type something first.");
      return;
    }
    if (!("speechSynthesis" in window)) {
      setStatus("This browser cannot read aloud. Try Chrome or Safari.");
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-GB";
    const voice = window.speechSynthesis.getVoices().find((item) => item.lang.toLowerCase().startsWith("en-gb"));
    if (voice) utterance.voice = voice;
    utterance.onend = () => setStatus("Finished reading.");
    setStatus("Reading aloud…");
    window.speechSynthesis.speak(utterance);
  }

  return (
    <div className="stack">
      <AreaField id="aloud" label="Your text" value={text} onChange={setText} />
      <div className="button-row">
        <GoButton onClick={speak}>Read aloud</GoButton>
        <GoButton className="stop" onClick={() => { window.speechSynthesis?.cancel(); setStatus("Stopped."); }}>Stop</GoButton>
      </div>
      <p className="result" data-testid="result" role="status">{status}</p>
    </div>
  );
}

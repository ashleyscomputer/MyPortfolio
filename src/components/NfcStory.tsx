import { useRef, useState } from "react";
import { useInView } from "framer-motion";
import { Check, CheckCheck, Radio, CreditCard } from "lucide-react";
import "./NfcStory.css";

export default function NfcStory() {
  const frame = useRef<HTMLDivElement>(null);
  const started = useInView(frame, { once: true, amount: 0.35 });
  const [taps, setTaps] = useState(0);

  return (
    <div ref={frame} className={started ? "nfc-story arrived" : "nfc-story"} role="group" aria-label="Example client conversation and NFC clock-in demo">
      <p className="client-message">Can you automate clock-ins for my team?</p>
      <div className="ashley-reply">
        <img src="/assets/Me.jpeg" alt="Ashley" width="32" height="32" />
        <span className="typing-dots" aria-hidden="true"><i /><i /><i /></span>
        <p>Already on it. One tap and you’re in. <CheckCheck size={16} aria-hidden="true" /></p>
      </div>
      <div className="nfc-demo">
        <div className="flex items-center gap-2 font-semibold">
          <Radio size={21} /> NFC clock-in
          <span className="ml-auto text-xs font-normal text-slate-600">Demo</span>
        </div>
        <button type="button" className="badge-tap" onClick={() => setTaps(count => count + 1)}>
          <CreditCard key={taps} size={26} aria-hidden="true" /> Tap employee badge
        </button>
        <div className="demo-result" role="status">
          <span key={taps}><Check size={17} strokeWidth={3} /> Clocked in at {taps ? new Date().toLocaleTimeString("en-GB", {hour: "2-digit", minute: "2-digit"}) : "08:00"}</span>
        </div>
      </div>
      <p className="client-message client-feedback">😊 I love how you automated employee clock-ins with NFC. Thanks, Ashley!</p>
    </div>
  );
}


import { useRef, useState } from "react";
import { useInView } from "framer-motion";
import { CalendarDays, Check, CheckCheck } from "lucide-react";
import "./BookingStory.css";

const times = ["09:00", "11:30", "14:00"];

export default function BookingStory() {
  const frame = useRef<HTMLDivElement>(null);
  const started = useInView(frame, { once: true, amount: 0.45 });
  const [selected, setSelected] = useState(times[1]);

  return (
    <div ref={frame} className={started ? "booking-story arrived" : "booking-story"} role="group" aria-label="Example client conversation and interactive booking app demo">
      <p className="client-message">I need an app to take bookings.</p>
      <div className="ashley-reply">
        <img src="/assets/Me.jpeg" alt="Ashley" width="32" height="32" />
        <span className="typing-dots" aria-hidden="true"><i /><i /><i /></span>
        <p>Already on it. Try picking a time. <CheckCheck size={16} aria-hidden="true" /></p>
      </div>
      <div className="booking-demo">
        <div className="flex items-center gap-2 font-semibold">
          <CalendarDays size={19} /> Book a session
          <span className="ml-auto text-xs font-normal text-slate-600">Demo</span>
        </div>
        <div className="demo-times" role="group" aria-label="Choose a sample time">
          {times.map(time => (
            <button key={time} type="button" aria-pressed={selected === time} onClick={() => setSelected(time)}>
              {time}
            </button>
          ))}
        </div>
        <div className="demo-result" role="status">
          <Check key={selected} size={17} strokeWidth={3} /> Sample booking confirmed for {selected}
        </div>
      </div>
      <p className="delivery-note"><CheckCheck size={16} /> App delivered</p>
      <p className="client-message client-feedback">Love it! My clients can book in two taps.</p>
    </div>
  );
}


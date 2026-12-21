import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowLeft, ArrowUpRight, Check, Copy, Download, Mail, MessageCircle, PenLine, Send } from "lucide-react";
import "./Hire.css";

const email = "ashleyvrfx@gmail.com";
const topics = ["Job offer", "Contract", "App or website"];
const localTime = new Intl.DateTimeFormat("en-ZA", {
  timeZone: "Africa/Johannesburg", hour: "2-digit", minute: "2-digit", hour12: false,
});

function KimberleyTime() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 15000);
    return () => window.clearInterval(timer);
  }, []);
  return <span>Kimberley, South Africa · {localTime.format(now)} SAST</span>;
}

export default function Hire() {
  const heading = useRef<HTMLHeadingElement>(null);
  const [topic, setTopic] = useState(topics[0]);
  const [name, setName] = useState("");
  const [reply, setReply] = useState("");
  const [message, setMessage] = useState("");
  const [review, setReview] = useState(false);
  const [copyStatus, setCopyStatus] = useState("");

  useEffect(() => {
    document.title = "Hire Ashley Van Rooyen";
  }, []);

  useEffect(() => {
    if (review) heading.current?.focus();
  }, [review]);

  const subject = topic + " from " + name.trim();
  const letter = ["Hi Ashley,", message.trim(), name.trim() + "\n" + reply.trim()].join("\n\n");

  function preview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setCopyStatus("");
    setReview(true);
  }

  async function copyLetter() {
    try {
      await navigator.clipboard.writeText(letter);
      setCopyStatus("Copied");
    } catch {
      setCopyStatus("Select the message above to copy it.");
    }
  }

  return (
    <div className="hire-page">
      <header className="hire-header">
        <a href="/"><ArrowLeft size={17} /> Portfolio</a>
        <a href="/Ashley-Van-Rooyen-CV-2026.pdf" download><Download size={16} /> Download CV</a>
      </header>
      <main className="hire-main">
        <div className="hire-intro">
          <div className="hire-local"><KimberleyTime /></div>
          <h1>Let’s work<br /><em>together.</em></h1>
          <p>Hiring for your team or building an app? Tell me what you have in mind.</p>
          <a href={"mailto:" + email}>{email} <ArrowUpRight size={17} /></a>
        </div>
        <div className="hire-paper">
          <div className="hire-recipient">
            <div><span>To</span><h2>Ashley Van Rooyen</h2></div>
            <img src="/assets/Me.jpeg" width="64" height="76" alt="" />
          </div>
          {review ? (
            <div className="hire-review">
              <h3 tabIndex={-1} ref={heading}>{subject}</h3>
              <p className="hire-letter">{letter}</p>
              <div className="hire-tools">
                <button onClick={() => setReview(false)}><PenLine size={15} /> Edit</button>
                <button onClick={copyLetter}>{copyStatus === "Copied" ? <Check size={15} /> : <Copy size={15} />} Copy message</button>
              </div>
              <p role="status">{copyStatus}</p>
              <p>Choose an app, then press Send to reach me.</p>
              <div className="hire-channels">
                <a href={`mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(letter)}`}><Mail size={18} /> Email</a>
                <a href={`https://wa.me/27813229264?text=${encodeURIComponent(topic + "\n\n" + letter)}`} target="_blank" rel="noreferrer"><MessageCircle size={18} /> WhatsApp</a>
              </div>
            </div>
          ) : (
            <form onSubmit={preview} className="hire-form">
              <fieldset>
                <legend>What’s on your mind?</legend>
                <div className="hire-topics">
                  {topics.map(item => (
                    <label key={item}>
                      <input className="sr-only" type="radio" name="topic" checked={topic === item} onChange={() => setTopic(item)} />
                      <span>{item}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <div className="hire-details">
                <label>Your name<input required pattern=".*\S.*" autoComplete="name" value={name} onChange={e => setName(e.target.value)} maxLength={60} placeholder="Full name" /></label>
                <label>Reply to<input required type="email" autoComplete="email" value={reply} onChange={e => setReply(e.target.value)} maxLength={100} placeholder="you@company.com" /></label>
              </div>
              <label>Your message
                <textarea required rows={4} maxLength={600} data-lenis-prevent value={message}
                  onChange={e => {
                    setMessage(e.target.value);
                    e.target.setCustomValidity(e.target.value.trim() ? "" : "Please enter your message.");
                  }}
                  placeholder={topic === "App or website" ? "What should we build, and who will use it?" : "Tell me about the team, the role and your ideal start date."} />
              </label>
              <button className="hire-preview" type="submit">Preview message <Send size={17} /></button>
            </form>
          )}
        </div>
      </main>
    </div>
  );
}

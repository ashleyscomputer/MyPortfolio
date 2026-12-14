import { useState, type FormEvent } from "react";
import { ArrowRight, Terminal } from "lucide-react";

const commands = [
  { name: "whoami", text: "I’m Ashley Van Rooyen, an ICT graduate from Kimberley. I’m an ICT intern at the Department of Education, and I build full-stack apps. I’m passionate about cybersecurity, especially how to recognise scams and protect the people using my software." },
  { name: "skills", text: "I enjoy Linux, SQL, web development and cybersecurity. I’m also exploring how machine learning models make predictions.", target: "skills" },
  { name: "experience", text: "Opening my work timeline…", target: "experience" },
  { name: "projects", text: "Opening my project gallery…", target: "projects" },
  { name: "contact", text: "Let’s talk about your idea.", target: "contact" },
];

export default function ProfileTerminal() {
  const [input, setInput] = useState("");
  const [answer, setAnswer] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = input.trim().toLowerCase().replace(/[?]+$/, "").replace(/\s+/g, "");
    setInput("");
    if (value === "clear") {
      setAnswer("");
      return;
    }
    const command = commands.find(item => item.name === value);
    if (!command) {
      setAnswer("Try whoami, skills, experience, projects, contact or clear.");
      return;
    }
    setAnswer(command.text);
    if (command.target) {
      const section = document.getElementById(command.target);
      const panel = section?.closest("details");
      if (panel) panel.open = true;
      const destination = panel?.querySelector("summary") ?? section;
      destination?.focus({ preventScroll: true });
      destination?.scrollIntoView({ block: "start" });
    }
  }

  return (
    <form onSubmit={submit} className="mb-5 rounded-xl border border-cyan-100/20 bg-[#091517] p-4 font-mono text-sm focus-within:border-cyan-200/70">
      <div className="flex items-center gap-3">
        <Terminal aria-hidden="true" className="shrink-0 text-cyan-200" size={19} />
        <input aria-label="Portfolio command" value={input} onChange={event => setInput(event.target.value)}
          autoComplete="off" autoCapitalize="none" spellCheck={false} maxLength={60}
          className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-slate-400"
          placeholder="Type “whoami”" />
        <button className="rounded-lg bg-cyan-100 p-3 text-slate-950" aria-label="Run command"><ArrowRight size={18} /></button>
      </div>
      <p className="mt-1 text-xs text-slate-400">Try help for commands</p>
      <output className="block max-w-prose leading-6 text-cyan-100 empty:hidden mt-3">{answer}</output>
    </form>
  );
}

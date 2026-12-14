import { useState, type FormEvent } from "react";
import { Mail, MessageCircle } from "lucide-react";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "./ui/dialog";

export default function QuoteRequest() {
  const [draft, setDraft] = useState("");
  const field = "mt-1 block w-full rounded-md border border-white/20 bg-background px-3 py-2 text-base";

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (key: string) => String(data.get(key) ?? "").trim();
    const subject = "Quote request for " + value("project");
    const message = [
      "Hi Ashley,",
      subject,
      value("brief"),
      value("budget") && "Budget: " + value("budget"),
      value("timeline") && "Timeline: " + value("timeline"),
      value("name"),
      value("email"),
    ].filter(Boolean).join("\n\n");
    setDraft(message);
    const channel = (event.nativeEvent as SubmitEvent).submitter?.getAttribute("value");
    if (channel === "whatsapp") {
      window.open("https://wa.me/27813229264?text=" + encodeURIComponent(message), "_blank", "noopener,noreferrer");
    } else {
      window.location.href = "mailto:ashleyvrfx@gmail.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(message);
    }
  }

  return (
    <Dialog onOpenChange={() => setDraft("")}>
      <DialogTrigger asChild>
        <Button size="lg" className="rounded-full bg-cyan-100 text-slate-950 hover:bg-white">Request a quote</Button>
      </DialogTrigger>
      <DialogContent className="max-h-[90dvh] w-[94vw] overflow-y-auto rounded-xl" data-lenis-prevent>
        <DialogTitle className="text-2xl">Request a quote</DialogTitle>
        <DialogDescription>Choose email or WhatsApp below, then press Send in the app to reach Ashley.</DialogDescription>
        <form onSubmit={prepare} onChange={() => setDraft("")} className="grid gap-4 text-sm">
          <label>Project type<select name="project" className={field}>
            <option>Website</option><option>Mobile app</option><option>Web app</option><option>App and website</option>
          </select></label>
          <label>Your name<input name="name" autoComplete="name" required pattern=".*\S.*" maxLength={70} className={field} /></label>
          <label>Email address<input name="email" autoComplete="email" type="email" required maxLength={100} className={field} /></label>
          <label>What should it do?<textarea name="brief" required rows={3} maxLength={500} className={field}
            onChange={e => e.target.setCustomValidity(e.target.value.trim() ? "" : "Describe your project.")}
            placeholder="Who will use it and what features do you need?" /></label>
          <div className="grid gap-3 sm:grid-cols-2">
            <label>Budget (optional)<input name="budget" maxLength={40} placeholder="e.g. R10 000" className={field} /></label>
            <label>Timeline (optional)<input name="timeline" maxLength={50} placeholder="e.g. By March" className={field} /></label>
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            <Button type="submit" value="email"><Mail />Open email</Button>
            <Button type="submit" value="whatsapp" variant="outline"><MessageCircle />Open WhatsApp</Button>
          </div>
          {draft && <div role="status">
            Finish sending in your app. If it didn’t open, copy this message to ashleyvrfx@gmail.com.
            <textarea aria-label="Quote request draft" readOnly value={draft} onFocus={e => e.target.select()} className={field} />
          </div>}
        </form>
      </DialogContent>
    </Dialog>
  );
}

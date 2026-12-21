import { useState, type FormEvent } from "react";
import { Mail, MessageCircle } from "lucide-react";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "./ui/dialog";

const currentPortfolioMonth = new Intl.DateTimeFormat("en-ZA", {
  timeZone: "Africa/Johannesburg",
  year: "numeric",
  month: "numeric",
});
const exampleMonthFormat = new Intl.DateTimeFormat("en-ZA", {
  timeZone: "Africa/Johannesburg",
  month: "long",
  year: "numeric",
});

function getTimelineExample(now = new Date()) {
  const parts = currentPortfolioMonth.formatToParts(now);
  const year = Number(parts.find(part => part.type === "year")?.value);
  const monthIndex = Number(parts.find(part => part.type === "month")?.value) - 1;
  const target = new Date(Date.UTC(year, monthIndex + 3, 1, 12));
  return "e.g. By " + exampleMonthFormat.format(target);
}

export default function QuoteRequest() {
  const [timelineExample, setTimelineExample] = useState(getTimelineExample);
  const [draft, setDraft] = useState("");
  const field = "mt-1 block w-full rounded-md border border-white/20 bg-background px-3 py-1.5 text-base";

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
    <Dialog onOpenChange={(open) => {
      setDraft("");
      if (open) setTimelineExample(getTimelineExample());
    }}>
      <DialogTrigger asChild>
        <Button size="lg" className="rounded-full px-1.5 text-xs min-[360px]:text-sm sm:px-6 bg-white text-black hover:bg-white">Request a quotation</Button>
      </DialogTrigger>
      <DialogContent className="max-h-[95dvh] gap-2 p-4 sm:p-5 w-[94vw] overflow-y-auto rounded-xl" data-lenis-prevent>
        <DialogTitle className="text-2xl">Request a quotation</DialogTitle>
        <DialogDescription>Share your idea, then send it by email or WhatsApp.</DialogDescription>
        <form onSubmit={prepare} onChange={() => setDraft("")} className="grid gap-2 text-sm">
          <label>Project type<select name="project" className={field}>
            <option>Website</option><option>Mobile app</option><option>Web app</option><option>App and website</option>
          </select></label>
          <label>Your name<input name="name" autoComplete="name" required pattern=".*\S.*" maxLength={70} className={field} /></label>
          <label>Email address<input name="email" autoComplete="email" type="email" required maxLength={100} className={field} /></label>
          <label>What should it do?<textarea name="brief" required rows={2} maxLength={500} className={field}
            onChange={e => e.target.setCustomValidity(e.target.value.trim() ? "" : "Describe your project.")}
            placeholder="Who will use it and what features do you need?" /></label>
          <div className="grid gap-2 grid-cols-2">
            <label>Budget (optional)<input name="budget" maxLength={40} placeholder="e.g. R10 000" className={field} /></label>
            <label>Timeline (optional)<input name="timeline" maxLength={50} placeholder={timelineExample} className={field} /></label>
          </div>
          <div className="grid gap-2 min-[360px]:grid-cols-2">
            <Button type="submit" value="email"><Mail />Email</Button>
            <Button type="submit" value="whatsapp" variant="outline"><MessageCircle />WhatsApp</Button>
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

import { useEffect, useState } from "react";
import { Github } from "lucide-react";

export default function GithubActivity() {
  const [days, setDays] = useState<number>();
  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/activity", { signal: controller.signal })
      .then(response => response.ok ? response.json() : null)
      .then(data => {
        if (Number.isInteger(data?.days) && data.days >= 0 && data.days <= 7) setDays(data.days);
      })
      .catch(() => {});
    return () => controller.abort();
  }, []);
  if (days === undefined) return null;
  if (days === 0) return (
    <p className="mt-3 flex items-center justify-center gap-2 text-xs text-neutral-300">
      <Github aria-hidden size={15} /> GitHub · Client activity hidden for privacy.
    </p>
  );
  return (
    <div className="mt-3 flex items-center justify-center gap-2 text-xs text-neutral-300">
      <Github aria-hidden size={15} />
      <span>GitHub · Active {days} of the last 7 days</span>
      <span aria-hidden className="flex gap-1">
        {Array.from({ length: 7 }, (_, i) => (
          <i key={i} className={`h-2 w-1.5 rounded-sm ${i < days ? "bg-white" : "bg-white/20"}`} />
        ))}
      </span>
    </div>
  );
}

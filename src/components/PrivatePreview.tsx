import { LockKeyhole } from "lucide-react";

export default function PrivatePreview() {
  return (
    <div className="grid h-full min-h-32 place-content-center justify-items-center gap-2 bg-[radial-gradient(ellipse_at_top,#252525,#080808)] px-4 text-center text-white">
      <LockKeyhole aria-hidden size={24} strokeWidth={1.5} />
      <p className="text-sm font-medium">Private preview</p>
      <p className="text-xs text-neutral-300">Screenshot withheld to protect client privacy.</p>
    </div>
  );
}

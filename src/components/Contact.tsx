import { useEffect, useRef } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { Github, Linkedin, Mail, Phone, ShieldCheck } from "lucide-react";
import QuoteRequest from "./QuoteRequest";

const contactItems = [
  {
    label: "Email",
    value: "ashleyvrfx@gmail.com",
    href: "mailto:ashleyvrfx@gmail.com",
    icon: Mail,
  },
  {
    label: "LinkedIn",
    value: "@ashleyvanrooyen",
    href: "https://www.linkedin.com/in/ashleyvanrooyen",
    icon: Linkedin,
  },
  {
    label: "GitHub",
    value: "@ashleyscomputer",
    href: "https://github.com/ashleyscomputer",
    icon: Github,
  },
  {
    label: "TryHackMe",
    value: "@ashleyloveslinux",
    href: "https://tryhackme.com/p/ashleyloveslinux",
    icon: ShieldCheck,
  },
  {
    label: "WhatsApp",
    value: "081 322 9264",
    href: "https://wa.me/27813229264",
    icon: Phone,
  },
];

const Contact = () => {
  const film = useRef<HTMLVideoElement>(null);
  const visible = useInView(film, { amount: 0.45 });
  const reduced = useReducedMotion();

  useEffect(() => {
    const video = film.current;
    if (!video) return;
    if (visible && !reduced && !video.ended) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [visible, reduced]);

  return (
    <section id="contact" className="scroll-mt-16 py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-6">
        <div id="quotation" className="grid items-center gap-7 md:grid-cols-2">
          <div className="space-y-5">
            <h2>Get in touch</h2>
            <p className="text-muted-foreground">Tell me about your app or website.</p>
            <QuoteRequest />
          </div>
          <video ref={film} muted playsInline controls preload="none"
            className="aspect-[15/8] w-full rounded-lg border border-white/10"
            aria-label="Example conversation about building an online booking calendar"
            poster="/assets/booking-chat.webp" src="/assets/booking-chat.webm" />
        </div>
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/15 pt-4">
          {contactItems.map(({ label, href, icon: Icon, value }) => (
            <a key={label} href={href} className="inline-flex min-h-11 items-center gap-2 text-sm hover:text-cyan-200">
              <Icon size={16} />{label === "Email" ? value : label}
            </a>
          ))}
          <a className="py-3 text-sm underline" href="/Ashley-Van-Rooyen-CV-2025.pdf" download>Download CV</a>
        </div>
      </div>
    </section>
  );
};

export default Contact;

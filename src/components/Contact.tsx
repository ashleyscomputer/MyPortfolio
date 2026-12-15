import NfcStory from "./NfcStory";
import { Github, Linkedin, Mail, Phone, QrCode, ShieldCheck } from "lucide-react";
import QuoteRequest from "./QuoteRequest";

import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "./ui/dialog";

const whatsapp = "https://wa.me/27813229264";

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
    href: whatsapp,
    icon: Phone,
  },
];

const Contact = () => {
  return (
    <section id="contact" className="scroll-mt-16 py-5 md:py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div id="quotation" className="grid items-center gap-4 md:grid-cols-2">
          <div className="space-y-3">
            <h2>Let’s talk</h2>
            <p className="text-muted-foreground">What would you like to build?</p>
            <div className="grid grid-cols-2 gap-2 sm:flex sm:gap-3">
              <QuoteRequest />
              <Dialog>
                <DialogTrigger className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/30 px-2 text-sm font-medium text-white transition-colors hover:bg-white/10 sm:px-5">
                  <QrCode size={19} aria-hidden="true" /> Chat with me
                </DialogTrigger>
                <DialogContent data-lenis-prevent className="max-h-[95dvh] gap-3 p-5 w-[92vw] max-w-sm overflow-y-auto rounded-2xl border-white/20 bg-black text-center text-white sm:rounded-2xl">
                  <DialogTitle className="pt-1 text-2xl">Chat with me</DialogTitle>
                  <DialogDescription className="text-neutral-300">
                    Scan the code or tap below to start a WhatsApp chat.
                  </DialogDescription>
                  <img src="/assets/ashley-whatsapp.png" alt="WhatsApp QR code for Ashley Van Rooyen" className="mx-auto aspect-square w-full max-w-[clamp(132px,calc(95dvh_-_224px),264px)] rounded-xl" />
                  <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center rounded-full bg-white font-semibold text-black hover:bg-neutral-200">
                    Open WhatsApp
                  </a>
                </DialogContent>
              </Dialog>
            </div>
          </div>
          <NfcStory />
        </div>
        <div className="mt-4 grid grid-cols-3 items-center border-t border-white/15 pt-2 sm:flex sm:flex-wrap sm:gap-x-6">
          {contactItems.map(({ label, href, icon: Icon, value }) => (
            <a key={label} href={href} className="inline-flex min-h-11 items-center gap-1 text-xs hover:underline sm:text-sm">
              <Icon size={16} />{label === "Email" ? <><span className="sm:hidden">Email</span><span className="hidden sm:inline">{value}</span></> : label}
            </a>
          ))}
          <a className="py-3 text-xs underline sm:text-sm" href="/Ashley-Van-Rooyen-CV-2025.pdf" download>Download CV</a>
        </div>
      </div>
    </section>
  );
};

export default Contact;



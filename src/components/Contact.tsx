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
    <section id="contact" className="scroll-mt-16 py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-6">
        <div id="quotation" className="grid items-center gap-7 md:grid-cols-2">
          <div className="space-y-5">
            <h2>Get in touch</h2>
            <p className="text-muted-foreground">Tell me about your app or website.</p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <QuoteRequest />
              <Dialog>
                <DialogTrigger className="inline-flex min-h-11 items-center gap-2 text-sm text-white underline-offset-4 hover:underline">
                  <QrCode size={19} aria-hidden="true" /> Or scan here
                </DialogTrigger>
                <DialogContent data-lenis-prevent className="max-h-[90dvh] w-[92vw] max-w-sm overflow-y-auto rounded-2xl border-white/20 bg-black text-center text-white sm:rounded-2xl">
                  <DialogTitle className="pt-4 text-xl">Chat with Ashley</DialogTitle>
                  <DialogDescription className="text-neutral-300">
                    Scan with your phone camera to open WhatsApp.
                  </DialogDescription>
                  <img src="/assets/ashley-whatsapp.png" alt="WhatsApp QR code for Ashley Van Rooyen" className="mx-auto aspect-square w-full max-w-[259px] rounded-xl" />
                  <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center rounded-full bg-white font-semibold text-black hover:bg-neutral-200">
                    Open WhatsApp
                  </a>
                </DialogContent>
              </Dialog>
            </div>
          </div>
          <NfcStory />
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



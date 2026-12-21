import { ArrowDown, Download, Github, Linkedin, Mail } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import QuoteRequest from "./QuoteRequest";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "./ui/dialog";

import { cardReveal, revealUp, staggerContainer } from "@/lib/animations";

const terminalEffect = `
  .portfolio-terminal {
    font-family: "Fira Code", Hack, "JetBrains Mono", Menlo, Consolas, monospace;
    font-variant-ligatures: none;
    letter-spacing: 0;
  }

  .portfolio-terminal-track {
    width: 13ch;
    box-sizing: content-box;
    border-inline-end: 2px solid #86efac;
    animation: portfolio-terminal-type 3s linear infinite;
  }

  .portfolio-terminal-letters {
    animation: portfolio-terminal-glitch 3s linear infinite;
  }

  @keyframes portfolio-terminal-type {
    0% { width: 0; animation-timing-function: steps(13, end); }
    30.333%, 63.667% { width: 13ch; }
    76.5% { width: 13ch; animation-timing-function: steps(13, end); }
    95.167%, 100% { width: 0; }
  }

  @keyframes portfolio-terminal-glitch {
    0%, 63.667%, 76.5%, 100% {
      transform: translateX(0);
      text-shadow: 0 0 9px #4ade8070;
    }
    67% {
      transform: translateX(-2px) skewX(-9deg);
      text-shadow: -5px 0 #a3e635, 5px 0 #22d3ee;
    }
    72% {
      transform: translateX(2px) skewX(6deg);
      text-shadow: 4px 0 #a3e635, -4px 0 #22d3ee;
    }
  }

  .portfolio-terminal[data-paused="true"] .portfolio-terminal-track {
    animation: none;
    border-color: transparent;
  }

  .portfolio-terminal[data-paused="true"] .portfolio-terminal-letters {
    animation: none;
  }

  @media (prefers-reduced-motion: reduce) {
    .portfolio-terminal .portfolio-terminal-track,
    .portfolio-terminal .portfolio-terminal-letters {
      animation: none;
      border-color: transparent;
    }
  }
`;

const Hero = () => {
  const [terminalPaused, setTerminalPaused] = useState(false);
  const [rickrollOpen, setRickrollOpen] = useState(false);
  // Touch browsers can block unmuted autoplay in a third-party frame.
  // Let the first tap inside the player start playback with sound instead.
  const touchPlayback = rickrollOpen && window.matchMedia("(hover: none) and (pointer: coarse)").matches;
  const rickrollSrc = `https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=${touchPlayback ? "0" : "1"}&controls=1&playsinline=1&rel=0`;
  const prefersReducedMotion = useReducedMotion();

  const scrollToProjects = () => {
    document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative flex min-h-[100svh] items-center justify-center overflow-hidden pb-16 pt-24 sm:pt-28 lg:min-h-screen lg:pb-0">
      <style>{terminalEffect}</style>
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="container relative z-10 mx-auto px-6"
      >
        <div className="grid items-center gap-9 sm:gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div variants={staggerContainer} className="space-y-4 text-center sm:space-y-5 lg:text-left">
            <motion.div variants={revealUp} className="space-y-4">
              <h1 className="text-balance text-4xl font-black leading-tight text-foreground sm:text-5xl md:text-7xl">
                Ashley Van Rooyen
              </h1>
              <p className="text-balance text-xl font-semibold text-cyan-100 md:text-2xl">
                Full Stack Developer
              </p>
              <p className="text-balance text-xl font-bold text-cyan-200 md:text-2xl">
                Passionate about{" "}
                <button
                  type="button"
                  disabled={Boolean(prefersReducedMotion)}
                  onClick={() => setTerminalPaused((paused) => !paused)}
                  aria-label={prefersReducedMotion ? "cybersecurity" : terminalPaused ? "Cybersecurity: resume animation" : "Cybersecurity: pause animation"}
                  title={prefersReducedMotion ? undefined : terminalPaused ? "Resume typing animation" : "Pause typing animation"}
                  data-paused={terminalPaused}
                  className="portfolio-terminal relative inline-block whitespace-nowrap rounded-sm p-0 pr-[2px] text-green-300 enabled:hover:underline enabled:hover:decoration-dotted focus-visible:outline focus-visible:outline-2 focus-visible:outline-green-300"
                >
                  <span aria-hidden="true" className="invisible">cybersecurity</span>
                  <span aria-hidden="true" className="portfolio-terminal-track pointer-events-none absolute left-0 top-0 block overflow-hidden">
                    <span className="portfolio-terminal-letters inline-block">cybersecurity</span>
                  </span>
                </button>
              </p>
            </motion.div>

            <motion.p variants={revealUp} className="text-sm leading-6 text-cyan-100 sm:text-base">
              I build websites and apps that help businesses worldwide turn more visits into bookings, orders, and sales.
            </motion.p>

            <motion.div variants={revealUp} className="flex flex-col items-center gap-4 pt-2 sm:flex-row sm:flex-wrap lg:justify-start">
              <QuoteRequest />
              <Button size="lg" onClick={scrollToProjects} className="rounded-full px-7 shadow-[0_0_24px_rgba(34,211,238,0.22)]">
                View Projects
                <ArrowDown className="h-4 w-4" />
              </Button>

              <Button size="lg" variant="outline" className="rounded-full border-white/15 bg-white/5 px-7 backdrop-blur" asChild>
                <a href="/Ashley-Van-Rooyen-CV-2026.pdf" download>
                  <Download className="h-4 w-4" />
                  Download CV
                </a>
              </Button>

              <div className="group/easter relative">
                <Dialog open={rickrollOpen} onOpenChange={setRickrollOpen}>
                  <DialogTrigger asChild>
                    <Button type="button" size="lg" variant="outline" className="rgb-easter-egg rounded-full px-6">
                      View My Passwords 👀
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-h-[min(92dvh,48rem)] w-[calc(100%-1.5rem)] max-w-2xl overflow-y-auto rounded-2xl border-cyan-300/20 bg-slate-950 p-4 text-slate-50 sm:p-6">
                    <div className="space-y-1.5 pr-8">
                      <DialogTitle className="text-2xl font-bold tracking-tight">You got Rickrolled.</DialogTitle>
                      <DialogDescription className="text-slate-300">No passwords here.</DialogDescription>
                    </div>
                    {rickrollOpen && (
                      <iframe
                        className="aspect-video min-h-[200px] w-full rounded-lg border-0 bg-black"
                        src={rickrollSrc}
                        title="Rick Astley: Never Gonna Give You Up"
                        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                        allowFullScreen
                        referrerPolicy="strict-origin-when-cross-origin"
                      />
                    )}
                  </DialogContent>
                </Dialog>
                <span className="pointer-events-none absolute left-1/2 top-[calc(100%+0.65rem)] w-max -translate-x-1/2 rounded-full border border-cyan-300/25 bg-background/90 px-3 py-1 text-xs text-cyan-100 invisible opacity-0 shadow-[0_0_18px_rgba(34,211,238,0.18)] backdrop-blur transition-opacity [@media(hover:hover)_and_(pointer:fine)]:group-hover/easter:visible [@media(hover:hover)_and_(pointer:fine)]:group-hover/easter:opacity-100">
                  totally safe, trust me
                </span>
              </div>
            </motion.div>

            <motion.div variants={revealUp} className="flex justify-center gap-5 pt-1 lg:justify-start">
              <a
                href="https://www.linkedin.com/in/ashleyvanrooyen"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="https://github.com/ashleyscomputer"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon"
                aria-label="GitHub Profile"
              >
                <Github className="h-5 w-5" />
              </a>
              <a href="mailto:ashleyvrfx@gmail.com" className="social-icon" aria-label="Email Ashley">
                <Mail className="h-5 w-5" />
              </a>
            </motion.div>
          </motion.div>

          <motion.div variants={cardReveal} className="mx-auto w-full max-w-sm overflow-hidden border border-white/15">
            <div className="overflow-hidden"><img src="/assets/Me.jpeg" alt="Ashley Van Rooyen" fetchPriority="high" className="hero-portrait aspect-[4/5] w-full object-cover" /></div>
            <div className="border-t border-white/70 bg-gradient-to-b from-white via-slate-50 to-slate-100 p-2.5 text-slate-900 sm:p-3.5">
              <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 py-2 shadow-sm">
                <div className="grid size-10 shrink-0 place-items-center rounded-lg bg-slate-50 ring-1 ring-slate-100">
                  <img src="/assets/security-plus.svg" alt="" width="32" height="32" className="size-8" />
                </div>
                <div className="min-w-0 text-left leading-tight">
                  <p className="text-[10px] font-bold uppercase tracking-wide text-slate-600">CompTIA Certified</p>
                  <p className="text-lg font-extrabold tracking-tight text-slate-950">Security+</p>
                </div>
              </div>
              <ul aria-label="Other credentials" className="mt-2 grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,0.66fr)] gap-1.5 sm:gap-2">
                <li className="min-w-0 rounded-lg border border-slate-200 bg-white/95 px-1.5 py-2 text-left shadow-sm sm:px-2">
                  <p className="text-[9px] font-bold uppercase tracking-wide text-sky-800">IBM</p>
                  <p className="mt-0.5 break-words text-[10px] font-semibold leading-tight text-slate-800 sm:text-[11px]">Cybersecurity Fundamentals</p>
                </li>
                <li className="min-w-0 rounded-lg border border-slate-200 bg-white/95 px-1.5 py-2 text-left shadow-sm sm:px-2">
                  <p className="text-[9px] font-bold uppercase tracking-wide text-sky-800">Oracle</p>
                  <p className="mt-0.5 break-words text-[10px] font-semibold leading-tight text-slate-800 sm:text-[11px]">OCI GenAI Professional</p>
                </li>
                <li className="min-w-0">
                  <a
                    href="#profile"
                    aria-label="More credentials"
                    onClick={() => {
                      const panel = document.getElementById("certifications")?.closest("details");
                      if (panel) {
                        panel.open = true;
                        panel.querySelector("summary")?.focus({ preventScroll: true });
                      }
                    }}
                    className="flex h-full min-h-11 items-center justify-center whitespace-nowrap rounded-lg border border-cyan-200 bg-cyan-50 px-1 text-center text-[11px] font-bold text-cyan-900 transition-colors hover:bg-cyan-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-700"
                  >
                    + More
                  </a>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </motion.div>

    </section>
  );
};

export default Hero;






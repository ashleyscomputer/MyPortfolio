import { ArrowDown, Download, Github, Linkedin, Mail } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import QuoteRequest from "./QuoteRequest";
import { Button } from "./ui/button";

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
                <Button size="lg" variant="outline" className="rgb-easter-egg rounded-full px-6" asChild>
                  <a
                    href="https://www.youtube.com/watch?v=dQw4w9WgXcQ"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Easter egg: opens Rick Astley Never Gonna Give You Up in a new tab. No passwords are stored or displayed."
                  >
                    View My Passwords 👀
                  </a>
                </Button>
                <span className="pointer-events-none absolute left-1/2 top-[calc(100%+0.65rem)] w-max -translate-x-1/2 rounded-full border border-cyan-300/25 bg-background/90 px-3 py-1 text-xs text-cyan-100 opacity-0 shadow-[0_0_18px_rgba(34,211,238,0.18)] backdrop-blur transition-opacity group-hover/easter:opacity-100 group-focus-within/easter:opacity-100">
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
            <div className="bg-[#f4f4f4] px-3 py-2.5 text-slate-900">
              <div className="flex items-center justify-center gap-2.5">
                <img src="/assets/security-plus.svg" alt="" width="34" height="34" className="size-[34px] shrink-0" />
                <div className="text-left leading-tight">
                  <p className="text-[11px] font-semibold text-slate-600">CompTIA Certified</p>
                  <p className="text-[17px] font-extrabold tracking-tight">Security+</p>
                </div>
              </div>
              <ul aria-label="Other credentials" className="mt-2 flex flex-wrap items-center justify-center gap-1.5 border-t border-slate-300 pt-2">
                <li className="rounded-full border border-slate-300 bg-slate-200/70 px-2 py-0.5 text-center text-[10px] font-semibold leading-tight text-slate-700">IBM Cybersecurity Fundamentals</li>
                <li className="rounded-full border border-slate-300 bg-slate-200/70 px-2 py-0.5 text-center text-[10px] font-semibold leading-tight text-slate-700">Oracle OCI GenAI Professional</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </motion.div>

    </section>
  );
};

export default Hero;






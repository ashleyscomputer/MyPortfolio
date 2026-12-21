import { ArrowDown, Download, Github, Linkedin, Mail } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import QuoteRequest from "./QuoteRequest";
import { Button } from "./ui/button";

import { cardReveal, revealUp, staggerContainer } from "@/lib/animations";

const Hero = () => {
  const [glitchRun, setGlitchRun] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const scrollToProjects = () => {
    document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative flex min-h-[100svh] items-center justify-center overflow-hidden pb-16 pt-24 sm:pt-28 lg:min-h-screen lg:pb-0">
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
                  onClick={() => setGlitchRun((run) => run + 1)}
                  aria-description="Tap or press Enter to replay the glitch"
                  className="relative inline-block whitespace-nowrap rounded-sm p-0 text-emerald-300 [text-shadow:0_0_12px_rgba(74,222,128,0.4)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-300"
                >
                  cybersecurity
                  {!prefersReducedMotion && (
                    <span key={glitchRun} aria-hidden="true" className="pointer-events-none absolute inset-0 select-none motion-reduce:hidden">
                      <span className="absolute inset-0 overflow-hidden">
                        <motion.span
                          className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-lime-300/45 to-transparent"
                          initial={{ x: "-110%", opacity: 0 }}
                          animate={{ x: ["-110%", "310%"], opacity: [0, 0.85, 0.75, 0] }}
                          transition={{ duration: 1.05, ease: "linear", delay: glitchRun === 0 ? 0.85 : 0, repeat: glitchRun === 0 ? 1 : 0, repeatDelay: 0.8 }}
                        />
                      </span>
                      <motion.span
                        className="absolute inset-0 text-lime-300"
                        style={{ clipPath: "inset(12% 0 48% 0)" }}
                        initial={{ x: 0, opacity: 0 }}
                        animate={{ x: [0, -9, 7, -5, 0], opacity: [0, 1, 0.9, 0.75, 0] }}
                        transition={{ duration: 0.95, delay: glitchRun === 0 ? 0.9 : 0, repeat: glitchRun === 0 ? 1 : 0, repeatDelay: 0.85 }}
                      >
                        cybersecurity
                      </motion.span>
                      <motion.span
                        className="absolute inset-0 text-cyan-300"
                        style={{ clipPath: "inset(55% 0 9% 0)" }}
                        initial={{ x: 0, opacity: 0 }}
                        animate={{ x: [0, 8, -7, 5, 0], opacity: [0, 0.95, 0.87, 0.7, 0] }}
                        transition={{ duration: 0.9, delay: glitchRun === 0 ? 0.95 : 0.05, repeat: glitchRun === 0 ? 1 : 0, repeatDelay: 0.9 }}
                      >
                        cybersecurity
                      </motion.span>
                    </span>
                  )}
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
                <a href="/Ashley-Van-Rooyen-CV-2025.pdf" download>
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
            <div className="flex items-center justify-center gap-4 bg-[#f4f4f4] px-5 py-3 text-slate-900">
              <img src="/assets/security-plus.svg" alt="" width="68" height="68" />
              <p className="text-base font-semibold">CompTIA Security+</p>
            </div>
          </motion.div>
        </div>
      </motion.div>

    </section>
  );
};

export default Hero;






import { useState } from "react";
import { motion } from "framer-motion";
import { Award, BadgeCheck } from "lucide-react";
import { certifications } from "@/data/certifications";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { cardReveal, revealUp, staggerContainer, viewportOnce } from "@/lib/animations";

const Certifications = () => {
  const [playing, setPlaying] = useState(() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  return (
    <section id="certifications" className="relative py-12 sm:py-16 lg:py-20">
      <div className="container mx-auto px-6">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="space-y-8 sm:space-y-10 lg:space-y-12"
        >
          <motion.div variants={revealUp} className="mx-auto max-w-3xl text-center">
            <p className="section-kicker">Credentials</p>
            <h2 className="text-4xl font-black md:text-5xl">Certifications</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Verified learning across networking, cybersecurity fundamentals, and cloud AI.
            </p>
          </motion.div>

          <article className="credential">
            <div className="plaque-stage" role="img" aria-label="Rotating two-sided CompTIA Security+ plaque for Ashley Van Rooyen">
              <div className="plaque" style={{ animationPlayState: playing ? "running" : "paused" }} aria-hidden="true">
                {Array.from({ length: 9 }, (_, i) => <i key={i} className="plaque-edge" style={{ transform: `translateZ(${i - 4}px)` }} />)}
                <div className="plaque-face"><small>ASHLEY VAN ROOYEN</small><img src="/assets/security-plus.svg" alt="" loading="lazy" /><span>CompTIA Security+</span></div>
                <div className="plaque-face plaque-back"><small>ASHLEY VAN ROOYEN</small><strong>Security+</strong><span>Obtained<br />30 September 2026</span><span>Expires<br />30 September 2029</span></div>
              </div>
            </div>
            <div><h3>CompTIA Security+</h3>
              <p>Obtained <time dateTime="2026-09-30">30 September 2026</time><br />Expires <time dateTime="2029-09-30">30 September 2029</time></p>
              <button type="button" onClick={() => setPlaying(!playing)}>{playing ? "Pause rotation" : "Resume rotation"}</button>
            </div>
          </article>
          <motion.div variants={staggerContainer} className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-3">
            {certifications.map((cert) => (
              <motion.div key={cert.title} variants={cardReveal} whileHover={{ y: -6, scale: 1.01 }}>
                <Card className="glass-panel group h-full rounded-2xl transition-all duration-300 hover:border-lime-300/35 hover:shadow-[0_0_40px_rgba(190,242,100,0.12)]">
                  <CardHeader className="space-y-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-lime-300/25 bg-lime-300/10 text-lime-100 shadow-[0_0_24px_rgba(190,242,100,0.14)]">
                        <Award className="h-6 w-6" />
                      </div>
                      <Badge variant="outline" className="border-white/10 bg-white/5 text-muted-foreground">
                        {cert.year}
                      </Badge>
                    </div>
                    <div>
                      <CardTitle className="text-xl leading-tight">{cert.title}</CardTitle>
                      <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-xs font-semibold text-cyan-100">
                        <BadgeCheck className="h-3.5 w-3.5" />
                        {cert.issuer}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm leading-6 text-muted-foreground">{cert.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Certifications;



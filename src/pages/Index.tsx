import { useState } from "react";
import { Terminal, Plus, Award, Briefcase, PlayCircle, Trophy } from "lucide-react";
import ProfileTerminal from "@/components/ProfileTerminal";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Achievements from "@/components/Achievements";
import HackathonRecap from "@/components/HackathonRecap";
import Certifications from "@/components/Certifications";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { MotionConfig } from "framer-motion";

const Index = () => {
  const [terminalOpen, setTerminalOpen] = useState(false);
  return (
    <MotionConfig reducedMotion="user"><div className="relative min-h-screen overflow-x-clip bg-background">

      <Navbar />
      <main className="relative z-10">
        <Hero />
        <Contact />
        <Projects />
        <section id="profile" className="profile-index mx-auto max-w-6xl scroll-mt-16 px-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h2 className="!mb-0">Behind the code</h2>
            <button type="button" aria-expanded={terminalOpen} aria-controls="profile-terminal"
              onClick={() => setTerminalOpen(!terminalOpen)}
              className="inline-flex min-h-11 items-center gap-2 font-mono text-sm text-neutral-400 hover:text-white">
              <Terminal size={16} aria-hidden="true" /> whoami
            </button>
          </div>
          <div id="profile-terminal" hidden={!terminalOpen}>
            <ProfileTerminal />
          </div>
          <div className="profile-list">
            {[
              { icon: Briefcase, title: "Experience", preview: "Follow my career timeline", content: <Experience /> },
              { icon: Award, title: "Certifications", preview: "CompTIA, Huawei, IBM and Oracle", content: <Certifications /> },
              { icon: Trophy, title: "Achievements", preview: "Hackathon wins and placements", content: <Achievements /> },
              { icon: PlayCircle, title: "Hackathon recap", preview: "Watch our Security Summit win", content: <HackathonRecap /> },
            ].map(({ icon: Icon, title, preview, content }) => (
              <details key={title}>
                <summary>
                  <Icon className="profile-symbol" aria-hidden="true" />
                  <span>{title}<small>{preview}</small></span>
                  <Plus className="profile-arrow" aria-hidden="true" />
                </summary>
                {content}
              </details>
            ))}
          </div>
        </section>

      </main>
      <Footer />
    </div></MotionConfig>
  );
};

export default Index;





import { ArrowUpRight, Award, Briefcase, Code2, PlayCircle, Trophy, UserRound } from "lucide-react";
import ProfileTerminal from "@/components/ProfileTerminal";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Achievements from "@/components/Achievements";
import HackathonRecap from "@/components/HackathonRecap";
import Certifications from "@/components/Certifications";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { MotionConfig } from "framer-motion";

const Index = () => {
  return (
    <MotionConfig reducedMotion="user"><div className="relative min-h-screen overflow-x-clip bg-background">

      <Navbar />
      <main className="relative z-10">
        <Hero />
        <Contact />
        <Projects />
        <section id="profile" className="profile-index mx-auto max-w-6xl scroll-mt-16 px-6">
          <h2>Behind the code</h2>
          <ProfileTerminal />
          <div className="profile-tiles">
            {[
              { icon: UserRound, title: "About me", caption: "My story in Kimberley", content: <About /> },
              { icon: Code2, title: "Skills & interests", caption: "Linux, databases and more", content: <Skills /> },
              { icon: Briefcase, title: "Experience", caption: "Follow my career timeline", content: <Experience /> },
              { icon: Award, title: "Certifications", caption: "Explore my Security+ badge", content: <Certifications /> },
              { icon: Trophy, title: "Achievements", caption: "Hackathon wins and placements", content: <Achievements /> },
              { icon: PlayCircle, title: "Hackathon recap", caption: "Watch our Security Summit win", content: <HackathonRecap /> },
            ].map(({ icon: Icon, title, caption, content }) => (
              <details key={title} onToggle={({ currentTarget }) => {
                if (currentTarget.open) currentTarget.scrollIntoView({ block: "start" });
              }}>
                <summary>
                  <Icon className="profile-symbol" aria-hidden="true" />
                  <span><strong>{title}</strong><small>{caption}</small></span>
                  <ArrowUpRight className="profile-arrow" aria-hidden="true" />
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





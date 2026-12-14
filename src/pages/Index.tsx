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
          <h2>Profile &amp; credentials</h2>
          {[
            ["About Ashley", <About />], ["Skills & interests", <Skills />],
            ["Experience", <Experience />], ["Certifications", <Certifications />],
            ["Achievements", <Achievements />], ["Hackathon recap", <HackathonRecap />],
          ].map(([title, content]) => (
            <details key={String(title)}><summary>{title}</summary>{content}</details>
          ))}
        </section>

      </main>
      <Footer />
    </div></MotionConfig>
  );
};

export default Index;





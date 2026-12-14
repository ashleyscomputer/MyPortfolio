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
          {[
            { title: "About Ashley", caption: "From Kimberley to ICT", content: <About /> },
            { title: "Skills & interests", caption: "What I’m building and learning", content: <Skills /> },
            { title: "Experience", caption: "From fieldwork to IT", content: <Experience /> },
            { title: "Certifications", caption: "From networking to Security+", content: <Certifications /> },
            { title: "Achievements", caption: "Where my teams placed", content: <Achievements /> },
            { title: "Hackathon recap", caption: "Inside our Security Summit win", content: <HackathonRecap /> },
          ].map(({ title, caption, content }) => (
            <details key={title}>
              <summary>
                <span>{title}</span>
                <span className="text-sm text-muted-foreground">{caption}</span>
              </summary>
              {content}
            </details>
          ))}
        </section>

      </main>
      <Footer />
    </div></MotionConfig>
  );
};

export default Index;





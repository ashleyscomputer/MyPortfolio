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
        <Projects />
        <Skills />
        <About />

        <Achievements />
        <HackathonRecap />
        <Experience />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </div></MotionConfig>
  );
};

export default Index;


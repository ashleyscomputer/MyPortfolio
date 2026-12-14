import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: "Home", href: "#hero" },
    { label: "Contact", href: "#contact" },
    { label: "Projects", href: "#projects" },
    { label: "Profile", href: "#profile" },

  ];

  const scrollToSection = (href: string) => {
    setIsOpen(false);
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-background/70 shadow-[0_10px_35px_rgba(0,0,0,0.22)] backdrop-blur-xl">
      <div className="container mx-auto px-3 sm:px-6 py-3">
        <div className="flex items-center justify-between gap-2">
          <button
            onClick={() => scrollToSection("#hero")}
            className="group mr-auto text-left text-sm sm:text-lg font-bold text-foreground transition-colors hover:text-primary md:text-xl"
          >
            <span className="aurora-text">Ashley Van Rooyen</span>

          </button>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6 mr-3">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => scrollToSection(item.href)}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-cyan-200"
              >
                {item.label}
              </button>
            ))}
            <a href="/Ashley-Van-Rooyen-CV-2025.pdf" download className="text-sm font-medium hover:underline">
              Download CV
            </a>
          </div>
          <a href="/hire" className="group inline-flex min-h-11 shrink-0 items-center gap-1 rounded-full bg-white px-3 text-xs font-semibold text-black transition-shadow hover:shadow-[0_0_22px_#ffffff4d] sm:gap-2 sm:px-5 sm:text-sm">
            Want to hire me?
            <ArrowUpRight size={16} className="motion-safe:transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          {/* Mobile Menu Button */}
          <button
            aria-label="Toggle navigation" aria-expanded={isOpen} onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-foreground"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden mt-4 pb-4 flex flex-col gap-4 animate-fade-in">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => scrollToSection(item.href)}
                className="py-2 text-left text-muted-foreground transition-colors hover:text-cyan-200"
              >
                {item.label}
              </button>
            ))}
            <a href="/Ashley-Van-Rooyen-CV-2025.pdf" download>
              <Button variant="default" className="w-full rounded-full">
                Download CV
              </Button>
            </a>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;



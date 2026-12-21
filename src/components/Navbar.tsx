import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";

const navGlow =
  "inline-flex min-h-11 shrink-0 items-center whitespace-nowrap rounded-full border text-cyan-50 motion-safe:transition-shadow motion-safe:duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-200";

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
    <nav className="fixed top-0 z-50 w-full bg-gradient-to-b from-black/85 to-black/65 backdrop-blur-xl">
      <div className="container mx-auto px-3 sm:px-6 py-3">
        <div className="flex items-center justify-between gap-2">
          <button
            onClick={() => scrollToSection("#hero")}
            className={`${navGlow} mr-auto border-cyan-300/25 bg-slate-950/75 px-2 text-left text-xs shadow-[0_0_14px_#22d3ee24,inset_0_0_9px_#22d3ee14] hover:shadow-[0_0_21px_#22d3ee52,inset_0_0_12px_#22d3ee23] focus-visible:shadow-[0_0_21px_#22d3ee52] min-[360px]:px-3 sm:px-4 sm:text-base md:text-lg`}
          >
            <span className="striped-name">Ashley Van Rooyen</span>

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
          <a href="/hire" className={`${navGlow} group gap-1 border-cyan-200/65 bg-gradient-to-r from-slate-950 via-cyan-950 to-slate-950 px-2.5 text-[11px] font-semibold shadow-[0_0_20px_#22d3ee52,inset_0_0_11px_#22d3ee2e] hover:shadow-[0_0_27px_#22d3ee8a,inset_0_0_13px_#22d3ee4d] focus-visible:shadow-[0_0_27px_#22d3ee8a] min-[360px]:px-3 min-[360px]:text-xs sm:gap-2 sm:px-5 sm:text-sm`}>
            <span className="striped-name">Want to hire me?</span>
            <ArrowUpRight aria-hidden="true" size={16} className="shrink-0 text-cyan-200 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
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



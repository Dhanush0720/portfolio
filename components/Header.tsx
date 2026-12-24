"use client";

import { useState, useEffect } from "react";

interface HeaderProps {
  activeTheme: "dark" | "light";
  activeSection: string;
}

export default function Header({ activeTheme, activeSection }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Close the phone menu with Escape
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
    { name: "Expertise", id: "expertise" },
    { name: "Skills", id: "skills" },
    { name: "Experience", id: "experience" },
    { name: "Projects", id: "projects" },
    { name: "Certifications", id: "certifications" },
    { name: "Contact", id: "contact" },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  const isDark = activeTheme === "dark";

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        menuOpen
          ? isDark
            ? "bg-black border-b border-white/10 py-4"
            : "bg-white border-b border-gray-200 py-4 shadow-sm"
          : scrolled
          ? isDark
            ? "bg-black/85 border-b border-white/10 backdrop-blur-md py-4"
            : "bg-white/90 border-b border-gray-200 backdrop-blur-md py-4 shadow-sm"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo — "Dhanush." with red dot like "Sushmita." */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, "home")}
          className={`text-xl font-black tracking-tight transition-colors duration-500 ${
            isDark ? "text-white" : "text-gray-900"
          }`}
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          Dhanush
          <span className="text-[#ff2a2a]">.</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-4 lg:gap-8">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => handleNavClick(e, link.id)}
              className={`text-sm font-medium transition-colors duration-300 ${
                activeSection === link.id
                  ? isDark ? "text-white font-semibold" : "text-gray-900 font-semibold"
                  : isDark
                  ? "text-white/70 hover:text-white"
                  : "text-gray-500 hover:text-gray-900"
              }`}
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Empty spacer to keep nav centered */}
        <div className="hidden lg:block w-24" />

        {/* Phone menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className={`md:hidden w-11 h-11 -mr-2 flex items-center justify-center ${
            isDark ? "text-white" : "text-gray-900"
          }`}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d={menuOpen ? "M6 18L18 6M6 6l12 12" : "M4 7h16M4 12h16M4 17h16"}
            />
          </svg>
        </button>
      </div>

      {/* Phone menu */}
      {menuOpen && (
        <nav id="mobile-menu" className="md:hidden px-6 pt-3 flex flex-col">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => handleNavClick(e, link.id)}
              className={`font-body py-3 text-base font-medium ${
                activeSection === link.id
                  ? "text-[#ff2a2a]"
                  : isDark
                  ? "text-white"
                  : "text-gray-900"
              }`}
            >
              {link.name}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

"use client";

import { useEffect, useState } from "react";

const LINKS = [
  { label: "Home", href: "/#home", id: "home" },
  { label: "Work", href: "/#work", id: "work" },
  { label: "Services", href: "/#services", id: "services" },
  { label: "About", href: "/#about", id: "about" },
  { label: "Contact", href: "/#contact", id: "contact" },
];

const SECTION_IDS = LINKS.map((link) => link.id);

export default function Navbar() {
  const [activeLink, setActiveLink] = useState("home");

  useEffect(() => {
    // Handle project pages
    if (typeof window !== "undefined" && window.location.pathname.includes("/projects/")) {
      setActiveLink("work");
      return;
    }

    // Intersection Observer for scroll-based active state
    const visibleSections = new Set();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleSections.add(entry.target.id);
          } else {
            visibleSections.delete(entry.target.id);
          }
        });

        // Find the most recent visible section
        for (const id of SECTION_IDS) {
          if (visibleSections.has(id)) {
            setActiveLink(id);
          }
        }
      },
      {
        rootMargin: "-40% 0px -40% 0px", // Trigger when 60% visible
        threshold: 0,
      }
    );

    // Observe all sections
    SECTION_IDS.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-black/60 border-b border-white/10">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4 text-white">
        <a 
          href="#home" 
          className="text-xl font-semibold tracking-[0.2em] uppercase text-white/90 hover:text-yellow-300 hover:scale-105 transition duration-300"
        >
          Safeek
        </a>

        <div className="hidden md:flex items-center gap-8 text-sm">
          {LINKS.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className={`relative transition duration-300 ${
                activeLink === link.id
                  ? "text-yellow-300 after:w-full"
                  : "text-gray-300 hover:text-white after:w-0"
              } after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:bg-yellow-400 after:transition-all after:duration-300 hover:after:w-full`}
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href="/#contact"
          className="rounded-full px-6 py-2.5 border border-white/20 hover:border-yellow-400/50 hover:text-yellow-300 hover:scale-105 transition duration-300"
        >
          Hire Me
        </a>
      </div>
    </nav>
  );
}

import React, { useState, useEffect } from "react";
import { ArrowDown, X } from "lucide-react";
import { projects } from "../data/projects.js";

export default function FloatingNav() {
  const [isVisible, setIsVisible] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Visible only if scrolled more than 150vh (1.5 * viewport height)
      const threshold = window.innerHeight * 1.5;
      setIsVisible(window.scrollY > threshold);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent background scrolling when menu modal is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  // Jump to the next component below current scroll position
  const jumpToNext = () => {
    const targets = [
      document.getElementById("skills"),
      document.getElementById("works"),
      ...projects.map((p) => document.getElementById(`project-${p.id}`)),
      document.getElementById("contact"),
      document.querySelector("footer"),
    ].filter(Boolean);

    // Find the next element whose top is below the viewport header (rect.top > 80px)
    const nextTarget = targets.find((el) => {
      const rect = el.getBoundingClientRect();
      return rect.top > 80;
    });

    if (nextTarget) {
      nextTarget.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollBy({ top: window.innerHeight * 0.85, behavior: "smooth" });
    }
  };

  const scrollToProject = (projectId) => {
    setIsMenuOpen(false);
    setTimeout(() => {
      const el = document.getElementById(`project-${projectId}`);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }, 150);
  };

  return (
    <>
      {/* Floating 2-button dock enclosed in a pill badge at the bottom-right */}
      <div
        className={`fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-40 transition-all duration-300 ${
          isVisible && !isMenuOpen
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-8 pointer-events-none"
        }`}
      >
        {/* Black Pill Badge Housing Both Buttons */}
        <div className="flex items-center gap-2 p-1.5 rounded-full bg-neutral-950/95 backdrop-blur-md border border-neutral-800 shadow-[0_8px_32px_rgba(0,0,0,0.35)]">
          {/* Button 1: Menu button with '=' icon like in reference image */}
          <button
            onClick={() => setIsMenuOpen(true)}
            className="w-11 h-11 sm:w-12 sm:h-12 rounded-full border-2 border-neutral-900 bg-[#c3c7cc] hover:bg-[#b0b5bc] flex items-center justify-center shadow-sm active:scale-95 transition-all cursor-pointer"
            title="Open projects menu"
            aria-label="Open projects menu"
          >
            <div className="flex flex-col gap-1 items-center justify-center">
              <span className="w-4 h-[2px] bg-neutral-950 rounded-full block"></span>
              <span className="w-4 h-[2px] bg-neutral-950 rounded-full block"></span>
            </div>
          </button>

          {/* Button 2: Arrow pointing to bottom (smoothly jumps to next section/project) */}
          <button
            onClick={jumpToNext}
            className="w-11 h-11 sm:w-12 sm:h-12 rounded-full border-2 border-neutral-900 bg-white hover:bg-neutral-100 text-neutral-950 flex items-center justify-center shadow-sm active:scale-95 transition-all cursor-pointer"
            title="Jump to next section"
            aria-label="Jump to next section"
          >
            <ArrowDown className="w-5 h-5 stroke-[2.2]" />
          </button>
        </div>
      </div>

      {/* Full-screen bottom-sheet overlay menu in large Plus Jakarta Sans font */}
      <div
        className={`fixed inset-0 z-50 flex flex-col justify-between p-6 sm:p-12 md:p-16 bg-[#e4e2de]/92 sm:bg-[#e4e2de]/88 backdrop-blur-2xl transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isMenuOpen ? "translate-y-0" : "translate-y-full pointer-events-none"
        }`}
      >
        {/* Top spacer */}
        <div className="w-full h-8" />

        {/* Centered list of projects in large Plus Jakarta Sans font matching reference image */}
        <div className="w-full max-w-4xl mx-auto flex flex-col items-center justify-center text-center space-y-4 sm:space-y-6 md:space-y-8 my-auto font-sans">
          {projects.map((project) => (
            <button
              key={project.id}
              onClick={() => scrollToProject(project.id)}
              className="font-sans font-bold text-3xl sm:text-5xl md:text-6xl lg:text-7xl leading-tight tracking-tight text-neutral-900 hover:text-neutral-500 active:scale-98 transition-all cursor-pointer"
            >
              {project.title}
            </button>
          ))}
        </div>

        {/* Bottom Close Button (circular black close button like in reference image) */}
        <div className="w-full flex justify-center pb-2 sm:pb-4">
          <button
            onClick={() => setIsMenuOpen(false)}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-neutral-950 text-white flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-all cursor-pointer"
            title="Close menu"
            aria-label="Close menu"
          >
            <X className="w-4.5 h-4.5 stroke-[2.5]" />
          </button>
        </div>
      </div>
    </>
  );
}

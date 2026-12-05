import React from "react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="w-full flex flex-col items-center justify-center text-center pb-20 sm:pb-28">
      {/* Back to Top button matching reference typography */}
      <button
        onClick={scrollToTop}
        className="font-sans text-4xl sm:text-6xl font-medium text-neutral-400 hover:text-neutral-900 transition-colors duration-200 cursor-pointer tracking-tight"
      >
        Back to Top
      </button>

      {/* Copyright line matching reference typography */}
      <div className="font-sans text-xs sm:text-xl font-bold text-neutral-900 tracking-tight mt-6">
        Copyright © 2026
      </div>
    </footer>
  );
}

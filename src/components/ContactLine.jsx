import React, { useState } from "react";
import { Check } from "lucide-react";

export default function ContactLine({ className = "" }) {
  const [copied, setCopied] = useState(false);

  const email = "mtamusfirofficial@gmail.com";
  const twitterUrl = "https://x.com/Muxfir";
  const linkedinUrl = "https://www.linkedin.com/in/musfir-thahir/";

  const handleEmailClick = (e) => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`w-full ${className}`}>
      <div className="border-t border-neutral-300/70 sm:border-neutral-300/80 sm:pt-5 sm:pb-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between font-sans">
          {/* Left: Contact label (Hidden in mobile mode, visible on sm: screens and above) */}
          <div className="hidden sm:block font-bold text-neutral-950 text-lg sm:text-3xl tracking-tight">
            Contact
          </div>

          {/* Links: Stacked full-width rows with dividers on mobile, horizontal row on desktop */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:gap-8 sm:gap-12 text-xl sm:text-2xl w-full sm:w-auto">
            {/* Email */}
            <div className="relative border-b border-neutral-300/70 sm:border-b-0 py-3.5 sm:py-0 w-full sm:w-auto">
              <a
                href={`mailto:${email}`}
                onClick={handleEmailClick}
                className="block text-neutral-500 hover:text-neutral-950 transition-colors duration-150 font-medium"
              >
                Email
              </a>
              {copied && (
                <span className="absolute right-0 top-1/2 -translate-y-1/2 sm:right-auto sm:top-auto sm:-top-8 sm:left-1/2 sm:-translate-x-1/2 bg-neutral-900 text-white text-xs font-normal px-2.5 py-1 rounded shadow-md whitespace-nowrap pointer-events-none flex items-center gap-1 z-30">
                  <Check className="w-3.5 h-3.5 text-emerald-400" /> Copied
                </span>
              )}
            </div>

            {/* X / Twitter */}
            <div className="border-b border-neutral-300/70 sm:border-b-0 py-3.5 sm:py-0 w-full sm:w-auto">
              <a
                href={twitterUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-neutral-500 hover:text-neutral-950 transition-colors duration-150 font-medium"
              >
                X/twitter
              </a>
            </div>

            {/* LinkedIn */}
            <div className="border-b border-neutral-300/70 sm:border-b-0 py-3.5 sm:py-0 w-full sm:w-auto">
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-neutral-500 hover:text-neutral-950 transition-colors duration-150 font-medium"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

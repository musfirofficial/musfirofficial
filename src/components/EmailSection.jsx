import React, { useState } from "react";
import { Copy, Check, ArrowUpRight } from "lucide-react";

export default function EmailSection() {
  const [copied, setCopied] = useState(false);
  const email = "mtamusfirofficial@gmail.com";

  const copyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  return (
    <section id="contact" className="w-full scroll-mt-16">
      {/* Section Border & Header */}
      <div className="pb-8">
        <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-neutral-900 tracking-tight leading-[1.15]">
          Let's work together.
        </h2>
      </div>

      {/* Large Interactive Email Card / Row */}
      <div className="w-full flex flex-col md:flex-row md:items-center md:justify-between gap-6 py-6">
        <div
          onClick={copyEmail}
          className="group cursor-pointer select-all max-w-full"
          title="Click to copy email address"
        >
          <div className="font-sans text-[20px] min-[380px]:text-[22px] sm:text-3xl md:text-4xl lg:text-5xl font-medium text-neutral-900 group-hover:text-neutral-500 transition-colors tracking-tight break-all sm:break-normal leading-normal py-1 pb-2">
            {email}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3 shrink-0 flex-wrap">
          <button
            onClick={copyEmail}
            className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-neutral-900 hover:bg-neutral-800 text-white text-sm sm:text-base font-sans font-medium transition-all shadow-sm active:scale-95 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-400" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>Copy Email</span>
              </>
            )}
          </button>

          <a
            href={`mailto:${email}`}
            className="inline-flex items-center gap-1.5 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-neutral-200/80 hover:bg-neutral-300/90 text-neutral-900 text-sm sm:text-base font-sans font-medium transition-colors"
          >
            <span>Send Email</span>
            <ArrowUpRight className="w-4 h-4 text-neutral-700" />
          </a>
        </div>
      </div>
    </section>
  );
}

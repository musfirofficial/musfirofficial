import React from "react";
import { ArrowUpRight, Image as ImageIcon } from "lucide-react";

export default function ProjectItem({ project, onSelectProject }) {
  // Changable by code: 'repository' or 'website'
  const isWebsite = project.buttonType === "website";
  const buttonLabel = isWebsite ? "View Website" : "View Repository";
  const buttonUrl =
    project.buttonUrl || (isWebsite ? project.websiteUrl : project.githubUrl);

  return (
    <article id={`project-${project.id}`} className="border-t border-neutral-300/80 pt-12 sm:pt-16 pb-16 sm:pb-24 last:pb-0 scroll-mt-16">
      {/* Project Heading: scaled so it is smaller than Section Heading on both mobile & desktop */}
      <h3
        onClick={() => onSelectProject(project)}
        className="font-heading text-2xl min-[400px]:text-[26px] sm:text-3xl md:text-4xl lg:text-[46px] text-neutral-900 tracking-tight hover:text-neutral-600 transition-colors cursor-pointer mb-3 sm:mb-4"
      >
        {project.title}
      </h3>

      {/* Descriptive paragraph and Read more button on a new line */}
      <div className="font-sans text-[18px] min-[400px]:text-[20px] sm:text-2xl md:text-[26px] lg:text-3xl text-neutral-700 leading-relaxed font-normal mb-6 sm:mb-8">
        <p className="block">{project.summary}</p>
        <div className="mt-2.5 sm:mt-3">
          <button
            onClick={() => onSelectProject(project)}
            className="group inline-flex items-center gap-1.5 text-neutral-500 hover:text-neutral-950 transition-colors font-medium cursor-pointer text-base sm:text-lg md:text-xl"
          >
            <span>Read more</span>
            <span className="transform group-hover:translate-x-1 transition-transform inline-block font-normal">
              →
            </span>
          </button>
        </div>
      </div>

      {/* Full-width (16:9) image placeholder with Mac-style border */}
      <div className="relative w-full aspect-[16/9] bg-[#f5f4f0] rounded-2xl md:rounded-3xl border border-neutral-300/80 overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.03)] group select-none">
        {/* Mac-style Window Header Bar */}
        <div className="absolute top-0 inset-x-0 h-9 sm:h-10 bg-neutral-200/80 backdrop-blur-md border-b border-neutral-300/70 px-4 flex items-center justify-between z-20">
          {/* Mac 3 control buttons: gray by default, colored only on hover */}
          <div className="flex items-center space-x-2">
            <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-neutral-300 group-hover:bg-[#ff5f56] transition-colors duration-200" />
            <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-neutral-300 group-hover:bg-[#ffbd2e] transition-colors duration-200" />
            <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-neutral-300 group-hover:bg-[#27c93f] transition-colors duration-200" />
          </div>

          {/* Domain title: hidden in mobile view, visible on sm: screens and above */}
          <div className="hidden sm:block text-[11px] sm:text-xs font-mono text-neutral-500 tracking-tight">
            {project.title.toLowerCase()}.musfir.dev
          </div>

          <div className="w-6 sm:w-12"></div>
        </div>

        {/* Inner Content Area: Uploaded image or stylish placeholder */}
        <div className="pt-9 sm:pt-10 h-full w-full overflow-hidden flex flex-col">
          {project.image ? (
            <img
              src={project.image}
              alt={project.title}
              loading="lazy"
              className="w-full h-full object-cover object-top group-hover:scale-[1.015] transition-transform duration-500 ease-out"
            />
          ) : (
            <div className="relative w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-[#f7f6f3] to-[#edebe6]">
              {/* Subtle background grid pattern */}
              <div
                className="absolute inset-0 opacity-[0.03] pointer-events-none"
                style={{
                  backgroundImage: "radial-gradient(#000 1px, transparent 1px)",
                  backgroundSize: "16px 16px",
                }}
              />

              <div className="relative z-10 flex flex-col items-center max-w-sm">
                <div className="w-12 h-12 rounded-2xl bg-white border border-neutral-300/80 shadow-sm flex items-center justify-center mb-3 text-neutral-400">
                  <ImageIcon className="w-6 h-6 stroke-[1.5]" />
                </div>
                <h4 className="font-heading text-lg sm:text-xl font-medium text-neutral-800">
                  {project.title} Screenshot
                </h4>
                <p className="text-xs sm:text-sm text-neutral-500 mt-1 font-sans">
                  16:9 Image Placeholder • Add image path in{" "}
                  <code className="font-mono bg-neutral-200/60 px-1 py-0.5 rounded text-[11px]">
                    projects.js
                  </code>
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Right Bottom Corner: Shows text + arrow on desktop, only arrow on mobile */}
        <div className="absolute bottom-3 right-3 sm:bottom-6 sm:right-6 z-20">
          <a
            href={buttonUrl}
            target="_blank"
            rel="noopener noreferrer"
            title={buttonLabel}
            aria-label={buttonLabel}
            className="inline-flex items-center justify-center p-2.5 sm:px-5 sm:py-2.5 rounded-full bg-white/95 hover:bg-neutral-900 text-neutral-900 hover:text-white text-xs sm:text-sm font-sans font-medium shadow-md hover:shadow-xl border border-neutral-300/80 transition-all duration-200 backdrop-blur-sm"
          >
            <span className="hidden sm:inline mr-2">{buttonLabel}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </article>
  );
}

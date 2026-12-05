import React from "react";
import ProjectItem from "./ProjectItem.jsx";
import { projects } from "../data/projects.js";

export default function Works({ onSelectProject, onSeeAll }) {
  return (
    <section id="works" className="w-full">
      {/* Works Header: "Explore the work I have done" + "See all →" on right */}
      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-3 mb-8 sm:mb-12">
        <h2 className="font-heading text-[30px] min-[400px]:text-[34px] sm:text-4xl md:text-5xl lg:text-6xl text-neutral-900 tracking-tight leading-[1.15]">
          Explore the work I have done
        </h2>

        <button
          onClick={onSeeAll}
          className="group inline-flex items-center gap-2 text-neutral-500 hover:text-neutral-900 transition-colors text-2xl sm:text-3xl font-sans font-semibold cursor-pointer shrink-0 text-left"
        >
          <span>See all</span>
          <span className="transform group-hover:translate-x-1.5 transition-transform inline-block">
            →
          </span>
        </button>
      </div>

      {/* Projects Section */}
      <div className="flex flex-col">
        {projects.map((project) => (
          <ProjectItem
            key={project.id}
            project={project}
            onSelectProject={onSelectProject}
          />
        ))}
      </div>
    </section>
  );
}

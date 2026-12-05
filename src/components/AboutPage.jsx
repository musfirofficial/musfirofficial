import React, { useEffect } from "react";
import { Download } from "lucide-react";
import ContactLine from "./ContactLine.jsx";
import Footer from "./Footer.jsx";

export default function AboutPage({ onBack }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
    <div className="min-h-screen bg-[#faf9f8] text-[#161616] flex flex-col font-sans selection:bg-neutral-900 selection:text-white animate-fadeIn">
      <main className="w-full mx-auto px-5 sm:px-8 md:px-12 lg:px-16 flex-1 flex flex-col pt-8 sm:pt-12">
        {/* Top Header Row: '← Back to Works' and name matching Contact size (text-lg sm:text-3xl font-bold) */}
        <div className="flex items-center justify-between pb-8 sm:pb-12 font-sans">
          <button
            onClick={onBack}
            className="group inline-flex items-center gap-2 font-bold text-neutral-950 text-lg sm:text-3xl tracking-tight hover:text-neutral-500 transition-colors cursor-pointer"
          >
            <span className="transform group-hover:-translate-x-1.5 transition-transform inline-block font-normal">
              ←
            </span>
            <span>Back to Works</span>
          </button>

          <span className="font-bold text-neutral-950 text-lg sm:text-3xl tracking-tight">
            Musfir Thahir
          </span>
        </div>

        {/* Section Label: About Me (increased size) */}
        <div className="pt-4 sm:pt-6">
          <span className="text-xl sm:text-3xl font-sans font-semibold text-neutral-950 tracking-tight">
            About Me
          </span>
          <div className="w-full border-t border-neutral-300/80 mt-3 sm:mt-5" />
        </div>

        {/* Main Big Statement: exact same style, font (Crimson Pro), size, leading and full width as Hero */}
        <div className="my-8 sm:my-14 w-full">
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-[68px] xl:text-[76px] text-neutral-900 leading-[1.12] sm:leading-[1.1] tracking-[-0.025em] w-full">
            I am a software engineer, tutor, and freelancer specializing in
            intelligent systems, currently in my final year of BIT at the
            University of Colombo.
          </h1>
        </div>

        {/* Detailed Story Paragraphs: Full width and matching skills/project summary size */}
        <div className="space-y-6 sm:space-y-10 w-full text-[18px] min-[400px]:text-[20px] sm:text-2xl md:text-[26px] lg:text-3xl text-neutral-700 leading-relaxed font-normal">
          <p>
            I began my Bachelor of Information Technology (BIT) at the{" "}
            <strong className="text-neutral-950 font-semibold">
              University of Colombo School of Computing (UCSC)
            </strong>{" "}
            in 2024 and am currently pursuing my final year. Born and based in
            Batticaloa, Sri Lanka, I focus on building practical, high-impact
            systems that solve tangible problems.
          </p>

          <p>
            As an active freelance software engineer, I design and build
            production-grade architectures—including{" "}
            <strong className="text-neutral-950 font-semibold">
              Inventory Management Systems (IMS)
            </strong>
            ,{" "}
            <strong className="text-neutral-950 font-semibold">
              SaaS products
            </strong>
            ,{" "}
            <strong className="text-neutral-950 font-semibold">
              Point of Sale (POS) software
            </strong>
            , and customized enterprise web applications.
          </p>

          <p>
            I am deeply dedicated to Artificial Intelligence and its related
            stacks: specializing in Retrieval-Augmented Generation (RAG), vector
            indexing, semantic search, and agentic integrations with Python,
            FastAPI, React, and modern databases.
          </p>

          <p>
            In addition to software engineering, I am a passionate tutor and
            educator, teaching computer science fundamentals, coding paradigms,
            and modern software development to aspiring builders.
          </p>
        </div>

        {/* Button to Download CV */}
        <div className="mt-10 sm:mt-14 mb-14 sm:mb-20">
          <a
            href="/resume.pdf"
            download="Musfir_Thahir_CV.pdf"
            className="inline-flex items-center gap-2.5 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-neutral-950 hover:bg-neutral-800 text-white text-base sm:text-lg font-sans font-medium transition-all shadow-md hover:shadow-xl cursor-pointer active:scale-95"
          >
            <Download className="w-5 h-5 stroke-[2]" />
            <span>Download CV</span>
          </a>
        </div>

        {/* Bottom Image Placeholder (Full Width, No Mac border as requested) */}
        <div className="w-full aspect-[16/9] sm:aspect-[21/9] bg-[#f0ede6] rounded-2xl md:rounded-3xl border border-neutral-300/80 overflow-hidden shadow-sm relative group mb-14 sm:mb-20">
          <img
            src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1800&h=800&q=80"
            alt="Studio and engineering workspace"
            className="w-full h-full object-cover object-center group-hover:scale-[1.015] transition-transform duration-500 ease-out"
          />
        </div>

        {/* Contact Line */}
        <div className="w-full mb-12 sm:mb-16">
          <ContactLine />
        </div>

        {/* 30vh White Dead Space before footer */}
        <div className="h-[20vh] sm:h-[30vh] w-full" aria-hidden="true" />

        {/* Footer */}
        <Footer />
      </main>
    </div>
  );
}

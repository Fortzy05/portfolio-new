import React from "react";
// TailwindCSS implementation (no CSS modules, no inline styles)
import { PersonalProjects } from "../contents";

export default function Project() {
  return (
    <section className="w-full">
      {/* Local micro-reset for images and headings (safe alongside Tailwind) */}
      <style>{`
        img { display:block; max-width:100%; height:auto; }
        h1,h2,h3,p { margin: 0; }
      `}</style>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <header className="text-center mb-8">
          <h2 className="text-3xl font-semibold">Personal Projects</h2>
          <p className="text-[#4a5466] mt-2">Here are some of the personal projects that I have done</p>
        </header>

        {/* Responsive grid: 1 / 2 / 3 columns; equal-height cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {PersonalProjects?.map((proj, idx) => {
            const key = proj?.id ?? proj?.name ?? idx;
            const imgSrc = Array.isArray(proj?.images) ? proj.images[0] : proj?.images;
            return (
              <article
                key={key}
                className="grid grid-rows-[auto_1fr_auto] rounded-2xl shadow-sm shadow-[#4a5466]/60 bg-white overflow-hidden min-h-[420px]"
              >
                {/* Media slot with consistent 16:9 ratio using Tailwind arbitrary property */}
                <div className="w-full overflow-hidden bg-[#f6f7f9] [aspect-ratio:16/9]">
                  {imgSrc ? (
                    <img
                      src={imgSrc}
                      alt={proj?.name || "Project image"}
                      loading="lazy"
                      className="w-full h-full object-contain"
                    />
                  ) : null}
                </div>

                {/* Content body fills available space */}
                <div className="flex flex-col gap-3 p-5">
                  <h3 className="text-[#2e3440] text-xl font-semibold text-center">
                    {proj?.name || "Untitled Project"}
                  </h3>

                  {proj?.description ? (
                    <p className="text-[#4a5466] text-base text-center overflow-hidden [-webkit-line-clamp:3] [-webkit-box-orient:vertical] [display:-webkit-box] min-h-[72px]">
                      {proj.description}
                    </p>
                  ) : (
                    <div className="min-h-[72px]" />
                  )}
                </div>

                {/* CTA pinned to the bottom via grid rows */}
                <div className="p-5 pt-0">
                  {proj?.link ? (
                    <a
                      href={proj.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center rounded-xl border px-4 py-2 text-sm font-semibold hover:shadow transition-shadow"
                    >
                      View project
                    </a>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

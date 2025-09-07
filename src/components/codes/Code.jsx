import React from "react";

function Code({ projimg, projtitle, projdesc, projlink, className = "" }) {
  return (
    <article
      className={`grid h-full grid-rows-[auto_1fr_auto] overflow-hidden
                  rounded-lg bg-white shadow-md hover:shadow-none
                  transition-shadow duration-300 w-full
                  max-w-[350px] sm:max-w-[310px] mx-auto ${className}`}
    >
      {/* Image (16:9), no inner shadow */}
      <div className="w-full [aspect-ratio:16/9] overflow-hidden bg-gray-100 shadow-none">
        <img
          src={projimg}
          alt={projtitle || "Project thumbnail"}
          className="block w-full h-full object-contain"
          loading="lazy"
        />
      </div>

      {/* Content (fills middle row) */}
      <div className="px-3 py-2">
        <h3 className="text-center text-base font-semibold text-black">
          {projtitle}
        </h3>

        {/* Clamp to 3 lines; min-height keeps cards even */}
        <p
          className="mt-1 text-center text-sm text-neutral-600
                     [display:-webkit-box] [-webkit-line-clamp:3] [-webkit-box-orient:vertical]
                     overflow-hidden min-h-[3.75rem]"
        >
          {projdesc}
        </p>
      </div>

      {/* CTA pinned to bottom row; spacer if no link */}
      <div className="px-3 pb-4 text-center">
        {projlink ? (
          <a
            href={projlink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-md border
                       px-4 py-2 text-sm font-medium text-black hover:bg-neutral-50"
            aria-label={`Open ${projtitle || "project"} link`}
          >
            View project
          </a>
        ) : (
          <div className="h-9" />
        )}
      </div>
    </article>
  );
}

export default Code;

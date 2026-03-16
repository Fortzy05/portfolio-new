import React from "react";
import fortune from "../images/profile.jpeg";
import { Links } from "../contents";
import { VscLocation } from "react-icons/vsc";

function Contact() {
  return (
    <section
      id="contact"
      className="bg-gradient-to-br from-indigo-900 via-indigo-800 to-indigo-900 py-14 px-6"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-center gap-12 md:flex-row md:items-start md:justify-between">

          {/* Left: text + links */}
          <div className="max-w-xl text-center md:text-left">
            <h2
              id="contact-heading"
              className="text-4xl font-bold leading-tight text-gray-100 md:text-3xl"
            >
              Reach Out to Me!
            </h2>

            <p className="mt-4 text-lg leading-relaxed text-gray-200 md:text-base md:leading-snug">
              Discuss a project or just want to say hi? My DMs are always open.
            </p>

            <div className="mt-6 inline-flex items-center gap-2 rounded-md bg-white px-3 py-2 text-lg text-indigo-900 shadow-sm md:text-base">
              <VscLocation className="text-xl" aria-hidden="true" />
              <span>Lagos, Nigeria</span>
            </div>

            {/* Social links */}
            <nav aria-label="Social links" className="mt-6">
              <ul className="flex flex-wrap items-center justify-center gap-5 md:justify-start">
                {Links?.map((link, idx) => (
                  <li key={idx}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={link.name || "social link"}
                      className="text-2xl text-gray-100 transition
                                 hover:text-indigo-300 focus:outline-none
                                 focus-visible:ring-2 focus-visible:ring-indigo-300
                                 focus-visible:ring-offset-2 focus-visible:ring-offset-indigo-900
                                 rounded-sm"
                    >
                      <link.icons />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Right: avatar */}
          <div className="flex shrink-0 justify-center md:justify-end md:pt-2">
            <img
              src={fortune}
              alt="Portrait of Fortune Omorodion"
              loading="lazy"
              className="h-[260px] w-[260px] rounded-full object-cover shadow-xl ring-2 ring-white/50"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;

import React from "react";
import fortune from "../images/fortune.jpg";
import { Links } from "../contents";
import { VscLocation } from "react-icons/vsc";

function Contact() {
  return (
    <section className="bg-indigo-900 py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
        
        {/* Left side */}
        <div className="text-gray-100 flex flex-col max-w-lg">
          <h2 className="text-4xl font-bold leading-snug md:text-3xl">
            Reach Out to Me!
          </h2>

          <p className="text-lg mt-4 leading-relaxed md:text-base md:leading-snug text-gray-200">
            Discuss a project or just want to say hi? My DMs are always open.
          </p>

          <div className="flex items-center gap-2 bg-white text-indigo-900 w-fit text-lg md:text-base px-3 py-2 rounded mt-6 shadow-sm">
            <VscLocation className="text-xl" />
            Lagos, Nigeria
          </div>

          {/* Social links */}
          <ul className="flex gap-6 mt-6">
            {Links.map((link, idx) => (
              <li
                key={idx}
                className="text-2xl hover:scale-110 transition-transform"
              >
                <a
                  target="_blank"
                  rel="noreferrer"
                  href={link.url}
                  className="hover:text-indigo-400 transition-colors"
                  aria-label={link.name || "social-link"}
                >
                  <link.icons />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Right side image */}
        <div className="hidden md:block">
          <img
            src={fortune}
            alt="Fortune Omorodion"
            className="w-[350px] rounded-lg shadow-lg"
          />
        </div>
      </div>
    </section>
  );
}

export default Contact;

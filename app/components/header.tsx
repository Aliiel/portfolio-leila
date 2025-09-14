import React from "react";
import { FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";

export default function Header() {
  return (
    <header className="bg-black/90 text-white py-4 px-6 w-screen">
      <div className="text-center mb-6 mt-3">
        <h1 className="animate__animated animate__backInDown text-4xl font-anton text-[#B380DF]">
          Leïla Mouaci
        </h1>
        <h2 className="animate__animated animate__backInUp text-4xl font-bitcount-grid-double italic text-[#B380DF]">
          Développeuse Backend
        </h2>
      </div>

      <div className="flex justify-between items-center mb-4">
        <div className="flex-1 flex justify-center not-last:items-center gap-5 text-lg font-semibold">
          <a
            href="#about"
            className="hover:font-bold hover:text-[#B380DF] transition duration-200"
          >
            A propos
          </a>
          <span>|</span>
          <a
            href="#projects"
            className="hover:font-bold hover:text-[#B380DF] transition duration-200"
          >
            Projets
          </a>
          <span>|</span>
          <a
            href="#contact"
            className="hover:font-bold hover:text-[#B380DF] transition duration-200"
          >
            Contact
          </a>
        </div>

        <div className="flex items-center gap-6 text-xl">
          <a
            href="https://github.com/Aliiel"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGithub className="hover:text-[#B380DF] transition duration-200" />
          </a>
          <a
            href="https://www.linkedin.com/in/leila-mouaci/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedin className="hover:text-[#B380DF] transition duration-200" />
          </a>
        </div>
      </div>
    </header>
  );
}

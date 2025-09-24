import React from "react";
import Link from "next/link";
import Image from "next/image";

function Header() {
  return (
    <header className="bg-black/75 text-white py-4 px-6 w-screen fixed top-0 z-50">
      <div className="flex justify-between items-center mb-4">
        <div className="ml-10">
          <Link href="/">
            <Image
              src="/MLogo.png"
              alt="MLogo"
              width={80}
              height={70}
              className="transition-transform duration-300 hover:scale-110"
            />
          </Link>
        </div>

        <div className="flex-1 flex justify-center gap-5 text-lg font-semibold">
          <a
            href="#home"
            className="hover:font-bold hover:text-[#B380DF] transition duration-200"
          >
            Accueil
          </a>
          <span>|</span>
          <a
            href="#skills"
            className="hover:font-bold hover:text-[#B380DF] transition duration-200"
          >
            Skills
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
            href="#about"
            className="hover:font-bold hover:text-[#B380DF] transition duration-200"
          >
            A propos
          </a>
          <span>|</span>
          <a
            href="#contact"
            className="hover:font-bold hover:text-[#B380DF] transition duration-200"
          >
            Contact
          </a>
        </div>

        <div className="mr-6">
          <button className="text-sm border px-3 py-1 rounded hover:text-[#B380DF] transition duration-200">
            EN
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;

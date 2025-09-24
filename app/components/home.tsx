import Image from "next/image";
import { FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { TbFileCv } from "react-icons/tb";

function Home() {
  return (
    <section
      id="home"
      className="text-white min-h-screen flex items-center justify-center px-6 mt-3"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-3 max-w-5xl">
        <div className="flex flex-col items-center">
          <Image
            src="/photoCV1.png"
            alt="Photo"
            width={200}
            height={200}
            className="rounded-full border-5 border-[#B380DF] mb-4"
          />

          <div className="flex gap-4 text-3xl">
            <a
              href="https://github.com/Aliiel"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#B380DF] transition duration-200"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/leila-mouaci/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#B380DF] transition duration-200"
            >
              <FaLinkedin />
            </a>
            <a
              href="/CV_Leïla_Mouaci.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#B380DF] transition duration-200"
            >
              <TbFileCv />
            </a>
          </div>
        </div>

        <div className="text-center md:text-left">
          <h1 className="animate__animated animate__backInDown text-5xl font-anton mb-3">
            Leïla Mouaci
          </h1>
          <h2 className="animate__animated animate__backInUp text-3xl font-bitcount-grid-double italic mb-4">
            Développeuse Backend
          </h2>
          <p className="text-lg text-gray-200 text-justify">
            Développeuse fullstack passionnée, j’allie curiosité et rigueur pour
            transformer des idées ou projets en applications performantes et
            élégantes. J’ai un côté créatif et curieux qui m’amène à expérimenter et tester
            constamment de nouvelles solutions, et un côté méthodique qui me
            permet de structurer et optimiser chaque projet. Toujours motivée
            par l’apprentissage et les défis.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Home;

import { WrenchIcon } from "@heroicons/react/24/outline";
import { LiaCopyrightSolid } from "react-icons/lia";
import { TbPhoto } from "react-icons/tb";

function Footer() {
  return (
    <footer className="bg-black/75 text-white fixed bottom-0 w-full h-24 flex flex-col justify-center py-2 px-6">
      <div className="flex justify-center items-center gap-2 text-sm mt-2">
        2025
        <LiaCopyrightSolid />
        Leïla Mouaci
      </div>
      <div className="flex justify-center items-center gap-2 text-sm">
        <WrenchIcon className="size-3 text-[#FCFF4B]" />
        Développé avec Next.js & stylisé avec Tailwind CSS
      </div>
      <div className="flex justify-center items-center gap-2 text-sm mb-2">
        <TbPhoto /> Background photo de BoliviaInteligente sur Unsplash
      </div>
    </footer>
  );
}

export default Footer;

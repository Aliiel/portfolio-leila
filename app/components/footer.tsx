import Link from 'next/link'

function Footer() {
    return (
         <footer className="bg-black/90 text-white fixed bottom-0 w-full h-24 flex flex-col justify-between py-2 px-6">
      
      <div className="flex justify-center items-center gap-2 text-sm mt-3">
        &copy; LM.{" "}
        <Link href="/" className="hover:font-bold">
          Leïla Mouaci - Portfolio
        </Link>{" "}
        Tous droits réservés
      </div>

      <div className="flex justify-end items-center text-sm font-story-script mb-2">
        Designed by Leïla Mouaci
      </div>

    </footer>
    );
  }
  
export default Footer;
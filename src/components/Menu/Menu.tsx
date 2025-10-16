import { useState } from "react";
import { FaBars, FaTimes, FaUser } from 'react-icons/fa'

interface MenuProps {
    items?: [];
    classesMenu?: string;
    classesContainer?: string;
    optLogo?: boolean;
    optLogin?: boolean;
}


export function Menu({classesMenu, classesContainer, optLogo, optLogin = true}: MenuProps) {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => setIsOpen(!isOpen);

    function playCrowSound() {
      const sound = document.getElementById("crowSound");

      if(!sound) return;

      if (sound instanceof HTMLAudioElement) {
        sound.currentTime = 0;
        sound.play().catch((err) => console.warn("Erro ao tocar o som:", err));
      }
    }

    return (
        <nav className={`${classesContainer} absolute self-start w-full flex justify-between pl-[4rem] pr-[6rem]`}>
          <audio id="crowSound" src="/assets/sounds/crow_sound.mp3" preload="auto"></audio>

          {optLogo ? (
            <a href="#" className="hidden font-bold text-[1.2rem]">
              Halloween town
            </a>
          ) : (
            <a href="#" className="font-bold text-[1.2rem]">
              Halloween town
            </a>
          )}

          <button
            onClick={toggleMenu}
            className="lg:hidden focus:outline-none text-white flex flex-col"
          >
           {isOpen ? <FaTimes /> : <FaBars />} 
          </button>

          <ul className={`${classesMenu} hidden lg:flex gap-[2] text-[14px] sm:text-[14px] md:text-[17px] md:gap-[3rem] sm:gap-[25] justify-self-end`}>
            <li>
              <a href="#" className="hover:text-[#e26d08]" onClick={playCrowSound}>Home</a>
            </li>
            <li>
              <a href="#trendings" className="hover:text-[#e26d08]" onClick={playCrowSound} >Trending</a>
            </li>
            <li>
              <a href="#products" className="hover:text-[#e26d08]" onClick={playCrowSound} >Products</a>
            </li>
            <li>
              <a href="#events" className="hover:text-[#e26d08]" onClick={playCrowSound} >Events</a>
            </li>
            <li>
                <a href="#form" className="hover:text-[#e26d08]" onClick={playCrowSound} >Contact</a>
            </li>

            {optLogin && (
              <>
                <li className="ml-[4rem] mt-[-0.25rem]">
                  <a href="/login" className="flex hover:text-[#e26d08] text-[1.27rem] gap-[0.5rem] justify-center items-center" >Log in <span className="mt-[0.9rem"><FaUser size={14} /></span> </a>
                </li>

                <li className="mt-[-0.25rem]">
                  <a href="#form" className="hover:text-[#e26d08] text-[1.27rem]" >Sign up</a>
                </li>
              </>
            )}
          </ul>

      {/* Menu Mobile */}
      {isOpen && (
        <div className="absolute w-full top-[4rem] left-0 lg:hidden bg-[#3b0b50]">
          <ul className="flex flex-col justify-center min-h-screen items-center gap-[2rem] space-y-4 py-4">
            <li>
              <a onClick={toggleMenu} href="#trendings" className="hover:text-[#e26d08] transition-colors">
                Trendings
              </a>
            </li>
            <li>
              <a onClick={toggleMenu} href="#products" className="hover:text-[#e26d08] transition-colors">
                Products
              </a>
            </li>
            <li>
              <a onClick={toggleMenu} href="#events" className="hover:text-[#e26d08] transition-colors">
                Events
              </a>
            </li>
            <li>
              <a onClick={toggleMenu} href="#form" className="hover:text-[#e26d08] transition-colors">
                Contact
              </a>
            </li>
          </ul>
        </div>
      )}
        </nav>
    )
}
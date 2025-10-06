import { Button } from "@/Button/Button";
import { useState } from "react";
import { FaUser } from 'react-icons/fa'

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

    return (
        <nav className={`${classesContainer} absolute self-start mt-[27] w-full flex justify-between pl-[4rem] pr-[6rem]`}>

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
           menu 
          </button>

          <ul className={`${classesMenu} hidden lg:flex gap-[2] text-[14px] sm:text-[14px] md:text-[17px] md:gap-[3rem] sm:gap-[25] justify-self-end`}>
            <li>
              <a href="#" className="hover:text-[#e26d08]" >Home</a>
            </li>
            <li>
              <a href="#trendings" className="hover:text-[#e26d08]" >Trending</a>
            </li>
            <li>
              <a href="#products" className="hover:text-[#e26d08]" >Products</a>
            </li>
            <li>
              <a href="#events" className="hover:text-[#e26d08]" >Events</a>
            </li>
            <li>
                <a href="#form" className="hover:text-[#e26d08]" >Contact</a>
            </li>

            {optLogin && (
              <>
                <li className="ml-[4rem] mt-[-0.25rem]">
                  <a href="#form" className="flex hover:text-[#e26d08] text-[1.27rem] gap-[0.5rem] justify-center items-center" >Log in <span className="mt-[0.9rem"><FaUser size={14} /></span> </a>
                </li>

                <li className="mt-[-0.25rem]">
                  <a href="#form" className="hover:text-[#e26d08] text-[1.27rem]" >Subscribe</a>
                </li>
              </>
            )}
          </ul>

          {/* Menu Mobile */}
      {isOpen && (
        <div className="md:hidden bg-[#3b0b5e]">
          <ul className="flex flex-col items-center space-y-4 py-4">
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
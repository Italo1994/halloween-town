import { CustomImage } from "@/Image/Image";
import { Menu } from "@/Menu/Menu";

import pumpkin from '../../../public/assets/logo_halloween.png'
import { Button } from "@/Button/Button";
import { Input } from "@/Input/Input";


export function Footer() {
    return (
        <div className="grid grid-cols-3 w-full justify-center items-center min-h-[100vh]">
            <div>
                <Menu optLogo={true} classesContainer="w-[25rem] relative justify-center items-center" classesMenu="flex-col gap-[5] md:gap-[0rem] sm:gap[5rem] justify-center items-center" optLogin={false} />
            </div>
            <div className="flex flex-col h-screen justify-center items-center pt-[5rem] pb-[5rem] gap-[2rem] relative">
                <div>
                    <Input placeholder="write your e-mail to receive newsletter" classes="rounded-[4rem] outline-[#fff]" />
                    <Button title="Inscrever-se" classes="bg-[#e26d08] p-[0.7rem] rounded-[4rem] w-full mt-[0.5rem] cursor-pointer outline-[#e26d08]" />
                </div>
                <div className="flex flex-col justify-evenly items-center w-full self-end absolute bottom-0 mb-[5rem]">
                    <p>copyright 2025</p>
                </div>
            </div>
            <div className="flex justify-center items-center">
                <CustomImage className="w-[750px] md:w-[320px]" source={pumpkin} alt="" />
            </div>
            
        </div>
    )
}
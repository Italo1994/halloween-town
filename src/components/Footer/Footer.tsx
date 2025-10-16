import { CustomImage } from "@/Image/Image";
import { Menu } from "@/Menu/Menu";

import pumpkin from '../../../public/assets/halloween_animate.png'
import { Button } from "@/Button/Button";
import { Input } from "@/Input/Input";


export function Footer() {
    return (
        <div className="relative grid grid-cols-1 md:grid-cols-2 w-full justify-center items-center min-h-[100vh]">
            <div className="flex flex-col justify-center items-center pt-[5rem] pb-[5rem] gap-[2rem] relative md:p-[2rem]">
                <a href="#banner">Halloween Town</a>
                <div className="relative w-full md:w-[30rem] p-[2rem]">
                    <Input type="email" placeholder="write your e-mail to receive newsletter" classes="w-full rounded-[4rem] outline-0" />
                    <Button title="Subscribe" classes="absolute right-7 top-[1.99rem] bottom-7 bg-[#e26d08] w-[5rem] md:w-[7rem] h-[3.75rem] pr-[0.5rem] pl-[0.5rem] rounded-[2rem] cursor-pointer outline-[#e26d08]" />
                </div>
            </div>
            <div className="flex justify-center items-center mb-[5rem]">
                <CustomImage className="w-[200px] md:w-[320px] transition-all rotate-25" source={pumpkin} alt="" />
            </div>
            <div className="flex flex-col justify-evenly items-center w-full self-end absolute bottom-0 mb-[2rem]">
                <p>&copy; 2025 halloween town</p>
            </div>
        </div>
    )
}
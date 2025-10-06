import { Button } from "@/Button/Button";
import { Input } from "@/Input/Input";


export function Form() {
    return (
        <div className=" w-full h-screen flex flex-col">
            <h1 className="self-center text-[2.5rem] mt-[4rem]">Send us an e-mail</h1>
                  
            <div className="flex flex-col gap-[1rem] justify-start items-start h-screen ml-auto mr-auto p-[2rem] pt-[1.5rem] w-full md:w-lg md:p-[0.5rem]">
                <Input placeholder="Your name" classes="rounded-md"/>
                <Input placeholder="Your e-mail" classes="rounded-md"/>
                <Input placeholder="Subject" classes="rounded-md"/>
                <Input placeholder="Your message" classes=" w-full h-[12rem] rounded-md flex flex-wrap"/>
                <Button title="Submit" classes="w-full bg-[#e26d08] p-[0.5rem] rounded-md font-bold cursor-pointer p-[1rem]" type={{ typeButton: "secundary"}} />
            </div>
        </div>
    )
}
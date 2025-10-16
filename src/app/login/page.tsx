// /app/page.tsx
import { Input } from "@/Input/Input";
import pumpkin from '../../../public/assets/logo_halloween.png'
import { CustomImage } from "@/Image/Image";
import { Button } from "@/Button/Button";
import Link from "next/link";


export default function Page() {
  return (
    <main className="w-full grid justify-center items-center bg-[#2e0549] min-h-screen">
      
      <div className="flex-col justify-center w-full md:w-[30rem] p-[1rem] gap-[4rem]">
        <CustomImage className="w-[250px] md:w-[220px] mr-auto ml-auto" source={pumpkin} alt="pumpkin" aria-label="pumpkin" />
        <Link href="/" className="text-center text-[2rem] mb-[2rem] mt-[2rem] w-full">halloween town</Link>
        <div className=" flex-col justify-center items-center w-full">
          <Input type="text" placeholder="username or email" classes="w-full rounded-[1rem] mb-[1rem]" />
          <Input type="password" placeholder="password" classes="w-full rounded-[1rem]" />

          <Button title="Login" classes="bg-[#e26d08] p-[0.5rem] rounded-[1rem] font-bold cursor-pointer w-full md:w-full mt-[1rem] p-[1rem]" type={{ typeButton: "secundary"}} />
          
          <div className="flex justify-between pl-[1rem] pr-[1rem] mt-[1rem]">
            <a href="#">Esqueceu a senha</a>
            <a href="#">Criar conta</a>
          </div>

          </div>
        
      </div>
    </main>
  );
}

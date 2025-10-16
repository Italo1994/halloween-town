import { Button } from "components/Button/Button";
import { CustomImage } from "components/Image/Image";
import { StaticImageData } from "next/image";

interface CardProps {
    picture?: string | StaticImageData;
    classes?: string;
    title: string;
    price?: number;
    subtitle?: string;
    buttonTitle: string;
    normal?: boolean;
}

export function Card({picture, classes, title, subtitle, normal, buttonTitle}: CardProps) {
    return (
        <div className={classes}>
            {normal ? (
                <>
                    <CustomImage source={picture} alt="" width={150} height={150} />
                    <h4 className="">{title}</h4>
                    <p className="text-[#e26d08] font-bold">{subtitle}</p>
                </>
            ): (
                <div className="w-full flex flex-col justify-center items-center gap-[0.2rem]">
                    <div className="rounded-md bg-[#fff] w-[12rem] flex justify-center items-center">
                        <CustomImage source={picture} alt="" width={150} height={150} />
                    </div>
                    <div className="w-full flex flex-col justify-center items-center gap-[0.25rem]">
                        <h4 className="">{title}</h4>
                        <p className="text-[#e26d08] font-bold">{subtitle}</p>
                        <Button title={buttonTitle} classes="bg-[#e26d08] p-[0.5rem] rounded-md font-bold cursor-pointer w-[12rem] sm:w-[12rem] md:w-[12rem]" type={{ typeButton: "secundary"}} />
                    </div>
                </div>
                
            )}
        </div>
    )
}
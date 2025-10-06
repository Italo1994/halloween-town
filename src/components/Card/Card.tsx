import { Button } from "components/Button/Button";
import { CustomImage } from "components/Image/Image";

interface CardProps {
    picture: string;
    classes?: string;
    title: string;
    subtitle: string;
    normal: boolean;
}

export function Card({picture, classes, title, subtitle, normal}: CardProps) {
    return (
        <div className={classes}>
            {normal ? (
                <>
                    <CustomImage source={picture} alt="" width={150} height={150} />
                    <h4 className="">{title}</h4>
                    <p className="text-[#e26d08] font-bold">{subtitle}</p>
                </>
            ): (
                <>
                    <div className="rounded-md bg-[#fff] w-[12rem] flex justify-center items-center">
                        <CustomImage source={picture} alt="" width={150} height={150} />
                    </div>
                    <h4 className="">{title}</h4>
                    <p className="text-[#e26d08] font-bold">{subtitle}</p>
                    <Button title="Add to cart" classes="bg-[#e26d08] p-[0.5rem] rounded-md font-bold cursor-pointer" type={{ typeButton: "secundary"}} />
                </>
                
            )}
        </div>
    )
}
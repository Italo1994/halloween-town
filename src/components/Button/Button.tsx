
type ButtonType = {
    typeButton: "primary" | "secundary";
}

interface ButtonProps {
    title: string;
    onChange?: () => void;
    classes?: string;
    type?: ButtonType;
}

export function Button({title, onChange, classes, type}: ButtonProps) {
    return (
        <>      
            <button className={`${classes} transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover-scale-110`} onChange={onChange}>
                {title}
            </button>
        </>
    )
}
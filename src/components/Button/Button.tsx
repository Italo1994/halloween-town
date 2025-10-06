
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
            <button className={classes} onChange={onChange}>
                {title}
            </button>
        </>
    )
}
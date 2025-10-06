
interface InputProps {
    placeholder?: string;
    onChange?: () => void;
    classes?: string;
    type?: string;
}

export function Input({placeholder, onChange, classes, type}: InputProps) {
    return (      
        <input placeholder={placeholder} type={type} className={`w-full border-1 p-[1rem] ${classes}`} onChange={onChange} />
    )
}
type FormInputType = {
    inputType?: String,
    className?: String,
    placeholder?: String,
    value?: String
    onChange?: (e: any) => void,
}

export default function FormInput({ inputType, className, value, placeholder, onChange }: FormInputType) {
    return (
        <>
            <input type={`${inputType ?? "text"}`}
                value={`${value ?? ""}`}
                className={`
                border p-2 
                
                ${className ?? ""}`} placeholder={`${placeholder ?? ""}`} onChange={onChange} />
        </>
    );
}
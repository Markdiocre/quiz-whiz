"use client"

type PillType = {
    className?: string
    text: string,
    callback: () => void
}

export default function Pill({text, className, callback} : PillType){
    return (
        <>
            <button className={`${className ?? ""} hover:text-red-300`} onClick={callback}>
                {text}
            </button>
        </>
    );
}
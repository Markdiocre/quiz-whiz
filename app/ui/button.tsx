type Button = {
    message?: String,
    className? : String,
    onClick?: (e: any)=> void,
    type?: String
}

export default function Button({message, className, type="Default", onClick} : Button){

    const getType = (type: String) => {
        if(type == "Default") {
            return "bg-green-600 hover:bg-green-800 text-white"
        }
    }

    return (
        <>
            <button onClick={onClick} className={`${getType(type)} p-2 ${className}`}>{message}</button>
        </>
    );
}
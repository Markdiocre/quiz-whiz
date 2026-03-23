"use client"

type navbarUnauthenticated = {
    pageName: string
}

import { useRouter } from "next/navigation";
import Pill from "./navbar-pill";

export default function NavBar({pageName}: navbarUnauthenticated) {
    const router = useRouter();
    const loginOnClick = () => {
        router.push('/login')
    }

    const registerOnClick = () => {
        router.push('/register');
    }

    return (
        <>
            <div className="w-full bg-green-700 text-white h-10 px-10 items-center flex justify-between">
                <div className="text-2xl">QuizWhiz</div>
                <div className="flex items-center ">
                    {pageName != "login" && <Pill text="Login" callback={loginOnClick}/>}
                    {pageName != "register" && <Pill text="Register" callback={registerOnClick}/>}
                </div>
            </div>
        </>
    );
}
"use client"

import { useState } from "react";
import NavBar from "../ui/navbar-unauthenticated";
import FormInput from "../ui/form-input";
import Button from "../ui/button";

export default function Login() {

    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")

    const handleLogin = async (e: any) => {
        e.preventDefault();
        const data = await fetch('/api/auth/login/', {
            method: 'POST',
            body: JSON.stringify({
                username, password
            })
        })
        const result = await data.json()

        console.log(result, "Testing lang parekoy")
    }

    return (
        <>
            <NavBar pageName="login" />
            <div className="flex items-center h-100 justify-center">
                <div className="flex flex-col bg-amber-100 p-20 border rounded-md">
                    <FormInput inputType="text" onChange={(e) => setUsername(e.target.value)} placeholder="username" value={username}/>
                    <FormInput inputType="password" onChange={(e) => setPassword(e.target.value)} className="mt-3" placeholder="password" value={password}/>
                    <Button message="login" onClick={handleLogin} className="w-100 mt-4"/>

                </div>

            </div>
        </>
    );
}
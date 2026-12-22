"use client"

import {usestate} from "react";

export default function Login()
{
    const[email,setEmail] = useState("");
    const [password,setPassword] = useState("");

    function handleLogin(e)
    {
        e.preventDefault();
        console.log("Email:",email);
        console.log("login button clicked")
    }
}
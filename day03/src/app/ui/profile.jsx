"use client"
import { use, useContext } from "react";
import { UserContext } from "../user-provider";

export default function Profile(){
    const userPromise= useContext(UserContext);
    if(!userPromise){
        throw new Error("userContext must be used in UserProvider...");
    }
    const user=use(userPromise);
    return <p>Welcome, {user.name}</p>
}
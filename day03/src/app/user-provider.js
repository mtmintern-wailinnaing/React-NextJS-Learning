"use client"

import { createContext } from "react"

export const UserContext=createContext(null);

export default function UserProvider({children,userPromise}){
    return <UserContext value={userPromise} >{children}</UserContext>
}
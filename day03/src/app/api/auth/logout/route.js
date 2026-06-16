import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { success } from "zod";

export async function POST(){
    const cookieStore= await cookies();

    cookieStore.set("session_id","",{
        httpOnly: true,
        expires: new Date(0),
        path: '/',
    })

    return NextResponse.json(
        {success:true, message:"Logout successful..."} 
    )
}
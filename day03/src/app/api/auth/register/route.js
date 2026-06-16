 
import { authService } from "@/services/auth.service";
import { NextResponse } from "next/server";
 
export async function POST(request){
    try{
        const body = await request.json();

        const userId= await authService.register(body);

        return NextResponse.json(
            {message:"User registered successfully",userId},
            {status:201}
        );

    }catch(error){
        if(error.name === "ZodError" || error.format){
            return NextResponse.json(
                {errors:error.format()},
                {status:400}
            );
        }

        return NextResponse.json(
            {message: error.message},
            {status: 500}
        );
    }
}
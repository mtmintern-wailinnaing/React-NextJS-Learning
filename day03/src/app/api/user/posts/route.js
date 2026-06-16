import { pool } from "@/lib/db";
import { postRepository } from "@/repositories/post.repo";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function GET() {
    try{
        const cookieStore= await cookies();
        const sessionId= cookieStore.get("session_id")?.value;

        if(!sessionId){
            return NextResponse.json({message:"Unauthorized"},{status:401});
        }
        
        const [sessions]=await pool.query(
            `select user_id from sessions where id=? and expires_at > NOW()`,[sessionId]
        );

        if(sessions.length===0){
            return NextResponse.json(
                {
                message:"Invalid Session"
            },
            {status:401}
        )
        }

        const userId= sessions[0].user_id;

        const myPosts= await postRepository.getPostsByUserId(userId);

        return NextResponse.json(
           myPosts, {status:200}
        );
    }catch(error){
        console.log(error.message);
        return NextResponse.json(
            {message:error.message},
            {status:500}
        )
    }
}
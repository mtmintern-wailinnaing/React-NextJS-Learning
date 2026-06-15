import { postService } from "@/services/post.service";
import { NextResponse } from "next/server";
import { ZodError } from "zod";
export async function GET() {
    try{
        const posts=await postService.getAllPosts();
        return NextResponse.json(posts);
    }catch(error){
        return NextResponse.json({message:error.message},{status:500})
    }
}

export async function POST(request){
    try{
        const body=await request.json();
        const newPostId=await postService.createPost(body);
        return NextResponse.json({message:"Created",id:newPostId},{status:201});
    }catch(error){
        if(error instanceof ZodError){
            return NextResponse.json({ errors: error.format() }, { status: 400 });
        }
        return NextResponse.json({message: error.message},{status:500});
    }
}
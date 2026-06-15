import { postService } from "@/services/post.service";
import { NextResponse } from "next/server";
import { ZodError } from "zod";
export async function GET(request,{params}){
    const {id}= await params;
    try{
        const post=await postService.getPostById(id);
        return NextResponse.json(post);
    }catch(error){
        return NextResponse.json({message:error.message},{status:404});
    }
}

export async function PUT(request,{params}){
    const {id}= await params;
    try{
        const body=await request.json();
        await postService.updatePost(id,body);
        return NextResponse.json({message:"UPdated..."},{status:200});
    }catch(error){
        if(error instanceof ZodError){
            return NextResponse.json({ errors: error.format() }, { status: 400 });
        }
        return NextResponse.json({message:error.message},{status:500});
    }
}

export async function DELETE(request,{params}){
    const {id} = await params;
    try{
        await postService.deletePost(id);
        return NextResponse.json({message:"Deleted Successfully"},{status:200})
    }catch(error){
        return NextResponse.json({message:error.message},{status:400});
    }
}
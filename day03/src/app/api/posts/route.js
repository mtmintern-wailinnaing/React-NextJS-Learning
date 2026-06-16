 import { NextResponse } from "next/server";
import { cookies } from "next/headers";       
import { writeFile } from "fs/promises";       
import path from "path";
import { ZodError } from "zod";

 
import { pool } from "@/lib/db"; 
import { postRepository } from "@/repositories/post.repo"; 
import { postService } from "@/services/post.service";
 
export async function GET() {
    try {
        const posts = await postService.getAllPosts();
        return NextResponse.json(posts);
    } catch (error) {
        return NextResponse.json({ message: error.message }, { status: 500 });
    }
}
 
export async function POST(request) {
    try {
        const formData = await request.formData();
        const title = formData.get("title");
        const content = formData.get("content");
        const file = formData.get("image");
 
        const cookieStore = await cookies();
        const sessionId = cookieStore.get("session_id")?.value;
        
        if (!sessionId) {
            return NextResponse.json({ message: "Unauthorized: No session found" }, { status: 401 });
        }

        const [sessions] = await pool.query("SELECT user_id FROM sessions WHERE id = ?", [sessionId]);
        
        if (sessions.length === 0) {
            return NextResponse.json({ message: "Unauthorized: Invalid session" }, { status: 401 });
        }
        
        const userId = sessions[0].user_id;
 
        let imageUrl = null;
        if (file && file.size > 0 && file.name !== "undefined") {
            const bytes = await file.arrayBuffer();
            const buffer = Buffer.from(bytes);

 
            const filename = `${Date.now()}-${file.name}`;
            const uploadPath = path.join(process.cwd(), "public/uploads", filename);
            
 
            await writeFile(uploadPath, buffer);
            imageUrl = `/uploads/${filename}`; 
        }
 
        await postRepository.create(title, content, userId, imageUrl);

        return NextResponse.json({ success: true, message: "Post created successfully" });

    } catch (error) {
        if (error instanceof ZodError) {
            return NextResponse.json({ errors: error.format() }, { status: 400 });
        }
 
        console.error("Backend Post Error:", error);
        return NextResponse.json({ message: error.message }, { status: 500 });
    }
}
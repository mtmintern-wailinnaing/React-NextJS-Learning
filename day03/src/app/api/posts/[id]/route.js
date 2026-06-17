import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { postService } from "@/services/post.service";
import { PostSchema } from "@/lib/validations/post";
import { getSessionUser } from "@/lib/auth";

export async function GET(request, { params }) {
  const { id } = await params;
  try {
    const post = await postService.getPostById(id);
    return NextResponse.json(post);
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 404 });
  }
}

export async function PUT(request, { params }) {
  try {
    const { id: postId } = await params;

    const currentUser = await getSessionUser();
    if (!currentUser) {
      return NextResponse.json(
        { message: "Unauthorized! Please login first." },
        { status: 401 },
      );
    }

    const formData = await request.formData();
    const title = formData.get("title");
    const content = formData.get("content");

    const file = formData.get("image");

    const validatedData = PostSchema.parse({ title, content });

    const validFile =
      file && file instanceof File && file.size > 0 ? file : null;

    await postService.updatePost(
      postId,
      { ...validatedData, file: validFile },
      currentUser.id,
    );

    return NextResponse.json({ message: "Updated..." }, { status: 200 });
  } catch (error) {
    if (error.status === 403) {
      return NextResponse.json({ message: error.message }, { status: 403 });
    }
    if (error instanceof ZodError) {
      return NextResponse.json({ errors: error.format() }, { status: 400 });
    }
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id: postId } = await params;

    const currentUser = await getSessionUser();
    if (!currentUser) {
      return NextResponse.json(
        { message: "Unauthorized! Please login first." },
        { status: 401 },
      );
    }

    await postService.deletePost(postId, currentUser.id);

    return NextResponse.json(
      { message: "Deleted Successfully" },
      { status: 200 },
    );
  } catch (error) {
    if (error.status === 403) {
      return NextResponse.json({ message: error.message }, { status: 403 });
    }
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}

import PostForm from "@/components/posts/PostForm";
import { postService } from "@/services/post.service";

export default async function EditPostPage({ params }) {
  const { id } = await params;

  const post = await postService.getPostById(id);

  return (
    <div className="flex min-h-screen items-center justify-center p-6 bg-zinc-950">
      <PostForm initialData={post} />
    </div>
  );
}

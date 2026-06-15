import EditPostForm from "@/components/posts/EditPostForm";
import { postService } from "@/services/post.service";

export default async function EditPostPage({ params }) {
  const { id } = await params;
  
 
  const post = await postService.getPostById(id);

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6 text-white">Edit Blog Post (ID: {id})</h1>
 
      <EditPostForm post={post} />
    </div>
  );
}
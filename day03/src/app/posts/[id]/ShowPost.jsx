import { postService } from "@/services/post.service";
import Link from "next/link";

export default async function ShowPost({id}){
    
  let post = null;
  let errorMsg = "";

  try { 
    post = await postService.getPostById(id);
  } catch (error) {
    errorMsg = error.message || "We Can't by the post id -" .id;
  }

  if (errorMsg) {
    return (
      <div className="p-8 max-w-xl mx-auto text-center">
        <p className="text-red-400 font-semibold bg-red-500/10 p-4 rounded border border-red-500/20">{errorMsg}</p>
        <Link href="/posts" className="inline-block mt-4 text-blue-400 hover:underline">
          Back To Posts
        </Link>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-3xl mx-auto text-white">
      <Link href="/posts" className="inline-block text-zinc-400 hover:text-white transition mb-6 text-sm">
          Back to All Posts
      </Link>
      
      <article className="bg-zinc-900 border border-zinc-800 p-8 rounded-xl shadow-lg">
 
        <h1 className="text-3xl font-extrabold text-blue-400 mb-4">{post.title}</h1>
        
 
        <p className="text-xs text-zinc-500 mb-6">
          Published on: {new Date(post.created_at).toLocaleDateString()}
        </p>
        
        <hr className="border-zinc-800 mb-6" />
         
        <p className="text-zinc-300 leading-relaxed whitespace-pre-line text-lg">
          {post.content}
        </p>
      </article>

      <div className="mt-6 flex gap-3">
        <Link 
          href={`/posts/${id}/edit`} 
          className="bg-amber-600 text-white px-5 py-2 rounded-lg hover:bg-amber-700 transition font-medium text-sm"
        >
          Edit this post
        </Link>
      </div>
    </div>
  )
}
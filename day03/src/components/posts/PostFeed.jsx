 
"use client";
import { deletePost } from "@/lib/api";
import { Eye, Pencil, Trash, User, MoreVertical } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function PostFeed({ posts }) {
  const router = useRouter();
  const [activeMenu, setActiveMenu] = useState(null);  

  const handleDelete = async (id) => {
    if (confirm("Are you sure you want to delete this post?")) {
      try { 
        await deletePost(id); 
        router.refresh();
      } catch (error) {
        alert(error.message || "Can't delete right now! Try Again....");
      }
    }
  };

if (!posts || posts.length === 0) {
  return (
    <div className="text-center py-20 text-zinc-500 bg-zinc-300/20 rounded-xl border border-zinc-800">
      <p className="text-lg font-medium">No posts in your feed yet.</p>
      <p className="text-sm text-zinc-600 mt-1">Be the first one to share something amazing!</p>
    </div>
  );
}

  return (
    <div className="max-w-xl mx-auto flex flex-col gap-6">
      {posts.map((post) => (
        <article key={post.id} className="bg-zinc-400 border border-zinc-800/80 rounded-xl overflow-hidden shadow-xl">
          
 
          <div className="p-4 flex justify-between items-center bg-zinc-400/50 border-b border-zinc-850">
            <div className="flex items-center gap-3">
   
              <div className="w-9 h-9 rounded-full bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
                <User className="w-4 h-4" />
              </div>
              <div> 
                <h4 className="font-semibold text-sm text-zinc-200 tracking-wide">
                  @{post.username || "anonymous_user"}
                </h4>
                <p className="text-[10px] text-zinc-500 font-medium">Just now</p>
              </div>
            </div>
 
            <div className="relative">
              <button 
                onClick={() => setActiveMenu(activeMenu === post.id ? null : post.id)}
                className="p-1.5 hover:bg-zinc-800 rounded-full text-zinc-400 hover:text-white transition cursor-pointer"
              >
                <MoreVertical className="w-4 h-4" />
              </button> 
              {activeMenu === post.id && (
                <div className="absolute right-0 mt-2 w-32 bg-zinc-950 border border-zinc-800 rounded-lg shadow-2xl z-10 p-1 flex flex-col gap-0.5">
                  <Link
                    href={`/posts/${post.id}`}
                    className="flex items-center gap-2 px-3 py-2 text-xs font-medium rounded text-zinc-300 hover:bg-zinc-900 hover:text-white transition"
                  >
                    <Eye className="w-3.5 h-3.5" /> View
                  </Link>
                  <Link
                    href={`/posts/${post.id}/edit`}
                    className="flex items-center gap-2 px-3 py-2 text-xs font-medium rounded text-amber-400 hover:bg-amber-500/10 transition"
                  >
                    <Pencil className="w-3.5 h-3.5" /> Edit
                  </Link>
                  <button
                    onClick={() => { handleDelete(post.id); setActiveMenu(null); }}
                    className="flex items-center gap-2 px-3 py-2 text-xs font-medium rounded text-red-400 hover:bg-red-500/10 transition w-full text-left cursor-pointer"
                  >
                    <Trash className="w-3.5 h-3.5" /> Delete
                  </button>
                </div>
              )}
            </div>
          </div>
 
          <div className="p-4 flex flex-col gap-2"> 
            <h2 className="text-lg font-bold text-zinc-100 leading-snug">
              {post.title}
            </h2>
            <p className="text-zinc-400 text-sm leading-relaxed whitespace-pre-wrap">
              {post.content}
            </p>
          </div>
 
          {post.image_url && (
            <div className="w-full bg-zinc-950 border-t border-b border-zinc-850 overflow-hidden flex items-center justify-center">
              <img 
                src={post.image_url} 
                alt={post.title} 
                className="w-full max-h-[450px] object-cover hover:scale-[1.01] transition duration-300"
              />
            </div>
          )}
 
 

        </article>
      ))}
    </div>
  );
}
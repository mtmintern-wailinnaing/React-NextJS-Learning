"use client";
import { deletePost } from "@/lib/api";
import { Eye, Pencil, Trash } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function PostTable({ posts }) {
  const router = useRouter();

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

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border border-zinc-800 text-white">
        <thead>
          <tr className="bg-zinc-800 text-left">
            <th className="p-3 border-b border-zinc-700">No:</th>
            <th className="p-3 border-b border-zinc-700">Title</th>
            <th className="p-3 border-b border-zinc-700">Content</th>
            <th className="p-3 border-b border-zinc-700 text-center">Actions</th>
          </tr>
        </thead>
        <tbody>
          {posts.map((post,idx) => (
            <tr key={post.id} className="border-b border-zinc-800 hover:bg-zinc-900/50">
              <td className="p-3 text-zinc-700">{idx+1}</td>
              <td className="p-3 font-bold text-blue-400">{post.title}</td>
              <td className="p-3 text-zinc-400">{post.content.substring(0, 60)}...</td>
              <td className="p-3 text-center ">
                <div className="flex justify-center items-center">
<Link
                  href={`/posts/${post.id}`}
                  className="bg-amber-600/20 mx-2   text-amber-400 border border-amber-600/30 px-3 py-1 rounded hover:bg-amber-600 hover:text-white transition text-sm font-semibold"
                >
                  <Eye />
                </Link>
                <Link
                  href={`/posts/${post.id}/edit`}
                  className="bg-amber-600/20 mx-2 text-amber-400 border border-amber-600/30 px-3 py-1 rounded hover:bg-amber-600 hover:text-white transition text-sm font-semibold"
                >
                  <Pencil />
                </Link>
                <button
                  onClick={() => handleDelete(post.id)}
                  className="bg-red-600/20 cursor-pointer text-red-400 border border-red-600/30 px-3 py-1 rounded hover:bg-red-600 hover:text-white transition text-sm"
                >
                  <Trash />
                </button>
                </div>
              </td>
            </tr>
          ))}
          {posts.length === 0 && (
            <tr>
              <td colSpan="4" className="p-6 text-center text-zinc-500">There is no post...</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
"use client";
import { deletePost } from "@/lib/api";
import { Eye, Pencil, Trash, Image as ImageIcon } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function PostTable({ posts }) {
  const router = useRouter();

  const [localPosts, setLocalPosts] = useState(posts);

  const handleDelete = async (id) => {
    if (confirm("Are you sure you want to delete this post?")) {
      try {
        setLocalPosts((prev) => prev.filter((post) => post.id !== id));
        await deletePost(id);
        router.refresh();
      } catch (error) {
        setLocalPosts(posts);
        alert(error.message || "Can't delete right now! Try Again....");
      }
    }
  };

  return (
    <div className="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950">
      <table className="min-w-full text-zinc-100 border-collapse">
        <thead>
          <tr className="bg-zinc-900 text-left border-b border-zinc-800">
            <th className="p-4 text-xs font-semibold text-zinc-400 tracking-wider w-16">
              No:
            </th>
            <th className="p-4 text-xs font-semibold text-zinc-400 tracking-wider">
              Post Info
            </th>
            <th className="p-4 text-xs font-semibold text-zinc-400 tracking-wider hidden md:table-cell">
              Content
            </th>
            <th className="p-4 text-xs font-semibold text-zinc-400 tracking-wider text-center w-40">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-800">
          {localPosts.map((post, idx) => (
            <tr
              key={post.id}
              className="hover:bg-zinc-900/30 transition-colors"
            >
              <td className="p-4 text-sm text-zinc-500 font-medium">
                {idx + 1}
              </td>

              <td className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded bg-zinc-900 border border-zinc-800 flex-shrink-0 overflow-hidden flex items-center justify-center">
                    {post.image_url ? (
                      <img
                        src={post.image_url}
                        alt={post.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <ImageIcon className="w-5 h-5 text-zinc-600" />
                    )}
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm text-blue-400 hover:text-blue-300 transition line-clamp-1">
                      {post.title}
                    </h3>
                    {post.username && (
                      <span className="text-xs text-zinc-500">
                        By @{post.username}
                      </span>
                    )}
                  </div>
                </div>
              </td>

              <td className="p-4 text-sm text-zinc-400 max-w-xs hidden md:table-cell">
                <p className="line-clamp-2">{post.content}</p>
              </td>

              <td className="p-4 text-center">
                <div className="flex justify-center items-center gap-2">
                  <Link
                    href={`/posts/${post.id}`}
                    title="View Post"
                    className="p-2 text-zinc-400 bg-zinc-900 hover:bg-zinc-800 hover:text-white border border-zinc-800 rounded transition"
                  >
                    <Eye className="w-4 h-4" />
                  </Link>

                  <Link
                    href={`/posts/${post.id}/edit`}
                    title="Edit Post"
                    className="p-2 text-amber-400 bg-amber-500/10 hover:bg-amber-500 hover:text-black border border-amber-500/20 rounded transition"
                  >
                    <Pencil className="w-4 h-4" />
                  </Link>

                  <button
                    onClick={() => handleDelete(post.id)}
                    title="Delete Post"
                    className="p-2 text-red-400 bg-red-500/10 hover:bg-red-500 hover:text-white border border-red-500/20 rounded transition cursor-pointer"
                  >
                    <Trash className="w-4 h-4" />
                  </button>
                </div>
              </td>
            </tr>
          ))}

          {posts.length === 0 && (
            <tr>
              <td
                colSpan="4"
                className="p-12 text-center text-sm text-zinc-500"
              >
                <div className="flex flex-col items-center justify-center gap-2">
                  <p>There are no posts available at the moment.</p>
                </div>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

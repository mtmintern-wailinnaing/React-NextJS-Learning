"use client";
import { deletePost } from "@/lib/api";
import {
  Eye,
  Pencil,
  Trash,
  User,
  MoreVertical,
  Heart,
  MessageCircle,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function PostFeed({ posts, currentUserId }) {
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

  if (!posts || posts.length === 0) {
    return (
      <div className="text-center py-20 text-zinc-500 bg-zinc-900/40 rounded-xl border border-zinc-800 max-w-xl mx-auto">
        <p className="text-lg font-medium">No posts in your feed yet.</p>
        <p className="text-sm text-zinc-600 mt-1">
          Be the first one to share something amazing!
        </p>
      </div>
    );
  }

  return (
    <div className="dark w-200 max-w-3xl mx-auto flex flex-col gap-6 p-4 bg-zinc-950 min-h-screen">
      {posts.map((post) => (
        <Card
          key={post.id}
          className="relative w-full overflow-hidden bg-zinc-900 border-zinc-800 text-zinc-100 shadow-2xl rounded-xl"
        >
          <CardHeader className="p-4 flex flex-row justify-between items-center space-y-0 border-b border-zinc-800/60">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center text-zinc-400">
                <User className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-semibold text-sm text-zinc-200 tracking-wide">
                  @{post.username || "anonymous_user"}
                </h4>
                <div className="flex items-center gap-2 mt-0.5">
                  <p className="text-[10px] text-zinc-500 font-medium">
                    Just now
                  </p>
                  <Badge
                    variant="secondary"
                    className="text-[9px] px-1.5 py-0 bg-zinc-800 text-zinc-400 border-zinc-700"
                  >
                    Post
                  </Badge>
                </div>
              </div>
            </div>
            {currentUserId === post.user_id && (
              <DropdownMenu>
                <DropdownMenuTrigger className="flex h-8 w-8 items-center justify-center rounded-full text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 transition-colors cursor-pointer outline-none border-none bg-transparent">
                  <MoreVertical className="w-4 h-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="end"
                  className="w-32 bg-zinc-950 border-zinc-800 text-zinc-300"
                >
                  <DropdownMenuItem className="focus:bg-zinc-200 focus:text-white cursor-pointer">
                    <Link
                      href={`/posts/${post.id}`}
                      className="w-full flex items-center gap-2"
                    >
                      <Eye className="w-3.5 h-3.5" /> View
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="focus:bg-zinc-200 text-amber-400 focus:text-amber-300 cursor-pointer">
                    <Link
                      href={`/posts/${post.id}/edit`}
                      className="w-full flex items-center gap-2"
                    >
                      <Pencil className="w-3.5 h-3.5" /> Edit
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => handleDelete(post.id)}
                    className="focus:bg-red-950 text-red-400 focus:text-red-300 cursor-pointer"
                  >
                    <Trash className="w-3.5 h-3.5" /> Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </CardHeader>

          <CardContent className="p-4 flex flex-col gap-2">
            <CardTitle className="text-lg font-bold text-zinc-100 tracking-tight leading-snug">
              {post.title}
            </CardTitle>
            <CardDescription className="text-zinc-400 text-sm leading-relaxed whitespace-pre-wrap font-normal">
              {post.content}
            </CardDescription>
          </CardContent>

          {post.image_url && (
            <div className="w-full bg-zinc-950 border-t border-b border-zinc-800 overflow-hidden flex items-center justify-center aspect-video">
              <img
                src={post.image_url}
                alt={post.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <CardFooter className="p-3 bg-zinc-900/40 border-t border-zinc-800/40 flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              className="text-zinc-400 hover:text-red-400 hover:bg-zinc-800/50 gap-1.5 text-xs cursor-pointer"
            >
              <Heart className="w-4 h-4" /> Like
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="text-zinc-400 hover:text-blue-400 hover:bg-zinc-800/50 gap-1.5 text-xs cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" /> Comment
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}

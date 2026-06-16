import PostTable from "@/components/posts/PostTable";
import { postService } from "@/services/post.service";
import Link from "next/link";


export default async function Posts() {
  const posts = await postService.getAllPosts(); // calling direct posts from repo

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-extrabold text-white">All Blog Posts</h1>
        <Link href="/posts/create" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
          + Add New Post
        </Link>
      </div>

      <PostTable posts={posts} />
    </div>
  );
}
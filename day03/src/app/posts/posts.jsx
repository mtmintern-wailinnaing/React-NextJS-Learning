import PostTable from "@/components/posts/PostTable";
import Link from "next/link";

async function getPosts() {
  const res = await getPosts();
  if (!res.ok) throw new Error("Failed to fetch posts");
  return res.json();
}

export default async function Posts() {
  const posts = await getPosts();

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
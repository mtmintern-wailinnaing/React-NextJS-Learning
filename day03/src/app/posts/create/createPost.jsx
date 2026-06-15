import PostForm from "@/components/posts/PostForm";

export default function PostCreate() {
  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6 text-white">Create A New Blog Post</h1>
      <PostForm />
    </div>
  );
}
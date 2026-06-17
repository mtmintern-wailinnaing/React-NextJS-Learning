import PostFeed from "@/components/posts/PostFeed";
import { getSessionUser } from "@/lib/auth";
import { postService } from "@/services/post.service";

export default async function AllPostPage() {
  const posts = await postService.getAllPosts();

  const currentUser = await getSessionUser();
  const currentUserId = currentUser ? currentUser.id : null;
  return (
    <PostFeed posts={posts} key={posts.length} currentUserId={currentUserId} />
  );
}

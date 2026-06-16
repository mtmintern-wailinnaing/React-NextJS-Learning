import PostFeed from "@/components/posts/PostFeed";
import { postService } from "@/services/post.service";
 

export default async function AllPostPage(){
    const posts= await postService.getAllPosts();
    return <PostFeed posts={posts} />;
}
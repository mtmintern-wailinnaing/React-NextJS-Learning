import { PostSchema } from "@/lib/validations/post";
import { postRepository } from "@/repositories/post.repo"

export const postService= {
    // get all posts
    async getAllPosts(){
        return await postRepository.findAll();
    },
    // get single post by id
    async getPostById(id){
        const post=await postRepository.findById(id);
        if(!post) throw new Error("Can't find this post id -"+id);
        return post;
    },
    // create post 
    async createPost(data){
        const validatedData= PostSchema.parse(data);
        return await postRepository.create(validatedData.title,validatedData.content);
    },
    // update post
    async updatePost(id,data){
        const validatedData= PostSchema.parse(data);
        const isUpdated= await postRepository.update(id,validatedData.title,validatedData.content);
        if(!isUpdated) throw new Error("Can't update the post");
        return true;
    },
    // delete post
    async deletePost(id){
        const isDeleted=await postRepository.delete(id);
        if(!isDeleted) throw new Error("Can't delete the post");
        return true;
    }


}
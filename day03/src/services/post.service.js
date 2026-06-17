import path from "path";
import { writeFile, unlink } from "fs/promises"; // 🌟 ပုံဟောင်းဖျက်ဖို့ unlink ပါ ရယူပါမယ်
import { postRepository } from "@/repositories/post.repo";

//get image url
async function uploadImage(file) {
  if (!file || file.size === 0 || file.name === "undefined") return null;

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);
  const filename = `${Date.now()}-${file.name}`;
  const uploadPath = path.join(process.cwd(), "public/uploads", filename);

  await writeFile(uploadPath, buffer);
  return `/uploads/${filename}`;
}

// delte

async function deleteImageFile(imageUrl) {
  if (!imageUrl) return;

  try {
    const fullPath = path.join(process.cwd(), "public", imageUrl);

    await unlink(fullPath);
    console.log(`Successfully deleted old image: ${fullPath}`);
  } catch (error) {
    console.error("Failed to delete image file:", error.message);
  }
}

export const postService = {
  async getAllPosts() {
    return await postRepository.getAllPosts();
  },

  async getPostById(id) {
    const post = await postRepository.getPostsById(id);
    if (!post) throw new Error("Can't find this post id -" + id);
    return post;
  },

  async createPost({ title, content, file, userId }) {
    const imageUrl = await uploadImage(file);
    return await postRepository.createPosts(title, content, userId, imageUrl);
  },

  async updatePost(id, { title, content, file }, currentUserId) {
    const post = await postRepository.getPostsById(id);
    if (!post) throw new Error("Post not found");

    if (post.user_id !== currentUserId) {
      const error = new Error("Forbidden! You don't own this post.");
      error.status = 403;
      throw error;
    }

    const newImageUrl = await uploadImage(file);

    if (newImageUrl && post.image_url) {
      await deleteImageFile(post.image_url);
    }

    const isSuccess = await postRepository.updatePosts(
      id,
      title,
      content,
      newImageUrl,
    );

    if (!isSuccess) throw new Error("Can't update the post");
    return true;
  },

  async deletePost(id, currentUserId) {
    const post = await postRepository.getPostsById(id);
    if (!post) throw new Error("Post not found");

    if (post.user_id !== currentUserId) {
      const error = new Error("Forbidden! You don't own this post.");
      error.status = 403;
      throw error;
    }

    if (post.image_url) {
      await deleteImageFile(post.image_url);
    }

    const isDeleted = await postRepository.deletePosts(id);
    if (!isDeleted) throw new Error("Can't delete the post");
    return true;
  },
};

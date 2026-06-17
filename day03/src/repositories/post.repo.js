import { pool } from "@/lib/db";

export const postRepository = {
  // Get all posts
  async getAllPosts() {
    const [rows] = await pool.query(`
      SELECT p.*, u.username 
      FROM posts p 
      LEFT JOIN users u ON p.user_id = u.id 
      ORDER BY p.created_at DESC
    `);
    return rows;
  },

  // get own posts
  async getPostsByUserId(userId) {
    const [rows] = await pool.query(
      `SELECT * FROM posts 
            WHERE user_id = ? 
            ORDER BY created_at DESC`,
      [userId],
    );
    return rows;
  },

  // create posts
  async createPosts(title, content, user_id, image_url) {
    const [result] = await pool.query(
      "insert into  posts (title,content, user_id, image_url) values (?,?,?,?)",
      [title, content, user_id, image_url],
    );
    return result.insertId;
  },
  // get post by id
  async getPostsById(id) {
    const [rows] = await pool.query("select * from posts where id=?", [id]);
    return rows[0] || null;
  },

  // update posts
  async updatePosts(id, title, content, image_url = null) {
    if (image_url) {
      const [result] = await pool.query(
        "UPDATE posts SET title=?, content=?, image_url=? WHERE id=?",
        [title, content, image_url, id],
      );
      return result.affectedRows > 0;
    } else {
      const [result] = await pool.query(
        "UPDATE posts SET title=?, content=? WHERE id=?",
        [title, content, id],
      );
      return result.affectedRows > 0;
    }
  },

  // delete
  async deletePosts(id) {
    const [result] = await pool.query("Delete from posts where id=?", [id]);
    return result.affectedRows > 0;
  },
};

import { pool } from "@/lib/db"

export const postRepository={



    async findAll(){ // find all posts
        const [rows]=await pool.query(
            `SELECT posts.*, users.username FROM posts
            JOIN users ON posts.user_id=users.id
            ORDER BY posts.created_at DESC`);
        return rows;
    },

    // get own posts

    async getPostsByUserId(userId) {
        const [rows] = await pool.query(
            `SELECT * FROM posts 
            WHERE user_id = ? 
            ORDER BY created_at DESC`,
            [userId]
            );
        return rows;
  },

    async findById(id){ // find by id
        const [rows]= await pool.query("select * from posts where id=?",[id]);
        return rows[0] || null;
    },

    async create(title,content, user_id, image_url){
        const [result]= await pool.query("insert into  posts (title,content, user_id, image_url) values (?,?,?,?)",[title,content, user_id, image_url]);
        return result.insertId;
    },

    async update(id,title,content){
        const [result]= await pool.query("update posts set title=? , content=? where id=?",
            [title,content,id]
        );
        return result.affectedRows >0 ;
    },

    async delete(id){ // delete 
        const [result]=await pool.query("Delete from posts where id=?",[id]);
        return result.affectedRows >0;
    }

}
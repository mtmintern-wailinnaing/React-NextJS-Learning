import { pool } from "@/lib/db"

export const postRepository={
    async findAll(){ // find all posts
        const [rows]=await pool.query("SELECT * FROM posts ORDER BY created_at DESC");
        return rows;
    },

    async findById(id){ // find by id
        const [rows]= await pool.query("select * from posts where id=?",[id]);
        return rows[0] || null;
    },

    async create(title,content){
        const [result]= await pool.query("insert into  posts (title,content) values (?,?)",[title,content]);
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
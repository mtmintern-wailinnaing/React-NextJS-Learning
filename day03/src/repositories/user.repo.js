import { pool } from "@/lib/db"

export const userRepository={

    async  createUser(name,email , password){
        const [result]=await pool.query( 
            "Insert into users (username,email,password) values(?,?,?)",
            [name,email,password]
        );
        return result.insertId;
    },
    
    async findByEmail(email){
        const [rows]=await pool.query(
            "Select * from users where email=?",[email]
        );
        return rows[0];
    },

    // create session
    async createSession(sessionId,userId,expiresAt){
        const [result] = await pool.query("INSERT into sessions (id, user_id, expires_at) values(?,?,?)",
            [sessionId,userId,expiresAt]
        );
        return result.insertId;
    }
}
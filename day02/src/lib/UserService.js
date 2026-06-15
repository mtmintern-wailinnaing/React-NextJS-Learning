 
import { z } from "zod";
const UserSchema= z.object({
    username: z.string().min(3,"At leaset 3 char.."),
    useremail:z.string().email("Must be an email")
})

export const userService = {

    // geting all users
    getUsers: async function () {
        try {
            const res = await fetch("https://jsonplaceholder.typicode.com/users",
                
            );

            if (!res.ok) {
                throw new Error("Can't load data from jsonplaceholder...blah");
            }

            return res.json();
        } catch (error) {
            throw new Error("Please Check Your Network Connection...")
        }
    },

    // testing create
    createUser: async function(data){
 
        const validatedData=UserSchema.safeParse(data);

        if(!validatedData) return {success:false,message:"Validation Failed.."}

 
        return {success:true, message:"Success created.."}
         
    }
}
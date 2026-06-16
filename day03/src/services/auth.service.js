import { LoginSchema, RegisterSchema } from "@/lib/validations/auth"
import { userRepository } from "@/repositories/user.repo";
import bcrypt from 'bcryptjs' 


export const authService={

    async register(data){

        const validatedData= RegisterSchema.parse(data);

        const existingUser=await userRepository.findByEmail(validatedData.email); 
        if(existingUser){
            const error= new Error();
            error.name ="ZodError";
            error.format=()=>({
                email: {_errors: ["Ths email is already taken.."]}
            });
            throw error;
        }


        const salt= await bcrypt.genSalt(10);
        const hashedPassword= await bcrypt.hash(validatedData.password, salt);

        return await userRepository.createUser(
            validatedData.username,
            validatedData.email,
            hashedPassword
        );
    },

    async login(data){
        const validatedData= LoginSchema.parse(data);
        
        const user= await userRepository.findByEmail(validatedData.email);

        if(!user){ // checking user exist
            const error= new Error();
            error.name ="ZodError";
            error.format=()=>({
                email: {_errors: ["Ths email is not registerd in our system , please register first.."]}
            });
            throw error;
        }

        const isValidUser = await bcrypt.compare(validatedData.password,user.password);

        if(!isValidUser){
            const err=new Error();
            err.name="ZodError";
            err.format=()=>({
                email:{ _errors:["Invalid Password! Try Again!!!"]}
            })
            throw err;
            
        }

        const sessionId = crypto.randomUUID(); // create sessionId using crypto nodejs build in

        const expiresAt=new Date();
        expiresAt.setHours(expiresAt.getHours()+2);

        await userRepository.createSession(sessionId, user.id, expiresAt);

        return {sessionId, expiresAt};

    }
}
import z from 'zod'
export const RegisterSchema= z.object({
    username: z
    .string()
    .min(5,"The Username must have atleast 5 characters...").trim(),
    email: z
    .string()
    .email("Must be an email...").trim(),
    password: z
    .string()
    .min(6,"The password must be atleast 6 characters...").trim(),
 
}) ;

export const LoginSchema= z.object({ 
    email: z
    .string()
    .email("Must be an email...").trim(),
    password: z
    .string()
    .min(6,"The password must be atleast 6 characters...").trim(),
}) ;

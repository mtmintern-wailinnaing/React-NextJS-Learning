import * as z from 'zod'; 
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod/src/zod';

const RegisterSchema=z.object({
    username:z.string().min(3,"User Name Mus be minimu 3 character"),
    email: z.string().email("Email must be correct form"),
    password: z.string().min(6,"Password must be at least 6 character"),
    phone: z
  .string()
  .regex(
    /^(09|\+?959)\d{7,9}$/,
    "Invalid  phone number format for your country(Myanmar)...."
  ),
});

export default function Register(){
    const {register,handleSubmit,formState:{errors}}= useForm({
        resolver: zodResolver(RegisterSchema)
    })

    const onSubmit=(data)=>{
        console.log("Validated Data ",data);
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="p-10 max-w-md mx-auto space-y-4">
      <h2 className="text-2xl font-bold">Register Form</h2>
      <div className="mt-2">
        <label htmlFor="username" className='block'>Username</label>
        <input {...register("username")} className='border p-2 w-full rounded' />
        {errors.username && <p className='text-red-300 text-sm'>{errors.username.message}</p>}
      </div>
      <div className="mt-2">
        <label htmlFor="email" className='block'>Email</label>
        <input {...register("email")} className='border p-2 w-full rounded' />
        {errors.email && <p className='text-red-300 text-sm'>{errors.email.message}</p>}
      </div>
      <div className="mt-2">
        <label htmlFor="phone" className='block'>Phone</label>
        <input {...register("phone")} className='border p-2 w-full rounded' />
        {errors.phone && <p className='text-red-300 text-sm'>{errors.phone.message}</p>}
      </div>
      <div className="mt-2">
        <label htmlFor="password" className='block'>Password</label>
        <input {...register("password")} className='border p-2 w-full rounded' />
        {errors.password && <p className='text-red-300 text-sm'>{errors.password.message}</p>}
      </div>
      <button type="submit" className="bg-blue-600 text-white p-2 rounded w-full">
        Register
      </button>
      </form>
    )
}
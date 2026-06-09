import z from 'zod'
import { useAuth } from '../hooks/useAuth';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod/src/zod'; 
import {  useNavigate } from 'react-router-dom';
const LoginSchema = z.object({
    email: z.string().email("Email must be correct email"),
    password: z.string().min(6, "Password must be at least 6 characters...")
});

export default function Login() {
    const { login } = useAuth();
    const navigate= useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm({
        resolver: zodResolver(LoginSchema)
    });

    const onSubmit = (data) => {
        console.log("Validation Success", data); 
        
        login({
            email: data.email, 
            token: "fake-token"
        });

        navigate("/todos",{replace:true})
    };

    return (
        <div className="flex  justify-center items-center min-h-screen bg-blue-100">
            <form
                onSubmit={handleSubmit(onSubmit)}
                className="bg-white p-8 rounded-xl shadow-md w-full max-w-md space-y-5"
            >
                <h2 className="text-2xl font-bold text-center text-gray-800"> Login Page</h2>
                <div className="">
                    <label htmlFor="email" className='w-full block text-start text-sm font-medium text-gray-700'>Email Address</label>
                    <input type="email" {...register("email")} className="w-full block border p-2.5 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                        placeholder="example@mail.com" />
                    {errors.email && (
                        <p className="text-red-500 text-xs font-semibold">{errors.email.message}</p>
                    )}
                </div>
                <div className="">
                    <label htmlFor="password" className='w-full block text-start text-sm font-medium text-gray-700'>Password</label>
                    <input type="password" {...register("password")} className="w-full block border p-2.5 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                    />
                    {errors.password && (
                        <p className="text-red-500 text-xs font-semibold">{errors.password.message}</p>
                    )}
                </div>
                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white p-2.5 rounded-lg font-bold hover:bg-blue-700 transition-colors shadow-md"
                >
                    Sign In
                </button>
                
            </form>
        </div>
    )
}

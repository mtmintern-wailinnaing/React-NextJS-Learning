import z  from "zod"; 
import { useAuth } from "../hooks/useAuth";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from '@hookform/resolvers/zod/src/zod';

const RegisterSchema=z.object({
    email:z.string().email("The email must be correct email..."),
    password:z.string().min(6,"The password must have at least 6 characters..."),
    confirmPassword: z.string().min(6,"Need at least 6 characters...")
}).refine((data)=>data.password===data.confirmPassword,{
    message: "Password and Confirm Password must be the same...",
    path:["confirmPassword"] // to show error message as confirmPassword
});

export default function Register(){
    const {registerUser} = useAuth();
    const navigate= useNavigate();
    const [apiError,setApiError]=useState("");

    const {
        register,
        handleSubmit,
        formState: {errors}
    }= useForm({
        resolver: zodResolver(RegisterSchema)
    });

    const onSubmit=(data)=>{
        try{
            setApiError("");

            registerUser({email:data.email,password:data.password});
            alert("Register Successfully....")
            navigate("/login");
        }catch(err){
            setApiError(err.message);
        }
    }
    return (
        <div className="flex justify-center items-center min-h-[calc(100vh-68px)] bg-gray-100">
      <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-8 rounded-xl shadow-md w-full max-w-md space-y-4">
        <h2 className="text-2xl font-bold text-center text-gray-800">Register New Account</h2>

        {apiError && <p className="bg-red-100 text-red-600 p-2.5 rounded-lg text-sm font-semibold text-center">{apiError}</p>}

        <div>
          <label className="w-full text-start block text-sm font-medium text-gray-700">Email Address</label>
          <input type="text" {...register("email")} className="w-full border p-2.5 rounded-lg mt-1" />
          {errors.email && <p className="text-red-500 text-xs font-semibold mt-1">{errors.email.message}</p>}
        </div>

        <div>
          <label className="w-full text-start block text-sm font-medium text-gray-700">Password</label>
          <input type="password" {...register("password")} className="w-full border p-2.5 rounded-lg mt-1" />
          {errors.password && <p className="text-red-500 text-xs font-semibold mt-1">{errors.password.message}</p>}
        </div>

        <div>
          <label className="w-full text-start block text-sm font-medium text-gray-700">Confirm Password</label>
          <input type="password" {...register("confirmPassword")} className="w-full border p-2.5 rounded-lg mt-1" />
          {errors.confirmPassword && <p className="text-red-500 text-xs font-semibold mt-1">{errors.confirmPassword.message}</p>}
        </div>

        <button type="submit" className="w-full bg-green-600 text-white p-2.5 rounded-lg font-bold hover:bg-green-700 shadow-md">
          Register
        </button>

        <p className="text-sm text-center text-gray-600 mt-2">
          Already have an account? <Link to="/login" className="text-blue-600 font-bold hover:underline">Login</Link>
        </p>
      </form>
    </div>
    );
}
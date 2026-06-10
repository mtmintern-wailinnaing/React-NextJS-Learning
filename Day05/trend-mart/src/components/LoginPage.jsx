import { useForm } from "react-hook-form";
import z from "zod"
import { zodResolver } from './../../node_modules/@hookform/resolvers/zod/src/zod';
import { useToast } from "../hooks/useToast";
const LoginSchema = z.object({
    email: z.string().email("Email  should be correct form..."),
    password: z.string().min(6, "Password should be at least 6 chars..."),
    
});

export default function LoginPage(){
    const {
        register,
        handleSubmit,
        formState : {errors}
    }= useForm({
        resolver: zodResolver(LoginSchema), 
    });

    const {showToast} = useToast();
    const onSubmit=(data)=>{
        console.log("Login Successfully...",data);
       if (data.email !== "admin@gmail.com") {
      showToast("Access Denied. Identity records mismatched.", "error");
      return;
    }
    showToast("Logined Success....","success")

    }

    return (
        <div className="max-w-xl mx-auto px-6 mt-10">
      <div className="bg-white border border-gray-100 shadow-sm rounded-3xl p-8">
        <h2 className="text-2xl font-black text-slate-800 uppercase tracking-wide mb-2">Login </h2>
        <p className="text-xs text-gray-400 mb-6">Testing environment for validation </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          

          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">Email Address (Email)</label>
            <input type="email" {...register("email")} className="w-full bg-slate-50 border border-gray-200 px-4 py-2.5 rounded-xl text-sm focus:outline-none focus:border-blue-500" />
            {errors.email && <p className="text-[11px] text-red-500 font-bold mt-1">{errors.email.message}</p>}
          </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Password (Password)</label>
              <input type="password" {...register("password")} className="w-full bg-slate-50 border border-gray-200 px-4 py-2.5 rounded-xl text-sm focus:outline-none focus:border-blue-500" />
              {errors.password && <p className="text-[11px] text-red-500 font-bold mt-1">{errors.password.message}</p>}
            </div>
           

          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl text-xs uppercase tracking-wider transition-colors shadow mt-4">
            Login
          </button>
        </form>
      </div>
    </div>
    )
}
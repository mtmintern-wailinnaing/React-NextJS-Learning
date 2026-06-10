import { useForm } from "react-hook-form";
import z  from "zod"
import { zodResolver } from './../../node_modules/@hookform/resolvers/zod/src/zod';
import { useToast } from "../hooks/useToast";
import { useNavigate } from "react-router-dom";
const RegisterSchema = z.object({
    username: z.string().min(3, "Username must be at least 3 characters..."),
    email: z.string().email("Email  should be correct form..."),
    password: z.string().min(6, "Password should be at least 6 chars..."),
    confirmPassword: z.string().min(6, "Confirm Password should be at least 6 chars..."),
    age: z.number({ invalid_type_error: "Age is required" }).min(18, "Must be 18 or older").max(100, "Invalid age range"),
    gender: z.enum(["male", "female", "other"], { errorMap: () => ({ message: "Please select your gender" }) }),
    accountType: z.string().min(1, "Please choose a membership level"),
    birthDate: z.string()
    .min(1, "Birth date is required")
    .refine((dateString) => {
    const selectedDate = new Date(dateString);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    selectedDate.setHours(0, 0, 0, 0);
    return selectedDate <= today;
  }, {
    message: "Birth date cannot be in the future or tomorrow"
  }),
    newsletter: z.boolean().refine(val => val === true, { message: "You must accept our alerts" }),
    profilePic: z.any()
        .refine((files) => files?.length === 1, "Profile picture file asset is required")
        .refine((files) => files?.[0]?.size <= 2000000, "Max file size allowed is 2MB")
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"]
});

export default function RegisterPage(){
    const {
        register,
        handleSubmit,
        formState : {errors}
    }= useForm({
        resolver: zodResolver(RegisterSchema),
        defaultValues:{newsletter:false,gender:""}
    });

    const navigate= useNavigate();
    const {showToast} = useToast();
    const onSubmit=(data)=>{
        console.log("Registered Successfully...",data);
 
        showToast("Registered Successully...", "success");
        navigate("/");
    }

    return (
        <div className="max-w-xl mx-auto px-6 mt-10">
      <div className="bg-white border border-gray-100 shadow-sm rounded-3xl p-8">
        <h2 className="text-2xl font-black text-slate-800 uppercase tracking-wide mb-2">Test Register Shell</h2>
        <p className="text-xs text-gray-400 mb-6">Testing environment for validation schemas and input nodes.</p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">Username </label>
            <input type="text" {...register("username")} className="w-full bg-slate-50 border border-gray-200 px-4 py-2.5 rounded-xl text-sm focus:outline-none focus:border-blue-500" />
            {errors.username && <p className="text-[11px] text-red-500 font-bold mt-1">{errors.username.message}</p>}
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">Email Address </label>
            <input type="email" {...register("email")} className="w-full bg-slate-50 border border-gray-200 px-4 py-2.5 rounded-xl text-sm focus:outline-none focus:border-blue-500" />
            {errors.email && <p className="text-[11px] text-red-500 font-bold mt-1">{errors.email.message}</p>}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Password </label>
              <input type="password" {...register("password")} className="w-full bg-slate-50 border border-gray-200 px-4 py-2.5 rounded-xl text-sm focus:outline-none focus:border-blue-500" />
              {errors.password && <p className="text-[11px] text-red-500 font-bold mt-1">{errors.password.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Confirm Password</label>
              <input type="password" {...register("confirmPassword")} className="w-full bg-slate-50 border border-gray-200 px-4 py-2.5 rounded-xl text-sm focus:outline-none focus:border-blue-500" />
              {errors.confirmPassword && <p className="text-[11px] text-red-500 font-bold mt-1">{errors.confirmPassword.message}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Age </label>
              <input type="number" {...register("age", { valueAsNumber: true })} className="w-full bg-slate-50 border border-gray-200 px-4 py-2.5 rounded-xl text-sm focus:outline-none focus:border-blue-500" />
              {errors.age && <p className="text-[11px] text-red-500 font-bold mt-1">{errors.age.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Birth Date  </label>
              <input type="date" {...register("birthDate")} className="w-full bg-slate-50 border border-gray-200 px-4 py-2.5 rounded-xl text-sm focus:outline-none focus:border-blue-500" />
              {errors.birthDate && <p className="text-[11px] text-red-500 font-bold mt-1">{errors.birthDate.message}</p>}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">Gender </label>
            <div className="flex gap-4 mt-1"> 
              {["male", "female", "other"].map((g) => (
                <label key={g} className="flex items-center gap-1.5 text-xs font-medium text-slate-700 capitalize cursor-pointer">
                  <input type="radio" value={g} {...register("gender")} className="text-blue-600 focus:ring-blue-500" />
                  {g}
                </label>
              ))}
            </div>
            {errors.gender && <p className="text-[11px] text-red-500 font-bold mt-1">{errors.gender.message}</p>}
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">Account Tier </label>
            <select {...register("accountType")} className="w-full bg-slate-50 border border-gray-200 px-4 py-2.5 rounded-xl text-sm focus:outline-none focus:border-blue-500">
              <option value="">-- Choose Option --</option>
              <option value="standard">Standard Member</option>
              <option value="premium">Premium VIP Tier</option>
            </select>
            {errors.accountType && <p className="text-[11px] text-red-500 font-bold mt-1">{errors.accountType.message}</p>}
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">Upload Profile Avatar</label>
            <input type="file" accept="image/*" {...register("profilePic")} className="w-full text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer" />
            {errors.profilePic && <p className="text-[11px] text-red-500 font-bold mt-1">{errors.profilePic.message}</p>}
          </div>

          <div className="pt-2">
            <label className="flex items-start gap-2 cursor-pointer">
              <input type="checkbox" {...register("newsletter")} className="rounded text-blue-600 focus:ring-blue-500 mt-0.5" />
              <span className="text-xs text-slate-500 font-medium">I accept the terms and subscribe to validation telemetry updates.</span>
            </label>
            {errors.newsletter && <p className="text-[11px] text-red-500 font-bold mt-1">{errors.newsletter.message}</p>}
          </div>

          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl text-xs uppercase tracking-wider transition-colors shadow mt-4">
            Execute Form Blueprint
          </button>
        </form>
      </div>
    </div>
    )
}
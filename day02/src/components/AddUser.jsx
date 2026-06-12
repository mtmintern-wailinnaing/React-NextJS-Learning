"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { userService } from "@/lib/UserService";

const UserSchema = z.object({
  username: z.string().min(3, "At Leaset 3 Chars..."),
  useremail: z.string().email("Must be correct form"),
});

export default function AddUser() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(UserSchema),
  });
 
  const onSubmit = async (data) => { 
    const result = await userService.createUser(data); 
    if (result.success) {
      alert(result.message);
      reset();  
    } else {
      alert(result.message);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="mt-2">
        <input type="text" {...register("username")} className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-blue-500 text-black bg-white" />
      {errors.username && <p className="text-xs text-red-500">{errors.username.message}</p>}

      </div>
      <div className="my-2">
        <input type="text" {...register("useremail")} className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-blue-500 text-black bg-white" />
      {errors.useremail && <p className="text-xs text-red-500">{errors.useremail.message}</p>}

      </div>
      <button type="submit" className="px-3 my-2 border rounded hover:bg-amber-200 cursor-pointer border-amber-300" disabled={isSubmitting}>Save</button>
    </form>
  );
}
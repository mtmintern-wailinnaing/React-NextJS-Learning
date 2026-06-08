import z from "zod";
import Navbar from "../components/Navbar";
import { SubmitButton } from "../components/SubmitButton";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const registerSchema = z.object({
    username: z.string().trim().min(3, "Name must have at least 3 characters"),
    email: z.string().trim().email("Invalid email format"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    age: z.number({ invalid_type_error: "Age must be a number" }).min(18, "You must be at least 18 years old"),
    city: z.string().min(1, "Please select your city"),
    gender: z.enum(["male", "female"], { errorMap: () => ({ message: "Please select your gender" }) }),
    acceptTerms: z.literal("on", { errorMap: () => ({ message: "You must accept terms and conditions" }) }) // Checkbox စစ်ဆေးနည်း
});
export default function Register() {
    const navigate = useNavigate();
    const [errors, setErrors] = useState({});


    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const rawData = {
            username: formData.get("username") || '',
            email: formData.get("email") || '',
            password: formData.get("password") || '',
            age: formData.get("age") ? Number(formData.get("age")) : '', // String ကို Number ပြောင်းရန်
            city: formData.get("city") || '',
            gender: formData.get("gender") || '',
            acceptTerms: formData.get("acceptTerms") || '' // Checkbox တန်ဖိုး ဖမ်းခြင်း
        };



        const result = registerSchema.safeParse(rawData);

        if (!result.success) {
            const formattedErrors = {};
            result.error.issues.forEach((issue) => {
                formattedErrors[issue.path[0]] = issue.message;
            });
            setErrors(formattedErrors);
        } else {
            setErrors({});
            console.log("Validation Success 🎉 :", result.data);
            alert("Account Created Successfully! 🎉");
            navigate("/");

        }
    };
    return (
        <>
            <Navbar />
            <div className="max-w-md mx-auto bg-white p-8 rounded-xl shadow-lg border border-gray-100 my-10">
                <h2 className="text-2xl font-bold text-slate-800 mb-6 text-center">Create New Account</h2>

                <form onSubmit={handleSubmit} className="space-y-4">

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">Full Name:</label>
                        <input
                            type="text" name="username"
                            className={`w-full p-2.5 border rounded-lg focus:outline-none focus:ring-2 ${errors.username ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:ring-blue-100'}`}
                        />
                        {errors.username && <span className="text-red-500 text-xs mt-1 block">⚠️ {errors.username}</span>}
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">Email Address:</label>
                        <input
                            type="text" name="email"
                            className={`w-full p-2.5 border rounded-lg focus:outline-none focus:ring-2 ${errors.email ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:ring-blue-100'}`}
                        />
                        {errors.email && <span className="text-red-500 text-xs mt-1 block">⚠️ {errors.email}</span>}
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">Password:</label>
                        <input
                            type="password" name="password"
                            className={`w-full p-2.5 border rounded-lg focus:outline-none focus:ring-2 ${errors.password ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:ring-blue-100'}`}
                        />
                        {errors.password && <span className="text-red-500 text-xs mt-1 block">⚠️ {errors.password}</span>}
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">Age (Min: 18):</label>
                        <input
                            type="number" name="age"
                            className={`w-full p-2.5 border rounded-lg focus:outline-none focus:ring-2 ${errors.age ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:ring-blue-100'}`}
                        />
                        {errors.age && <span className="text-red-500 text-xs mt-1 block">⚠️ {errors.age}</span>}
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">City:</label>
                        <select
                            name="city"
                            className={`w-full p-2.5 border rounded-lg bg-white focus:outline-none focus:ring-2 ${errors.city ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:ring-blue-100'}`}
                        >
                            <option value="">-- Select Your City --</option>
                            <option value="yangon">Yangon</option>
                            <option value="mandalay">Mandalay</option>
                            <option value="naypyitaw">Naypyitaw</option>
                        </select>
                        {errors.city && <span className="text-red-500 text-xs mt-1 block">⚠️ {errors.city}</span>}
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">Gender:</label>
                        <div className="flex gap-4 items-center py-1">
                            <label className="inline-flex items-center gap-2 cursor-pointer">
                                <input type="radio" name="gender" value="male" className="w-4 h-4 text-blue-600" />
                                <span>Male</span>
                            </label>
                            <label className="inline-flex items-center gap-2 cursor-pointer">
                                <input type="radio" name="gender" value="female" className="w-4 h-4 text-blue-600" />
                                <span>Female</span>
                            </label>
                        </div>
                        {errors.gender && <span className="text-red-500 text-xs mt-1 block">⚠️ {errors.gender}</span>}
                    </div>

                    <div className="pt-2">
                        <label className="flex items-start gap-2 cursor-pointer">
                            <input
                                type="checkbox" name="acceptTerms"

                                className="w-4 h-4 mt-0.5 rounded text-blue-600"
                            />
                            <span className="text-sm text-gray-600">I accept the terms and conditions</span>
                        </label>
                        {errors.acceptTerms && <span className="text-red-500 text-xs mt-1 block">⚠️ {errors.acceptTerms}</span>}
                    </div>

                    <div className="pt-4">
                        <SubmitButton />
                    </div>
                </form>
            </div>
        </>
    );

}
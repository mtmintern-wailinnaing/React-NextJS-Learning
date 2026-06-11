"use client"
import { useRouter } from "next/navigation"

export default function Register() {

    const router = useRouter();
    const handleSubmit=(e)=>{
        e.preventDefault();
        router.push("/");
    }
    return (
        <section className="w-5/6 mx-auto">
            <h1>Login Form</h1>
            <form onSubmit={handleSubmit}>
                <div className="mt-2 w-2/5">
                    <label className="text-md text-blue-400 uppercase">email</label>
                    <input type="email" className="w-full p-2 focus:outline-none focus:border-red-200  border border-green-400" />
                </div>
                <div className="mt-2 w-2/5">
                    <label className="text-md text-blue-400 uppercase">password</label>
                    <input type="password" className="w-full p-2 focus:outline-none focus:border-red-200  border border-green-400" />
                </div>
                <div className="mt-2 w-2/5">
                    <label className="text-md text-blue-400 uppercase">confirm password</label>
                    <input type="password" className="w-full p-2 focus:outline-none focus:border-red-200  border border-green-400" />
                </div>
                <button  type="submit"  className="border block mt-4 py-1 px-4 border-red-400  rounded hover:bg-amber-100 cursor-pointer capitalize">register</button>
                 
            </form>
        </section>
    )
}
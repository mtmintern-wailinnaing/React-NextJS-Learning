"use client"
import { useRouter } from "next/navigation"; 


export default function Guestbook(){
    const router= useRouter();
    const handleFakeLogin=()=>{
        alert("You will go to home");
        router.push("/"); // go home
        // router.replace("/"); // go home but no route history 
    }
    return (
        <>
        <h1>Hello I am from Guestbook</h1>
        <button 
        onClick={handleFakeLogin}
        className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
      >
        To Test useRouter
      </button>
        </>
    );
}
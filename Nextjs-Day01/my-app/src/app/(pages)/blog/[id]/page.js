"use client"
import { useParams, useRouter } from "next/navigation";

export default function BlogDetailPage(){
    const params= useParams(); 
    const {id} =  params;
    const router = useRouter();
    return (
        <div className="bg-white p-6 rounded-lg shadow-sm">
            <h1 className="text-2xl font-bold text-blue-600">Blog Detail Page...</h1>
            <p className="mt-4 text-gray-700">You are looking id - {id}</p>
            <button onClick={()=>router.back()} className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">Go Back</button>
        </div>
    )
}
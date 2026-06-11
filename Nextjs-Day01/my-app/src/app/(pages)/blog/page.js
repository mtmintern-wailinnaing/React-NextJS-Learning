"use client"
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Blog() {
    const router = useRouter();
    return (
        <>
            <h3>I am from blog page  </h3>
            <ul>
                {
                    [1, 2, 3].map((id) => {
                        return <li className="my-4" key={id}><Link href={`blog/${id}`} className="px-2  rounded-2xl underline text-blue-300 underline-offset-1 ">Blog - {id}</Link></li>;
                    })
                }
            </ul>
            <button onClick={() => router.refresh()} className="p-2 bg-blue-300 rounded-4xl">
                Refresh Page
            </button>


        </>
    )
}
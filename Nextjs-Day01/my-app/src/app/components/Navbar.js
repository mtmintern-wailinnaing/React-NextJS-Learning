"use client"

import Link from "next/link";
import { usePathname } from "next/navigation"

export default function Navbar(){
    const pathname= usePathname();

    return (
         <nav className='flex justify-between p-5 bg-white shadow-sm max-w-4xl mx-auto mt-4 rounded-xl'>
        <Link href="/" className='font-bold text-xl text-blue-600'>My Nodejs Learning Space</Link>
        <div className='space-x-5'>
          <Link href="/" className={`font-semibold ${pathname === "/" ? "text-blue-600 underline":"text-gray-600 hover:text-blue-500"}`}>Home</Link>
<Link href="/blog" className={`font-semibold ${pathname.startsWith("/blog") ? "text-blue-600 underline" : "text-gray-600 hover:text-blue-500"}`}>
          Blog
        </Link>
        <Link href="/guestbook" className={`font-semibold ${pathname === "/guestbook" ? "text-blue-600 underline" : "text-gray-600 hover:text-blue-500"}`}>
          Guestbook
        </Link>
        </div>
        </nav>
    )
}
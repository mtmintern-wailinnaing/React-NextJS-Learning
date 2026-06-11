"use client"

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation"
import { useState } from "react"; 

export default function Navbar() {
  const pathname = usePathname();

  const router= useRouter();
  const [searchQuery,setSearchQuery] = useState("");
  const handleSearchSubmit=(e)=>{
    e.preventDefault();
    if(!searchQuery.trim()) return; // stop space typing
    router.push(`/search?query=${encodeURIComponent(searchQuery)}`); 
  };
  return (
    <nav className='flex justify-between p-5 bg-white shadow-sm max-w-4/5 mx-auto mt-4 rounded-xl'>
      <Link href="/" className='font-bold text-xl text-blue-600'>My Nodejs Learning Space</Link>
      <form onSubmit={handleSearchSubmit} className="relative w-full sm:w-80">
        <input
          type="text"
          placeholder="serching u want..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-4 pr-10 py-2 bg-slate-200 text-black rounded-lg border border-slate-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-sm transition"
        />
   
        <button 
          type="submit" 
          className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition cursor-pointer"
        >
           
        </button>
      </form>
      <div className='space-x-5'>
        <Link href="/" className={`font-semibold ${pathname === "/" ? "text-blue-600 underline" : "text-gray-600 hover:text-blue-500"}`}>Home</Link>
        <Link href="/blog" className={`font-semibold ${pathname.startsWith("/blog") ? "text-blue-600 underline" : "text-gray-600 hover:text-blue-500"}`}>
          Blog
        </Link>
        <Link href="/shop" className={`font-semibold ${pathname.startsWith("/shop") ? "text-blue-600 underline" : "text-gray-600 hover:text-blue-500"}`}>
          Shop
        </Link>
        <Link href="/guestbook" className={`font-semibold ${pathname === "/guestbook" ? "text-blue-600 underline" : "text-gray-600 hover:text-blue-500"}`}>
          Guestbook
        </Link>
        <Link href="/register" className={`font-semibold ${pathname === "/register" ? "text-blue-600 underline" : "text-gray-600 hover:text-blue-500"}`}>
          Register
        </Link>
        <Link href="/login" className={`font-semibold ${pathname.startsWith("/login") ? "text-blue-600 underline" : "text-gray-600 hover:text-blue-500"}`}>
          Login
        </Link>
      </div>
    </nav>
  )
}
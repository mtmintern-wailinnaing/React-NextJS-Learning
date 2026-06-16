 
"use client";
import PostTable from "@/components/posts/PostTable"; 
import Link from "next/link";
import { useEffect, useState } from "react";

export default function DashboardPage() {
  const [myPosts, setMyPosts] = useState([]);
  const [error, setError] = useState("");  
  const [loading, setLoading] = useState(true);  

  useEffect(() => { 
    fetch("/api/user/posts")
      .then((res) => { 
        if (!res.ok) {
          throw new Error("ဒေတာဆွဲယူ၍မရပါ (သို့မဟုတ်) Login ဝင်ရန် လိုအပ်ပါသည်");
        }
        return res.json();
      })
      .then((data) => {
         
        setMyPosts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError(err.message);
        setLoading(false);
      });
  }, []);

 
  if (loading) return <div className="p-6 text-zinc-400">Loading your posts...</div>;

 
  if (error) return <div className="p-6 text-red-400 bg-red-500/10 rounded border border-red-500/20 m-6">{error}</div>;

  return (
    <div className="p-6">
          <div className="p-8 max-w-6xl mx-auto">
      <div className="flex   justify-between items-center mb-8">
        <h1 className="text-3xl font-extrabold text-blue-300">All My Posts</h1>
         <Link href="/posts/create" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
          + Add New Post
        </Link>
      </div>

      <PostTable posts={myPosts} />
    </div>
      
    </div>
  );
}
"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { logoutUser } from "@/lib/api";

export default function Navbar() {
  const router = useRouter();

  const handleLogout = async () => {
    if (confirm("Are you sure you want to logout?")) {
      try {
        await logoutUser();
        alert("Logged out successfully...");

        router.push("/login");
        router.refresh();
      } catch (error) {
        alert("Something Went Wrong...");
      }
    }
  };

  return (
    <nav className="bg-zinc-900 border-b border-zinc-850 text-white p-4">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <Link
          href="/posts"
          className="text-xl font-bold text-blue-400 hover:opacity-90"
        >
          MyBlog
        </Link>

        <div className="flex items-center gap-6">
          <Link
            href="/posts"
            className="text-sm text-zinc-300 hover:text-white transition"
          >
            All Posts
          </Link>
          <Link
            href="/dashboard"
            className="text-sm text-zinc-300 hover:text-white transition"
          >
            Dashboard
          </Link>

          <button
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 text-white text-xs font-semibold px-3 py-1.5 rounded transition"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}

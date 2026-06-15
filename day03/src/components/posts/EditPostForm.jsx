"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { updatePost } from "@/lib/api";

export default function EditPostForm({ post }) {
    const [title, setTitle] = useState(post.title);
    const [content, setContent] = useState(post.content);
    const [error, setError] = useState("");
    const [fieldErrors, setFieldErrors] = useState({});
    const router = useRouter();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await updatePost(post.id, { title, content });

            router.push("/posts");
            router.refresh();
        } catch (error) {
            try {
                const apiError = JSON.parse(error.message);
                if (apiError.errors) {
                    setFieldErrors(apiError.errors);
                } else {
                    setGeneralError(apiError.message || "Something went wrong...");
                }
            } catch {
                setError(error.message || "Something went wrong...");
            }
             
        }
    };

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 p-6 max-w-md bg-zinc-900 rounded-lg">
            {error && <p className="text-red-500 text-sm font-semibold">{error}</p>}

            <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="border border-zinc-700 bg-transparent p-2 rounded text-white focus:outline-none focus:border-blue-500"
                required
            />
            {fieldErrors.title?._errors && (
                <p className="text-red-400 text-xs font-medium mt-1">{fieldErrors.title._errors[0]}</p>
            )}
            <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="border border-zinc-700 bg-transparent p-2 rounded text-white h-40 focus:outline-none focus:border-blue-500"
                required
            />
            {fieldErrors.content?._errors && (
                <p className="text-red-400 text-xs font-medium mt-1">{fieldErrors.content._errors[0]}</p>
            )}
            <div className="flex gap-2">
                <button type="submit" className="flex-1 bg-amber-600 text-white p-2 rounded hover:bg-amber-700 transition">
                    Update
                </button>
                <button
                    type="button"
                    onClick={() => router.push("/posts")}
                    className="bg-zinc-700 text-white px-4 py-2 rounded hover:bg-zinc-600"
                >
                    Cancel
                </button>
            </div>
        </form>
    );
}
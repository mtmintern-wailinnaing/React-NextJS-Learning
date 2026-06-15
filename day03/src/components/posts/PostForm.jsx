"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createPost } from "@/lib/api";

export default function PostForm() {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const router = useRouter();
    const [fieldErrors, setFieldErrors] = useState({});
    const [generalError, setGeneralError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setFieldErrors({});
        setGeneralError("");
        try {
            await createPost({ title, content });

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
                setGeneralError(error.message || "Something went wrong...");
            }
        }
    };

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 p-6 max-w-md bg-blue-300 rounded-lg">

            {generalError && <p className="text-red-500 text-sm font-semibold bg-red-500/10 p-2 rounded border border-red-500/20">{generalError}</p>}
            <input
                type="text"
                placeholder="Please Enter Post Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="border border-zinc-700 bg-transparent p-2 rounded text-white focus:outline-none focus:border-blue-500"
            />
            {fieldErrors.title?._errors && (
                <p className="text-red-400 text-xs font-medium mt-1">{fieldErrors.title._errors[0]}</p>
            )}
            <textarea
                placeholder="Please enter the content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="border border-zinc-700 bg-transparent p-2 rounded text-white h-40 focus:outline-none focus:border-blue-500"
            />
            {fieldErrors.content?._errors && (
                <p className="text-red-400 text-xs font-medium mt-1">{fieldErrors.content._errors[0]}</p>
            )}
            <button type="submit" className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700 transition">
                Create Post
            </button>
        </form>
    );
}
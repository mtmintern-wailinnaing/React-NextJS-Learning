 
"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createPost } from "@/lib/api";

export default function PostForm() {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [image, setImage] = useState(null);  
    
    const router = useRouter();
    const [fieldErrors, setFieldErrors] = useState({});
    const [generalError, setGeneralError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setFieldErrors({});
        setGeneralError("");
        
        try {
 
            const formData = new FormData();
            formData.append("title", title);
            formData.append("content", content);
            if (image) {
                formData.append("image", image);  
            }
 
            await createPost(formData);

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
                className="border border-zinc-700 bg-transparent p-2 rounded text-white focus:outline-none focus:border-blue-500 placeholder-zinc-500"
            />
            {fieldErrors.title?._errors && (
                <p className="text-red-400 text-xs font-medium mt-1">{fieldErrors.title._errors[0]}</p>
            )}

 
            <textarea
                placeholder="Please enter the content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="border border-zinc-700 bg-transparent p-2 rounded text-white h-40 focus:outline-none focus:border-blue-500 placeholder-zinc-500"
            />
            {fieldErrors.content?._errors && (
                <p className="text-red-400 text-xs font-medium mt-1">{fieldErrors.content._errors[0]}</p>
            )}
 
            <div className="flex flex-col gap-1">
                <label className="text-sm font-semibold text-zinc-700">Upload Featured Image</label>
                <input
                    type="file"
                    accept="image/*"  
                    onChange={(e) => setImage(e.target.files[0])} 
                    className="text-sm text-zinc-700 file:mr-4 file:py-1.5 file:px-4 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-blue-600 file:text-white hover:file:bg-blue-700 cursor-pointer"
                />
            </div>

            <button type="submit" className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700 transition font-semibold">
                Create Post
            </button>
        </form>
    );
}
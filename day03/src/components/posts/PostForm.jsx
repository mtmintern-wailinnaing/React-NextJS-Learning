"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";

import { createPost, updatePost } from "@/lib/api";
import { PostSchema } from "@/lib/validations/post";

export default function PostForm({ initialData = null }) {
  const router = useRouter();
  const [generalError, setGeneralError] = useState("");
  const [loading, setLoading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState(null);

  const isEditMode = !!initialData;

  const {
    register,
    handleSubmit,
    setError,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(PostSchema),
    mode: "onChange",
    defaultValues: {
      title: initialData?.title || "",
      content: initialData?.content || "",
    },
  });

  const selectedImage = watch("image");

  useEffect(() => {
    if (selectedImage && selectedImage[0] && selectedImage[0] instanceof File) {
      const file = selectedImage[0];
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);

      return () => URL.revokeObjectURL(url);
    }
  }, [selectedImage]);

  const onSubmit = async (data) => {
    setGeneralError("");
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("title", data.title);
      formData.append("content", data.content);

      if (
        data.image &&
        data.image.length > 0 &&
        data.image[0] instanceof File
      ) {
        formData.append("image", data.image[0]);
      }

      if (isEditMode) {
        await updatePost(initialData.id, formData);
      } else {
        await createPost(formData);
      }

      router.push("/posts");
      router.refresh();
    } catch (error) {
      try {
        const apiError = JSON.parse(error.message);
        if (apiError.errors) {
          Object.keys(apiError.errors).forEach((field) => {
            if (apiError.errors[field]?._errors) {
              setError(field, {
                type: "backend",
                message: apiError.errors[field]._errors[0],
              });
            }
          });
        } else {
          setGeneralError(
            apiError.error || apiError.message || "Something went wrong...",
          );
        }
      } catch {
        setGeneralError(error.message || "Something went wrong...");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-md mx-auto bg-zinc-950 border-zinc-800 text-zinc-100 shadow-xl">
      <CardHeader>
        <CardTitle className="text-xl font-bold tracking-tight text-white">
          {isEditMode ? "Edit Post" : "Create New Post"}
        </CardTitle>
        <CardDescription className="text-zinc-400">
          {isEditMode
            ? "Modify your post details and image below."
            : "Fill in the details to publish a new post."}
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
          {generalError && (
            <Alert
              variant="destructive"
              className="bg-red-500/10 border-red-500/20 text-red-400"
            >
              <AlertDescription className="font-medium">
                {generalError}
              </AlertDescription>
            </Alert>
          )}

          <div className="flex flex-col gap-1.5">
            <Label
              htmlFor="title"
              className="text-sm font-semibold text-zinc-300"
            >
              Post Title
            </Label>
            <Input
              id="title"
              type="text"
              {...register("title")}
              className={`bg-zinc-900 border-zinc-800 text-zinc-100 ${errors.title ? "border-red-500" : ""}`}
            />
            {errors.title && (
              <p className="text-red-400 text-xs font-medium mt-1">
                {errors.title.message}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <Label
              htmlFor="content"
              className="text-sm font-semibold text-zinc-300"
            >
              Content Description
            </Label>
            <Textarea
              id="content"
              {...register("content")}
              className={`bg-zinc-900 border-zinc-800 text-zinc-100 h-36 resize-none ${errors.content ? "border-red-500" : ""}`}
            />
            {errors.content && (
              <p className="text-red-400 text-xs font-medium mt-1">
                {errors.content.message}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-3 bg-zinc-900/50 p-4 rounded-lg border border-zinc-800/60">
            <Label
              htmlFor="image"
              className="text-sm font-semibold text-zinc-300 cursor-pointer"
            >
              {isEditMode ? "Replace Featured Image" : "Upload Featured Image"}
            </Label>

            <div className="flex items-center gap-4 my-1">
              {previewUrl ? (
                <div className="relative w-20 h-20 rounded border border-blue-500/50 overflow-hidden bg-zinc-950 flex-shrink-0">
                  <img
                    src={previewUrl}
                    alt="New Preview"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute bottom-0 inset-x-0 bg-blue-600 text-[9px] text-center text-white font-bold py-0.5">
                    New
                  </span>
                </div>
              ) : isEditMode && initialData?.image_url ? (
                <div className="relative w-20 h-20 rounded border border-zinc-800 overflow-hidden bg-zinc-950 flex-shrink-0">
                  <img
                    src={initialData.image_url}
                    alt="Current Post"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute bottom-0 inset-x-0 bg-zinc-800 text-[9px] text-center text-zinc-400 font-bold py-0.5">
                    Current
                  </span>
                </div>
              ) : null}

              <div className="flex-1">
                <p className="text-xs text-zinc-400 mb-1">
                  {previewUrl
                    ? "New image selected successfully."
                    : isEditMode && initialData?.image_url
                      ? "Showing the current active image."
                      : "No image uploaded yet."}
                </p>
                <Input
                  id="image"
                  type="file"
                  accept="image/*"
                  {...register("image")}
                  className="bg-transparent border-0 file:mr-3 file:py-1 file:px-2.5 file:rounded file:border-0 file:text-[11px] file:font-semibold file:bg-zinc-800 file:text-zinc-200 hover:file:bg-zinc-700 cursor-pointer text-zinc-500 h-auto p-0 text-xs"
                />
              </div>
            </div>
          </div>

          <Button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white font-semibold hover:bg-blue-700 mt-2"
          >
            {loading
              ? "Processing..."
              : isEditMode
                ? "Save Changes"
                : "Publish Post"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

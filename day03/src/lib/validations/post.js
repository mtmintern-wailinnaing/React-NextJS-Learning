import { z } from "zod";
export const PostSchema = z.object({
  title: z.string().min(5, "Please Enter atleast 5 characters..."),
  content: z.string().min(10, "Please Enter atleast 10 characters...."),
  image: z.any().optional(),
});

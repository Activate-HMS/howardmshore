import type { Metadata } from "next";
import { PostEditor } from "@/components/admin/post-editor";
import { requireUser } from "@/lib/admin/auth";
import { CATEGORIES } from "@/lib/blog/categories";

export const metadata: Metadata = { title: "New post" };

export default async function NewPostPage() {
  await requireUser();
  return <PostEditor categories={Object.values(CATEGORIES)} />;
}

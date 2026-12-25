import { uploadImage } from "@/app/admin/actions";

const MAX_SIDE = 2000;

/** Phone photos are often over 5 MB; shrink them in the browser before sending. */
async function shrink(file: File): Promise<File> {
  if (file.type === "image/gif") return file;
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  if (scale === 1 && file.size < 1_000_000) return file;
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, "image/webp", 0.85));
  return blob ? new File([blob], file.name, { type: blob.type }) : file;
}

export async function sendImage(file: File): Promise<{ url: string } | { error: string }> {
  let ready: File;
  try {
    ready = await shrink(file);
  } catch {
    return { error: "This file can't be opened as an image. Use a JPG, PNG, WebP or GIF." };
  }
  const form = new FormData();
  form.set("file", ready);
  try {
    return await uploadImage(form);
  } catch {
    return { error: "The upload didn't go through. Please try again." };
  }
}

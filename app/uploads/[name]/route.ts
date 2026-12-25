import { readImage } from "@/lib/admin/store";

/** Serves images uploaded in the admin area. */
export async function GET(_: Request, { params }: { params: Promise<{ name: string }> }) {
  const image = await readImage((await params).name);
  if (!image) return new Response("Not found", { status: 404 });
  return new Response(new Uint8Array(image.bytes), {
    headers: {
      "Content-Type": image.type,
      // Names are unique per upload, so browsers and the host's CDN can keep them.
      "Cache-Control": "public, max-age=31536000, s-maxage=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

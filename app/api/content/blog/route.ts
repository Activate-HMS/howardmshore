import { NextResponse } from "next/server";

/**
 * Future admin API for blog CRUD.
 * Contract: see content/blog/schema.ts
 */
export async function GET() {
  return NextResponse.json(
  {
      error: "Not implemented",
      message: "Blog admin API will be added later. Posts live in content/blog/<slug>/",
      schema: "content/blog/schema.ts",
    },
    { status: 501 },
  );
}
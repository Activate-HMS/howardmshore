import "server-only";
import http from "http";
import https from "https";
import { cache } from "react";
import type { BookingInput } from "@/lib/booking";
import type { BlogPostMeta } from "@/lib/content/types";

/**
 * Where the admin area keeps accounts, posts, images and booking requests: Supabase (tables in supabase/migrations).
 * Nothing else in the project talks to it. Without the two settings below the admin area is off
 * and the site shows only the articles in content/blog.
 */

export type AdminUser = {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  createdAt: string;
  lastLoginAt?: string;
};
export type StoredPost = { meta: BlogPostMeta; body: string };

/** A problem the admin can act on; its message is shown to them. */
export class StoreError extends Error {}

const URL_BASE = process.env.SUPABASE_URL?.replace(/\/+$/, "");
const KEY = process.env.SUPABASE_SECRET_KEY;
const enabled = Boolean(URL_BASE && KEY);

export const storeEnabled = () => enabled;

type Reply = { status: number; body: Buffer };

/**
 * Uses Node's own client because Next either caches fetch() (stale posts) or makes the page
 * using it dynamic. This way pages stay static and read fresh data each time they are rebuilt.
 */
function send(method: string, path: string, body?: string | Uint8Array, headers: Record<string, string> = {}) {
  if (!URL_BASE || !KEY) throw new StoreError("The database is not connected yet.");
  const url = new URL(URL_BASE + path);
  return new Promise<Reply>((resolve, reject) => {
    const req = (url.protocol === "http:" ? http : https).request(
      url,
      {
        method,
        timeout: 15_000,
        headers: {
          apikey: KEY,
          Authorization: `Bearer ${KEY}`,
          ...(body === undefined ? {} : { "Content-Length": Buffer.byteLength(body) }),
          ...headers,
        },
      },
      (res) => {
        const chunks: Buffer[] = [];
        res.on("data", (c: Buffer) => chunks.push(c));
        res.on("end", () => resolve({ status: res.statusCode ?? 0, body: Buffer.concat(chunks) }));
        res.on("error", reject);
      },
    );
    req.on("timeout", () => req.destroy(new Error("Supabase did not answer in time")));
    req.on("error", reject);
    req.end(body);
  });
}

async function rest<T>(method: string, path: string, body?: unknown): Promise<T> {
  const res = await send(method, `/rest/v1/${path}`, body === undefined ? undefined : JSON.stringify(body), {
    "Content-Type": "application/json",
    Prefer: "return=representation",
  });
  const text = res.body.toString("utf8");
  if (res.status >= 200 && res.status < 300) return (text ? JSON.parse(text) : null) as T;
  let error: { code?: string; message?: string } = {};
  try {
    error = JSON.parse(text);
  } catch {}
  // P0001: raised on purpose by our own database functions, worded for the admin.
  if (error.code === "P0001" && error.message) throw new StoreError(error.message);
  throw new Error(`Supabase ${method} ${path.split("?")[0]} failed (${res.status}): ${error.message ?? "no details"}`);
}

const call = <T>(name: string, args: object) => rest<T>("POST", `rpc/${name}`, args);

// Accounts

type UserRow = {
  id: string;
  name: string;
  email: string;
  password_hash: string;
  created_at: string;
  last_login_at: string | null;
};
const toUser = (r: UserRow): AdminUser => ({
  id: r.id,
  name: r.name,
  email: r.email,
  passwordHash: r.password_hash,
  createdAt: r.created_at,
  lastLoginAt: r.last_login_at ?? undefined,
});

// Ids arrive from cookies and forms; anything else would be a database error.
const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;

const findUser = async (filter: string) => {
  const [row] = await rest<UserRow[]>("GET", `admin_users?${filter}`);
  return row ? toUser(row) : null;
};

export async function getSessionSecret(): Promise<string> {
  const [row] = await rest<{ session_secret: string }[]>("GET", "admin_settings?select=session_secret");
  return row?.session_secret ?? "";
}
export const listUsers = async () => (await rest<UserRow[]>("GET", "admin_users?order=created_at")).map(toUser);
export const getUser = async (id: string) => (enabled && UUID.test(id) ? findUser(`id=eq.${id}`) : null);
export const findUserByEmail = (email: string) => findUser(`email=eq.${encodeURIComponent(email.toLowerCase())}`);

export async function createUser(
  input: Pick<AdminUser, "name" | "email" | "passwordHash">,
  { firstOnly = false } = {},
): Promise<AdminUser> {
  const [row] = await call<UserRow[]>("admin_create_user", {
    p_name: input.name,
    p_email: input.email,
    p_password_hash: input.passwordHash,
    p_first_only: firstOnly,
  });
  return toUser(row);
}

export async function updateUser(id: string, change: Partial<Pick<AdminUser, "passwordHash" | "lastLoginAt">>) {
  const [row] = UUID.test(id)
    ? await rest<UserRow[]>("PATCH", `admin_users?id=eq.${id}`, {
        password_hash: change.passwordHash,
        last_login_at: change.lastLoginAt,
      })
    : [];
  if (!row) throw new StoreError("This account no longer exists.");
  return toUser(row);
}

export async function deleteUser(id: string) {
  if (UUID.test(id)) await call("admin_delete_user", { p_id: id });
}

/** Counts a try under `key` (sign-ins, booking form); false after 5 within 15 minutes. */
export const allowAttempt = (key: string) => call<boolean>("admin_login_attempt", { p_key: key });
export const clearAttempts = (key: string) =>
  rest("DELETE", `admin_login_attempts?key=eq.${encodeURIComponent(key)}`);

// Posts

/** Asked for several times per page, so remembered while that page is being built. */
export const listStoredPosts = cache(async () =>
  enabled ? rest<StoredPost[]>("GET", "blog_posts?select=meta,body") : [],
);
export const getStoredPost = cache(async (slug: string): Promise<StoredPost | null> => {
  if (!enabled) return null;
  return (await rest<StoredPost[]>("GET", `blog_posts?select=meta,body&slug=eq.${encodeURIComponent(slug)}`))[0] ?? null;
});

/** Saves a post. `previousSlug` is its address before this save, or null for a new post. */
export const savePost = (post: StoredPost, previousSlug: string | null) =>
  call("admin_save_post", { p_meta: post.meta, p_body: post.body, p_previous_slug: previousSlug });

export const deleteStoredPost = (slug: string) =>
  rest("DELETE", `blog_posts?slug=eq.${encodeURIComponent(slug)}`);

// Booking requests

export type BookingRequest = BookingInput & { id: string; createdAt: string; handledAt: string | null };

const BOOKING_COLUMNS =
  "id,email,phone,organization,timeframe,message,firstName:first_name,lastName:last_name," +
  "inquiryType:inquiry_type,createdAt:created_at,handledAt:handled_at";

export const saveBookingRequest = (b: BookingInput) =>
  rest("POST", "booking_requests", {
    first_name: b.firstName,
    last_name: b.lastName,
    email: b.email,
    phone: b.phone,
    organization: b.organization,
    inquiry_type: b.inquiryType,
    timeframe: b.timeframe,
    message: b.message,
  });

/** Newest first. Remembered per page view: the header and the page both ask. */
export const listBookingRequests = cache(() =>
  rest<BookingRequest[]>("GET", `booking_requests?select=${BOOKING_COLUMNS}&order=created_at.desc`),
);

export async function updateBookingRequest(id: string, handled: boolean) {
  if (UUID.test(id)) {
    await rest("PATCH", `booking_requests?id=eq.${id}`, { handled_at: handled ? new Date().toISOString() : null });
  }
}

export async function deleteBookingRequest(id: string) {
  if (UUID.test(id)) await rest("DELETE", `booking_requests?id=eq.${id}`);
}

// Images

const BUCKET = "/storage/v1/object";
const IMAGE_NAME = /^[a-z0-9-]+\.(jpg|png|webp|gif)$/;
const imageType = (name: string) => `image/${name.split(".").pop()!.replace("jpg", "jpeg")}`;

/** Stores an image and returns the address to use in pages. */
export async function saveImage(name: string, bytes: Uint8Array): Promise<string> {
  if (!IMAGE_NAME.test(name)) throw new StoreError("Unsupported image name.");
  const res = await send("POST", `${BUCKET}/blog-images/${name}`, bytes, { "Content-Type": imageType(name) });
  if (res.status !== 200) throw new Error(`Saving an image failed (${res.status}): ${res.body.toString("utf8").slice(0, 300)}`);
  return `/uploads/${name}`;
}

export async function readImage(name: string): Promise<{ bytes: Buffer; type: string } | null> {
  if (!enabled || !IMAGE_NAME.test(name)) return null;
  const res = await send("GET", `${BUCKET}/authenticated/blog-images/${name}`);
  if (res.status === 200) return { bytes: res.body, type: imageType(name) };
  // Supabase answers 400 for a missing file.
  if (res.status === 400 || res.status === 404) return null;
  throw new Error(`Reading an image failed (${res.status})`);
}

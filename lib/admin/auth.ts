import "server-only";
import crypto from "crypto";
import { promisify } from "util";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getSessionSecret, getUser, type AdminUser } from "@/lib/admin/store";

const scrypt = promisify(crypto.scrypt) as (password: string, salt: string, length: number) => Promise<Buffer>;

export const MIN_PASSWORD = 10;
/** The first account can only be made with `npm run dev`. */
export const SETUP_ALLOWED = process.env.NODE_ENV !== "production";
const COOKIE = "hms_admin";
const SESSION_DAYS = 7;

export async function hashPassword(password: string): Promise<string> {
  const salt = crypto.randomBytes(16).toString("hex");
  return `${salt}:${(await scrypt(password, salt, 64)).toString("hex")}`;
}

/** Takes the same time whether or not the account exists, so emails can't be guessed. */
export async function verifyPassword(password: string, stored: string | undefined): Promise<boolean> {
  const [salt, hash] = (stored ?? `none:${"0".repeat(128)}`).split(":");
  const actual = await scrypt(password, salt, 64);
  return crypto.timingSafeEqual(actual, Buffer.from(hash, "hex")) && Boolean(stored);
}

/** The password hash is part of the signature, so changing a password signs that person out everywhere. */
async function sign(user: AdminUser, expires: string): Promise<Buffer> {
  const secret = await getSessionSecret();
  if (!secret) throw new Error("Missing session secret");
  return crypto.createHmac("sha256", secret).update(`${user.id}.${expires}.${user.passwordHash}`).digest();
}

export async function startSession(user: AdminUser) {
  const maxAge = SESSION_DAYS * 24 * 60 * 60;
  const expires = String(Date.now() + maxAge * 1000);
  const signature = (await sign(user, expires)).toString("hex");
  (await cookies()).set(COOKIE, `${user.id}.${expires}.${signature}`, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/admin",
    maxAge,
  });
}

export async function endSession() {
  (await cookies()).delete({ name: COOKIE, path: "/admin" });
}

export const getCurrentUser = cache(async (): Promise<AdminUser | null> => {
  const [id, expires, signature] = ((await cookies()).get(COOKIE)?.value ?? "").split(".");
  if (!id || !/^[0-9a-f]{64}$/.test(signature ?? "") || !(Number(expires) > Date.now())) return null;
  const user = await getUser(id);
  if (!user) return null;
  return crypto.timingSafeEqual(await sign(user, expires), Buffer.from(signature, "hex")) ? user : null;
});

/** Call first in every admin page and action. */
export async function requireUser(): Promise<AdminUser> {
  return (await getCurrentUser()) ?? redirect("/admin/login/");
}

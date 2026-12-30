"use server";

import { createHash, randomUUID } from "crypto";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { endSession, hashPassword, MIN_PASSWORD, requireUser, SETUP_ALLOWED, startSession, verifyPassword } from "@/lib/admin/auth";
import { isReservedSlug } from "@/lib/admin/slug";
import {
  allowAttempt,
  clearAttempts,
  createUser,
  deleteBookingRequest,
  deleteStoredPost,
  deleteUser,
  findUserByEmail,
  savePost,
  saveImage,
  StoreError,
  updateBookingRequest,
  updateUser,
} from "@/lib/admin/store";
import { POST_CATEGORIES } from "@/lib/blog/categories";
import { getImportedPost, getPostForAdmin, SLUG_RE } from "@/lib/blog/get-posts";
import { markdownToText } from "@/lib/blog/markdown";

export type FormState = { error?: string; ok?: string };

/** Turns problems the admin can fix into messages; anything else is a real fault and is re-thrown. */
async function attempt<T extends object>(work: () => Promise<T>): Promise<T | { error: string }> {
  try {
    return await work();
  } catch (e) {
    if (e instanceof StoreError) return { error: e.message };
    throw e;
  }
}

const field = (form: FormData, name: string) => String(form.get(name) ?? "").trim();
const secret = (form: FormData, name: string) => String(form.get(name) ?? "");

// Sign-in

export async function login(_: FormState, form: FormData): Promise<FormState> {
  const email = field(form, "email").toLowerCase();
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0] ?? "";
  const key = createHash("sha256").update(`${ip}|${email}`).digest("hex");
  // Counted before the slow password check, so parallel guesses can't slip past the limit.
  if (!(await allowAttempt(key))) {
    return { error: "Too many attempts. Please wait 15 minutes and try again." };
  }

  const user = await findUserByEmail(email);
  if (!(await verifyPassword(secret(form, "password"), user?.passwordHash)) || !user) {
    return { error: "Wrong email or password." };
  }
  await clearAttempts(key);
  await startSession(await updateUser(user.id, { lastLoginAt: new Date().toISOString() }));
  redirect("/admin/");
}

export async function logout() {
  await endSession();
  redirect("/admin/login/");
}

// Accounts

async function readAccount(form: FormData) {
  const name = field(form, "name").slice(0, 100);
  const email = field(form, "email");
  if (!name) throw new StoreError("Enter a name.");
  if (email.length > 200 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new StoreError("Enter a valid email address.");
  return { name, email, passwordHash: await readPassword(form) };
}

async function readPassword(form: FormData) {
  const password = secret(form, "password");
  if (password.length < MIN_PASSWORD) throw new StoreError(`Use at least ${MIN_PASSWORD} characters for the password.`);
  if (password.length > 200) throw new StoreError("That password is too long.");
  return hashPassword(password);
}

/** Only works while no account exists, and never on the public site, where a stranger could get there first. */
export async function createFirstUser(_: FormState, form: FormData): Promise<FormState> {
  if (!SETUP_ALLOWED) return { error: "Create the first account from the project on your computer." };
  const result = await attempt(async () => {
    const user = await createUser(await readAccount(form), { firstOnly: true });
    await startSession(user);
    return {};
  });
  if ("error" in result) return result;
  redirect("/admin/");
}

export async function addUser(_: FormState, form: FormData): Promise<FormState> {
  await requireUser();
  return attempt(async () => {
    const user = await createUser(await readAccount(form));
    revalidatePath("/admin/users");
    return { ok: `${user.name} can now sign in.` };
  });
}

export async function changePassword(_: FormState, form: FormData): Promise<FormState> {
  const me = await requireUser();
  const id = field(form, "id");
  return attempt(async () => {
    const user = await updateUser(id, { passwordHash: await readPassword(form) });
    // Changing a password ends that person's sessions; keep the current one if it is your own.
    if (id === me.id) await startSession(user);
    return { ok: "Password changed." };
  });
}

export async function removeUser(id: string): Promise<FormState> {
  const me = await requireUser();
  if (id === me.id) return { error: "You can't remove your own account." };
  return attempt(async () => {
    await deleteUser(id);
    revalidatePath("/admin/users");
    return {};
  });
}

// Booking requests

export async function setBookingHandled(id: string, handled: boolean): Promise<FormState> {
  await requireUser();
  return attempt(async () => {
    await updateBookingRequest(id, handled);
    revalidatePath("/admin", "layout"); // the header shows the count
    return {};
  });
}

export async function removeBookingRequest(id: string): Promise<FormState> {
  await requireUser();
  return attempt(async () => {
    await deleteBookingRequest(id);
    revalidatePath("/admin", "layout"); // the header shows the count
    return {};
  });
}

// Posts

export type PostInput = {
  title: string;
  slug: string;
  body: string;
  excerpt: string;
  categories: string[];
  image: string;
  imageAlt: string;
  seoTitle: string;
  seoDescription: string;
};

/** Articles appear on the homepage, blog, categories, sitemap and feed, so all pages are refreshed. */
function refreshSite() {
  revalidatePath("/", "layout");
}

const text = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "");

export async function savePostAction(
  input: PostInput,
  status: "draft" | "published",
  previousSlug: string | null,
): Promise<{ slug: string } | { error: string }> {
  await requireUser();
  return attempt(async () => {
    const title = text(input.title, 200);
    const slug = text(input.slug, 100);
    const body = text(input.body, 200_000).replace(/\r\n/g, "\n");
    if (!title) throw new StoreError("Add a title.");
    if (!SLUG_RE.test(slug)) throw new StoreError("The web address can only use lowercase letters, numbers and dashes.");
    if (status !== "draft" && status !== "published") throw new StoreError("Unknown status.");
    if (status === "published" && !body) throw new StoreError("Write the article before publishing it.");

    const before = previousSlug ? await getPostForAdmin(previousSlug) : null;
    if (previousSlug && !before) throw new StoreError("This post was deleted by someone else.");
    if (slug !== previousSlug) {
      if (before && (before.meta.status === "published" || getImportedPost(before.meta.slug))) {
        throw new StoreError("The web address of a published post can't change, because existing links would break.");
      }
      if (isReservedSlug(slug)) throw new StoreError("The site already uses this web address. Choose another.");
      if (getImportedPost(slug)) throw new StoreError("Another post already uses this web address.");
    }

    const image = text(input.image, 500);
    if (image && !/^(\/(?!\/)|https:\/\/)/.test(image)) throw new StoreError("The cover image address is not valid.");
    // Howard's time zone, so an evening post isn't dated tomorrow.
    const today = new Date().toLocaleDateString("en-CA", { timeZone: "America/New_York" });
    const firstPublish = status === "published" && !before?.meta.everPublished && !getImportedPost(slug);
    const plain = markdownToText(body).replace(/\s+/g, " ");
    const allowed = POST_CATEGORIES;

    await savePost(
      {
        body,
        meta: {
          slug,
          title,
          excerpt: text(input.excerpt, 400) || plain.slice(0, 200),
          status,
          publishedAt: firstPublish ? today : (before?.meta.publishedAt ?? today),
          updatedAt: today,
          categories: Array.isArray(input.categories) ? allowed.filter((c) => input.categories.includes(c)) : [],
          tags: before?.meta.tags ?? [],
          featuredImage: image ? { src: image, alt: text(input.imageAlt, 300) || title } : undefined,
          author: before?.meta.author ?? { name: "Howard M. Shore", title: "Founder, CEO & President" },
          seo: { title: text(input.seoTitle, 200) || undefined, description: text(input.seoDescription, 400) || undefined },
          managed: true,
          everPublished: status === "published" || before?.meta.everPublished,
        },
      },
      previousSlug,
    );
    refreshSite();
    return { slug };
  });
}

/** Deletes a post, or puts an edited WordPress article back to its original version. */
export async function deletePost(slug: string): Promise<FormState> {
  await requireUser();
  return attempt(async () => {
    await deleteStoredPost(slug);
    refreshSite();
    return {};
  });
}

const MAX_IMAGE = 4 * 1024 * 1024;

/** Goes by the file's contents, not its name, so nothing but a real image is ever served. */
function imageType(b: Uint8Array): string | null {
  const ascii = (from: number, to: number) => String.fromCharCode(...b.slice(from, to));
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "jpg";
  if (b[0] === 0x89 && ascii(1, 4) === "PNG") return "png";
  if (ascii(0, 4) === "RIFF" && ascii(8, 12) === "WEBP") return "webp";
  if (ascii(0, 4) === "GIF8") return "gif";
  return null;
}

export async function uploadImage(form: FormData): Promise<{ url: string } | { error: string }> {
  await requireUser();
  return attempt(async () => {
    const file = form.get("file");
    if (!(file instanceof File) || !file.size) throw new StoreError("Choose an image.");
    if (file.size > MAX_IMAGE) throw new StoreError("That image is over 4 MB. Please use a smaller one.");
    const bytes = new Uint8Array(await file.arrayBuffer());
    const type = imageType(bytes);
    if (!type) throw new StoreError("Use a JPG, PNG, WebP or GIF image.");
    const base = file.name.replace(/\.[^.]*$/, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
    return { url: await saveImage(`${base.slice(0, 60) || "image"}-${randomUUID().slice(0, 8)}.${type}`, bytes) };
  });
}

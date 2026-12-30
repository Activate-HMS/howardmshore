import type { Metadata } from "next";
import Image from "next/image";
import { redirect } from "next/navigation";
import { createFirstUser, login } from "@/app/admin/actions";
import { AccountForm } from "@/components/admin/account-form";
import { getCurrentUser, SETUP_ALLOWED } from "@/lib/admin/auth";
import { listUsers, storeEnabled } from "@/lib/admin/store";

export const metadata: Metadata = { title: "Sign in" };
export const dynamic = "force-dynamic";

export default async function LoginPage() {
  if (await getCurrentUser()) redirect("/admin/");
  const enabled = storeEnabled();
  const first = enabled && SETUP_ALLOWED && (await listUsers()).length === 0;

  return (
    <main className="grid min-h-screen grid-rows-[auto_1fr] bg-white lg:grid-cols-[minmax(460px,2fr)_3fr] lg:grid-rows-1">
      <div className="relative h-56 bg-[#1d2125] sm:h-72 lg:order-last lg:h-auto">
        <Image
          src="/assets/photos/howard-m-shore-microphone.jpg"
          alt=""
          fill
          priority
          className="object-cover object-[92%_10%]"
          sizes="(max-width: 1024px) 100vw, 60vw"
        />
      </div>
      <div className="flex flex-col px-6 py-10 sm:px-12 lg:py-12 xl:px-20">
        <Image
          src="/assets/shared/e98dd92d-howard-logo.svg"
          alt="Howard M. Shore"
          width={288}
          height={36}
          className="h-9 w-auto self-start"
        />
        <div className="mt-10 w-full max-w-sm lg:my-auto">
          <h1 className="text-4xl font-semibold">{first ? "Create the first account" : "Admin sign in"}</h1>
          {!enabled ? (
            <p className="mt-4 text-[15px] leading-7 text-muted-foreground">
              The admin area is off on this copy of the site until its database is connected.
            </p>
          ) : (
            <div className="mt-8">
              {first ? (
                <>
                  <p className="mb-6 text-[15px] text-muted-foreground">This person can add the other admins.</p>
                  <AccountForm key="first" action={createFirstUser} submit="Create account" mode="create" />
                </>
              ) : (
                <AccountForm key="login" action={login} submit="Sign in" mode="login" />
              )}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

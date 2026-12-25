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
    <main className="grid min-h-screen place-items-center px-4 py-12">
      <div className="w-full max-w-sm">
        <Image
          src="/assets/shared/e98dd92d-howard-logo.svg"
          alt="Howard M. Shore"
          width={288}
          height={36}
          className="mx-auto mb-8 h-9 w-auto"
        />
        <div className="rounded-lg border border-border bg-white p-6 shadow-sm">
          <h1 className="mb-1 text-2xl">{first ? "Create the first account" : "Admin sign in"}</h1>
          {!enabled ? (
            <p className="mt-3 text-sm text-muted-foreground">
              The admin area is off on this copy of the site until its database is connected.
            </p>
          ) : (
            <>
              <p className="mb-5 text-sm text-muted-foreground">
                {first ? "This person can add the other admins." : "Manage the blog and its users."}
              </p>
              {first ? (
                <AccountForm key="first" action={createFirstUser} submit="Create account" mode="create" />
              ) : (
                <AccountForm key="login" action={login} submit="Sign in" mode="login" />
              )}
            </>
          )}
        </div>
      </div>
    </main>
  );
}

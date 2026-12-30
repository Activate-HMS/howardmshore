import type { Metadata } from "next";
import { addUser } from "@/app/admin/actions";
import { AccountForm } from "@/components/admin/account-form";
import { PageHeading } from "@/components/admin/ui";
import { UserRow } from "@/components/admin/user-row";
import { requireUser } from "@/lib/admin/auth";
import { listUsers } from "@/lib/admin/store";

export const metadata: Metadata = { title: "Users" };

const when = (iso?: string) =>
  iso ? new Date(iso).toLocaleDateString("en-US", { dateStyle: "medium", timeZone: "America/New_York" }) : "never";

export default async function UsersPage() {
  const me = await requireUser();
  const users = await listUsers();
  return (
    <>
      <PageHeading title="Users" />
      <div className="grid gap-x-16 gap-y-12 xl:grid-cols-[minmax(0,1fr)_340px]">
        <ul className="border-t-2 border-primary">
          {users.map((u) => (
            <UserRow
              key={u.id}
              // Only these fields reach the browser; the password hash never does.
              user={{ id: u.id, name: u.name, email: u.email, lastLogin: when(u.lastLoginAt), added: when(u.createdAt) }}
              isMe={u.id === me.id}
            />
          ))}
        </ul>
        <section aria-labelledby="add-user" className="border-t-2 border-primary pt-5">
          <h2 id="add-user" className="text-xl font-semibold">
            Add a user
          </h2>
          <p className="mt-1.5 mb-6 text-[15px] leading-6 text-muted-foreground">
            They can edit every post, request and account. Send them the password privately.
          </p>
          <AccountForm action={addUser} submit="Add user" mode="create" />
        </section>
      </div>
    </>
  );
}

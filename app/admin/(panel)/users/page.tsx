import type { Metadata } from "next";
import { addUser } from "@/app/admin/actions";
import { AccountForm } from "@/components/admin/account-form";
import { PageHeading, Panel } from "@/components/admin/ui";
import { UserRow } from "@/components/admin/user-row";
import { requireUser } from "@/lib/admin/auth";
import { listUsers } from "@/lib/admin/store";

export const metadata: Metadata = { title: "Users" };

const when = (iso?: string) =>
  iso ? new Date(iso).toLocaleDateString("en-US", { dateStyle: "medium", timeZone: "America/New_York" }) : "Never";

export default async function UsersPage() {
  const me = await requireUser();
  const users = await listUsers();
  return (
    <>
      <PageHeading title="Users" />
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <ul className="divide-y divide-border rounded-lg border border-border bg-white">
          {users.map((u) => (
            <UserRow
              key={u.id}
              // Only these fields reach the browser; the password hash never does.
              user={{ id: u.id, name: u.name, email: u.email, lastLogin: when(u.lastLoginAt), added: when(u.createdAt) }}
              isMe={u.id === me.id}
            />
          ))}
        </ul>
        <Panel>
          <h2 className="text-xl">Add a user</h2>
          <p className="mt-1 mb-4 text-sm text-muted-foreground">
            Users can manage every post and account. Send them the password privately.
          </p>
          <AccountForm action={addUser} submit="Add user" mode="create" />
        </Panel>
      </div>
    </>
  );
}

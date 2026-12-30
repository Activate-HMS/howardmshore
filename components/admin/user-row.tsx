"use client";

import { useActionState, useState, useTransition } from "react";
import { changePassword, removeUser } from "@/app/admin/actions";
import { buttonClass, ConfirmButton, Field, inputClass, Notice } from "@/components/admin/ui";

type Props = { user: { id: string; name: string; email: string; lastLogin: string; added: string }; isMe: boolean };

export function UserRow({ user, isMe }: Props) {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<string>();
  const [removing, startRemoving] = useTransition();
  const [state, action, saving] = useActionState(changePassword, {});

  return (
    <li className="border-b border-border py-6">
      <div className="flex flex-wrap items-start justify-between gap-x-8 gap-y-3">
        <div className="min-w-0">
          <h2 className="text-xl font-semibold">
            {user.name}
            {isMe && <span className="ml-2 font-sans text-sm font-normal tracking-normal text-muted-foreground">You</span>}
          </h2>
          <p className="mt-0.5 text-[15px] break-all">{user.email}</p>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Last sign-in {user.lastLogin}. Added {user.added}.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1">
          <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className={buttonClass("quiet")}>
            Change password
          </button>
          {!isMe && (
            <ConfirmButton
              label="Remove"
              question={`Remove ${user.name}?`}
              confirmLabel="Yes, remove"
              disabled={removing}
              onConfirm={() => startRemoving(async () => setError((await removeUser(user.id)).error))}
            />
          )}
        </div>
      </div>
      {error && (
        <div className="mt-3">
          <Notice error={error} />
        </div>
      )}
      {open && (
        <form action={action} className="admin-drop mt-5 max-w-sm space-y-4 border-l-4 border-accent pl-5">
          <input type="hidden" name="id" value={user.id} />
          <Field label="New password" hint="At least 10 characters. Other devices will be signed out.">
            <input name="password" type="password" required minLength={10} autoComplete="new-password" className={inputClass} />
          </Field>
          <Notice {...state} />
          <button type="submit" disabled={saving} className={buttonClass("primary")}>
            {saving ? "Saving…" : "Save password"}
          </button>
        </form>
      )}
    </li>
  );
}

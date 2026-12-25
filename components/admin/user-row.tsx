"use client";

import { useActionState, useState, useTransition } from "react";
import { changePassword, removeUser } from "@/app/admin/actions";
import { Field, inputClass, Notice } from "@/components/admin/ui";
import { Button } from "@/components/ui/button";

type Props = { user: { id: string; name: string; email: string; lastLogin: string; added: string }; isMe: boolean };

export function UserRow({ user, isMe }: Props) {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<string>();
  const [removing, startRemoving] = useTransition();
  const [state, action, saving] = useActionState(changePassword, {});

  return (
    <li className="p-4">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold">
            {user.name} {isMe && <span className="font-normal text-muted-foreground">(you)</span>}
          </p>
          <p className="text-sm break-all text-muted-foreground">{user.email}</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Added {user.added} · Last sign-in: {user.lastLogin}
          </p>
        </div>
        <div className="flex gap-4 text-sm">
          <button
            type="button"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="cursor-pointer font-medium text-primary hover:underline"
          >
            Change password
          </button>
          {!isMe && (
            <button
              type="button"
              disabled={removing}
              onClick={() => {
                if (!confirm(`Remove ${user.name}? They will be signed out right away.`)) return;
                startRemoving(async () => setError((await removeUser(user.id)).error));
              }}
              className="cursor-pointer text-red-700 hover:underline disabled:opacity-50"
            >
              Remove
            </button>
          )}
        </div>
      </div>
      {error && (
        <div className="mt-3">
          <Notice error={error} />
        </div>
      )}
      {open && (
        <form action={action} className="mt-4 max-w-sm space-y-3">
          <input type="hidden" name="id" value={user.id} />
          <Field label="New password" hint="At least 10 characters. Other devices will be signed out.">
            <input
              name="password"
              type="password"
              required
              minLength={10}
              autoComplete="new-password"
              className={inputClass}
            />
          </Field>
          <Notice {...state} />
          <Button type="submit" size="sm" disabled={saving}>
            {saving ? "Saving…" : "Save password"}
          </Button>
        </form>
      )}
    </li>
  );
}

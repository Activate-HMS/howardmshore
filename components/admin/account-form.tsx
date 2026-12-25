"use client";

import { useActionState } from "react";
import type { FormState } from "@/app/admin/actions";
import { Button } from "@/components/ui/button";
import { Field, inputClass, Notice } from "@/components/admin/ui";

type Action = (state: FormState, form: FormData) => Promise<FormState>;

/** Sign-in, first account, and "add a user" share these fields. */
export function AccountForm({ action, submit, mode }: { action: Action; submit: string; mode: "login" | "create" }) {
  const [state, formAction, pending] = useActionState(action, {});
  const creating = mode === "create";
  return (
    <form action={formAction} className="space-y-4">
      {creating && (
        <Field label="Name">
          <input name="name" required maxLength={100} autoComplete="off" className={inputClass} />
        </Field>
      )}
      <Field label="Email">
        <input name="email" type="email" required autoComplete={creating ? "off" : "username"} className={inputClass} />
      </Field>
      <Field label="Password" hint={creating ? "At least 10 characters." : undefined}>
        <input
          name="password"
          type="password"
          required
          minLength={creating ? 10 : undefined}
          autoComplete={creating ? "new-password" : "current-password"}
          className={inputClass}
        />
      </Field>
      <Notice {...state} />
      <Button type="submit" disabled={pending} className="w-full">
        {pending ? "Please wait…" : submit}
      </Button>
    </form>
  );
}

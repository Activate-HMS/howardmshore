"use client";

import { FormEvent } from "react";

export function NewsletterForm() {
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const subject = encodeURIComponent("Newsletter signup");
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}`);
    window.location.href = `mailto:info@howardmshore.com?subject=${subject}&body=${body}`;
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <label className="block">
        <span className="sr-only">Name</span>
        <input
          name="name"
          required
          placeholder="Name"
          className="w-full rounded-full border border-[#c4a35a] bg-white px-5 py-2.5 text-sm outline-none focus:border-accent"
        />
      </label>
      <label className="block">
        <span className="sr-only">Email</span>
        <input
          name="email"
          type="email"
          required
          placeholder="Enter Email"
          className="w-full rounded-full border border-[#c4a35a] bg-white px-5 py-2.5 text-sm outline-none focus:border-accent"
        />
      </label>
      <button
        type="submit"
        className="mt-1 inline-flex h-11 min-w-40 items-center justify-center rounded-full bg-accent px-8 text-sm font-bold tracking-wide text-white uppercase hover:bg-accent/90"
      >
        Sign Up
      </button>
      <p className="pt-1 text-[11px] leading-4 text-[#8a8a8a]">
        © Howard M. Shore. All Rights Reserved. Unsubscribe at any time.
      </p>
    </form>
  );
}

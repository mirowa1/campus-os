"use client";

import { useState } from "react";

type Status = "idle" | "sending" | "sent" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(json.error || "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }
      form.reset();
      setStatus("sent");
    } catch {
      setError("Something went wrong. Please try again.");
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-elevated)] p-6">
        <p className="font-heading text-lg">Thanks, your message is in.</p>
        <p className="mt-2 text-sm text-[var(--muted)]">
          We&apos;ll reply by email soon.
        </p>
      </div>
    );
  }

  const field =
    "w-full rounded-xl border border-[var(--line)] bg-[var(--bg-elevated)] px-4 py-3 text-base text-[var(--ink)] outline-none focus:border-[var(--accent)]";

  return (
    <form onSubmit={onSubmit} className="grid gap-4" noValidate={false}>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm">
          <span className="text-[var(--muted)]">Name</span>
          <input name="name" required maxLength={120} className={field} autoComplete="name" />
        </label>
        <label className="grid gap-1.5 text-sm">
          <span className="text-[var(--muted)]">Email</span>
          <input name="email" type="email" required maxLength={200} className={field} autoComplete="email" />
        </label>
      </div>
      <label className="grid gap-1.5 text-sm">
        <span className="text-[var(--muted)]">Business (optional)</span>
        <input name="business" maxLength={160} className={field} autoComplete="organization" />
      </label>
      <label className="grid gap-1.5 text-sm">
        <span className="text-[var(--muted)]">What do you need?</span>
        <textarea name="message" required maxLength={4000} rows={5} className={field} />
      </label>
      {/* Honeypot field, hidden from people */}
      <input
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
      />
      {status === "error" && (
        <p className="text-sm text-red-400" role="alert">
          {error}
        </p>
      )}
      <div>
        <button
          type="submit"
          className="btn btn-primary px-6 py-3 text-base"
          disabled={status === "sending"}
        >
          {status === "sending" ? "Sending…" : "Send message"}
        </button>
      </div>
    </form>
  );
}

"use client";

import { useState, type FormEvent } from "react";
import { isValidEmail } from "@/lib/validate";

type Status = "idle" | "sending" | "success" | "invalid-email" | "error";

const messages: Record<Exclude<Status, "idle">, string> = {
  sending: "Sending your message…",
  success: "Thanks for reaching out. Your message has been sent.",
  "invalid-email": "Please enter a valid email address.",
  error: "Your message couldn’t be sent. Please try again or email me directly.",
};

const field =
  "mt-2 w-full rounded-lg border border-line bg-paper px-4 py-3 text-ink placeholder:text-muted/70 transition-colors focus:border-accent focus:outline-none";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    if (!isValidEmail(data.email ?? "")) {
      setStatus("invalid-email");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        form.reset();
        setStatus("success");
      } else {
        const body = await res.json().catch(() => ({}));
        setStatus(body.error === "invalid-email" ? "invalid-email" : "error");
      }
    } catch {
      setStatus("error");
    }
  }

  const tone =
    status === "success" ? "text-accent" : status === "error" || status === "invalid-email" ? "text-danger" : "text-muted";

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-2xl border border-line bg-surface p-6 sm:p-8" aria-label="Contact form">
      <div className="space-y-5">
        <label className="block text-sm font-medium">
          Your name
          <input name="name" required maxLength={100} autoComplete="name" className={field} />
        </label>
        <label className="block text-sm font-medium">
          Email address
          <input
            name="email"
            type="email"
            required
            maxLength={200}
            autoComplete="email"
            aria-invalid={status === "invalid-email"}
            aria-describedby="form-status"
            className={field}
          />
        </label>
        <label className="block text-sm font-medium">
          Message
          <textarea
            name="message"
            required
            rows={5}
            maxLength={5000}
            placeholder="What would you like to build together?"
            className={`${field} resize-y`}
          />
        </label>

        {/* Honeypot: hidden from people, bots tend to fill it in. */}
        <div aria-hidden className="absolute -left-[9999px]">
          <label>
            Leave this field empty
            <input name="company" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === "sending"}
          className="rounded-full bg-ink px-6 py-3 text-sm font-medium text-paper transition-colors hover:bg-accent disabled:cursor-wait disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : "Send message"}
        </button>
        <p id="form-status" role="status" aria-live="polite" className={`text-sm ${tone}`}>
          {status !== "idle" && status !== "sending" ? messages[status] : status === "sending" ? messages.sending : ""}
        </p>
      </div>
    </form>
  );
}

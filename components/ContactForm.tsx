"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

type FormText = {
  name: string;
  company: string;
  contact: string;
  message: string;
  submit: string;
  sending: string;
  done: string;
  error: string;
  disabled: string;
};

const field =
  "w-full rounded-xl border border-border-line bg-white px-4 py-3 text-sm outline-none transition focus:border-accent";

export default function ContactForm({ t }: { t: FormText }) {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">(
    "idle"
  );

  if (!supabase) {
    return (
      <p className="rounded-2xl border border-border-line bg-surface p-6 text-sm text-muted">
        {t.disabled}
      </p>
    );
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!supabase) return;
    const form = e.currentTarget;
    const fd = new FormData(form);
    setStatus("sending");
    const { error } = await supabase.from("inquiries").insert({
      name: String(fd.get("name") ?? "").trim(),
      company: String(fd.get("company") ?? "").trim() || null,
      contact: String(fd.get("contact") ?? "").trim(),
      message: String(fd.get("message") ?? "").trim(),
    });
    if (error) {
      setStatus("error");
      return;
    }
    form.reset();
    setStatus("done");
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <input name="name" required placeholder={t.name} maxLength={40} className={field} />
        <input name="company" placeholder={t.company} maxLength={80} className={field} />
      </div>
      <input name="contact" required placeholder={t.contact} maxLength={120} className={field} />
      <textarea
        name="message"
        required
        placeholder={t.message}
        maxLength={2000}
        rows={5}
        className={`${field} resize-none`}
      />
      <div className="flex items-center gap-4">
        <button
          type="submit"
          disabled={status === "sending"}
          className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition hover:bg-accent-strong disabled:opacity-50"
        >
          {status === "sending" ? t.sending : t.submit}
        </button>
        {status === "done" && <span className="text-sm text-accent">{t.done}</span>}
        {status === "error" && <span className="text-sm text-red-500">{t.error}</span>}
      </div>
    </form>
  );
}

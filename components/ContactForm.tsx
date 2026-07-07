"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

const field =
  "w-full rounded-xl border border-border-line bg-white px-4 py-3 text-sm outline-none transition focus:border-accent";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">(
    "idle"
  );

  if (!supabase) {
    return (
      <p className="rounded-2xl border border-border-line bg-surface p-6 text-sm text-muted">
        문의 폼은 Supabase 연결 후 활성화됩니다. 우선 전화·팩스로 문의해 주세요.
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
        <input name="name" required placeholder="이름 *" maxLength={40} className={field} />
        <input name="company" placeholder="회사명" maxLength={80} className={field} />
      </div>
      <input
        name="contact"
        required
        placeholder="연락처 (이메일 또는 전화) *"
        maxLength={120}
        className={field}
      />
      <textarea
        name="message"
        required
        placeholder="문의 내용 *"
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
          {status === "sending" ? "전송 중…" : "문의 보내기"}
        </button>
        {status === "done" && (
          <span className="text-sm text-accent">
            문의가 접수되었습니다. 감사합니다!
          </span>
        )}
        {status === "error" && (
          <span className="text-sm text-red-500">
            전송에 실패했습니다. 잠시 후 다시 시도해 주세요.
          </span>
        )}
      </div>
    </form>
  );
}

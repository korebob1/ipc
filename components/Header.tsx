"use client";

import Link from "next/link";
import { useState } from "react";
import Logo from "./Logo";
import { menu } from "@/lib/site";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [prodOpen, setProdOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-black/5 bg-white/70 backdrop-blur-xl">
      <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5">
        <Link href="/" aria-label="IPC 홈" onClick={() => setOpen(false)}>
          <Logo size={38} />
        </Link>

        {/* 데스크톱 메뉴 */}
        <ul className="hidden items-center gap-8 text-sm text-foreground/80 md:flex">
          {menu.map((item) => (
            <li
              key={item.href}
              className="relative"
              onMouseEnter={() => item.children && setProdOpen(true)}
              onMouseLeave={() => item.children && setProdOpen(false)}
            >
              <Link href={item.href} className="transition hover:text-foreground">
                {item.label}
              </Link>
              {item.children && prodOpen && (
                <div className="absolute left-1/2 top-full w-56 -translate-x-1/2 pt-3">
                  <ul className="overflow-hidden rounded-2xl border border-border-line bg-white/90 p-2 shadow-xl backdrop-blur-xl">
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <Link
                          href={c.href}
                          className="block rounded-xl px-4 py-2.5 text-sm transition hover:bg-surface"
                        >
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          ))}
        </ul>

        {/* 모바일 메뉴 버튼 */}
        <button
          type="button"
          aria-label="메뉴 열기"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 md:hidden"
        >
          <span
            className={`h-0.5 w-5 bg-foreground transition ${
              open ? "translate-y-2 rotate-45" : ""
            }`}
          />
          <span
            className={`h-0.5 w-5 bg-foreground transition ${open ? "opacity-0" : ""}`}
          />
          <span
            className={`h-0.5 w-5 bg-foreground transition ${
              open ? "-translate-y-2 -rotate-45" : ""
            }`}
          />
        </button>
      </nav>

      {/* 모바일 펼침 패널 */}
      {open && (
        <div className="border-t border-border-line bg-white/95 backdrop-blur-xl md:hidden">
          <ul className="mx-auto max-w-6xl px-5 py-3">
            {menu.map((item) => (
              <li key={item.href} className="py-1">
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block py-2 text-lg font-medium"
                >
                  {item.label}
                </Link>
                {item.children && (
                  <ul className="mb-2 ml-3 border-l border-border-line pl-4">
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <Link
                          href={c.href}
                          onClick={() => setOpen(false)}
                          className="block py-1.5 text-sm text-muted"
                        >
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}

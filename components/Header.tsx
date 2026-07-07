"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Logo from "./Logo";
import { localePath, type Locale } from "@/lib/i18n";

type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };

export default function Header({
  locale,
  nav,
  langLabel,
}: {
  locale: Locale;
  nav: NavItem[];
  langLabel: string;
}) {
  const [open, setOpen] = useState(false);
  const [prodOpen, setProdOpen] = useState(false);
  const pathname = usePathname();

  const other: Locale = locale === "ko" ? "en" : "ko";
  const togglePath = pathname.replace(/^\/(ko|en)/, `/${other}`);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-black/5 bg-white/70 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:h-24">
        <Link href={localePath(locale, "/")} aria-label="IPC" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        {/* 데스크톱 메뉴 */}
        <ul className="hidden items-center gap-8 text-sm text-foreground/80 md:flex">
          {nav.map((item) => (
            <li
              key={item.href}
              className="relative"
              onMouseEnter={() => item.children && setProdOpen(true)}
              onMouseLeave={() => item.children && setProdOpen(false)}
            >
              <Link
                href={localePath(locale, item.href)}
                className="transition hover:text-foreground"
              >
                {item.label}
              </Link>
              {item.children && prodOpen && (
                <div className="absolute left-1/2 top-full w-56 -translate-x-1/2 pt-3">
                  <ul className="overflow-hidden rounded-2xl border border-border-line bg-white/90 p-2 shadow-xl backdrop-blur-xl">
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <Link
                          href={localePath(locale, c.href)}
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
          <li>
            <Link
              href={togglePath}
              className="rounded-full border border-border-line px-3 py-1.5 text-xs font-semibold transition hover:border-foreground/40"
            >
              {langLabel}
            </Link>
          </li>
        </ul>

        {/* 모바일 버튼 */}
        <div className="flex items-center gap-3 md:hidden">
          <Link
            href={togglePath}
            className="rounded-full border border-border-line px-3 py-1.5 text-xs font-semibold"
          >
            {langLabel}
          </Link>
          <button
            type="button"
            aria-label="menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex h-9 w-9 flex-col items-center justify-center gap-1.5"
          >
            <span className={`h-0.5 w-5 bg-foreground transition ${open ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`h-0.5 w-5 bg-foreground transition ${open ? "opacity-0" : ""}`} />
            <span className={`h-0.5 w-5 bg-foreground transition ${open ? "-translate-y-2 -rotate-45" : ""}`} />
          </button>
        </div>
      </nav>

      {/* 모바일 패널 */}
      {open && (
        <div className="border-t border-border-line bg-white/95 backdrop-blur-xl md:hidden">
          <ul className="mx-auto max-w-6xl px-5 py-3">
            {nav.map((item) => (
              <li key={item.href} className="py-1">
                <Link
                  href={localePath(locale, item.href)}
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
                          href={localePath(locale, c.href)}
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

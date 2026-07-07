import Link from "next/link";
import Logo from "./Logo";
import { site, menu } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-border-line bg-surface px-5 pb-12 pt-14 text-sm">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 border-b border-border-line pb-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo markClass="h-16 w-16" wordmarkClass="h-8" />
            <p className="mt-4 max-w-xs leading-relaxed text-muted">
              {site.nameFull}
              <br />
              {site.vision}
            </p>
          </div>

          <nav>
            <p className="mb-3 font-semibold">바로가기</p>
            <ul className="space-y-2 text-muted">
              {menu.map((m) => (
                <li key={m.href}>
                  <Link href={m.href} className="transition hover:text-foreground">
                    {m.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="mb-3 font-semibold">오시는 길</p>
            <ul className="space-y-4 text-muted">
              {site.offices.map((o) => (
                <li key={o.label}>
                  <p className="font-medium text-foreground/80">{o.label}</p>
                  <p className="mt-0.5 leading-relaxed">{o.addr}</p>
                  <p className="mt-0.5">
                    Tel {o.tel} · Fax {o.fax}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="pt-6 text-xs text-muted">
          © {new Date().getFullYear()} {site.nameKo} ({site.nameEn}). All rights
          reserved.
        </p>
      </div>
    </footer>
  );
}

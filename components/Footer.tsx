import Link from "next/link";
import Logo from "./Logo";
import { site, getOffices } from "@/lib/site";
import { getContent } from "@/lib/content";
import { localePath, type Locale } from "@/lib/i18n";

export default function Footer({ locale }: { locale: Locale }) {
  const t = getContent(locale);
  const offices = getOffices(locale);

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
            <p className="mb-3 font-semibold">{t.footer.quickLinks}</p>
            <ul className="space-y-2 text-muted">
              {t.nav.map((m) => (
                <li key={m.href}>
                  <Link
                    href={localePath(locale, m.href)}
                    className="transition hover:text-foreground"
                  >
                    {m.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="mb-3 font-semibold">{t.footer.location}</p>
            <ul className="space-y-4 text-muted">
              {offices.map((o) => (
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
          © {new Date().getFullYear()} {site.nameKo} ({site.nameEn}).{" "}
          {t.footer.rights}
        </p>
      </div>
    </footer>
  );
}

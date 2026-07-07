import type { Metadata } from "next";
import Link from "next/link";
import { getAgents } from "@/lib/site";
import { getContent } from "@/lib/content";
import { localePath, type Locale } from "@/lib/i18n";

type Params = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  const t = getContent(locale);
  return {
    title: t.global.title.replace(/\n/g, " "),
    description: t.global.body,
    alternates: { canonical: `/${locale}/global` },
  };
}

export default async function Global({ params }: Params) {
  const { locale } = await params;
  const t = getContent(locale);
  const agents = getAgents(locale);

  return (
    <main className="px-6 pb-24 pt-28 sm:pt-32">
      <div className="mx-auto max-w-5xl">
        <header className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">{t.global.kicker}</p>
          <h1 className="tracking-tighter-2 mt-3 whitespace-pre-line text-4xl font-black sm:text-5xl">{t.global.title}</h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted">{t.global.body}</p>
        </header>

        <div className="mt-16 grid gap-5 sm:grid-cols-2">
          {agents.map((a) => (
            <div key={a.country} className="flex flex-col rounded-3xl border border-border-line bg-white p-7">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{a.flag}</span>
                <div>
                  <p className="text-lg font-black">{a.country}</p>
                  <p className="text-xs text-muted">{a.region}</p>
                </div>
              </div>
              <p className="mt-5 font-semibold">{a.company}</p>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{a.address}</p>
              <a href={`tel:${a.tel.replace(/[^+\d]/g, "")}`} className="mt-4 inline-flex w-fit items-center gap-2 rounded-full bg-surface px-4 py-2 text-sm font-medium transition hover:bg-accent hover:text-white">
                📞 {a.tel}
              </a>
            </div>
          ))}
        </div>

        <div className="mt-16 rounded-3xl bg-surface p-8 text-center">
          <p className="text-lg font-bold">{t.global.domesticTitle}</p>
          <p className="mt-2 text-sm text-muted">{t.global.domesticBody}</p>
          <Link href={localePath(locale, "/contact")} className="mt-5 inline-block rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition hover:bg-accent-strong">
            {t.global.domesticCta} ›
          </Link>
        </div>
      </div>
    </main>
  );
}

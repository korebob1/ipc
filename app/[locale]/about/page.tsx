import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getCertificates } from "@/lib/site";
import { getContent } from "@/lib/content";
import { localePath, type Locale } from "@/lib/i18n";

type Params = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  const t = getContent(locale);
  return { title: t.about.title, alternates: { canonical: `/${locale}/about` } };
}

export default async function About({ params }: Params) {
  const { locale } = await params;
  const t = getContent(locale);
  const a = t.about;
  const certs = getCertificates(locale);

  return (
    <main className="px-6 pb-24 pt-28 sm:pt-32">
      <div className="mx-auto max-w-4xl">
        <header className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">{a.kicker}</p>
          <h1 className="tracking-tighter-2 mt-3 text-4xl font-black sm:text-5xl">{a.title}</h1>
        </header>

        {/* 인사말 */}
        <section className="mt-16 grid items-start gap-10 sm:grid-cols-[1fr_1.4fr]">
          <Image src="/ceo.jpg" alt={a.ceoSign} width={800} height={1200} className="w-full rounded-3xl object-cover" priority />
          <div>
            <h2 className="tracking-tighter-2 text-2xl font-black sm:text-3xl">{a.greetingTitle}</h2>
            <div className="mt-5 space-y-4 leading-relaxed text-foreground/85">
              {a.greeting.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <p className="font-medium text-foreground">{a.ceoSign}</p>
            </div>
          </div>
        </section>

        {/* 개요 */}
        <section className="mt-24">
          <h2 className="tracking-tighter-2 text-2xl font-black sm:text-3xl">{a.summaryTitle}</h2>
          <dl className="mt-6 divide-y divide-border-line overflow-hidden rounded-3xl border border-border-line">
            {a.summary.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[7rem_1fr] gap-4 px-6 py-4 sm:grid-cols-[10rem_1fr]">
                <dt className="text-sm font-semibold text-muted">{k}</dt>
                <dd className="text-sm text-foreground/90">{v}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* 경영이념 */}
        <section className="mt-24">
          <h2 className="tracking-tighter-2 text-2xl font-black sm:text-3xl">{a.philosophyTitle}</h2>
          <div className="mt-6 rounded-3xl bg-surface p-8 text-center">
            <p className="text-lg font-bold text-accent">{a.philosophyTagline}</p>
            <p className="mt-2 text-2xl font-black tracking-tight">{a.philosophyMission}</p>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {a.values.map((v) => (
              <div key={v.primary} className="rounded-2xl border border-border-line p-6 text-center">
                <p className="text-xl font-black">{v.primary}</p>
                <p className="mt-1 text-xs text-muted">{v.sub}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 연혁 */}
        <section className="mt-24">
          <h2 className="tracking-tighter-2 text-2xl font-black sm:text-3xl">{a.historyTitle}</h2>
          <div className="mt-8 space-y-12">
            {a.history.map((block) => (
              <div key={block.era} className="grid gap-6 sm:grid-cols-[8rem_1fr]">
                <p className="text-lg font-black text-accent">{block.era}</p>
                <ol className="space-y-3 border-l border-border-line pl-6">
                  {block.items.map(([date, event]) => (
                    <li key={date + event} className="relative">
                      <span className="absolute -left-[27px] top-2 h-2 w-2 rounded-full bg-foreground/40" />
                      <span className="font-mono text-sm font-semibold text-muted">{date}</span>
                      <p className="mt-0.5">{event}</p>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </section>

        {/* 인증 & 수상 */}
        <section id="certs" className="mt-24 scroll-mt-20">
          <h2 className="tracking-tighter-2 text-2xl font-black sm:text-3xl">{a.certsTitle}</h2>
          <p className="mt-2 text-sm text-muted">{a.certsBody}</p>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {certs.map((c) => (
              <figure key={c.img} className="overflow-hidden rounded-2xl border border-border-line bg-white">
                <div className="flex items-center justify-center bg-surface p-3">
                  <Image src={c.img} alt={`${c.title} — ${c.org}`} width={500} height={700} className="h-48 w-auto object-contain" />
                </div>
                <figcaption className="px-4 py-3">
                  <p className="text-sm font-bold">{c.title}</p>
                  <p className="mt-0.5 text-xs text-muted">{c.org}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <div className="mt-20 text-center">
          <Link href={localePath(locale, "/contact")} className="inline-block rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition hover:bg-accent-strong">
            {a.contactCta} ›
          </Link>
        </div>
      </div>
    </main>
  );
}

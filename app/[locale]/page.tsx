import Image from "next/image";
import Link from "next/link";
import { categorySlugs, categoryMeta } from "@/lib/products";
import { site, getAgents, getCertTags } from "@/lib/site";
import { getContent } from "@/lib/content";
import { localePath, type Locale } from "@/lib/i18n";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const t = getContent(locale);
  const agents = getAgents(locale);
  const certTags = getCertTags(locale);
  const lp = (href: string) => localePath(locale, href);

  return (
    <main>
      {/* 히어로 */}
      <section className="relative flex h-screen min-h-[600px] items-center justify-center overflow-hidden">
        <Image
          src="/factory.jpg"
          alt={locale === "en" ? "Aerial view of IPC headquarters and first factory in Sihwa, Siheung" : "경기도 시흥 시화공단에 위치한 아이피씨 본사·제1공장 전경"}
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/30 to-black/70" />
        <div className="animate-fade-up relative z-10 px-6 text-center text-white">
          <p className="mb-4 text-sm font-medium tracking-widest text-white/80">
            {t.home.heroKicker}
          </p>
          <h1 className="tracking-tighter-2 text-4xl font-black leading-[1.1] sm:text-6xl lg:text-7xl">
            {t.home.heroTitle1}
            <br />
            <span className="ci-gradient-text">{t.home.heroTitle2}</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-white/85 sm:text-xl">
            {t.home.heroSubtitle}
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link href={lp("/products")} className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-foreground transition hover:bg-white/90">
              {t.home.heroCtaProducts}
            </Link>
            <Link href={lp("/about")} className="rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
              {t.home.heroCtaAbout} ›
            </Link>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-xs text-white/60">
          {t.home.scroll}
        </div>
      </section>

      {/* 회사 요약 */}
      <section className="bg-background px-6 py-24 sm:py-32">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="tracking-tighter-2 whitespace-pre-line text-3xl font-black leading-snug sm:text-5xl">
            {t.home.statementTitle}
          </h2>
          <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-muted">
            {t.home.statement}
          </p>
          <Link href={lp("/about")} className="mt-7 inline-block text-lg font-medium text-accent hover:underline">
            {t.common.aboutMore} ›
          </Link>
        </div>
        <div className="mx-auto mt-16 grid max-w-4xl grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
          {t.home.stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="tracking-tighter-2 text-4xl font-black sm:text-5xl">{s.value}</p>
              <p className="mt-2 text-sm text-muted">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 제품군 */}
      <section id="products" className="bg-surface px-6 py-24 sm:py-32">
        <div className="mx-auto max-w-6xl">
          <div className="mb-14 text-center">
            <h2 className="tracking-tighter-2 text-3xl font-black sm:text-5xl">{t.home.productsTitle}</h2>
            <p className="mt-4 text-lg text-muted">{t.home.productsSubtitle}</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {categorySlugs.map((slug) => {
              const meta = categoryMeta[slug];
              const c = t.products.categories[slug];
              return (
                <Link key={slug} href={lp(`/products/${slug}`)} className="group flex flex-col overflow-hidden rounded-3xl bg-white transition hover:shadow-xl">
                  <div className="px-8 pt-9">
                    <p className="text-sm font-semibold" style={{ color: meta.accent }}>{c.name}</p>
                    <h3 className="mt-1 text-2xl font-black tracking-tight">{c.name}</h3>
                    <p className="mt-2 text-base font-medium text-foreground/70">{c.tagline}</p>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{c.description}</p>
                    <span className="mt-4 inline-block text-sm font-medium text-accent group-hover:underline">{t.common.learnMore} ›</span>
                  </div>
                  <Image src={meta.art} alt={c.name} width={640} height={420} className="mt-6 w-full" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 친환경 */}
      <section className="bg-background px-6 py-24 sm:py-32">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">{t.home.ecoKicker}</p>
          <h2 className="tracking-tighter-2 mt-3 text-3xl font-black sm:text-5xl">{t.home.ecoTitle}</h2>
          <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-muted">{t.home.ecoBody}</p>
        </div>
      </section>

      {/* 글로벌 + 인증 */}
      <section id="global" className="bg-[#161617] px-6 py-24 text-white sm:py-32">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-white/60">{t.home.globalKicker}</p>
            <h2 className="tracking-tighter-2 mt-3 text-3xl font-black sm:text-5xl">{t.home.globalTitle}</h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-white/70">{t.home.globalBody}</p>
          </div>
          <div className="mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-5">
            {agents.map((a) => (
              <div key={a.country} className="rounded-2xl bg-white/5 p-5 text-center ring-1 ring-white/10">
                <p className="text-2xl">{a.flag}</p>
                <p className="mt-1 text-lg font-bold">{a.country}</p>
                <p className="mt-1 text-xs text-white/50">{a.region}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href={lp("/global")} className="text-sm font-medium text-white/80 hover:text-white">{t.home.globalMore} ›</Link>
          </div>
          <div className="mx-auto mt-16 max-w-4xl">
            <p className="mb-5 text-center text-sm font-semibold uppercase tracking-widest text-white/60">{t.home.certsKicker}</p>
            <div className="flex flex-wrap justify-center gap-3">
              {certTags.map((cert) => (
                <span key={cert} className="rounded-full bg-white/10 px-4 py-2 text-sm text-white/90">{cert}</span>
              ))}
            </div>
            <div className="mt-8 text-center">
              <Link href={lp("/about") + "#certs"} className="text-sm font-medium text-white/80 hover:text-white">{t.home.certsMore} ›</Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-surface px-6 py-24 sm:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="tracking-tighter-2 text-3xl font-black sm:text-4xl">{t.home.ctaTitle}</h2>
          <p className="mt-4 text-lg text-muted">{t.home.ctaBody}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href={lp("/contact")} className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition hover:bg-accent-strong">{t.home.ctaButton}</Link>
            <a href={`tel:${site.tel}`} className="rounded-full border border-border-line bg-white px-6 py-3 text-sm font-semibold transition hover:border-foreground/30">{site.tel}</a>
          </div>
        </div>
      </section>
    </main>
  );
}

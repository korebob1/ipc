import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { categorySlugs, categoryMeta } from "@/lib/products";
import { getContent } from "@/lib/content";
import { localePath, type Locale } from "@/lib/i18n";

type Params = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  const t = getContent(locale);
  return {
    title: t.products.title,
    description: t.products.subtitle,
    alternates: { canonical: `/${locale}/products` },
  };
}

export default async function ProductsIndex({ params }: Params) {
  const { locale } = await params;
  const t = getContent(locale);

  return (
    <main className="px-6 pb-24 pt-28 sm:pt-32">
      <div className="mx-auto max-w-6xl">
        <header className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">{t.products.kicker}</p>
          <h1 className="tracking-tighter-2 mt-3 text-4xl font-black sm:text-5xl">{t.products.title}</h1>
          <p className="mt-5 text-lg leading-relaxed text-muted">{t.products.subtitle}</p>
        </header>

        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {categorySlugs.map((slug) => {
            const meta = categoryMeta[slug];
            const c = t.products.categories[slug];
            return (
              <Link key={slug} href={localePath(locale, `/products/${slug}`)} className="group flex flex-col overflow-hidden rounded-3xl bg-surface transition hover:shadow-xl">
                <div className="px-8 pt-9">
                  <p className="text-sm font-semibold" style={{ color: meta.accent }}>{c.name}</p>
                  <h2 className="mt-1 text-2xl font-black tracking-tight">{c.name}</h2>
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
    </main>
  );
}

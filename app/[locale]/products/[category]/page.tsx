import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { categoryMeta, categorySlugs, isCategory, type CategorySlug } from "@/lib/products";
import { getProducts } from "@/lib/supabase";
import { getContent } from "@/lib/content";
import { localePath, locales, type Locale } from "@/lib/i18n";
import ProductTable from "@/components/ProductTable";

export const revalidate = 3600;

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    categorySlugs.map((category) => ({ locale, category }))
  );
}

type Params = { params: Promise<{ locale: Locale; category: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, category } = await params;
  if (!isCategory(category)) return {};
  const c = getContent(locale).products.categories[category];
  return {
    title: c.name,
    description: `${c.description} ${c.keywords.join(", ")}.`,
    keywords: c.keywords,
    alternates: { canonical: `/${locale}/products/${category}` },
  };
}

export default async function CategoryPage({ params }: Params) {
  const { locale, category } = await params;
  if (!isCategory(category)) notFound();
  const slug = category as CategorySlug;
  const meta = categoryMeta[slug];
  const t = getContent(locale);
  const c = t.products.categories[slug];
  const products = await getProducts(slug);

  return (
    <main className="px-6 pb-24 pt-28 sm:pt-32">
      <div className="mx-auto max-w-5xl">
        <nav className="mb-8 text-sm text-muted">
          <Link href={localePath(locale, "/products")} className="hover:text-foreground">
            {t.products.breadcrumb}
          </Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">{c.name}</span>
        </nav>

        <header className="grid items-center gap-8 sm:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="text-sm font-semibold" style={{ color: meta.accent }}>{c.name}</p>
            <h1 className="tracking-tighter-2 mt-2 text-4xl font-black sm:text-5xl">{c.name}</h1>
            <p className="mt-3 text-lg font-medium text-foreground/70">{c.tagline}</p>
            <p className="mt-4 leading-relaxed text-muted">{c.description}</p>
          </div>
          <Image src={meta.art} alt={c.name} width={640} height={420} className="w-full rounded-3xl" priority />
        </header>

        <div className="mt-16">
          <ProductTable
            locale={locale}
            meta={meta}
            copy={c}
            headerName={t.products.tableHeaderName}
            headerFeatures={t.products.tableHeaderFeatures}
            preparing={t.products.preparing}
            products={products}
          />
        </div>

        <div className="mt-16 rounded-3xl bg-surface p-8 text-center">
          <p className="text-lg font-bold">{t.products.customTitle}</p>
          <p className="mt-2 text-sm text-muted">{t.products.customBody}</p>
          <Link href={localePath(locale, "/contact")} className="mt-5 inline-block rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition hover:bg-accent-strong">
            {t.common.contactUs}
          </Link>
        </div>

        <div className="mt-16">
          <p className="mb-4 text-sm font-semibold text-muted">{t.products.otherCategories}</p>
          <div className="flex flex-wrap gap-3">
            {categorySlugs.filter((s) => s !== slug).map((s) => (
              <Link key={s} href={localePath(locale, `/products/${s}`)} className="rounded-full border border-border-line px-4 py-2 text-sm transition hover:border-foreground/30">
                {t.products.categories[s].name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}

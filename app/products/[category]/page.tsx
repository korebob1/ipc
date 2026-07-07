import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { categories, categoryList, type CategorySlug } from "@/lib/products";
import { getProducts } from "@/lib/supabase";
import ProductTable from "@/components/ProductTable";

// Supabase 제품 수정이 반영되도록 1시간마다 재생성(ISR).
export const revalidate = 3600;

export function generateStaticParams() {
  return categoryList.map((c) => ({ category: c.slug }));
}

type Params = { params: Promise<{ category: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { category } = await params;
  const cfg = categories[category as CategorySlug];
  if (!cfg) return {};
  return {
    title: `${cfg.name} (${cfg.nameEn})`,
    description: `${cfg.description} 주요 키워드: ${cfg.keywords.join(", ")}.`,
    keywords: cfg.keywords,
    alternates: { canonical: `/products/${cfg.slug}` },
  };
}

export default async function CategoryPage({ params }: Params) {
  const { category } = await params;
  const cfg = categories[category as CategorySlug];
  if (!cfg) notFound();

  const products = await getProducts(cfg.slug);

  return (
    <main className="px-6 pb-24 pt-28 sm:pt-32">
      <div className="mx-auto max-w-5xl">
        {/* 헤더 */}
        <nav className="mb-8 text-sm text-muted">
          <Link href="/products" className="hover:text-foreground">
            제품
          </Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">{cfg.name}</span>
        </nav>

        <header className="grid items-center gap-8 sm:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="text-sm font-semibold" style={{ color: cfg.accent }}>
              {cfg.nameEn}
            </p>
            <h1 className="tracking-tighter-2 mt-2 text-4xl font-black sm:text-5xl">
              {cfg.name}
            </h1>
            <p className="mt-3 text-lg font-medium text-foreground/70">
              {cfg.tagline}
            </p>
            <p className="mt-4 leading-relaxed text-muted">{cfg.description}</p>
          </div>
          <Image
            src={cfg.art}
            alt={`${cfg.name} 일러스트`}
            width={640}
            height={420}
            className="w-full rounded-3xl"
            priority
          />
        </header>

        {/* 제품 표 */}
        <div className="mt-16">
          <ProductTable category={cfg} products={products} />
        </div>

        {/* 문의 유도 */}
        <div className="mt-16 rounded-3xl bg-surface p-8 text-center">
          <p className="text-lg font-bold">
            찾으시는 규격이 없거나, 맞춤 제품이 필요하신가요?
          </p>
          <p className="mt-2 text-sm text-muted">
            용도와 소재를 알려주시면 최적의 제품을 제안해 드립니다.
          </p>
          <Link
            href="/contact"
            className="mt-5 inline-block rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition hover:bg-accent-strong"
          >
            문의하기
          </Link>
        </div>

        {/* 다른 제품군 */}
        <div className="mt-16">
          <p className="mb-4 text-sm font-semibold text-muted">다른 제품군</p>
          <div className="flex flex-wrap gap-3">
            {categoryList
              .filter((c) => c.slug !== cfg.slug)
              .map((c) => (
                <Link
                  key={c.slug}
                  href={`/products/${c.slug}`}
                  className="rounded-full border border-border-line px-4 py-2 text-sm transition hover:border-foreground/30"
                >
                  {c.name}
                </Link>
              ))}
          </div>
        </div>
      </div>
    </main>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { categoryList } from "@/lib/products";

export const metadata: Metadata = {
  title: "제품 소개",
  description:
    "아이피씨의 그라비어·플렉소 잉크, 기능성 코팅제, 라미네이팅 우레탄 접착제, 잉크 바인더 수지 제품군을 소개합니다.",
  alternates: { canonical: "/products" },
};

export default function ProductsIndex() {
  return (
    <main className="px-6 pb-24 pt-28 sm:pt-32">
      <div className="mx-auto max-w-6xl">
        <header className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">
            Products
          </p>
          <h1 className="tracking-tighter-2 mt-3 text-4xl font-black sm:text-5xl">
            제품 소개
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            포장부터 산업·IT 소재까지, 아이피씨의 네 가지 제품군을 만나보세요.
          </p>
        </header>

        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {categoryList.map((c) => (
            <Link
              key={c.slug}
              href={`/products/${c.slug}`}
              className="group flex flex-col overflow-hidden rounded-3xl bg-surface transition hover:shadow-xl"
            >
              <div className="px-8 pt-9">
                <p className="text-sm font-semibold" style={{ color: c.accent }}>
                  {c.nameEn}
                </p>
                <h2 className="mt-1 text-2xl font-black tracking-tight">
                  {c.name}
                </h2>
                <p className="mt-2 text-base font-medium text-foreground/70">
                  {c.tagline}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {c.description}
                </p>
                <span className="mt-4 inline-block text-sm font-medium text-accent group-hover:underline">
                  자세히 보기 ›
                </span>
              </div>
              <Image
                src={c.art}
                alt={`${c.name} 일러스트`}
                width={640}
                height={420}
                className="mt-6 w-full"
              />
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}

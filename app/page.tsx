import Image from "next/image";
import Link from "next/link";
import { categoryList } from "@/lib/products";
import { site, agents, certTags } from "@/lib/site";

const stats = [
  { value: "1982", label: "설립 이래 40여 년" },
  { value: "4", label: "핵심 제품군" },
  { value: "5", label: "해외 수출 네트워크" },
  { value: "6+", label: "인증 · 수상" },
];

export default function Home() {
  return (
    <main>
      {/* ① 히어로 — 공장 항공사진 풀스크린 */}
      <section className="relative flex h-screen min-h-[600px] items-center justify-center overflow-hidden">
        <Image
          src="/factory.jpg"
          alt="경기도 시흥 시화공단에 위치한 아이피씨 본사·제1공장 전경"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/30 to-black/70" />
        <div className="animate-fade-up relative z-10 px-6 text-center text-white">
          <p className="mb-4 text-sm font-medium tracking-widest text-white/80">
            {site.nameFull.toUpperCase()}
          </p>
          <h1 className="tracking-tighter-2 text-4xl font-black leading-[1.1] sm:text-6xl lg:text-7xl">
            Printing &amp; Coating?
            <br />
            <span className="ci-gradient-text">We go everywhere.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-white/85 sm:text-xl">
            1982년부터 잉크와 코팅, 접착의 한 길.
            <br className="hidden sm:block" />
            인쇄·가공 토탈 솔루션 기업 아이피씨입니다.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/products"
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-foreground transition hover:bg-white/90"
            >
              제품 살펴보기
            </Link>
            <Link
              href="/about"
              className="rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              회사소개 ›
            </Link>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-white/60">
          <span className="text-xs">스크롤</span>
        </div>
      </section>

      {/* ② 회사 요약 + 지표 */}
      <section className="bg-background px-6 py-24 sm:py-32">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="tracking-tighter-2 text-3xl font-black leading-snug sm:text-5xl">
            남들은 할 수 없고,
            <br />
            우리만 할 수 있는 색.
          </h2>
          <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-muted">
            아이피씨(IPC)는 1982년 그라비어 잉크 생산을 시작으로 플렉소 잉크,
            식품 포장용 접착제, 잉크 바인더 수지, 산업용·기능성 코팅제를 만드는
            인쇄 종합화학 기업입니다. 환경 보전과 지속 가능한 성장을 위해
            친환경 잉크와 무용제 접착제 개발에 역점을 두고 있습니다.
          </p>
          <Link
            href="/about"
            className="mt-7 inline-block text-lg font-medium text-accent hover:underline"
          >
            회사소개 자세히 ›
          </Link>
        </div>
        <div className="mx-auto mt-16 grid max-w-4xl grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="tracking-tighter-2 text-4xl font-black sm:text-5xl">
                {s.value}
              </p>
              <p className="mt-2 text-sm text-muted">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ③ 제품군 4개 */}
      <section id="products" className="bg-surface px-6 py-24 sm:py-32">
        <div className="mx-auto max-w-6xl">
          <div className="mb-14 text-center">
            <h2 className="tracking-tighter-2 text-3xl font-black sm:text-5xl">
              네 가지 화학, 하나의 솔루션.
            </h2>
            <p className="mt-4 text-lg text-muted">
              포장부터 산업·IT 소재까지, 필요한 모든 곳에.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {categoryList.map((c) => (
              <Link
                key={c.slug}
                href={`/products/${c.slug}`}
                className="group flex flex-col overflow-hidden rounded-3xl bg-white transition hover:shadow-xl"
              >
                <div className="px-8 pt-9">
                  <p className="text-sm font-semibold" style={{ color: c.accent }}>
                    {c.nameEn}
                  </p>
                  <h3 className="mt-1 text-2xl font-black tracking-tight">
                    {c.name}
                  </h3>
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
      </section>

      {/* ④ 친환경 */}
      <section className="bg-background px-6 py-24 sm:py-32">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">
            Eco-friendly
          </p>
          <h2 className="tracking-tighter-2 mt-3 text-3xl font-black sm:text-5xl">
            지구를 생각하는 화학.
          </h2>
          <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-muted">
            화관법이 규정한 유해화학물질을 쓰지 않습니다. 알코올과 물을 쓰거나,
            아예 용제 없이. 아이피씨는 친환경 잉크와 무용제 접착제 개발에
            역점을 두고 있으며, 알코올·수성 잉크로 대한민국 LOHAS 인증을
            받았습니다.
          </p>
        </div>
      </section>

      {/* ⑤ 글로벌 네트워크 + 인증 */}
      <section id="global" className="bg-[#161617] px-6 py-24 text-white sm:py-32">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-white/60">
              Global Network
            </p>
            <h2 className="tracking-tighter-2 mt-3 text-3xl font-black sm:text-5xl">
              세계 곳곳으로, We go everywhere.
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-white/70">
              아이피씨의 제품은 아시아를 비롯한 해외 파트너를 통해 세계로
              공급되고 있습니다.
            </p>
          </div>

          <div className="mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-5">
            {agents.map((a) => (
              <div
                key={a.country}
                className="rounded-2xl bg-white/5 p-5 text-center ring-1 ring-white/10"
              >
                <p className="text-2xl">{a.flag}</p>
                <p className="mt-1 text-lg font-bold">{a.country}</p>
                <p className="mt-1 text-xs text-white/50">{a.region}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              href="/global"
              className="text-sm font-medium text-white/80 hover:text-white"
            >
              해외 에이전트 연락처 보기 ›
            </Link>
          </div>

          <div className="mx-auto mt-16 max-w-4xl">
            <p className="mb-5 text-center text-sm font-semibold uppercase tracking-widest text-white/60">
              Certificates &amp; Awards
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {certTags.map((cert) => (
                <span
                  key={cert}
                  className="rounded-full bg-white/10 px-4 py-2 text-sm text-white/90"
                >
                  {cert}
                </span>
              ))}
            </div>
            <div className="mt-8 text-center">
              <Link
                href="/about#certs"
                className="text-sm font-medium text-white/80 hover:text-white"
              >
                인증서 · 수상 이미지 보기 ›
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ⑥ 문의 CTA */}
      <section className="bg-surface px-6 py-24 sm:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="tracking-tighter-2 text-3xl font-black sm:text-4xl">
            제품이나 협업이 궁금하신가요?
          </h2>
          <p className="mt-4 text-lg text-muted">
            언제든 문의해 주세요. 최적의 솔루션으로 답해 드리겠습니다.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition hover:bg-accent-strong"
            >
              문의하기
            </Link>
            <a
              href={`tel:${site.offices[0].tel}`}
              className="rounded-full border border-border-line bg-white px-6 py-3 text-sm font-semibold transition hover:border-foreground/30"
            >
              {site.offices[0].tel}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

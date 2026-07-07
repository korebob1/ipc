import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { certificates } from "@/lib/site";

export const metadata: Metadata = {
  title: "회사소개",
  description:
    "1982년 설립 이래 인쇄 잉크·코팅제·접착제·수지를 만들어온 아이피씨(IPC)의 인사말, 회사 개요, 경영이념, 연혁을 소개합니다.",
  alternates: { canonical: "/about" },
};

const summary = [
  ["회사명", "주식회사 아이피씨 (IPC)"],
  ["영문명", "International Printing Chemicals"],
  ["대표이사", "신정열"],
  ["설립일", "1982년 8월 28일"],
  ["사업분야", "그라비어·플렉소 잉크, 라미네이팅 접착제, 잉크 바인더 수지, 기능성 코팅제"],
  ["사업장", "본사·제1공장 / 제2공장·기술연구소 (경기 시흥 시화공단)"],
];

const values = [
  { ko: "전문성", en: "Expertise" },
  { ko: "협업성", en: "Collaboration" },
  { ko: "책임성", en: "Accountability" },
  { ko: "혁신성", en: "Innovation" },
];

const history: { era: string; items: [string, string][] }[] = [
  {
    era: "1982 – 1999",
    items: [
      ["1982.08", "명성산업 설립, 그라비어 잉크 생산"],
      ["1991.10", "시화공단 이전"],
      ["1996.10", "제2공장 및 기술연구소 설립"],
      ["1996.12", "폴리우레탄 레진 생산"],
    ],
  },
  {
    era: "2000 – 2015",
    items: [
      ["2000.10", "상호 변경 — 주식회사 아이피씨"],
      ["2001.06", "유망 중소기업 선정"],
      ["2002.08", "라미네이팅 접착제 생산"],
      ["2006.05", "벤처기업 선정 (중소기업청)"],
      ["2010.02", "범용 잉크 개발 수상 (한국포장협회)"],
      ["2012.10", "생산성 우수기업 선정 (지식경제부)"],
    ],
  },
  {
    era: "2016 – 현재",
    items: [
      ["2016.03", "알코올 그라비어 잉크 생산 · 접착제 FDA 승인 · INNO-BIZ"],
      ["2016.04", "2액 무용제 접착제 생산"],
      ["2018.11", "기술혁신형 중소기업(INNO-BIZ) 선정"],
      ["2020.01", "청년 친화 강소기업 선정 (고용노동부)"],
      ["2020.03", "제2공장 증축 준공"],
      ["2021.07", "수성 잉크 생산"],
      ["2022.02", "수성 플렉소 잉크 개발 수상 (한국포장협회)"],
      ["2022.12", "대한민국 LOHAS 인증 (한국표준협회)"],
    ],
  },
];

export default function About() {
  return (
    <main className="px-6 pb-24 pt-28 sm:pt-32">
      <div className="mx-auto max-w-4xl">
        <header className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">
            About IPC
          </p>
          <h1 className="tracking-tighter-2 mt-3 text-4xl font-black sm:text-5xl">
            회사소개
          </h1>
        </header>

        {/* 인사말 */}
        <section className="mt-16 grid items-start gap-10 sm:grid-cols-[1fr_1.4fr]">
          <Image
            src="/ceo.jpg"
            alt="아이피씨 대표이사 신정열"
            width={800}
            height={1200}
            className="w-full rounded-3xl object-cover"
            priority
          />
          <div>
            <h2 className="tracking-tighter-2 text-2xl font-black sm:text-3xl">
              인사말
            </h2>
            <div className="mt-5 space-y-4 leading-relaxed text-foreground/85">
              <p>
                저희 아이피씨를 방문해 주신 여러분께 진심으로 감사드립니다.
              </p>
              <p>
                아이피씨는 1982년 그라비어 잉크를 제조하기 시작한 이래, 다양한
                분야의 잉크와 코팅제, 접착제, 수지를 제조·판매하는 인쇄 관련
                종합화학 회사로 성장해 왔습니다.
              </p>
              <p>
                현재에 만족하지 않고 인간·자연·미래를 생각하는 환경경영을
                바탕으로, 축적된 노하우와 과감한 연구개발 투자로 우리만이 할 수
                있는 “색깔 있는 고객 사랑”을 실현하고 “인쇄·가공 솔루션 선도기업”
                으로 성장하겠습니다.
              </p>
              <p className="font-medium text-foreground">
                주식회사 아이피씨 대표이사 신정열
              </p>
            </div>
          </div>
        </section>

        {/* 개요 */}
        <section className="mt-24">
          <h2 className="tracking-tighter-2 text-2xl font-black sm:text-3xl">
            회사 개요
          </h2>
          <dl className="mt-6 divide-y divide-border-line overflow-hidden rounded-3xl border border-border-line">
            {summary.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[7rem_1fr] gap-4 px-6 py-4 sm:grid-cols-[10rem_1fr]">
                <dt className="text-sm font-semibold text-muted">{k}</dt>
                <dd className="text-sm text-foreground/90">{v}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* 경영이념 */}
        <section className="mt-24">
          <h2 className="tracking-tighter-2 text-2xl font-black sm:text-3xl">
            경영이념
          </h2>
          <div className="mt-6 rounded-3xl bg-surface p-8 text-center">
            <p className="text-lg font-bold text-accent">
              Total Printing &amp; Coating Solution
            </p>
            <p className="mt-2 text-2xl font-black tracking-tight">
              우리만의 고객 사랑으로 고객 감동 그 이상을 구현한다
            </p>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {values.map((v) => (
              <div
                key={v.en}
                className="rounded-2xl border border-border-line p-6 text-center"
              >
                <p className="text-xl font-black">{v.ko}</p>
                <p className="mt-1 text-xs text-muted">{v.en}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 연혁 */}
        <section className="mt-24">
          <h2 className="tracking-tighter-2 text-2xl font-black sm:text-3xl">
            연혁
          </h2>
          <div className="mt-8 space-y-12">
            {history.map((block) => (
              <div key={block.era} className="grid gap-6 sm:grid-cols-[8rem_1fr]">
                <p className="text-lg font-black text-accent">{block.era}</p>
                <ol className="space-y-3 border-l border-border-line pl-6">
                  {block.items.map(([date, event]) => (
                    <li key={date + event} className="relative">
                      <span className="absolute -left-[27px] top-2 h-2 w-2 rounded-full bg-foreground/40" />
                      <span className="font-mono text-sm font-semibold text-muted">
                        {date}
                      </span>
                      <p className="mt-0.5">{event}</p>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </section>

        {/* 인증 & 수상 (이미지) */}
        <section id="certs" className="mt-24 scroll-mt-20">
          <h2 className="tracking-tighter-2 text-2xl font-black sm:text-3xl">
            인증 &amp; 수상
          </h2>
          <p className="mt-2 text-sm text-muted">
            품질과 안전, 친환경을 입증하는 아이피씨의 인증서와 특허입니다.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {certificates.map((c) => (
              <figure
                key={c.img}
                className="overflow-hidden rounded-2xl border border-border-line bg-white"
              >
                <div className="flex items-center justify-center bg-surface p-3">
                  <Image
                    src={c.img}
                    alt={`${c.title} — ${c.org}`}
                    width={500}
                    height={700}
                    className="h-48 w-auto object-contain"
                  />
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
          <Link
            href="/contact"
            className="inline-block rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition hover:bg-accent-strong"
          >
            오시는 길 · 문의하기 ›
          </Link>
        </div>
      </div>
    </main>
  );
}

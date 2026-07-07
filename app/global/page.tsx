import type { Metadata } from "next";
import Link from "next/link";
import { agents } from "@/lib/site";

export const metadata: Metadata = {
  title: "글로벌 네트워크",
  description:
    "아이피씨(IPC)는 싱가포르·인도네시아·인도·이란·방글라데시 등 해외 에이전트를 통해 세계로 제품을 공급합니다. 국가별 에이전트 연락처를 안내합니다.",
  alternates: { canonical: "/global" },
};

export default function Global() {
  return (
    <main className="px-6 pb-24 pt-28 sm:pt-32">
      <div className="mx-auto max-w-5xl">
        <header className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">
            Global Network
          </p>
          <h1 className="tracking-tighter-2 mt-3 text-4xl font-black sm:text-5xl">
            세계 곳곳으로,
            <br className="sm:hidden" /> We go everywhere.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            아이피씨의 잉크·코팅제·접착제는 아시아를 비롯한 해외 파트너를 통해
            세계 각국으로 공급되고 있습니다. 해외 문의는 아래 국가별 에이전트로
            연락해 주세요.
          </p>
        </header>

        <div className="mt-16 grid gap-5 sm:grid-cols-2">
          {agents.map((a) => (
            <div
              key={a.country}
              className="flex flex-col rounded-3xl border border-border-line bg-white p-7"
            >
              <div className="flex items-center gap-3">
                <span className="text-3xl">{a.flag}</span>
                <div>
                  <p className="text-lg font-black">{a.country}</p>
                  <p className="text-xs text-muted">{a.region}</p>
                </div>
              </div>
              <p className="mt-5 font-semibold">{a.company}</p>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                {a.address}
              </p>
              <a
                href={`tel:${a.tel.replace(/[^+\d]/g, "")}`}
                className="mt-4 inline-flex w-fit items-center gap-2 rounded-full bg-surface px-4 py-2 text-sm font-medium transition hover:bg-accent hover:text-white"
              >
                📞 {a.tel}
              </a>
            </div>
          ))}
        </div>

        {/* 국내 문의 안내 */}
        <div className="mt-16 rounded-3xl bg-surface p-8 text-center">
          <p className="text-lg font-bold">국내 문의</p>
          <p className="mt-2 text-sm text-muted">
            국내 고객사는 본사로 직접 문의해 주세요.
          </p>
          <Link
            href="/contact"
            className="mt-5 inline-block rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition hover:bg-accent-strong"
          >
            국내 문의하기 ›
          </Link>
        </div>
      </div>
    </main>
  );
}

import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { site, agents } from "@/lib/site";

export const metadata: Metadata = {
  title: "문의 · 오시는 길",
  description:
    "아이피씨(IPC) 문의 및 오시는 길 안내. 본사·제1공장, 제2공장·기술연구소 주소와 연락처, 해외 에이전트 네트워크를 확인하세요.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <main className="px-6 pb-24 pt-28 sm:pt-32">
      <div className="mx-auto max-w-5xl">
        <header className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">
            Contact
          </p>
          <h1 className="tracking-tighter-2 mt-3 text-4xl font-black sm:text-5xl">
            문의 · 오시는 길
          </h1>
          <p className="mt-5 text-lg text-muted">
            제품·협업 문의를 남겨주세요. 빠르게 답변드리겠습니다.
          </p>
        </header>

        <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_1fr]">
          {/* 문의 폼 */}
          <section>
            <h2 className="text-xl font-bold">문의하기</h2>
            <p className="mb-6 mt-2 text-sm text-muted">
              접수된 문의는 담당자가 확인 후 연락드립니다.
            </p>
            <ContactForm />
          </section>

          {/* 오시는 길 */}
          <section>
            <h2 className="text-xl font-bold">오시는 길</h2>
            <div className="mt-6 space-y-5">
              {site.offices.map((o) => (
                <div
                  key={o.label}
                  className="rounded-2xl border border-border-line p-6"
                >
                  <p className="font-bold">{o.label}</p>
                  <p className="mt-2 leading-relaxed text-muted">{o.addr}</p>
                  <p className="mt-2 text-sm text-foreground/80">
                    Tel {o.tel} &nbsp;·&nbsp; Fax {o.fax}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* 글로벌 네트워크 */}
        <section className="mt-24">
          <h2 className="text-xl font-bold">해외 에이전트</h2>
          <p className="mb-6 mt-2 text-sm text-muted">
            아이피씨의 제품은 아래 해외 파트너를 통해 공급됩니다.
          </p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {agents.map((a) => (
              <div
                key={a.country}
                className="rounded-2xl bg-surface p-6"
              >
                <p className="text-lg font-bold">{a.country}</p>
                <p className="mt-1 text-xs text-muted">{a.region}</p>
                <p className="mt-3 text-sm text-foreground/80">{a.company}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

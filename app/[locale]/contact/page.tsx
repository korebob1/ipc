import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { getOffices, getAgents } from "@/lib/site";
import { getContent } from "@/lib/content";
import type { Locale } from "@/lib/i18n";

type Params = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  const t = getContent(locale);
  return {
    title: t.contact.title,
    description: t.contact.subtitle,
    alternates: { canonical: `/${locale}/contact` },
  };
}

export default async function Contact({ params }: Params) {
  const { locale } = await params;
  const t = getContent(locale);
  const offices = getOffices(locale);
  const agents = getAgents(locale);

  return (
    <main className="px-6 pb-24 pt-28 sm:pt-32">
      <div className="mx-auto max-w-5xl">
        <header className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">{t.contact.kicker}</p>
          <h1 className="tracking-tighter-2 mt-3 text-4xl font-black sm:text-5xl">{t.contact.title}</h1>
          <p className="mt-5 text-lg text-muted">{t.contact.subtitle}</p>
        </header>

        <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_1fr]">
          <section>
            <h2 className="text-xl font-bold">{t.contact.formTitle}</h2>
            <p className="mb-6 mt-2 text-sm text-muted">{t.contact.formBody}</p>
            <ContactForm t={t.contact.form} />
          </section>

          <section>
            <h2 className="text-xl font-bold">{t.contact.locationTitle}</h2>
            <div className="mt-6 space-y-5">
              {offices.map((o) => (
                <div key={o.label} className="rounded-2xl border border-border-line p-6">
                  <p className="font-bold">{o.label}</p>
                  <p className="mt-2 leading-relaxed text-muted">{o.addr}</p>
                  <p className="mt-2 text-sm text-foreground/80">Tel {o.tel} &nbsp;·&nbsp; Fax {o.fax}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <section className="mt-24">
          <h2 className="text-xl font-bold">{t.contact.agentsTitle}</h2>
          <p className="mb-6 mt-2 text-sm text-muted">{t.contact.agentsBody}</p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {agents.map((a) => (
              <div key={a.country} className="rounded-2xl bg-surface p-6">
                <p className="text-lg font-bold">{a.flag} {a.country}</p>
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

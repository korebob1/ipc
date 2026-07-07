import type { Metadata } from "next";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import "../globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site, siteUrl } from "@/lib/site";
import { getContent } from "@/lib/content";
import { locales, isLocale, type Locale } from "@/lib/i18n";

const pretendard = localFont({
  src: "../fonts/PretendardVariable.woff2",
  variable: "--font-pretendard",
  display: "swap",
  weight: "45 920",
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

type Params = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  const en = locale === "en";
  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: en
        ? "IPC — Gravure & flexo inks, laminating adhesives, functional coatings"
        : "IPC 아이피씨 — 그라비어·플렉소 잉크, 라미네이팅 접착제, 기능성 코팅제",
      template: en ? "%s | IPC" : "%s | IPC 아이피씨",
    },
    description: en
      ? "Since 1982, IPC has manufactured gravure & flexo inks, laminating polyurethane adhesives, functional coatings, and PU ink binder resins — developing eco-friendly products for printing and converting."
      : "1982년부터 그라비어·플렉소 잉크, 라미네이팅 우레탄 접착제, 기능성 코팅제, 잉크 바인더 수지를 만들어온 인쇄·가공 종합화학 기업 아이피씨(IPC). 화관법 대응 친환경 제품을 개발·공급합니다.",
    alternates: {
      canonical: `/${locale}`,
      languages: { ko: "/ko", en: "/en" },
    },
    openGraph: {
      type: "website",
      locale: en ? "en_US" : "ko_KR",
      title: "IPC — Printing & Coating? We go everywhere!",
      description: en
        ? "Since 1982, IPC makes gravure & flexo inks, laminating adhesives, functional coatings, and PU ink binders."
        : "1982년부터 그라비어·플렉소 잉크, 라미네이팅 접착제, 기능성 코팅제, 잉크 바인더를 만드는 인쇄 종합화학 기업 아이피씨.",
      siteName: site.nameFull,
      images: [
        {
          url: "/og.jpg",
          width: 1200,
          height: 630,
          alt: "IPC 본사·제1공장 전경 — Printing & Coating? We go everywhere!",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "IPC — Printing & Coating? We go everywhere!",
      images: ["/og.jpg"],
    },
  };
}

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.nameFull,
  alternateName: ["IPC", "주식회사 아이피씨"],
  url: "https://ipc2000.co.kr",
  foundingDate: site.founded,
  slogan: site.vision,
  telephone: "+82-31-499-2300",
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getContent(locale as Locale);

  return (
    <html lang={locale} className={`${pretendard.variable} antialiased`}>
      <body className="min-h-screen">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <Header locale={locale as Locale} nav={t.nav} langLabel={t.langLabel} />
        {children}
        <Footer locale={locale as Locale} />
      </body>
    </html>
  );
}

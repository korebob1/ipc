import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "@/lib/site";

const notoSansKr = Noto_Sans_KR({
  variable: "--font-noto-sans-kr",
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ipc2000.co.kr"),
  title: {
    default: "IPC 아이피씨 — 그라비어·플렉소 잉크, 라미네이팅 접착제, 기능성 코팅제",
    template: "%s | IPC 아이피씨",
  },
  description:
    "1982년부터 그라비어·플렉소 잉크, 라미네이팅 우레탄 접착제, 기능성 코팅제, 잉크 바인더 수지를 만들어온 인쇄·가공 종합화학 기업 아이피씨(IPC). 화관법 대응 친환경 제품을 개발·공급합니다.",
  keywords: [
    "아이피씨",
    "IPC",
    "그라비어 잉크",
    "플렉소 잉크",
    "라미네이팅 접착제",
    "우레탄 접착제",
    "기능성 코팅제",
    "잉크 바인더",
    "친환경 잉크",
    "포장재 잉크",
  ],
  openGraph: {
    type: "website",
    locale: "ko_KR",
    title: "IPC 아이피씨 — Printing & Coating? We go everywhere!",
    description:
      "그라비어·플렉소 잉크, 라미네이팅 접착제, 기능성 코팅제, 잉크 바인더 수지 제조 기업 아이피씨.",
    siteName: site.nameKo,
  },
  alternates: { canonical: "/" },
};

// 검색엔진용 조직 구조화 데이터 (JSON-LD)
const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.nameKo,
  alternateName: ["IPC", site.nameFull],
  url: "https://ipc2000.co.kr",
  foundingDate: site.founded,
  slogan: site.vision,
  address: {
    "@type": "PostalAddress",
    streetAddress: "옥구천서로 131번길 56 (시화공단 1라 205호)",
    addressLocality: "시흥시",
    addressRegion: "경기도",
    addressCountry: "KR",
  },
  telephone: "+82-31-499-2300",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko" className={`${notoSansKr.variable} antialiased`}>
      <body className="min-h-screen">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}

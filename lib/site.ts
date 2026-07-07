import type { Locale } from "./i18n";

// 언어 중립 기본 정보
export const site = {
  nameKo: "주식회사 아이피씨",
  nameEn: "IPC",
  nameFull: "International Printing Chemicals",
  vision: "Printing & Coating? We go everywhere!",
  founded: "1982",
  url: "https://ipc2000.co.kr",
  tel: "031-499-2300",
};

// 현재 사이트가 실제로 서비스되는 주소 (공유 미리보기·사이트맵·canonical 기준).
// 나중에 ipc2000.co.kr 도메인을 이 사이트로 연결하면 이 값만 바꾸면 된다.
export const siteUrl = "https://ipc-lac-alpha.vercel.app";

export type Office = { label: string; addr: string; tel: string; fax: string };

export function getOffices(locale: Locale): Office[] {
  if (locale === "en") {
    return [
      {
        label: "HQ · 1st Factory",
        addr: "(Jeongwang-dong, 1LA) 205, 56 Okgucheonseo-ro 131beon-gil, Siheung-si, Gyeonggi-do, Korea",
        tel: "031-499-2300",
        fax: "031-499-2305",
      },
      {
        label: "2nd Factory · R&D Center",
        addr: "(Jeongwang-dong, 1MA) 321, 84 Hyupryeok-ro, Siheung-si, Gyeonggi-do, Korea",
        tel: "031-431-2900",
        fax: "031-431-2905",
      },
    ];
  }
  return [
    {
      label: "본사 · 제1공장",
      addr: "경기도 시흥시 옥구천서로 131번길 56 (시화공단 1라 205호)",
      tel: "031-499-2300",
      fax: "031-499-2305",
    },
    {
      label: "제2공장 · 기술연구소",
      addr: "경기도 시흥시 협력로 84 (시화공단 1마 321호)",
      tel: "031-431-2900",
      fax: "031-431-2905",
    },
  ];
}

export type Agent = {
  country: string;
  flag: string;
  region: string;
  company: string;
  address: string;
  tel: string;
};

const agentsBase = [
  {
    flag: "🇸🇬",
    region: "South East Asia",
    company: "AVANTCHEM PTE. LTD.",
    address: "29, International Business Park, Acer Building Tower A, #02-01, Singapore 609923",
    tel: "+65 6561 8333",
    ko: "싱가포르",
    en: "Singapore",
  },
  {
    flag: "🇮🇩",
    region: "Indonesia",
    company: "PT. INDO ASIA TIRTA MANUNGGAL",
    address: "Gedung Bumi Mandiri Lt. 9 No. 909, Jl. Jendral Basuki Rachmat 129-137, Surabaya, Indonesia",
    tel: "+62-31-5483888",
    ko: "인도네시아",
    en: "Indonesia",
  },
  {
    flag: "🇮🇳",
    region: "India",
    company: "INDIA DYE CHEM",
    address: "D-9, R. P. Bagh, Delhi-110007, India",
    tel: "+91-011-47572000",
    ko: "인도",
    en: "India",
  },
  {
    flag: "🇮🇷",
    region: "Iran",
    company: "WINDAVAR CO.",
    address: "Unit 6, No 34, 53rd St, Seyed Jamal Aldin Asad Abadi Avenue, Tehran, Iran",
    tel: "+98 21 88068644",
    ko: "이란",
    en: "Iran",
  },
  {
    flag: "🇧🇩",
    region: "Bangladesh",
    company: "RR INTERNATIONAL",
    address: "House 63, Flat A/6, Road 14/1, Block G, Niketon, Gulshan-1, Dhaka-1212, Bangladesh",
    tel: "+880-1714-077177",
    ko: "방글라데시",
    en: "Bangladesh",
  },
];

export function getAgents(locale: Locale): Agent[] {
  return agentsBase.map((a) => ({
    country: locale === "en" ? a.en : a.ko,
    flag: a.flag,
    region: a.region,
    company: a.company,
    address: a.address,
    tel: a.tel,
  }));
}

export type Cert = { img: string; title: string; org: string };

export function getCertificates(locale: Locale): Cert[] {
  const en = locale === "en";
  return [
    { img: "/certs/cert-iso.jpg", title: en ? "ISO 9001" : "ISO 9001", org: en ? "Quality Management System" : "품질경영시스템 인증" },
    { img: "/certs/cert-fda.jpg", title: en ? "FDA Approval" : "FDA 인증", org: en ? "Food-packaging adhesives" : "식품포장용 접착제" },
    { img: "/certs/cert-innobiz.jpg", title: en ? "INNO-BIZ" : "기술혁신형 중소기업", org: en ? "Technology Innovation SME" : "INNO-BIZ" },
    { img: "/certs/cert-lohas-alcohol.jpg", title: en ? "Korea LOHAS" : "대한민국 LOHAS 인증", org: en ? "Alcohol inks · KSA" : "알코올 잉크 · 한국표준협회" },
    { img: "/certs/cert-lohas-water.jpg", title: en ? "Korea LOHAS" : "대한민국 LOHAS 인증", org: en ? "Water-based inks · KSA" : "수성 잉크 · 한국표준협회" },
    { img: "/certs/patent-1.jpg", title: en ? "Patent" : "특허", org: en ? "1-component alcohol-soluble gravure ink" : "일액형 알코올 용해성 그라비어 잉크 조성물" },
    { img: "/certs/patent-2.jpg", title: en ? "Patent" : "특허", org: en ? "Eco-friendly flexo printing ink set" : "친환경 플렉소 인쇄용 조성물 세트" },
    { img: "/certs/patent-3.jpg", title: en ? "Patent" : "특허", org: en ? "Eco-friendly 2-comp solvent-free adhesive" : "친환경 2액형 무용제 접착제 조성물" },
  ];
}

export function getCertTags(locale: Locale): string[] {
  if (locale === "en") {
    return [
      "ISO 9001",
      "FDA Approval (food adhesives)",
      "INNO-BIZ",
      "Korea LOHAS",
      "Youth-friendly Strong Company",
      "Venture Company",
    ];
  }
  return [
    "ISO 9001",
    "식품포장 접착제 FDA 승인",
    "기술혁신형 중소기업 (INNO-BIZ)",
    "대한민국 LOHAS 인증",
    "청년 친화 강소기업",
    "벤처기업 인증",
  ];
}

// 회사 기본 정보 (카탈로그 Rev 5.0 / CI 기준)
export const site = {
  nameKo: "주식회사 아이피씨",
  nameShort: "아이피씨",
  nameEn: "IPC",
  nameFull: "International Printing Chemicals",
  vision: "Printing & Coating? We go everywhere!",
  founded: "1982",
  url: "https://ipc2000.co.kr",
  offices: [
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
  ],
};

// 상단/모바일 메뉴 구조
export const menu = [
  { label: "회사소개", href: "/about" },
  {
    label: "제품",
    href: "/products",
    children: [
      { label: "인쇄용 잉크", href: "/products/inks" },
      { label: "기능성 코팅제", href: "/products/coatings" },
      { label: "라미네이팅 접착제", href: "/products/adhesives" },
      { label: "잉크 바인더 수지", href: "/products/binders" },
    ],
  },
  { label: "글로벌 네트워크", href: "/global" },
  { label: "문의", href: "/contact" },
];

// 해외 에이전트 (카탈로그 Rev 5.0)
export type Agent = {
  country: string;
  flag: string;
  region: string;
  company: string;
  address: string;
  tel: string;
};

export const agents: Agent[] = [
  {
    country: "싱가포르",
    flag: "🇸🇬",
    region: "South East Asia",
    company: "AVANTCHEM PTE. LTD.",
    address:
      "29, International Business Park, Acer Building Tower A, #02-01, Singapore 609923",
    tel: "+65 6561 8333",
  },
  {
    country: "인도네시아",
    flag: "🇮🇩",
    region: "Indonesia",
    company: "PT. INDO ASIA TIRTA MANUNGGAL",
    address:
      "Gedung Bumi Mandiri Lt. 9 No. 909, Jl. Jendral Basuki Rachmat 129-137, Surabaya, Indonesia",
    tel: "+62-31-5483888",
  },
  {
    country: "인도",
    flag: "🇮🇳",
    region: "India",
    company: "INDIA DYE CHEM",
    address: "D-9, R. P. Bagh, Delhi-110007, India",
    tel: "+91-011-47572000",
  },
  {
    country: "이란",
    flag: "🇮🇷",
    region: "Iran",
    company: "WINDAVAR CO.",
    address:
      "Unit 6, No 34, 53rd St, Seyed Jamal Aldin Asad Abadi Avenue, Tehran, Iran",
    tel: "+98 21 88068644",
  },
  {
    country: "방글라데시",
    flag: "🇧🇩",
    region: "Bangladesh",
    company: "RR INTERNATIONAL",
    address:
      "House 63, Flat A/6, Road 14/1, Block G, Niketon, Gulshan-1, Dhaka-1212, Bangladesh",
    tel: "+880-1714-077177",
  },
];

// 인증 & 수상 (카탈로그 Rev 5.0, 인증서 이미지 포함)
export type Cert = { img: string; title: string; org: string };

export const certificates: Cert[] = [
  { img: "/certs/cert-iso.jpg", title: "ISO 9001", org: "품질경영시스템 인증" },
  { img: "/certs/cert-fda.jpg", title: "FDA 인증", org: "식품포장용 접착제" },
  { img: "/certs/cert-innobiz.jpg", title: "기술혁신형 중소기업", org: "INNO-BIZ" },
  { img: "/certs/cert-lohas-alcohol.jpg", title: "대한민국 LOHAS 인증", org: "알코올 잉크 · 한국표준협회" },
  { img: "/certs/cert-lohas-water.jpg", title: "대한민국 LOHAS 인증", org: "수성 잉크 · 한국표준협회" },
  { img: "/certs/patent-1.jpg", title: "특허", org: "일액형 알코올 용해성 그라비어 잉크 조성물" },
  { img: "/certs/patent-2.jpg", title: "특허", org: "친환경 플렉소 인쇄용 조성물 세트" },
  { img: "/certs/patent-3.jpg", title: "특허", org: "친환경 2액형 무용제 접착제 조성물" },
];

// 홈/요약용 간단 인증 태그
export const certTags = [
  "ISO 9001",
  "식품포장 접착제 FDA 승인",
  "기술혁신형 중소기업 (INNO-BIZ)",
  "대한민국 LOHAS 인증",
  "청년 친화 강소기업",
  "벤처기업 인증",
];

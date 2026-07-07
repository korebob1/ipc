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
  { label: "글로벌 네트워크", href: "/#global" },
  { label: "문의", href: "/contact" },
];

// 해외 에이전트 (카탈로그)
export const agents = [
  { country: "싱가포르", region: "South East Asia", company: "AVANTCHEM PTE. LTD." },
  { country: "인도네시아", region: "Indonesia", company: "PT. INDO ASIA TIRTA MANUNGGAL" },
  { country: "인도", region: "India", company: "INDIA DYE CHEM" },
  { country: "이란", region: "Iran", company: "WINDAVAR CO." },
  { country: "방글라데시", region: "Bangladesh", company: "RR INTERNATIONAL" },
];

// 인증 & 수상 (카탈로그)
export const certs = [
  "ISO 9001",
  "식품포장 접착제 FDA 승인",
  "기술혁신형 중소기업 (INNO-BIZ)",
  "대한민국 LOHAS 인증 (알코올·수성 잉크)",
  "청년 친화 강소기업 (고용노동부)",
  "벤처기업 인증",
];

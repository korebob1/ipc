// 제품군 4개 정의 + 각 제품군 테이블에 노출할 스펙 컬럼 구성.
// 제품 데이터는 Supabase `products` 테이블에서 서버에서 불러온다(SEO 위해 SSR/ISR).

export type CategorySlug = "inks" | "coatings" | "adhesives" | "binders";

export type ColumnDef = { key: string; label: string };

export type CategoryConfig = {
  slug: CategorySlug;
  name: string;
  nameEn: string;
  tagline: string;
  description: string;
  keywords: string[];
  art: string;
  accent: string; // CI 색상 중 하나
  // 제품명/특성 외에 표에 보여줄 스펙 컬럼 (specs jsonb의 키를 참조)
  columns: ColumnDef[];
  // 페이지 내 소분류 (없으면 단일 표)
  groups?: { key: string; label: string }[];
};

export const categories: Record<CategorySlug, CategoryConfig> = {
  inks: {
    slug: "inks",
    name: "인쇄용 잉크",
    nameEn: "Printing Inks",
    tagline: "종이도, 필름도, 식품 포장재도.",
    description:
      "각종 포장재용 그라비어·플렉소 잉크를 생산합니다. 화관법에 대응하는 알코올·수성 잉크와 IT·산업용 잉크까지, 환경 규제에 맞춘 친환경 제품을 개발·공급합니다.",
    keywords: ["그라비어 잉크", "플렉소 잉크", "수성 잉크", "친환경 잉크", "포장용 잉크"],
    art: "/art-inks.svg",
    accent: "var(--ci-yellow)",
    columns: [
      { key: "type", label: "타입" },
      { key: "substrates", label: "적용 소재" },
    ],
    groups: [
      { key: "gravure", label: "그라비어 잉크" },
      { key: "eco", label: "친환경 잉크 시리즈" },
    ],
  },
  coatings: {
    slug: "coatings",
    name: "기능성 코팅제",
    nameEn: "Industrial & Functional Coatings",
    tagline: "표면에 기능을 입히다.",
    description:
      "가전·데코용 UV·하드·열경화 코팅제부터 전도성 잉크, 자외선 차단, 이형, 매트 코팅까지. 산업 현장이 요구하는 다양한 기능성 코팅제를 생산합니다.",
    keywords: ["UV 코팅제", "하드 코팅제", "전도성 잉크", "기능성 코팅", "산업용 코팅제"],
    art: "/art-coatings.svg",
    accent: "var(--ci-blue)",
    columns: [
      { key: "type", label: "타입" },
      { key: "sc", label: "고형분(%)" },
      { key: "visc", label: "점도(cPs·25℃)" },
    ],
    groups: [
      { key: "industrial", label: "산업용 코팅제 (UV·하드·열경화)" },
      { key: "functional", label: "기능성 코팅제" },
    ],
  },
  adhesives: {
    slug: "adhesives",
    name: "라미네이팅 접착제",
    nameEn: "Laminating Adhesives",
    tagline: "보이지 않는 곳에서, 가장 단단하게.",
    description:
      "식품 포장재용 폴리우레탄 라미네이팅 접착제를 생산합니다. 용제형·무용제·알코올형과 AC제까지, 다양한 소재와 환경 규제에 대응하는 라인업을 갖췄습니다.",
    keywords: [
      "라미네이팅 접착제",
      "우레탄 접착제",
      "무용제 접착제",
      "식품 포장 접착제",
      "레토르트 접착제",
    ],
    art: "/art-adhesives.svg",
    accent: "var(--ci-orange)",
    columns: [
      { key: "type", label: "타입" },
      { key: "sc", label: "고형분(%)" },
      { key: "visc", label: "점도(cPs·25℃)" },
      { key: "hardener", label: "경화제" },
      { key: "ratio", label: "배합비" },
    ],
    groups: [
      { key: "solvent", label: "용제형 접착제" },
      { key: "eco", label: "친환경 접착제 (무용제·에탄올)" },
      { key: "ac", label: "AC제 (Anchor Coating)" },
    ],
  },
  binders: {
    slug: "binders",
    name: "잉크 바인더 수지",
    nameEn: "PU Ink Binders",
    tagline: "좋은 잉크는 좋은 수지에서.",
    description:
      "고품질의 용제 타입·알코올 타입 폴리우레탄 잉크 바인더와 폴리올을 생산합니다. 인쇄성·접착성·재용해성을 높여 고객사의 품질 향상에 기여합니다.",
    keywords: ["잉크 바인더", "폴리우레탄 수지", "PU 수지", "폴리올", "잉크용 수지"],
    art: "/art-binders.svg",
    accent: "var(--ci-gray)",
    columns: [
      { key: "type", label: "타입" },
      { key: "sc", label: "고형분(%)" },
      { key: "visc", label: "점도(cPs·25℃)" },
    ],
  },
};

export const categoryList = Object.values(categories);

export type Product = {
  id: number;
  category: CategorySlug;
  name: string;
  subgroup: string | null;
  features: string | null;
  specs: Record<string, string> | null;
  sort_order: number;
  is_visible: boolean;
};

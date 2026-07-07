// 제품군 언어 중립 설정. 라벨/설명 번역은 lib/content.ts 에 있다.

export type CategorySlug = "inks" | "coatings" | "adhesives" | "binders";

export type CategoryMeta = {
  slug: CategorySlug;
  accent: string; // CI 색상
  art: string;
  columnKeys: string[]; // specs 에서 표에 노출할 키 순서
  groupKeys: string[]; // 페이지 내 소분류 키 순서 (없으면 단일 표)
};

export const categoryMeta: Record<CategorySlug, CategoryMeta> = {
  inks: {
    slug: "inks",
    accent: "var(--ci-yellow)",
    art: "/art-inks.svg",
    columnKeys: ["type", "substrates"],
    groupKeys: ["gravure", "eco"],
  },
  coatings: {
    slug: "coatings",
    accent: "var(--ci-blue)",
    art: "/art-coatings.svg",
    columnKeys: ["type", "sc", "visc"],
    groupKeys: ["industrial", "functional"],
  },
  adhesives: {
    slug: "adhesives",
    accent: "var(--ci-orange)",
    art: "/art-adhesives.svg",
    columnKeys: ["type", "sc", "visc", "hardener", "ratio"],
    groupKeys: ["solvent", "eco", "ac"],
  },
  binders: {
    slug: "binders",
    accent: "var(--ci-gray)",
    art: "/art-binders.svg",
    columnKeys: ["type", "sc", "visc"],
    groupKeys: [],
  },
};

export const categorySlugs: CategorySlug[] = [
  "inks",
  "coatings",
  "adhesives",
  "binders",
];

export function isCategory(x: string): x is CategorySlug {
  return x in categoryMeta;
}

export type Product = {
  id: number;
  category: CategorySlug;
  name: string;
  subgroup: string | null;
  features: string | null;
  features_en: string | null;
  specs: Record<string, string> | null;
  sort_order: number;
  is_visible: boolean;
};

// 영문 표시용 스펙 타입 값 변환 (specs.type 의 한글 토큰 → 영문)
const typeEn: Record<string, string> = {
  "표쇄/이쇄": "Surface/Reverse",
  "표쇄용": "Surface",
  "지용": "Paper",
  "Foil용": "For Foil",
  "1액 · 알코올": "1-comp · Alcohol",
  "1액 · 수성": "1-comp · Water",
  "2액": "2-comp",
  "무용제": "Solvent-free",
  "1액 · 무용제": "1-comp · Solvent-free",
  "2액 · 무용제": "2-comp · Solvent-free",
  "2액 · Water": "2-comp · Water",
  "2액 · EA": "2-comp · EA",
  "EtOH · 2액": "EtOH · 2-comp",
  "임프린트 UV(무용제)": "Imprint UV (Solvent-free)",
  "UV 하드(용제)": "UV Hard (Solvent)",
  "열경화(용제)": "Heat-curing (Solvent)",
  "매트제": "Matt",
  "OPV": "OPV",
  "전도성": "Conductive",
  "차단": "Blocking",
  "프라이머": "Primer",
  "이형": "Release",
  "히트씰": "Heat Seal",
  "캐리어": "Carrier",
};

export function translateType(value: string): string {
  return typeEn[value] ?? value;
}

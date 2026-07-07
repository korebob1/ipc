import type { Locale } from "./i18n";
import type { CategorySlug } from "./products";

// 사이트 전체의 번역 텍스트. 언어별로 동일한 구조를 가진다.
type CategoryCopy = {
  name: string;
  tagline: string;
  description: string;
  keywords: string[];
  columnLabels: Record<string, string>;
  groupLabels: Record<string, string>;
};

export type Content = {
  langLabel: string; // 토글에 표시할 "전환할 언어" 라벨
  nav: { label: string; href: string; children?: { label: string; href: string }[] }[];
  common: {
    learnMore: string;
    contactUs: string;
    viewProducts: string;
    aboutMore: string;
  };
  home: {
    heroKicker: string;
    heroTitle1: string;
    heroTitle2: string;
    heroSubtitle: string;
    heroCtaProducts: string;
    heroCtaAbout: string;
    scroll: string;
    statementTitle: string;
    statement: string;
    stats: { value: string; label: string }[];
    productsTitle: string;
    productsSubtitle: string;
    ecoKicker: string;
    ecoTitle: string;
    ecoBody: string;
    globalKicker: string;
    globalTitle: string;
    globalBody: string;
    globalMore: string;
    certsKicker: string;
    certsMore: string;
    ctaTitle: string;
    ctaBody: string;
    ctaButton: string;
  };
  about: {
    kicker: string;
    title: string;
    greetingTitle: string;
    greeting: string[];
    ceoSign: string;
    summaryTitle: string;
    summary: [string, string][];
    philosophyTitle: string;
    philosophyTagline: string;
    philosophyMission: string;
    values: { primary: string; sub: string }[];
    historyTitle: string;
    history: { era: string; items: [string, string][] }[];
    certsTitle: string;
    certsBody: string;
    contactCta: string;
  };
  products: {
    kicker: string;
    title: string;
    subtitle: string;
    tableHeaderName: string;
    tableHeaderFeatures: string;
    preparing: string;
    otherCategories: string;
    customTitle: string;
    customBody: string;
    breadcrumb: string;
    categories: Record<CategorySlug, CategoryCopy>;
  };
  global: {
    kicker: string;
    title: string;
    body: string;
    domesticTitle: string;
    domesticBody: string;
    domesticCta: string;
  };
  contact: {
    kicker: string;
    title: string;
    subtitle: string;
    formTitle: string;
    formBody: string;
    locationTitle: string;
    agentsTitle: string;
    agentsBody: string;
    form: {
      name: string;
      company: string;
      contact: string;
      message: string;
      submit: string;
      sending: string;
      done: string;
      error: string;
      disabled: string;
    };
  };
  footer: {
    quickLinks: string;
    location: string;
    rights: string;
  };
};

const ko: Content = {
  langLabel: "EN",
  nav: [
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
  ],
  common: {
    learnMore: "더 알아보기",
    contactUs: "문의하기",
    viewProducts: "제품 살펴보기",
    aboutMore: "회사소개 자세히",
  },
  home: {
    heroKicker: "INTERNATIONAL PRINTING CHEMICALS",
    heroTitle1: "Printing & Coating?",
    heroTitle2: "We go everywhere.",
    heroSubtitle:
      "1982년부터 잉크와 코팅, 접착의 한 길. 인쇄·가공 토탈 솔루션 기업 아이피씨입니다.",
    heroCtaProducts: "제품 살펴보기",
    heroCtaAbout: "회사소개",
    scroll: "스크롤",
    statementTitle: "남들은 할 수 없고,\n우리만 할 수 있는 색.",
    statement:
      "아이피씨(IPC)는 1982년 그라비어 잉크 생산을 시작으로 플렉소 잉크, 식품 포장용 접착제, 잉크 바인더 수지, 산업용·기능성 코팅제를 만드는 인쇄 종합화학 기업입니다. 환경 보전과 지속 가능한 성장을 위해 친환경 잉크와 무용제 접착제 개발에 역점을 두고 있습니다.",
    stats: [
      { value: "1982", label: "설립 이래 40여 년" },
      { value: "4", label: "핵심 제품군" },
      { value: "5", label: "해외 수출 네트워크" },
      { value: "6+", label: "인증 · 수상" },
    ],
    productsTitle: "네 가지 화학, 하나의 솔루션.",
    productsSubtitle: "포장부터 산업·IT 소재까지, 필요한 모든 곳에.",
    ecoKicker: "Eco-friendly",
    ecoTitle: "지구를 생각하는 화학.",
    ecoBody:
      "화관법이 규정한 유해화학물질을 쓰지 않습니다. 알코올과 물을 쓰거나, 아예 용제 없이. 아이피씨는 친환경 잉크와 무용제 접착제 개발에 역점을 두고 있으며, 알코올·수성 잉크로 대한민국 LOHAS 인증을 받았습니다.",
    globalKicker: "Global Network",
    globalTitle: "세계 곳곳으로, We go everywhere.",
    globalBody:
      "아이피씨의 제품은 아시아를 비롯한 해외 파트너를 통해 세계로 공급되고 있습니다.",
    globalMore: "해외 에이전트 연락처 보기",
    certsKicker: "Certificates & Awards",
    certsMore: "인증서 · 수상 이미지 보기",
    ctaTitle: "제품이나 협업이 궁금하신가요?",
    ctaBody: "언제든 문의해 주세요. 최적의 솔루션으로 답해 드리겠습니다.",
    ctaButton: "문의하기",
  },
  about: {
    kicker: "About IPC",
    title: "회사소개",
    greetingTitle: "인사말",
    greeting: [
      "저희 아이피씨를 방문해 주신 여러분께 진심으로 감사드립니다.",
      "아이피씨는 1982년 그라비어 잉크를 제조하기 시작한 이래, 다양한 분야의 잉크와 코팅제, 접착제, 수지를 제조·판매하는 인쇄 관련 종합화학 회사로 성장해 왔습니다.",
      "현재에 만족하지 않고 인간·자연·미래를 생각하는 환경경영을 바탕으로, 축적된 노하우와 과감한 연구개발 투자로 우리만이 할 수 있는 “색깔 있는 고객 사랑”을 실현하고 “인쇄·가공 솔루션 선도기업”으로 성장하겠습니다.",
    ],
    ceoSign: "주식회사 아이피씨 대표이사 신정열",
    summaryTitle: "회사 개요",
    summary: [
      ["회사명", "주식회사 아이피씨 (IPC)"],
      ["영문명", "International Printing Chemicals"],
      ["대표이사", "신정열"],
      ["설립일", "1982년 8월 28일"],
      ["사업분야", "그라비어·플렉소 잉크, 라미네이팅 접착제, 잉크 바인더 수지, 기능성 코팅제"],
      ["사업장", "본사·제1공장 / 제2공장·기술연구소 (경기 시흥 시화공단)"],
    ],
    philosophyTitle: "경영이념",
    philosophyTagline: "Total Printing & Coating Solution",
    philosophyMission: "우리만의 고객 사랑으로 고객 감동 그 이상을 구현한다",
    values: [
      { primary: "전문성", sub: "Expertise" },
      { primary: "협업성", sub: "Collaboration" },
      { primary: "책임성", sub: "Accountability" },
      { primary: "혁신성", sub: "Innovation" },
    ],
    historyTitle: "연혁",
    history: [
      {
        era: "1982 – 1999",
        items: [
          ["1982.08", "명성산업 설립, 그라비어 잉크 생산"],
          ["1991.10", "시화공단 이전"],
          ["1996.10", "제2공장 및 기술연구소 설립"],
          ["1996.12", "폴리우레탄 레진 생산"],
        ],
      },
      {
        era: "2000 – 2015",
        items: [
          ["2000.10", "상호 변경 — 주식회사 아이피씨"],
          ["2001.06", "유망 중소기업 선정"],
          ["2002.08", "라미네이팅 접착제 생산"],
          ["2006.05", "벤처기업 선정 (중소기업청)"],
          ["2010.02", "범용 잉크 개발 수상 (한국포장협회)"],
          ["2012.10", "생산성 우수기업 선정 (지식경제부)"],
        ],
      },
      {
        era: "2016 – 현재",
        items: [
          ["2016.03", "알코올 그라비어 잉크 생산 · 접착제 FDA 승인 · INNO-BIZ"],
          ["2016.04", "2액 무용제 접착제 생산"],
          ["2018.11", "기술혁신형 중소기업(INNO-BIZ) 선정"],
          ["2020.01", "청년 친화 강소기업 선정 (고용노동부)"],
          ["2020.03", "제2공장 증축 준공"],
          ["2021.07", "수성 잉크 생산"],
          ["2022.02", "수성 플렉소 잉크 개발 수상 (한국포장협회)"],
          ["2022.12", "대한민국 LOHAS 인증 (한국표준협회)"],
        ],
      },
    ],
    certsTitle: "인증 & 수상",
    certsBody: "품질과 안전, 친환경을 입증하는 아이피씨의 인증서와 특허입니다.",
    contactCta: "오시는 길 · 문의하기",
  },
  products: {
    kicker: "Products",
    title: "제품 소개",
    subtitle: "포장부터 산업·IT 소재까지, 아이피씨의 네 가지 제품군을 만나보세요.",
    tableHeaderName: "제품명",
    tableHeaderFeatures: "특성 및 용도",
    preparing: "제품 정보를 준비 중입니다.",
    otherCategories: "다른 제품군",
    customTitle: "찾으시는 규격이 없거나, 맞춤 제품이 필요하신가요?",
    customBody: "용도와 소재를 알려주시면 최적의 제품을 제안해 드립니다.",
    breadcrumb: "제품",
    categories: {
      inks: {
        name: "인쇄용 잉크",
        tagline: "종이도, 필름도, 식품 포장재도.",
        description:
          "각종 포장재용 그라비어·플렉소 잉크를 생산합니다. 화관법에 대응하는 알코올·수성 잉크와 IT·산업용 잉크까지, 환경 규제에 맞춘 친환경 제품을 개발·공급합니다.",
        keywords: ["그라비어 잉크", "플렉소 잉크", "수성 잉크", "친환경 잉크", "포장용 잉크"],
        columnLabels: { type: "타입", substrates: "적용 소재" },
        groupLabels: { gravure: "그라비어 잉크", eco: "친환경 잉크 시리즈" },
      },
      coatings: {
        name: "기능성 코팅제",
        tagline: "표면에 기능을 입히다.",
        description:
          "가전·데코용 UV·하드·열경화 코팅제부터 전도성 잉크, 자외선 차단, 이형, 매트 코팅까지. 산업 현장이 요구하는 다양한 기능성 코팅제를 생산합니다.",
        keywords: ["UV 코팅제", "하드 코팅제", "전도성 잉크", "기능성 코팅", "산업용 코팅제"],
        columnLabels: { type: "타입", sc: "고형분(%)", visc: "점도(cPs·25℃)" },
        groupLabels: {
          industrial: "산업용 코팅제 (UV·하드·열경화)",
          functional: "기능성 코팅제",
        },
      },
      adhesives: {
        name: "라미네이팅 접착제",
        tagline: "보이지 않는 곳에서, 가장 단단하게.",
        description:
          "식품 포장재용 폴리우레탄 라미네이팅 접착제를 생산합니다. 용제형·무용제·알코올형과 AC제까지, 다양한 소재와 환경 규제에 대응하는 라인업을 갖췄습니다.",
        keywords: ["라미네이팅 접착제", "우레탄 접착제", "무용제 접착제", "식품 포장 접착제", "레토르트 접착제"],
        columnLabels: {
          type: "타입",
          sc: "고형분(%)",
          visc: "점도(cPs·25℃)",
          hardener: "경화제",
          ratio: "배합비",
        },
        groupLabels: {
          solvent: "용제형 접착제",
          eco: "친환경 접착제 (무용제·에탄올)",
          ac: "AC제 (Anchor Coating)",
        },
      },
      binders: {
        name: "잉크 바인더 수지",
        tagline: "좋은 잉크는 좋은 수지에서.",
        description:
          "고품질의 용제 타입·알코올 타입 폴리우레탄 잉크 바인더와 폴리올을 생산합니다. 인쇄성·접착성·재용해성을 높여 고객사의 품질 향상에 기여합니다.",
        keywords: ["잉크 바인더", "폴리우레탄 수지", "PU 수지", "폴리올", "잉크용 수지"],
        columnLabels: { type: "타입", sc: "고형분(%)", visc: "점도(cPs·25℃)" },
        groupLabels: {},
      },
    },
  },
  global: {
    kicker: "Global Network",
    title: "세계 곳곳으로,\nWe go everywhere.",
    body: "아이피씨의 잉크·코팅제·접착제는 아시아를 비롯한 해외 파트너를 통해 세계 각국으로 공급되고 있습니다. 해외 문의는 아래 국가별 에이전트로 연락해 주세요.",
    domesticTitle: "국내 문의",
    domesticBody: "국내 고객사는 본사로 직접 문의해 주세요.",
    domesticCta: "국내 문의하기",
  },
  contact: {
    kicker: "Contact",
    title: "문의 · 오시는 길",
    subtitle: "제품·협업 문의를 남겨주세요. 빠르게 답변드리겠습니다.",
    formTitle: "문의하기",
    formBody: "접수된 문의는 담당자가 확인 후 연락드립니다.",
    locationTitle: "오시는 길",
    agentsTitle: "해외 에이전트",
    agentsBody: "아이피씨의 제품은 아래 해외 파트너를 통해 공급됩니다.",
    form: {
      name: "이름 *",
      company: "회사명",
      contact: "연락처 (이메일 또는 전화) *",
      message: "문의 내용 *",
      submit: "문의 보내기",
      sending: "전송 중…",
      done: "문의가 접수되었습니다. 감사합니다!",
      error: "전송에 실패했습니다. 잠시 후 다시 시도해 주세요.",
      disabled: "문의 폼은 Supabase 연결 후 활성화됩니다. 우선 전화·팩스로 문의해 주세요.",
    },
  },
  footer: {
    quickLinks: "바로가기",
    location: "오시는 길",
    rights: "All rights reserved.",
  },
};

const en: Content = {
  langLabel: "KO",
  nav: [
    { label: "About", href: "/about" },
    {
      label: "Products",
      href: "/products",
      children: [
        { label: "Printing Inks", href: "/products/inks" },
        { label: "Functional Coatings", href: "/products/coatings" },
        { label: "Laminating Adhesives", href: "/products/adhesives" },
        { label: "PU Ink Binders", href: "/products/binders" },
      ],
    },
    { label: "Global Network", href: "/global" },
    { label: "Contact", href: "/contact" },
  ],
  common: {
    learnMore: "Learn more",
    contactUs: "Contact us",
    viewProducts: "Explore products",
    aboutMore: "About the company",
  },
  home: {
    heroKicker: "INTERNATIONAL PRINTING CHEMICALS",
    heroTitle1: "Printing & Coating?",
    heroTitle2: "We go everywhere.",
    heroSubtitle:
      "One path in ink, coating, and adhesion since 1982. IPC, your total solution partner in printing and converting.",
    heroCtaProducts: "Explore products",
    heroCtaAbout: "About us",
    scroll: "Scroll",
    statementTitle: "The color only\nwe can make.",
    statement:
      "Since producing gravure inks in 1982, IPC has grown into a printing chemicals company manufacturing flexo inks, food-packaging adhesives, PU ink binder resins, and industrial & functional coatings. We focus on developing eco-friendly inks and solvent-free adhesives for a sustainable future.",
    stats: [
      { value: "1982", label: "Over 40 years since founding" },
      { value: "4", label: "Core product lines" },
      { value: "5", label: "Overseas export networks" },
      { value: "6+", label: "Certificates & awards" },
    ],
    productsTitle: "Four chemistries, one solution.",
    productsSubtitle: "From packaging to industrial and IT materials — everywhere you need us.",
    ecoKicker: "Eco-friendly",
    ecoTitle: "Chemistry that cares for the planet.",
    ecoBody:
      "We avoid the hazardous substances regulated by chemical-control laws — using alcohol, water, or no solvent at all. IPC focuses on eco-friendly inks and solvent-free adhesives, and earned Korea's LOHAS certification for our alcohol- and water-based inks.",
    globalKicker: "Global Network",
    globalTitle: "Across the world. We go everywhere.",
    globalBody:
      "IPC products are supplied worldwide through our partners across Asia and beyond.",
    globalMore: "View overseas agents",
    certsKicker: "Certificates & Awards",
    certsMore: "View certificates & awards",
    ctaTitle: "Questions about our products or a partnership?",
    ctaBody: "Reach out anytime. We'll respond with the right solution.",
    ctaButton: "Contact us",
  },
  about: {
    kicker: "About IPC",
    title: "About Us",
    greetingTitle: "CEO Greetings",
    greeting: [
      "Thank you for visiting IPC.",
      "Since we began manufacturing gravure inks in 1982, IPC has grown into a printing-related chemicals company that produces and supplies inks, coatings, adhesives, and resins across many fields.",
      "Not content with today, we build on environmental management that considers people, nature, and the future. With accumulated know-how and bold investment in R&D, we deliver a “colorful care for our customers” that only we can, and strive to become a leading company in printing and converting solutions.",
    ],
    ceoSign: "Shin Jung-yeol, CEO — IPC Co., Ltd.",
    summaryTitle: "Company Overview",
    summary: [
      ["Company", "IPC Co., Ltd. (아이피씨)"],
      ["Full name", "International Printing Chemicals"],
      ["CEO", "Shin Jung-yeol"],
      ["Founded", "August 28, 1982"],
      ["Business", "Gravure & flexo inks, laminating adhesives, PU ink binder resins, functional coatings"],
      ["Sites", "HQ & 1st Factory / 2nd Factory & R&D Center (Sihwa Complex, Siheung, Korea)"],
    ],
    philosophyTitle: "Management Philosophy",
    philosophyTagline: "Total Printing & Coating Solution",
    philosophyMission: "Realizing beyond customer satisfaction, through a care that is uniquely ours.",
    values: [
      { primary: "Expertise", sub: "전문성" },
      { primary: "Collaboration", sub: "협업성" },
      { primary: "Accountability", sub: "책임성" },
      { primary: "Innovation", sub: "혁신성" },
    ],
    historyTitle: "History",
    history: [
      {
        era: "1982 – 1999",
        items: [
          ["1982.08", "Established Myungsung Industrial, produced gravure inks"],
          ["1991.10", "Moved to Sihwa Industrial Complex"],
          ["1996.10", "Established 2nd factory and R&D center"],
          ["1996.12", "Started polyurethane resin production"],
        ],
      },
      {
        era: "2000 – 2015",
        items: [
          ["2000.10", "Renamed to IPC Co., Ltd."],
          ["2001.06", "Selected as a promising SME"],
          ["2002.08", "Started laminating adhesive production"],
          ["2006.05", "Certified as a venture company (SMBA)"],
          ["2010.02", "Award for universal ink development (Korea Packaging Assoc.)"],
          ["2012.10", "Selected as an excellent company in productivity (MKE)"],
        ],
      },
      {
        era: "2016 – Present",
        items: [
          ["2016.03", "Alcohol gravure inks · FDA approval for adhesives · INNO-BIZ"],
          ["2016.04", "Started 2-component solvent-free adhesives"],
          ["2018.11", "Selected as an INNO-BIZ company"],
          ["2020.01", "Youth-friendly strong small company (Ministry of Employment & Labor)"],
          ["2020.03", "Completed 2nd factory expansion"],
          ["2021.07", "Started water-based ink production"],
          ["2022.02", "Award for water-based flexo ink development (Korea Packaging Assoc.)"],
          ["2022.12", "Korea LOHAS certification (Korea Standards Assoc.)"],
        ],
      },
    ],
    certsTitle: "Certificates & Awards",
    certsBody: "Certificates and patents that prove IPC's quality, safety, and eco-friendliness.",
    contactCta: "Location · Contact us",
  },
  products: {
    kicker: "Products",
    title: "Products",
    subtitle: "From packaging to industrial and IT materials — explore IPC's four product lines.",
    tableHeaderName: "Product",
    tableHeaderFeatures: "Characteristics & Application",
    preparing: "Product information is being prepared.",
    otherCategories: "Other product lines",
    customTitle: "Can't find the grade you need, or need a custom product?",
    customBody: "Tell us your application and substrate, and we'll recommend the best product.",
    breadcrumb: "Products",
    categories: {
      inks: {
        name: "Printing Inks",
        tagline: "For paper, film, and food packaging.",
        description:
          "We produce gravure and flexo inks for a wide range of packaging. From alcohol- and water-based inks that meet chemical-control regulations to IT and industrial inks, we develop and supply eco-friendly products.",
        keywords: ["gravure ink", "flexo ink", "water-based ink", "eco-friendly ink", "packaging ink"],
        columnLabels: { type: "Type", substrates: "Substrates" },
        groupLabels: { gravure: "Gravure Inks", eco: "Eco-friendly Ink Series" },
      },
      coatings: {
        name: "Functional Coatings",
        tagline: "Adding function to the surface.",
        description:
          "From UV, hard, and heat-curing coatings for appliances and decoration to conductive inks, UV blocking, release, and matt coatings — we produce a wide range of functional coatings for industry.",
        keywords: ["UV coating", "hard coating", "conductive ink", "functional coating", "industrial coating"],
        columnLabels: { type: "Type", sc: "Solid (%)", visc: "Viscosity (cPs·25℃)" },
        groupLabels: {
          industrial: "Industrial Coatings (UV · Hard · Heat-curing)",
          functional: "Functional Coatings",
        },
      },
      adhesives: {
        name: "Laminating Adhesives",
        tagline: "Out of sight, holding it all together.",
        description:
          "We produce polyurethane laminating adhesives for food packaging. From solvent-based, solvent-free, and alcohol types to anchor coating agents, our lineup meets diverse substrates and environmental regulations.",
        keywords: ["laminating adhesive", "polyurethane adhesive", "solvent-free adhesive", "food packaging adhesive", "retort adhesive"],
        columnLabels: {
          type: "Type",
          sc: "Solid (%)",
          visc: "Viscosity (cPs·25℃)",
          hardener: "Hardener",
          ratio: "Ratio",
        },
        groupLabels: {
          solvent: "Solvent-based Adhesives",
          eco: "Eco-friendly Adhesives (Solvent-free · Ethanol)",
          ac: "Anchor Coating Agents",
        },
      },
      binders: {
        name: "PU Ink Binders",
        tagline: "Great ink starts with great resin.",
        description:
          "We produce high-quality solvent- and alcohol-type polyurethane ink binders and polyols, improving printability, adhesion, and resolubility to elevate our customers' quality.",
        keywords: ["ink binder", "polyurethane resin", "PU resin", "polyol", "resin for ink"],
        columnLabels: { type: "Type", sc: "Solid (%)", visc: "Viscosity (cPs·25℃)" },
        groupLabels: {},
      },
    },
  },
  global: {
    kicker: "Global Network",
    title: "Across the world.\nWe go everywhere.",
    body: "IPC's inks, coatings, and adhesives are supplied to countries around the world through our partners across Asia and beyond. For overseas inquiries, please contact the agent for your country below.",
    domesticTitle: "Domestic Inquiries",
    domesticBody: "Customers in Korea, please contact our headquarters directly.",
    domesticCta: "Contact headquarters",
  },
  contact: {
    kicker: "Contact",
    title: "Contact · Location",
    subtitle: "Leave us a product or partnership inquiry. We'll get back to you quickly.",
    formTitle: "Send an inquiry",
    formBody: "Our team will review your inquiry and get in touch.",
    locationTitle: "Location",
    agentsTitle: "Overseas Agents",
    agentsBody: "IPC products are supplied through the overseas partners below.",
    form: {
      name: "Name *",
      company: "Company",
      contact: "Contact (email or phone) *",
      message: "Your message *",
      submit: "Send inquiry",
      sending: "Sending…",
      done: "Your inquiry has been received. Thank you!",
      error: "Failed to send. Please try again in a moment.",
      disabled: "The inquiry form activates after Supabase is connected. Please contact us by phone or fax for now.",
    },
  },
  footer: {
    quickLinks: "Quick links",
    location: "Location",
    rights: "All rights reserved.",
  },
};

const content: Record<Locale, Content> = { ko, en };

export function getContent(locale: Locale): Content {
  return content[locale];
}

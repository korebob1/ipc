-- 제품 테이블 (제품군 4개, 대시보드에서 행 추가/수정하면 사이트에 반영)
create table if not exists public.products (
  id bigint generated always as identity primary key,
  category text not null check (category in ('inks','coatings','adhesives','binders')),
  subgroup text,
  name text not null,
  features text,
  specs jsonb not null default '{}'::jsonb,
  sort_order integer not null default 100,
  is_visible boolean not null default true,
  created_at timestamptz not null default now(),
  unique (category, name)
);

create index if not exists products_category_idx on public.products (category, sort_order);

alter table public.products enable row level security;

-- 공개: 노출(is_visible) 제품만 읽기 가능. 수정은 대시보드(서비스 롤)에서만.
drop policy if exists "products_public_read" on public.products;
create policy "products_public_read" on public.products
  for select using (is_visible = true);

-- 문의 테이블 (홈페이지 문의 폼 → 여기에 저장, 대시보드에서 확인)
create table if not exists public.inquiries (
  id bigint generated always as identity primary key,
  name text not null,
  company text,
  contact text not null,
  message text not null,
  created_at timestamptz not null default now()
);

alter table public.inquiries enable row level security;

-- 공개: 누구나 문의 등록만 가능(읽기 불가 — 대시보드에서만 조회).
drop policy if exists "inquiries_public_insert" on public.inquiries;
create policy "inquiries_public_insert" on public.inquiries
  for insert with check (
    char_length(name) between 1 and 40
    and char_length(contact) between 1 and 120
    and char_length(message) between 1 and 2000
  );

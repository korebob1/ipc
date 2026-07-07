import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { CategorySlug, Product } from "./products";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// 환경 변수가 없으면 null (연결 전에는 빈 표 + 안내로 대체)
export const supabase: SupabaseClient | null =
  url && anonKey ? createClient(url, anonKey) : null;

// 서버에서 특정 제품군의 노출 제품을 정렬 순서대로 조회.
export async function getProducts(category: CategorySlug): Promise<Product[]> {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("products")
    .select("id, category, name, subgroup, features, specs, sort_order, is_visible")
    .eq("category", category)
    .eq("is_visible", true)
    .order("sort_order", { ascending: true });
  if (error || !data) return [];
  return data as Product[];
}

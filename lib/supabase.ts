import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { CategorySlug, Product } from "./products";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const supabase: SupabaseClient | null =
  url && anonKey ? createClient(url, anonKey) : null;

export async function getProducts(category: CategorySlug): Promise<Product[]> {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("products")
    .select(
      "id, category, name, subgroup, features, features_en, specs, sort_order, is_visible"
    )
    .eq("category", category)
    .eq("is_visible", true)
    .order("sort_order", { ascending: true });
  if (error || !data) return [];
  return data as Product[];
}

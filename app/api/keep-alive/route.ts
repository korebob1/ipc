// Supabase 무료 플랜 7일 미사용 자동 일시정지를 막는 keep-alive 핑 라우트 (Vercel Cron이 매일 호출)
import { supabase } from "@/lib/supabase";

export async function GET() {
  if (!supabase) return Response.json({ ok: false }, { status: 500 });
  const { error } = await supabase.from("products").select("id").limit(1);
  return Response.json({ ok: !error }, { status: error ? 500 : 200 });
}

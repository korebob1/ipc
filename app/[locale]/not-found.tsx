import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <p className="text-6xl font-black tracking-tight">404</p>
      <p className="mt-4 text-muted">페이지를 찾을 수 없습니다. / Page not found.</p>
      <div className="mt-8 flex gap-3">
        <Link href="/ko" className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition hover:bg-accent-strong">
          홈으로
        </Link>
        <Link href="/en" className="rounded-full border border-border-line px-6 py-3 text-sm font-semibold">
          Home
        </Link>
      </div>
    </main>
  );
}

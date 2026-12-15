import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center justify-center py-20">
      <div className="text-center">
        <p className="text-6xl font-bold text-brand-200">404</p>
        <h1 className="mt-4 text-2xl font-bold tracking-tight text-ink">页面不存在</h1>
        <p className="mt-2 text-ink-soft">你访问的页面可能已被移动或删除。</p>
        <Link href="/" className="btn-primary mt-6">
          返回首页
        </Link>
      </div>
    </section>
  );
}

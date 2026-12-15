import Link from "next/link";

// 通用区块标题
export function SectionTitle({
  eyebrow,
  title,
  desc,
  center,
}: {
  eyebrow?: string;
  title: string;
  desc?: string;
  center?: boolean;
}) {
  return (
    <div className={`mb-10 ${center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}`}>
      {eyebrow && (
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-600">
          {eyebrow}
        </p>
      )}
      <h2 className="mt-3 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
        {title}
      </h2>
      {desc && <p className="mt-3 text-base leading-relaxed text-ink-soft">{desc}</p>}
    </div>
  );
}

// 咨询 CTA 区块
export function CTASection() {
  return (
    <section className="relative overflow-hidden bg-brand-900 py-20 text-white">
      <div
        className="absolute inset-0 opacity-30"
        style={{ backgroundImage: "url(/images/hero.webp)", backgroundSize: "cover" }}
        aria-hidden
      />
      <div className="container-page relative text-center">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
          准备好连接你的用户了吗？
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-brand-100">
          告诉我们你的业务场景，中涛通信将为你量身定制通信解决方案。
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">
          <Link href="/contact" className="btn-light">
            获取方案
          </Link>
          <Link href="/products" className="btn-ghost-light">
            浏览产品
          </Link>
        </div>
      </div>
    </section>
  );
}

// 页面顶部横幅：使用统一背景图
export function PageHero({
  title,
  desc,
}: {
  title: string;
  desc?: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-slate-200">
      <div
        className="absolute inset-0"
        style={{ backgroundImage: "url(/images/page-hero.webp)", backgroundSize: "cover", backgroundPosition: "center" }}
        aria-hidden
      />
      <div className="absolute inset-0 bg-gradient-to-r from-brand-950/80 via-brand-900/70 to-brand-800/40" aria-hidden />
      <div className="container-page relative py-16 text-white sm:py-20">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
        {desc && (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-brand-100">{desc}</p>
        )}
      </div>
    </section>
  );
}

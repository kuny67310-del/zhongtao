import Link from "next/link";
import { site } from "@/content/site";
import { company } from "@/content/company";
import { products } from "@/content/products";
import { solutions } from "@/content/solutions";
import { news } from "@/content/news";
import { SectionTitle, CTASection } from "@/components/ui";
import Img from "@/components/Img";

export default function HomePage() {
  const latestNews = news.slice(0, 3);
  const featuredSolutions = solutions.slice(0, 4);

  return (
    <>
      {/* 首屏 Hero：全幅背景图 + 渐变叠加保证可读性 */}
      <section className="relative overflow-hidden">
        <Img
          src="/images/hero.webp"
          alt=""
          priority
          ratio="16/9"
          className="absolute inset-0 h-full"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-brand-950/90 via-brand-900/75 to-brand-800/30"
          aria-hidden
        />
        <div className="container-page relative py-20 text-white sm:py-28 lg:py-32">
          <div className="max-w-2xl">
            <p className="text-sm font-medium tracking-wide text-brand-200">
              {site.brandEn} · 企业通信与电信服务
            </p>
            <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              {site.tagline}
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-brand-100">
              {site.description}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
              <Link href="/contact" className="btn-light">
                获取方案
              </Link>
              <Link href="/products" className="btn-ghost-light">
                了解产品
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 业务中心 */}
      <section className="py-16 sm:py-20">
        <div className="container-page">
          <SectionTitle
            eyebrow="Business Center"
            title="业务中心"
            desc="四大业务板块，覆盖企业通信全场景，从国内到国际，从通道到智能。"
            center
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((p) => (
              <Link key={p.slug} href={`/products/${p.slug}`} className="card-hover group">
                <Img
                  src={p.image}
                  alt={p.name}
                  ratio="16/9"
                  className="rounded-t-xl"
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                />
                <div className="p-5">
                  <h3 className="text-lg font-semibold text-ink transition-colors group-hover:text-brand-700">
                    {p.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{p.tagline}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 核心能力亮点 */}
      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="container-page">
          <SectionTitle
            eyebrow="Why ZHTEL"
            title="核心能力"
            desc="稳定、安全、智能，是我们服务客户的基石。"
            center
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {company.advantages.map((a) => (
              <div key={a.title} className="card p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-50 text-lg font-semibold text-brand-700">
                  {a.title.slice(0, 1)}
                </div>
                <h3 className="mt-4 text-base font-semibold text-ink">{a.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 数据看板 */}
      <section className="relative overflow-hidden bg-brand-900 py-16 text-white sm:py-20">
        <div
          className="absolute inset-0 opacity-20"
          style={{ backgroundImage: "url(/images/hero.webp)", backgroundSize: "cover" }}
          aria-hidden
        />
        <div className="container-page relative grid gap-8 text-center sm:grid-cols-2 lg:grid-cols-4">
          {company.stats.map((s) => (
            <div key={s.label}>
              <p className="text-4xl font-bold tracking-tight sm:text-5xl">{s.value}</p>
              <p className="mt-2 text-sm text-brand-200">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 行业解决方案 */}
      <section className="py-16 sm:py-20">
        <div className="container-page">
          <SectionTitle
            eyebrow="Solutions"
            title="行业解决方案"
            desc="深入金融、电商零售、政企与物流等行业，提供贴合场景的通信方案。"
            center
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredSolutions.map((s) => (
              <Link key={s.slug} href="/solutions" className="card-hover group">
                <Img
                  src={s.image}
                  alt={s.name}
                  ratio="16/9"
                  className="rounded-t-xl"
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                />
                <div className="p-5">
                  <h3 className="text-base font-semibold text-ink transition-colors group-hover:text-brand-700">
                    {s.name}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-soft">
                    {s.highlights.join("、")}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 新闻动态 */}
      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="container-page">
          <SectionTitle eyebrow="News" title="新闻动态" center />
          <div className="grid gap-6 md:grid-cols-3">
            {latestNews.map((n) => (
              <Link key={n.slug} href={`/news/${n.slug}`} className="card-hover group p-6">
                <p className="text-xs text-ink-muted">
                  {n.date} · {n.category}
                </p>
                <h3 className="mt-3 text-base font-semibold leading-snug text-ink transition-colors group-hover:text-brand-700">
                  {n.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-soft">
                  {n.excerpt}
                </p>
              </Link>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/news" className="btn-secondary">
              查看全部新闻
            </Link>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}

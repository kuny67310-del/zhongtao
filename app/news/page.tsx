import Link from "next/link";
import { news } from "@/content/news";
import { PageHero, CTASection } from "@/components/ui";
import Img from "@/components/Img";

export default function NewsPage() {
  return (
    <>
      <PageHero title="新闻动态" desc="了解中涛通信的最新动态与产品资讯。" />
      <section className="py-16 sm:py-20">
        <div className="container-page grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {news.map((n) => (
            <Link key={n.slug} href={`/news/${n.slug}`} className="card-hover group overflow-hidden">
              <Img
                src={n.image}
                alt={n.title}
                ratio="16/9"
                sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
              />
              <div className="p-5">
                <p className="text-xs text-ink-muted">
                  {n.date} · {n.category}
                </p>
                <h2 className="mt-3 text-base font-semibold leading-snug text-ink transition-colors group-hover:text-brand-700">
                  {n.title}
                </h2>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-soft">
                  {n.excerpt}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <CTASection />
    </>
  );
}

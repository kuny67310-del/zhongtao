import Link from "next/link";
import { notFound } from "next/navigation";
import { news } from "@/content/news";
import { CTASection } from "@/components/ui";
import Img from "@/components/Img";

export function generateStaticParams() {
  return news.map((n) => ({ slug: n.slug }));
}

export default function NewsDetailPage({ params }: { params: { slug: string } }) {
  const item = news.find((n) => n.slug === params.slug);
  if (!item) {
    notFound();
  }

  return (
    <>
      <section className="border-b border-slate-200 bg-slate-50 py-14 sm:py-16">
        <div className="container-page max-w-3xl">
          <p className="text-sm text-ink-muted">
            {item.date} · {item.category}
          </p>
          <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-ink">
            {item.title}
          </h1>
        </div>
      </section>
      <section className="py-16 sm:py-20">
        <div className="container-page max-w-3xl">
          <Img src={item.image} alt={item.title} ratio="16/9" className="rounded-xl" priority />
          <div className="mt-8 space-y-5 leading-relaxed text-ink-soft">
            {item.content.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="mt-10">
            <Link href="/news" className="link-muted font-medium">
              ← 返回新闻列表
            </Link>
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}

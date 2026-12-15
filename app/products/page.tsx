import Link from "next/link";
import { products } from "@/content/products";
import { PageHero, CTASection } from "@/components/ui";
import Img from "@/components/Img";

export default function ProductsPage() {
  return (
    <>
      <PageHero
        title="产品与服务"
        desc="四大业务板块，覆盖企业通信全场景。从稳定可靠的基础通道，到智能化的通信能力，中涛通信为你提供端到端的通信服务。"
      />
      <section className="py-16 sm:py-20">
        <div className="container-page grid gap-6 md:grid-cols-2">
          {products.map((p) => (
            <Link key={p.slug} href={`/products/${p.slug}`} className="card-hover group p-6">
              <Img
                src={p.image}
                alt={p.name}
                ratio="16/9"
                className="rounded-lg"
                sizes="(min-width: 768px) 50vw, 100vw"
              />
              <h2 className="mt-5 text-xl font-semibold tracking-tight text-ink transition-colors group-hover:text-brand-700">
                {p.name}
                <span className="ml-2 text-sm font-normal text-ink-muted">{p.nameEn}</span>
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{p.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.productLines.map((pl) => (
                  <span
                    key={pl.name}
                    className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600"
                  >
                    {pl.name}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>
      <CTASection />
    </>
  );
}

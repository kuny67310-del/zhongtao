import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/content/products";
import { CTASection } from "@/components/ui";
import Img from "@/components/Img";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  const product = products.find((p) => p.slug === params.slug);
  if (!product) {
    notFound();
  }

  return (
    <>
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0"
          style={{ backgroundImage: "url(/images/page-hero.webp)", backgroundSize: "cover", backgroundPosition: "center" }}
          aria-hidden
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-950/85 via-brand-900/75 to-brand-800/45" aria-hidden />
        <div className="container-page relative grid items-center gap-10 py-16 text-white sm:py-20 lg:grid-cols-2">
          <div>
            <p className="text-sm font-medium text-brand-200">{product.nameEn}</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              {product.name}
            </h1>
            <p className="mt-3 text-lg text-brand-100">{product.tagline}</p>
            <p className="mt-5 leading-relaxed text-brand-100">{product.description}</p>
          </div>
          <Img src={product.image} alt={product.name} ratio="16/9" className="rounded-2xl" priority />
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-page">
          <h2 className="text-2xl font-bold tracking-tight text-ink">产品线</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {product.productLines.map((pl) => (
              <div key={pl.name} className="card p-6">
                <h3 className="text-lg font-semibold text-ink">{pl.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{pl.description}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {pl.capabilities.map((c) => (
                    <li
                      key={c}
                      className="rounded-full bg-brand-50 px-3 py-1 text-xs text-brand-700"
                    >
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="container-page">
          <h2 className="text-2xl font-bold tracking-tight text-ink">适用场景</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {product.scenarios.map((s) => (
              <div
                key={s}
                className="card p-5 text-center text-sm font-medium text-ink-soft"
              >
                {s}
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/contact" className="btn-primary">
              咨询该产品
            </Link>
            <Link href="/products" className="btn-secondary">
              返回产品总览
            </Link>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}

import { solutions } from "@/content/solutions";
import { PageHero, CTASection } from "@/components/ui";
import Img from "@/components/Img";

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        title="行业解决方案"
        desc="深入金融、电商零售、政企与物流等行业，针对业务痛点提供贴合场景的通信方案，帮助客户实现高效触达与数字化运营。"
      />
      <section className="py-16 sm:py-20">
        <div className="container-page space-y-8">
          {solutions.map((s) => (
            <div key={s.slug} className="card grid gap-8 p-6 sm:p-8 lg:grid-cols-2">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-ink">{s.name}</h2>
                <div className="mt-5">
                  <p className="text-sm font-semibold text-ink">行业痛点</p>
                  <ul className="mt-2 space-y-2">
                    {s.painPoints.map((p) => (
                      <li key={p} className="flex gap-2 text-sm leading-relaxed text-ink-soft">
                        <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-5">
                  <p className="text-sm font-semibold text-ink">解决方案</p>
                  <ul className="mt-2 space-y-2">
                    {s.approach.map((a) => (
                      <li key={a} className="flex gap-2 text-sm leading-relaxed text-ink-soft">
                        <span className="mt-0.5 shrink-0 font-semibold text-emerald-500">✓</span>
                        {a}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div>
                <Img
                  src={s.image}
                  alt={s.name}
                  ratio="16/9"
                  className="rounded-lg"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                />
                <div className="mt-4 flex flex-wrap gap-2">
                  {s.highlights.map((h) => (
                    <span
                      key={h}
                      className="rounded-full bg-brand-50 px-3 py-1 text-xs text-brand-700"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      <CTASection />
    </>
  );
}

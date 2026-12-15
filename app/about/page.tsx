import { company } from "@/content/company";
import { site } from "@/content/site";
import { PageHero, CTASection } from "@/components/ui";

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="关于我们"
        desc={`${site.brand}（${site.brandEn}）是专业的通信与电信服务公司，主体为${site.legalName}。`}
      />
      <section className="py-16 sm:py-20">
        <div className="container-page space-y-14">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-ink">公司简介</h2>
            <div className="mt-4 space-y-4 leading-relaxed text-ink-soft">
              {company.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="card p-6">
              <p className="text-sm font-semibold text-brand-600">愿景</p>
              <p className="mt-2 text-ink">{company.vision}</p>
            </div>
            <div className="card p-6">
              <p className="text-sm font-semibold text-brand-600">使命</p>
              <p className="mt-2 text-ink">{company.mission}</p>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold tracking-tight text-ink">发展历程</h2>
            <div className="mt-8">
              {company.milestones.map((m) => (
                <div key={m.year} className="relative flex gap-6 border-l-2 border-brand-200 pb-8 pl-6 last:pb-0">
                  <span className="absolute -left-[9px] top-0.5 h-4 w-4 rounded-full border-2 border-brand-700 bg-white" />
                  <div>
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <span className="text-lg font-bold text-brand-700">{m.year}</span>
                      <span className="font-semibold text-ink">{m.title}</span>
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-ink-soft">{m.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}

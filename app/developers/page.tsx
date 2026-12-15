import { developerData } from "@/content/developers";
import { PageHero, CTASection } from "@/components/ui";

export default function DevelopersPage() {
  return (
    <>
      <PageHero title="开发者中心" desc={developerData.intro} />
      <section className="py-16 sm:py-20">
        <div className="container-page">
          <h2 className="text-2xl font-bold tracking-tight text-ink">接入流程</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {developerData.steps.map((step, i) => (
              <div key={step.title} className="card p-6">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-800 text-sm font-semibold text-white">
                  {i + 1}
                </div>
                <h3 className="mt-4 text-base font-semibold text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="container-page">
          <h2 className="text-2xl font-bold tracking-tight text-ink">API 概览</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {developerData.apis.map((api) => (
              <div key={api.name} className="card p-6">
                <h3 className="text-lg font-semibold text-ink">{api.name}</h3>
                <p className="mt-2 text-sm text-ink-soft">{api.description}</p>
                <ul className="mt-4 space-y-3">
                  {api.endpoints.map((ep) => (
                    <li key={ep.name} className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                      <span className="rounded bg-slate-100 px-2 py-0.5 font-mono text-xs text-slate-600">
                        {ep.method}
                      </span>
                      <span className="font-medium text-ink">{ep.name}</span>
                      <span className="text-ink-muted">— {ep.desc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-page">
          <h2 className="text-2xl font-bold tracking-tight text-ink">多语言 SDK</h2>
          <p className="mt-2 text-ink-soft">提供多种主流语言的 SDK，降低接入门槛。</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {developerData.sdks.map((sdk) => (
              <span
                key={sdk}
                className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-ink-soft"
              >
                {sdk}
              </span>
            ))}
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}

import { company } from "@/content/company";
import { PageHero, CTASection } from "@/components/ui";

export default function HonorsPage() {
  return (
    <>
      <PageHero
        title="资质荣誉"
        desc="中涛通信始终坚持合规经营与技术创新，获得多项行业资质与认证。"
      />
      <section className="py-16 sm:py-20">
        <div className="container-page grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {company.honors.map((h) => (
            <div key={h.name} className="card p-6 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-50">
                <span className="text-2xl" aria-hidden>
                  🏅
                </span>
              </div>
              <h3 className="mt-4 text-base font-semibold text-ink">{h.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{h.desc}</p>
            </div>
          ))}
        </div>
      </section>
      <CTASection />
    </>
  );
}

import { site } from "@/content/site";
import { PageHero } from "@/components/ui";
import ContactForm from "@/components/ContactForm";

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="联系我们"
        desc="无论是产品咨询、方案定制还是商务合作，欢迎随时与我们联系。"
      />
      <section className="py-16 sm:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <h2 className="text-2xl font-bold tracking-tight text-ink">在线咨询</h2>
            <p className="mt-2 text-sm text-ink-soft">
              填写以下表单，我们将在 1 个工作日内与你联系。
            </p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold tracking-tight text-ink">联系方式</h2>
            <div className="mt-6 space-y-5 rounded-xl border border-slate-200 bg-white p-6 shadow-card">
              <div>
                <p className="text-sm font-semibold text-ink">电话</p>
                <p className="mt-1 text-ink-soft">{site.contact.phone}</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-ink">商务合作邮箱</p>
                <p className="mt-1 text-ink-soft">{site.contact.sales}</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-ink">客服邮箱</p>
                <p className="mt-1 text-ink-soft">{site.contact.email}</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-ink">公司地址</p>
                <p className="mt-1 text-ink-soft">{site.contact.address}</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-ink">工作时间</p>
                <p className="mt-1 text-ink-soft">{site.contact.hours}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

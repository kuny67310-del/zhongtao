import { PageHero } from "@/components/ui";

export default function PrivacyPage() {
  return (
    <>
      <PageHero title="隐私政策" desc="中涛通信重视并保护用户隐私与信息安全。" />
      <section className="py-16 sm:py-20">
        <div className="container-page max-w-3xl space-y-6 leading-relaxed text-ink-soft">
          <p>
            本隐私政策说明了中涛通信（以下简称「我们」）在提供通信与电信服务过程中，如何收集、使用、存储与保护你的个人信息。
          </p>
          <h2 className="text-xl font-bold tracking-tight text-ink">一、信息收集</h2>
          <p>
            我们仅收集提供服务所必需的信息，包括但不限于：你主动提供的姓名、联系方式、公司信息与需求描述；以及为保障服务安全所必需的日志信息。
          </p>
          <h2 className="text-xl font-bold tracking-tight text-ink">二、信息使用</h2>
          <p>
            我们收集的信息仅用于提供服务、响应咨询、改进产品与服务体验，以及履行法律法规规定的义务。
          </p>
          <h2 className="text-xl font-bold tracking-tight text-ink">三、信息保护</h2>
          <p>
            我们采用加密传输、访问控制等安全措施保护你的信息，未经你的同意，我们不会向第三方披露你的个人信息，法律法规另有规定的除外。
          </p>
          <h2 className="text-xl font-bold tracking-tight text-ink">四、你的权利</h2>
          <p>
            你有权查询、更正、删除你的个人信息。如需行使上述权利，可通过联系我们页面与我们取得联系。
          </p>
        </div>
      </section>
    </>
  );
}

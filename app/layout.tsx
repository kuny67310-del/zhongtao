import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: {
    default: `${site.brand}（${site.brandEn}）｜${site.tagline}`,
    template: `%s｜${site.brand}`,
  },
  description: site.description,
  icons: {
    icon: "/images/favicon.svg",
  },
  metadataBase: new URL(`https://${site.domain}`),
  openGraph: {
    title: `${site.brand}（${site.brandEn}）`,
    description: site.description,
    url: `https://${site.domain}`,
    siteName: site.brand,
    locale: "zh_CN",
    type: "website",
    images: [{ url: "/images/hero.webp", width: 1600, height: 900 }],
  },
};

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/85 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5" aria-label={`${site.brand} 首页`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo.svg" alt="" className="h-9 w-9" width={36} height={36} />
          <span className="text-lg font-semibold tracking-tight text-brand-900">
            {site.brand}
            <span className="ml-1.5 text-xs font-normal tracking-wide text-slate-400">
              {site.brandEn}
            </span>
          </span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex" aria-label="主导航">
          {site.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm text-slate-600 transition-colors duration-200 hover:bg-slate-50 hover:text-brand-700"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link href="/contact" className="btn-primary hidden !px-4 !py-2 md:inline-flex">
          联系我们
        </Link>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="container-page grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/logo.svg" alt="" className="h-8 w-8" width={32} height={32} />
            <span className="text-base font-semibold text-brand-900">{site.brand}</span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-soft">
            {site.description}
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold text-ink">快速导航</p>
          <ul className="mt-4 space-y-2.5 text-sm text-ink-soft">
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors duration-200 hover:text-brand-700">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold text-ink">联系我们</p>
          <ul className="mt-4 space-y-2.5 text-sm text-ink-soft">
            <li>电话：{site.contact.phone}</li>
            <li>邮箱：{site.contact.email}</li>
            <li>{site.contact.address}</li>
            <li>{site.contact.hours}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-200">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-5 text-xs text-ink-muted sm:flex-row">
          <p>
            © {new Date().getFullYear()} {site.legalName} 版权所有
          </p>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="transition-colors duration-200 hover:text-brand-700">
              隐私政策
            </Link>
            <span>域名：{site.domain}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

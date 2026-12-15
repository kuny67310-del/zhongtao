import type { SiteConfig } from "./types";

// 站点全局配置
export const site: SiteConfig = {
  brand: "中涛通信",
  brandEn: "ZHTEL",
  domain: "zhtel.com",
  legalName: "中涛管理咨询（深圳）有限公司",
  tagline: "连接企业，触达未来",
  description:
    "中涛通信（ZHTEL）是专业的通信与电信服务提供商，面向企业客户提供企业云通信、国际通信、智能通信（AI+）与行业通信解决方案，助力企业高效、安全地触达每一位用户。",
  nav: [
    { label: "首页", href: "/" },
    { label: "产品与服务", href: "/products" },
    { label: "解决方案", href: "/solutions" },
    { label: "开发者", href: "/developers" },
    { label: "关于我们", href: "/about" },
    { label: "联系我们", href: "/contact" },
  ],
  contact: {
    phone: "400-000-0000",
    email: "contact@zhtel.com",
    sales: "sales@zhtel.com",
    address: "广东省深圳市南山区",
    hours: "周一至周五 09:00 - 18:00（法定节假日除外）",
  },
};

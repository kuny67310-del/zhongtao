// 中涛通信官网 —— 内容数据通用类型定义

export interface NavItem {
  label: string;
  href: string;
}

export interface ContactInfo {
  phone: string;
  email: string;
  sales: string;
  address: string;
  hours: string;
}

export interface SiteConfig {
  brand: string;
  brandEn: string;
  domain: string;
  legalName: string;
  tagline: string;
  description: string;
  nav: NavItem[];
  contact: ContactInfo;
}

export interface Stat {
  value: string;
  label: string;
}

export interface Advantage {
  title: string;
  desc: string;
  icon: string;
}

export interface Honor {
  name: string;
  desc: string;
}

export interface Milestone {
  year: string;
  title: string;
  desc: string;
}

export interface CompanyData {
  intro: string[];
  vision: string;
  mission: string;
  advantages: Advantage[];
  stats: Stat[];
  honors: Honor[];
  milestones: Milestone[];
}

export interface ProductLine {
  name: string;
  description: string;
  capabilities: string[];
}

export interface ProductSector {
  slug: string;
  name: string;
  nameEn: string;
  tagline: string;
  description: string;
  image: string;
  productLines: ProductLine[];
  scenarios: string[];
}

export interface Solution {
  slug: string;
  name: string;
  icon: string;
  image: string;
  painPoints: string[];
  approach: string[];
  highlights: string[];
}

export interface NewsItem {
  slug: string;
  title: string;
  date: string;
  category: string;
  excerpt: string;
  image: string;
  content: string[];
}

export interface ApiEndpoint {
  name: string;
  method: string;
  desc: string;
}

export interface ApiCategory {
  name: string;
  description: string;
  endpoints: ApiEndpoint[];
}

export interface DeveloperData {
  intro: string;
  steps: { title: string; desc: string }[];
  apis: ApiCategory[];
  sdks: string[];
}

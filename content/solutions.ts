import type { Solution } from "./types";

// 行业解决方案
export const solutions: Solution[] = [
  {
    slug: "finance",
    name: "金融行业",
    icon: "bank",
    image: "/images/solution-finance.webp",
    painPoints: [
      "交易通知、验证码等关键消息对到达率与时效要求极高",
      "需满足金融监管合规与信息安全要求",
      "营销触达需兼顾转化效果与用户体验",
    ],
    approach: [
      "关键交易通知走高优先级专用通道，保障到达率与时效",
      "全链路加密与实名鉴权，满足金融合规要求",
      "智能路由 + 效果回流，兼顾触达与转化",
    ],
    highlights: ["交易通知", "风控验证", "账单提醒", "智能营销"],
  },
  {
    slug: "ecommerce",
    name: "电商零售",
    icon: "cart",
    image: "/images/solution-ecommerce.webp",
    painPoints: [
      "大促期间消息并发高、波动大",
      "订单、物流、营销消息需多通道协同",
      "海外业务需覆盖国际触达能力",
    ],
    approach: [
      "弹性通道资源，应对大促高峰并发",
      "短信 + 富媒体 + IM 多通道协同触达",
      "国际通信能力支撑跨境电商出海",
    ],
    highlights: ["订单通知", "营销触达", "会员运营", "跨境出海"],
  },
  {
    slug: "government",
    name: "政企机构",
    icon: "building",
    image: "/images/solution-government.webp",
    painPoints: [
      "通知触达需安全、可控、可追溯",
      "系统集成复杂度高，需私有化或专线部署",
      "对数据安全与合规要求严格",
    ],
    approach: [
      "提供私有化部署与企业专线，保障数据安全",
      "统一消息中心，简化多系统集成",
      "完整日志与审计，实现全程可追溯",
    ],
    highlights: ["政务通知", "内部协同", "私有化部署", "安全审计"],
  },
  {
    slug: "logistics",
    name: "物流行业",
    icon: "truck",
    image: "/images/solution-logistics.webp",
    painPoints: [
      "揽收、运输、签收等节点需及时触达客户",
      "司机、网点、客户多方通知协调复杂",
      "语音通知与短信需灵活组合",
    ],
    approach: [
      "短信 + 语音组合，保障关键节点通知必达",
      "模板化消息，快速适配多业务场景",
      "实时回执与状态追踪，提升服务质量",
    ],
    highlights: ["运单状态通知", "语音提醒", "到货通知", "服务质量"],
  },
];

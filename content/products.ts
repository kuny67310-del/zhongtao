import type { ProductSector } from "./types";

// 四大业务板块
export const products: ProductSector[] = [
  {
    slug: "cloud-communication",
    name: "企业云通信",
    nameEn: "Enterprise Cloud Communication",
    tagline: "稳定可靠的国内通信能力底座",
    description:
      "以云计算资源为基础，融合运营商通信能力，为企业提供短信、语音、5G 富媒体消息、号码认证与云呼叫中心等一站式通信服务，支持公有云（PaaS + SaaS）与私有化部署。",
    image: "/images/product-cloud.webp",
    productLines: [
      {
        name: "企业短信",
        description: "覆盖通知、营销与验证码等场景的企业级短信服务。",
        capabilities: ["通知短信", "营销短信", "验证码短信", "短信签名与模板"],
      },
      {
        name: "语音服务",
        description: "通过语音电话实现通知与验证码播报。",
        capabilities: ["语音通知", "语音验证码", "多方通话"],
      },
      {
        name: "5G 富媒体消息",
        description: "将传统短信升级为富媒体卡片消息，支持图文与交互。",
        capabilities: ["RCS / 5G 消息", "富媒体卡片", "消息即服务"],
      },
      {
        name: "号码认证",
        description: "基于运营商网关能力，实现一键登录与号码验证。",
        capabilities: ["一键登录", "号码验证", "本机校验"],
      },
      {
        name: "云呼叫中心",
        description: "面向企业的云端呼叫中心，支持智能路由与坐席管理。",
        capabilities: ["呼入 / 呼出", "智能路由", "坐席管理"],
      },
    ],
    scenarios: ["用户注册与登录", "交易通知与提醒", "营销活动触达", "客户服务"],
  },
  {
    slug: "international",
    name: "国际通信",
    nameEn: "International Communication",
    tagline: "助力中国企业触达全球用户",
    description:
      "构建国际云通信平台，提供国际短信、国际语音、即时消息通道与海外号码服务，帮助企业快速触达海外消费者，助力出海业务与全球化运营。",
    image: "/images/product-international.webp",
    productLines: [
      {
        name: "国际短信",
        description: "覆盖全球主要市场的国际短信通道，支持本地化发送。",
        capabilities: ["全球短信通道", "本地化发送", "发送状态回执"],
      },
      {
        name: "国际语音",
        description: "面向海外用户的语音验证码与外呼服务。",
        capabilities: ["国际语音验证码", "国际外呼", "录音回放"],
      },
      {
        name: "即时消息通道",
        description: "接入主流即时通讯渠道，拓展海外触达方式。",
        capabilities: ["WhatsApp Business API", "主流 IM 通道", "富媒体消息"],
      },
      {
        name: "海外号码服务",
        description: "为海外用户提供号码验证与一键登录能力。",
        capabilities: ["海外号码验证", "海外一键登录", "多语言支持"],
      },
    ],
    scenarios: ["跨境电商", "出海应用", "国际物流", "跨境金融"],
  },
  {
    slug: "ai-communication",
    name: "智能通信（AI+）",
    nameEn: "AI-Powered Communication",
    tagline: "让每一次触达都更智能",
    description:
      "融合大模型与数据智能，提供 AI 智能外呼、智能客服、消息即服务与 AI 通信分析能力，推动通信从「信息通道」升级为企业「增长引擎」。",
    image: "/images/product-ai.webp",
    productLines: [
      {
        name: "AI 智能外呼",
        description: "基于语音识别与意图理解，实现智能化外呼触达。",
        capabilities: ["智能语音外呼", "意图识别", "话术配置"],
      },
      {
        name: "智能客服",
        description: "多轮对话机器人，7×24 小时响应用户咨询。",
        capabilities: ["对话机器人", "多轮交互", "人工转接"],
      },
      {
        name: "消息即服务",
        description: "智能生成消息内容并优化投放策略。",
        capabilities: ["智能内容生成", "投放策略优化", "效果回流"],
      },
      {
        name: "AI 通信分析",
        description: "基于触达数据构建用户画像与效果洞察。",
        capabilities: ["触达效果分析", "用户画像", "数据看板"],
      },
    ],
    scenarios: ["智能营销", "客户服务", "用户运营", "效果洞察"],
  },
  {
    slug: "communication-solutions",
    name: "通信解决方案",
    nameEn: "Communication Solutions",
    tagline: "面向行业的一体化通信能力",
    description:
      "提供融合通信平台、行业解决方案、物联网通信与企业专线 / ICT 集成能力，帮助企业在复杂业务场景中实现多通道统一管理与深度集成。",
    image: "/images/product-solution.webp",
    productLines: [
      {
        name: "融合通信平台",
        description: "统一管理多通道消息，实现策略路由与发送。",
        capabilities: ["多通道统一管理", "策略路由", "统一消息中心"],
      },
      {
        name: "行业解决方案",
        description: "面向金融、电商零售、政企、物流的定制方案。",
        capabilities: ["金融行业方案", "电商零售方案", "政企与物流方案"],
      },
      {
        name: "物联网通信",
        description: "面向物联网设备的连接管理与通信能力。",
        capabilities: ["IoT 连接管理", "物联卡", "设备消息"],
      },
      {
        name: "企业专线 / ICT 集成",
        description: "企业专线与信息系统集成服务。",
        capabilities: ["企业专线", "系统集成", "私有化部署"],
      },
    ],
    scenarios: ["多业务线企业", "政企机构", "物联网项目", "系统集成"],
  },
];

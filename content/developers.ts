import type { DeveloperData } from "./types";

// 开发者中心
export const developerData: DeveloperData = {
  intro:
    "中涛通信提供开放 API 与多语言 SDK，帮助开发者快速接入短信、语音、验证码、5G 富媒体消息等通信能力。",
  steps: [
    {
      title: "注册并认证",
      desc: "注册开发者账号并完成企业实名认证，获取接入凭证（AppKey / AppSecret）。",
    },
    {
      title: "获取 SDK 或调用 API",
      desc: "根据技术栈选择对应 SDK，或直接通过 RESTful API 进行集成。",
    },
    {
      title: "联调与上线",
      desc: "在测试环境完成联调验证后，切换至生产环境正式上线。",
    },
  ],
  apis: [
    {
      name: "短信服务",
      description: "发送验证码、通知与营销短信。",
      endpoints: [
        { name: "发送短信", method: "POST", desc: "提交单条或批量短信发送任务。" },
        { name: "查询发送状态", method: "GET", desc: "查询短信发送结果与状态回执。" },
      ],
    },
    {
      name: "语音服务",
      description: "语音通知与语音验证码。",
      endpoints: [
        { name: "发起语音呼叫", method: "POST", desc: "发起语音通知或验证码呼叫。" },
        { name: "查询呼叫状态", method: "GET", desc: "查询呼叫结果与录音地址。" },
      ],
    },
    {
      name: "5G 富媒体消息",
      description: "富媒体卡片消息发送与模板管理。",
      endpoints: [
        { name: "发送富媒体消息", method: "POST", desc: "发送富媒体卡片消息。" },
        { name: "管理消息模板", method: "POST", desc: "创建、查询与更新消息模板。" },
      ],
    },
    {
      name: "号码认证",
      description: "一键登录与号码验证。",
      endpoints: [
        { name: "获取认证 Token", method: "POST", desc: "获取本机号码认证 Token。" },
        { name: "验证号码", method: "POST", desc: "校验用户手机号码。" },
      ],
    },
  ],
  sdks: ["Java SDK", "Python SDK", "Go SDK", "Node.js SDK", "PHP SDK"],
};

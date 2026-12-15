"use client";

import { useState } from "react";
import { site } from "@/content/site";

const demandTypes = [
  "企业短信",
  "语音服务",
  "5G 富媒体消息",
  "国际通信",
  "智能通信（AI+）",
  "行业解决方案",
  "其他",
];

const inputClass =
  "w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-ink placeholder:text-slate-400 transition-colors duration-200 hover:border-slate-400 focus:border-brand-500 focus:ring-4 focus:ring-brand-100 focus:outline-none";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "");
    const company = String(data.get("company") ?? "");
    const contact = String(data.get("contact") ?? "");
    const type = String(data.get("type") ?? "");
    const message = String(data.get("message") ?? "");

    const subject = `官网咨询：${type}（${name}）`;
    const body = [
      `姓名：${name}`,
      `公司：${company || "未填写"}`,
      `联系方式：${contact}`,
      `需求类型：${type}`,
      "",
      `需求描述：${message || "未填写"}`,
    ].join("\n");

    window.location.href = `mailto:${site.contact.sales}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-8 text-center" role="status">
        <p className="text-lg font-semibold text-emerald-700">咨询信息已生成</p>
        <p className="mt-2 text-sm text-emerald-600">
          请在你的邮件客户端中发送即可。如未弹出邮件窗口，也可直接发送邮件至 {site.contact.sales}，或致电 {site.contact.phone}。
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-ink">
            姓名 <span className="text-red-500" aria-hidden>*</span>
          </label>
          <input id="name" name="name" required className={inputClass} placeholder="你的姓名" />
        </div>
        <div>
          <label htmlFor="company" className="mb-1.5 block text-sm font-medium text-ink">
            公司名称
          </label>
          <input id="company" name="company" className={inputClass} placeholder="你所在的公司" />
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact" className="mb-1.5 block text-sm font-medium text-ink">
            联系方式 <span className="text-red-500" aria-hidden>*</span>
          </label>
          <input
            id="contact"
            name="contact"
            required
            className={inputClass}
            placeholder="手机号或邮箱"
          />
        </div>
        <div>
          <label htmlFor="type" className="mb-1.5 block text-sm font-medium text-ink">
            需求类型
          </label>
          <select id="type" name="type" className={inputClass}>
            {demandTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-ink">
          需求描述
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          className={inputClass}
          placeholder="请简要描述你的业务场景与需求"
        />
      </div>
      <button type="submit" className="btn-primary w-full sm:w-auto">
        提交咨询
      </button>
    </form>
  );
}

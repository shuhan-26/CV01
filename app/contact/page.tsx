import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDownLeft, ArrowUpRight, Mail, Phone } from "lucide-react";
import { CopyEmailButton } from "@/components/copy-email-button";

export const metadata: Metadata = {
  title: "联系",
  description: "通过邮件或电话联系编剧、故事策划郭姝涵，沟通创作与项目合作。",
};

const email = "shuhanguo@foxmail.com";

export default function ContactPage() {
  return (
    <main className="page-width detail-main contact-main">
      <section className="contact-panel">
        <p className="eyebrow">04 / 开始一段对话</p>
        <h1>
          想聊一个故事？
          <br />
          <em>从这里找到我。</em>
        </h1>
        <p className="contact-lede">
          项目开发、编剧合作、故事顾问，欢迎写信介绍你的想法与计划。
        </p>
        <div className="email-row">
          <Mail size={19} strokeWidth={1.5} />
          <a className="contact-email" href={`mailto:${email}`}>
            {email} <ArrowUpRight size={16} />
          </a>
        </div>
        <CopyEmailButton email={email} />
        <div className="contact-details">
          <a href="tel:+85265872072">
            <Phone size={15} />
            香港 <span>+852 6587 2072</span>
            <ArrowUpRight size={13} />
          </a>
          <a href="tel:+8613811322782">
            <Phone size={15} />
            中国内地 <span>+86 138 1132 2782</span>
            <ArrowUpRight size={13} />
          </a>
        </div>
        <span className="contact-scribble" aria-hidden="true">
          <ArrowDownLeft size={48} strokeWidth={1} />
          <small>LET&apos;S MAKE<br />A STORY</small>
        </span>
      </section>
      <div className="contact-return">
        <span>如果你刚好从这里开始</span>
        <Link href="/">
          回到故事开篇 <ArrowUpRight size={15} />
        </Link>
      </div>
    </main>
  );
}

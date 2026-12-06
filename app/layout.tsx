import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ReadingProgress } from "@/components/reading-progress";

export const metadata: Metadata = {
  title: {
    default: "郭姝涵｜编剧与故事策划",
    template: "%s｜郭姝涵",
  },
  description:
    "从纪录片、剧本编审到电影与剧集开发，沿着郭姝涵的工作经历、作品与正在发生的故事继续阅读。",
  openGraph: {
    title: "郭姝涵｜编剧与故事策划",
    description: "让故事从纸上，走到观众面前。",
    locale: "zh_CN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" data-theme="dark" data-scroll-behavior="smooth">
      <body>
        <div className="site-shell">
          <ReadingProgress />
          <SiteHeader />
          {children}
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}

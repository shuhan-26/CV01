import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DevelopmentGallery } from "@/components/development-gallery";

export const metadata: Metadata = {
  title: "项目开发中",
  description: "郭姝涵正在开发中的电影与剧集项目；未公开剧照以明确标注的概念占位视觉呈现。",
};

export default function DevelopmentPage() {
  return (
    <main className="page-width detail-main">
      <header className="detail-heading">
        <p className="eyebrow">03 / 正在开发</p>
        <h1>
          正在发生的故事，
          <br />
          <em>还没有写到最后。</em>
        </h1>
        <p className="detail-lede">
          不同项目正在筹备、拍摄或写作中。对尚未公开的作品，我们以清晰标注的概念占位视觉呈现，不以虚构图片代替真实剧照。
        </p>
      </header>
      <div className="development-intro">
        <span className="live-dot" />
        <p>项目状态依照现有资料整理；制作进度可能随时间更新。</p>
      </div>
      <DevelopmentGallery />
      <div className="page-next">
        <span>有合适的合作方向？</span>
        <Link href="/contact/">
          联系我 <ArrowRight size={15} />
        </Link>
      </div>
    </main>
  );
}

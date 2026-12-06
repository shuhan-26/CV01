import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { WorkGallery } from "@/components/work-gallery";

export const metadata: Metadata = {
  title: "作品经历",
  description: "电影、剧集与出版作品选录。可按作品类别筛选，并查看作品档案分类图表。",
};

export default function WorksPage() {
  return (
    <main className="page-width detail-main">
      <header className="detail-heading">
        <p className="eyebrow">02 / 作品档案</p>
        <h1>
          故事的不同形状，
          <br />
          <em>都值得被认真写下。</em>
        </h1>
        <p className="detail-lede">
          院线电影、剧集与出版作品，记录不同阶段的创作与合作。
        </p>
      </header>
      <WorkGallery />
      <div className="page-next">
        <span>故事仍在继续</span>
        <Link href="/development/">
          查看开发中的项目 <ArrowRight size={15} />
        </Link>
      </div>
    </main>
  );
}

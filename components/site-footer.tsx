import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <Link className="footer-signature" href="/">
        <span>郭</span> 郭姝涵
      </Link>
      <p>编剧 · 故事策划 · 内容开发</p>
      <Link className="back-to-top" href="/#top">
        回到故事开篇 <ArrowUpRight size={14} />
      </Link>
      <small>© 2026 GUO SHUHAN</small>
    </footer>
  );
}

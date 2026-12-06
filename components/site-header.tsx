"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navigation } from "@/lib/portfolio";

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label="郭姝涵，返回首页">
        <span className="brand-mark">郭</span>
        <span>郭姝涵</span>
      </Link>
      <nav
        className={`main-nav${menuOpen ? " is-open" : ""}`}
        id="primary-navigation"
        aria-label="主导航"
      >
        {navigation.map((item) => {
          const isActive =
            item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          return (
            <Link
              className={`nav-link${isActive ? " is-active" : ""}`}
              href={item.href}
              key={item.href}
              aria-current={isActive ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="header-actions">
        <Link className="header-cta" href="/contact/">
          合作联系 <ArrowUpRight size={15} />
        </Link>
        <button
          className="icon-button menu-toggle"
          type="button"
          aria-label={menuOpen ? "关闭导航菜单" : "打开导航菜单"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((value) => !value)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
    </header>
  );
}

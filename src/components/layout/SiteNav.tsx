"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export const TABS = [
  { href: "/", index: "01", label: "发现", latin: "INDEX" },
  { href: "/compare", index: "02", label: "对照", latin: "COMPARE" },
  { href: "/timeline", index: "03", label: "时间线", latin: "TIMELINE" },
  { href: "/resources", index: "04", label: "资源", latin: "LIBRARY" },
  { href: "/ask", index: "05", label: "查找", latin: "LOOKUP" },
] as const;

export function isCurrentPath(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/" || pathname.startsWith("/tracks");
  return pathname === href || pathname.startsWith(href + "/");
}

/** Rail navigation: the same five real routes as the topbar, numbered for the index. */
export function SiteNav() {
  const pathname = usePathname();

  return (
    <aside className="d3-rail" aria-label="站点索引">
      <Link href="/" className="d3-rail__mark" aria-label="世界线首页">
        世
      </Link>
      <p className="d3-rail__label">WORLDLINE / PATH ATLAS</p>
      <nav className="d3-rail__index" aria-label="主导航">
        {TABS.map((tab) => (
          <Link
            key={tab.href}
            href={tab.href}
            aria-current={isCurrentPath(pathname, tab.href) ? "page" : undefined}
            aria-label={tab.label + " · " + tab.latin}
          >
            {tab.index}
          </Link>
        ))}
      </nav>
      <span className="d3-rail__status" aria-hidden="true" />
    </aside>
  );
}

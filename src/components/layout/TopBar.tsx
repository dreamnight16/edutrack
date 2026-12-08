"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SunMoon } from "lucide-react";
import { SITE } from "@/lib/site";
import { isCurrentPath, TABS } from "./SiteNav";

export function TopBar() {
  const pathname = usePathname();

  return (
    <header className="d3-topbar">
      <Link href="/" className="d3-topbar__brand">
        {SITE.name}
        <span>{SITE.latinName} / PATH ATLAS</span>
      </Link>
      <nav className="d3-topbar__nav" aria-label="页面">
        {TABS.map((tab) => (
          <Link
            key={tab.href}
            href={tab.href}
            className="d3-topbar__link"
            aria-current={isCurrentPath(pathname, tab.href) ? "page" : undefined}
          >
            {tab.label}
          </Link>
        ))}
      </nav>
      <span className="d3-topbar__spacer" />
      <span className="d3-topbar__meta">STATIC · v{SITE.dataVersion}</span>
      <button
        type="button"
        className="d3-btn d3-btn--ghost d3-btn--sm d3-btn--icon"
        data-theme-toggle
        data-tooltip="切换纸张 / 终端主题"
        aria-label="切换纸张或终端主题"
      >
        <SunMoon size={15} aria-hidden="true" />
      </button>
    </header>
  );
}

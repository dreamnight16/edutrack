import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { SiteNav } from "@/components/layout/SiteNav";
import { TopBar } from "@/components/layout/TopBar";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    default: "世界线 · 升学赛道图鉴",
    template: "%s · 世界线",
  },
  description:
    "把竞赛、强基、综合评价三条升学赛道的节点、资源与适合条件摊开对照。数据来自仓库内置静态文件。",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN" data-theme="paper">
      <head>
        <link rel="stylesheet" href="/vendor/dndl3/tokens.css" />
        <link rel="stylesheet" href="/vendor/dndl3/dndl.css" />
      </head>
      <body className="d3-app">
        <a className="d3-skip-link" href="#main">
          跳到主内容
        </a>
        <SiteNav />
        <div className="d3-frame">
          <TopBar />
          <main id="main">
            <div className="d3-page ed-page">{children}</div>
          </main>
          <footer className="ed-foot">
            <p>
              {SITE.latinName} / PATH ATLAS · 升学赛道图鉴
            </p>
            <p>
              STATIC DATA v{SITE.dataVersion} · DNDL 3.0
            </p>
          </footer>
        </div>
        <Script src="/vendor/dndl3/js/dndl.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}

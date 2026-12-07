import type { Metadata } from 'next';
import './globals.css';
import { SiteNav } from '@/components/layout/SiteNav';
import { TopBar } from '@/components/layout/TopBar';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: {
    default: `${SITE.name} — 看见同龄人的路`,
    template: `%s · ${SITE.name}`,
  },
  description:
    '全国各地高中生在走什么路、用什么资源、什么时候做什么。数据来自仓库内置的静态文件，打破信息差。',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN" data-product="lab" data-expression="expressive">
      <head>
        {/* DNDL 2.0.0 — vendored byte-for-byte, see public/vendor/dndl/VERSION. */}
        <link rel="stylesheet" href="/vendor/dndl/css/dndl.css" />
        <script src="/vendor/dndl/js/dndl.js" defer />
      </head>
      <body>
        <a className="skip" href="#main">
          跳到主要内容
        </a>
        <div className="d-shell">
          <SiteNav />
          <div className="d-stage">
            <TopBar />
            <main id="main" className="d-main" tabIndex={-1}>
              <div className="d-page ed-page">{children}</div>
            </main>
            <footer className="ed-foot">
              <div>
                <p className="mono">WORLDLINE / PATH ATLAS</p>
                <p>高中生升学路径图鉴。静态数据，随代码版本发布。</p>
              </div>
              <div className="ed-foot__meta">
                <span>DATA {SITE.dataVersion}</span>
                <span>DNDL 2.0</span>
              </div>
            </footer>
          </div>
        </div>
      </body>
    </html>
  );
}

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="ed-404">
      <p className="d3-kicker">404 · NOT FOUND</p>
      <h1 className="d3-page-title">这条世界线不存在</h1>
      <p className="d3-lede d3-page-lede">
        链接可能已经失效，或者这条赛道还没有被收录。已经收录的赛道可以从总览进去。
      </p>
      <div className="ed-actions">
        <Link href="/" className="d3-btn">
          回到全部赛道 <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
        <Link href="/resources" className="d3-btn d3-btn--outline">
          打开资源库
        </Link>
      </div>
    </div>
  );
}

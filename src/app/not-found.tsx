import Link from 'next/link';
import { Icon } from '@/components/shared/Icon';

export default function NotFound() {
  return (
    <div className="ed-404">
      <p className="ed-kicker">404 · 页面不存在</p>
      <h1 className="ed-404__title">这条世界线不存在</h1>
      <p className="ed-404__text">
        链接可能已经失效，或者这条赛道还没有被收录。已经收录的赛道可以从总览进去。
      </p>
      <div className="ed-actions">
        <Link href="/" className="dndl-btn dndl-btn--primary">
          回到全部赛道
          <Icon name="arrow-right" />
        </Link>
        <Link href="/resources" className="dndl-btn dndl-btn--outline">
          打开资源库
          <Icon name="arrow-right" />
        </Link>
      </div>
    </div>
  );
}

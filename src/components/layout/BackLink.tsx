'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';

interface BackLinkProps {
  href: string;
  label: string;
}

/**
 * When the visitor arrived from inside the site we go back through session
 * history so the previous list, its filters and its scroll position survive.
 * A real href stays on the element for new tabs and deep links.
 */
export function BackLink({ href, label }: BackLinkProps) {
  const router = useRouter();
  const [fromSite, setFromSite] = useState(false);

  useEffect(() => {
    if (!document.referrer) return;
    try {
      setFromSite(new URL(document.referrer).origin === window.location.origin);
    } catch {
      setFromSite(false);
    }
  }, []);

  return (
    <Link
      href={href}
      className="ed-back"
      onClick={(event) => {
        if (!fromSite) return;
        event.preventDefault();
        router.back();
      }}
    >
      <ArrowLeft size={14} aria-hidden="true" />
      {label}
    </Link>
  );
}

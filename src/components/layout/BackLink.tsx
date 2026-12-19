'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Icon } from '@/components/shared/Icon';

interface BackLinkProps {
  href: string;
  label: string;
}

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
      <Icon name="chevron-left" />
      {label}
    </Link>
  );
}

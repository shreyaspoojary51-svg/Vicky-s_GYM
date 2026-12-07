'use client';

import React, { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

export function RouteAnnouncer() {
  const pathname = usePathname();
  const [announcement, setAnnouncement] = useState('');

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const heading = document.querySelector('main h1');
      const pageName = heading?.textContent?.trim() || document.title.split('|')[0]?.trim() || 'Page';
      setAnnouncement(`${pageName} loaded`);
    }, 80);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  return (
    <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
      {announcement}
    </div>
  );
}

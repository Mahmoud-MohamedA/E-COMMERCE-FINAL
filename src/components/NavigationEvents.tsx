'use client';

import { useEffect } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { useUI } from '@/context/UIContext';

export function NavigationEvents() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { hideLoader } = useUI();

  useEffect(() => {
    // Hide navigation loader when URL changes (page loaded)
    hideLoader('navigation');
  }, [pathname, searchParams, hideLoader]);

  // This component doesn't render any visible HTML
  return null;
}
"use client";
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

// The Meta Pixel base code (app/layout.jsx) sends PageView once, for the page the
// visitor lands on. Next.js changes pages without a full reload, so send a PageView
// for every later client-side navigation too.
export default function MetaPixelPageView() {
  const pathname = usePathname();
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false; // landing page is tracked by the base code
      return;
    }
    // fbq is undefined until the lazily loaded pixel has run; the base code then
    // tracks whatever page the visitor is on, so nothing is lost.
    if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
      window.fbq('track', 'PageView');
    }
  }, [pathname]);

  return null;
}

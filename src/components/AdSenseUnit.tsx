import React, { useEffect, useRef } from 'react';

declare global {
  interface Window {
    adsbygoogle?: Record<string, unknown>[];
  }
}

interface AdSenseUnitProps {
  className?: string;
}

/**
 * Reusable Google AdSense ad unit ("ad 2", slot 6406217436).
 * Reserves a strict fixed-height block container to prevent Cumulative Layout Shift (CLS)
 * and waits for a non-zero layout width before calling adsbygoogle.push({}) to prevent
 * `TagError: adsbygoogle.push() error: No slot size for availableWidth=0`.
 */
export const AdSenseUnit: React.FC<AdSenseUnitProps> = ({ className = '' }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const insRef = useRef<HTMLModElement | null>(null);
  const initializedRef = useRef<boolean>(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const insElement = insRef.current;
    const containerElement = containerRef.current;
    if (!insElement || !containerElement) return;

    let cancelled = false;
    let rafId: number | null = null;
    let resizeObserver: ResizeObserver | null = null;

    const tryPushAd = () => {
      if (cancelled || initializedRef.current) return;

      if (
        insElement.getAttribute('data-adsbygoogle-status') ||
        insElement.getAttribute('data-ad-status')
      ) {
        initializedRef.current = true;
        return;
      }

      const availableWidth =
        containerElement.offsetWidth ||
        insElement.offsetWidth ||
        containerElement.getBoundingClientRect().width;

      // Only push to AdSense once the slot container has a laid-out width > 0
      if (availableWidth > 0) {
        initializedRef.current = true;
        if (resizeObserver) {
          resizeObserver.disconnect();
          resizeObserver = null;
        }
        try {
          (window.adsbygoogle = window.adsbygoogle || []).push({});
        } catch {
          // Safely ignore ad blocker or AdSense TagError exceptions
        }
      }
    };

    // Check on next animation frame after layout settles
    rafId = window.requestAnimationFrame(() => {
      tryPushAd();
      if (!initializedRef.current && !cancelled && typeof ResizeObserver !== 'undefined') {
        resizeObserver = new ResizeObserver(() => {
          tryPushAd();
        });
        resizeObserver.observe(containerElement);
      }
    });

    return () => {
      cancelled = true;
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      if (resizeObserver) {
        resizeObserver.disconnect();
      }
    };
  }, []);

  return (
    <aside
      aria-label="Advertisement"
      className={`w-full max-w-4xl mx-auto px-4 sm:px-6 md:px-12 my-8 overflow-hidden min-h-[250px] sm:min-h-[120px] md:min-h-[100px] block bg-[#F9FAFB]/60 rounded-2xl border border-[#E5E7EB]/60 ${className}`.trim()}
    >
      <div
        ref={containerRef}
        className="w-full min-h-[250px] sm:min-h-[120px] md:min-h-[90px] overflow-hidden block"
      >
        <ins
          ref={insRef}
          className="adsbygoogle block w-full"
          style={{ display: 'block', width: '100%', minWidth: '250px', minHeight: '90px' }}
          data-ad-client="ca-pub-6848191601714172"
          data-ad-slot="6406217436"
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      </div>
    </aside>
  );
};

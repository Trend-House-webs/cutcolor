import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const ADSENSE_SRC =
  'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6848191601714172';

function scheduleDeferredAdSense(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  let loaded = false;
  const interactionEvents = ['pointerdown', 'scroll', 'keydown', 'touchstart'] as const;

  const cleanupListeners = () => {
    for (const evt of interactionEvents) {
      window.removeEventListener(evt, loadAdSense);
    }
  };

  function loadAdSense() {
    if (loaded) return;
    loaded = true;
    cleanupListeners();

    if (document.querySelector('script[src*="pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]')) {
      return;
    }

    const script = document.createElement('script');
    script.async = true;
    script.src = ADSENSE_SRC;
    script.crossOrigin = 'anonymous';
    document.head.appendChild(script);
  }

  for (const evt of interactionEvents) {
    window.addEventListener(evt, loadAdSense, { once: true, passive: true });
  }

  // Fallback timeout after initial paint and LCP settle
  window.setTimeout(loadAdSense, 3500);
}

const container = document.getElementById('root')!;

// Use hydrateRoot if prerendered HTML exists from static build, otherwise createRoot
if (container.hasChildNodes()) {
  hydrateRoot(container, <App />);
} else {
  createRoot(container).render(<App />);
}

scheduleDeferredAdSense();

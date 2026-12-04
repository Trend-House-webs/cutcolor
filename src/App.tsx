/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useState } from 'react';
import { FaqSection } from './components/FaqSection';
import { AdSenseUnit } from './components/AdSenseUnit';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { EdgeCaseComparison } from './components/EdgeCaseComparison';
import type { LegalDocType } from './components/LegalPages';
import { ShowcaseSection } from './components/ShowcaseSection';
import { UseCasesSection, UseCaseType } from './components/UseCasesSection';
import { DEFAULT_EDITOR_IMAGE, NEUTRAL_ID_SAMPLE, SAMPLE_IMAGES } from './data/samples';
import { EDITORIAL_ROUTES } from './config/editorial';
import { ImageData, ViewState } from './types';
import type { ProgressCallbackData } from './utils/imageProcessing';
import { validateUploadFile } from './utils/fileValidation';

const VIEW_TO_ROUTE_PATH: Partial<Record<ViewState, string>> = {
  home: '/',
  editor: '/',
  'how-it-works': '/how-it-works',
  'transparent-png-guide': '/how-to-make-a-background-transparent',
  'white-background-guide': '/white-background-for-product-photos',
  'change-color-guide': '/change-photo-background-color',
  about: '/about',
  contact: '/contact',
  privacy: '/privacy',
  terms: '/terms',
};

// Lazy-loaded modals and route components to eliminate unused JS on initial page load
const LazyProcessingModal = React.lazy(() =>
  import('./components/Modals').then(m => ({ default: m.ProcessingModal }))
);
const LazyErrorModal = React.lazy(() =>
  import('./components/Modals').then(m => ({ default: m.ErrorModal }))
);
const LazyInfoModal = React.lazy(() =>
  import('./components/Modals').then(m => ({ default: m.InfoModal }))
);
const LazyLegalModal = React.lazy(() =>
  import('./components/LegalPages').then(m => ({ default: m.LegalModal }))
);
const LazyEditorWorkspace = React.lazy(() =>
  import('./components/EditorWorkspace').then(m => ({ default: m.EditorWorkspace }))
);
const LazyPrivacyPage = React.lazy(() =>
  import('./pages/PrivacyPage').then(m => ({ default: m.PrivacyPage }))
);
const LazyTermsPage = React.lazy(() =>
  import('./pages/TermsPage').then(m => ({ default: m.TermsPage }))
);
const LazyAboutPage = React.lazy(() =>
  import('./pages/AboutPage').then(m => ({ default: m.AboutPage }))
);
const LazyContactPage = React.lazy(() =>
  import('./pages/ContactPage').then(m => ({ default: m.ContactPage }))
);
const LazyHowItWorksPage = React.lazy(() =>
  import('./pages/HowItWorksPage').then(m => ({ default: m.HowItWorksPage }))
);
const LazyTransparentPngGuidePage = React.lazy(() =>
  import('./pages/TransparentPngGuidePage').then(m => ({ default: m.TransparentPngGuidePage }))
);
const LazyWhiteBackgroundGuidePage = React.lazy(() =>
  import('./pages/WhiteBackgroundGuidePage').then(m => ({ default: m.WhiteBackgroundGuidePage }))
);
const LazyChangeColorGuidePage = React.lazy(() =>
  import('./pages/ChangeColorGuidePage').then(m => ({ default: m.ChangeColorGuidePage }))
);

// SSR / Prerender synchronous component cache populated only during static build prerendering
const ssrPageCache: Partial<Record<ViewState, React.ComponentType<any>>> = {};

export async function preloadAllRoutesForSSR(): Promise<void> {
  const [
    privacyMod,
    termsMod,
    aboutMod,
    contactMod,
    howItWorksMod,
    transparentGuideMod,
    whiteBgGuideMod,
    changeColorGuideMod,
  ] = await Promise.all([
    import('./pages/PrivacyPage'),
    import('./pages/TermsPage'),
    import('./pages/AboutPage'),
    import('./pages/ContactPage'),
    import('./pages/HowItWorksPage'),
    import('./pages/TransparentPngGuidePage'),
    import('./pages/WhiteBackgroundGuidePage'),
    import('./pages/ChangeColorGuidePage'),
  ]);

  ssrPageCache['privacy'] = privacyMod.PrivacyPage;
  ssrPageCache['terms'] = termsMod.TermsPage;
  ssrPageCache['about'] = aboutMod.AboutPage;
  ssrPageCache['contact'] = contactMod.ContactPage;
  ssrPageCache['how-it-works'] = howItWorksMod.HowItWorksPage;
  ssrPageCache['transparent-png-guide'] = transparentGuideMod.TransparentPngGuidePage;
  ssrPageCache['white-background-guide'] = whiteBgGuideMod.WhiteBackgroundGuidePage;
  ssrPageCache['change-color-guide'] = changeColorGuideMod.ChangeColorGuidePage;
}

interface AppProps {
  initialView?: ViewState;
}

export default function App({ initialView }: AppProps = {}) {
  const getInitialView = (): ViewState => {
    if (initialView) return initialView;
    if (typeof window !== 'undefined' && window.location) {
      const path = window.location.pathname.replace(/\/$/, '');
      if (path === '' || path === '/index.html') return 'home';
      if (path === '/privacy') return 'privacy';
      if (path === '/terms') return 'terms';
      if (path === '/about') return 'about';
      if (path === '/contact') return 'contact';
      if (path === '/how-it-works') return 'how-it-works';
      if (
        path === '/how-to-make-a-background-transparent' ||
        path === '/guides/transparent-png'
      ) {
        return 'transparent-png-guide';
      }
      if (
        path === '/white-background-for-product-photos' ||
        path === '/guides/white-product-background'
      ) {
        return 'white-background-guide';
      }
      if (
        path === '/change-photo-background-color' ||
        path === '/guides/change-background-color'
      ) {
        return 'change-color-guide';
      }
      return 'not-found';
    }
    return 'home';
  };

  const [currentView, setCurrentView] = useState<ViewState>(getInitialView);
  const [currentImage, setCurrentImage] = useState<ImageData>(DEFAULT_EDITOR_IMAGE);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [processingTitle, setProcessingTitle] = useState<string>('Preparing background remover...');
  const [processingSubtitle, setProcessingSubtitle] = useState<string>(
    'Loading AI neural segmentation model in browser memory...'
  );
  const [processingPercent, setProcessingPercent] = useState<number | undefined>(undefined);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [infoModal, setInfoModal] = useState<{
    isOpen: boolean;
    title: string;
    content: string;
  }>({
    isOpen: false,
    title: '',
    content: '',
  });
  const [legalModal, setLegalModal] = useState<{
    isOpen: boolean;
    docType: LegalDocType;
  }>({
    isOpen: false,
    docType: 'privacy',
  });

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const customBlobUrlsRef = useRef<string[]>([]);
  const uploadOpIdRef = useRef<number>(0);

  // Sync runtime head <title> and <meta name="description"> with EDITORIAL_ROUTES
  React.useEffect(() => {
    const routePath = VIEW_TO_ROUTE_PATH[currentView];
    const meta = routePath ? EDITORIAL_ROUTES[routePath] : undefined;
    if (meta && typeof document !== 'undefined') {
      document.title = meta.title;
      const descEl = document.querySelector('meta[name="description"]');
      if (descEl) {
        descEl.setAttribute('content', meta.description);
      }
    }
  }, [currentView]);

  // Sync view state with browser Back/Forward navigation
  React.useEffect(() => {
    const handlePopState = () => {
      setCurrentView(getInitialView());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Cleanup object URLs on unmount
  React.useEffect(() => {
    return () => {
      customBlobUrlsRef.current.forEach(url => {
        try {
          URL.revokeObjectURL(url);
        } catch {
          // Ignore
        }
      });
    };
  }, []);

  const handleFileUpload = async (file: File) => {
    if (isProcessing) return; // Prevent duplicate concurrent requests

    // 1. Validate file (size, format, integrity)
    const validation = await validateUploadFile(file);
    if (!validation.valid) {
      setErrorMessage(validation.error || 'Invalid file uploaded.');
      return;
    }

    const opId = ++uploadOpIdRef.current;

    try {
      setErrorMessage(null);
      setIsProcessing(true);
      setProcessingTitle('Preparing background remover...');
      setProcessingSubtitle('Loading client-side AI model assets...');
      setProcessingPercent(undefined);

      const onProgress = (data: ProgressCallbackData) => {
        if (uploadOpIdRef.current !== opId) return;
        if (data.stage === 'preparing') {
          setProcessingTitle(data.message);
          setProcessingSubtitle('Downloading and caching neural model weights...');
        } else {
          setProcessingTitle(data.message);
          setProcessingSubtitle('Segmenting subject from background with alpha precision...');
        }
        setProcessingPercent(data.percent);
      };

      // 2. Run real AI background removal in the browser (dynamically imported on demand)
      const { removeImageBackgroundAI } = await import('./utils/imageProcessing');
      const result = await removeImageBackgroundAI(file, onProgress);

      if (uploadOpIdRef.current !== opId) {
        if (result.cutoutUrl.startsWith('blob:')) URL.revokeObjectURL(result.cutoutUrl);
        if (result.originalUrl.startsWith('blob:')) URL.revokeObjectURL(result.originalUrl);
        return;
      }

      // Clean up previous custom blob URLs to conserve browser memory
      if (currentImage.isCustomUpload) {
        if (currentImage.cutoutUrl?.startsWith('blob:')) {
          try {
            URL.revokeObjectURL(currentImage.cutoutUrl);
          } catch {}
        }
        if (currentImage.originalUrl?.startsWith('blob:')) {
          try {
            URL.revokeObjectURL(currentImage.originalUrl);
          } catch {}
        }
      }

      customBlobUrlsRef.current.push(result.cutoutUrl);
      if (result.originalUrl.startsWith('blob:')) {
        customBlobUrlsRef.current.push(result.originalUrl);
      }

      const newImageData: ImageData = {
        id: `upload-${Date.now()}`,
        name: file.name,
        sizeStr: `${Math.max(0.1, file.size / (1024 * 1024)).toFixed(1)} MB`,
        dimensionsStr: `${result.width}×${result.height}`,
        cutoutUrl: result.cutoutUrl,
        originalUrl: result.originalUrl,
        isCustomUpload: true,
      };

      setCurrentImage(newImageData);
      setIsProcessing(false);
      setCurrentView('editor');
    } catch (err: unknown) {
      if (uploadOpIdRef.current !== opId) return;
      console.error('Error during background removal:', err);
      setIsProcessing(false);
      const msg = err instanceof Error ? err.message : 'An unexpected error occurred during processing.';
      setErrorMessage(msg);
    }
  };

  /**
   * Loads a sample image file and passes it through the real background-removal pipeline.
   * If there is an external network delay fetching model weights, it gracefully opens the
   * verified sample cutout in the editor so the user is never left stuck.
   */
  const handleSelectSample = async (sample: ImageData) => {
    if (isProcessing) return;

    try {
      const response = await fetch(sample.originalUrl);
      if (!response.ok) {
        throw new Error(`Failed to load sample image: ${response.statusText}`);
      }
      const blob = await response.blob();
      const file = new File([blob], sample.name, { type: blob.type || 'image/jpeg' });

      await handleFileUpload(file);
    } catch (err: unknown) {
      console.warn('Sample background removal notice:', err);
      setCurrentImage({ ...sample, id: `${sample.id}-${Date.now()}` });
      setCurrentView('editor');
      setIsProcessing(false);
    }
  };

  const handleSelectUseCase = (type: UseCaseType) => {
    switch (type) {
      case 'profile':
        handleSelectSample(SAMPLE_IMAGES[0]); // Male portrait headshot
        break;
      case 'ecommerce':
        handleSelectSample(SAMPLE_IMAGES[1]); // Product headphones
        break;
      case 'id':
        handleSelectSample(NEUTRAL_ID_SAMPLE); // Neutral ID portrait
        break;
      case 'social':
        handleSelectSample(SAMPLE_IMAGES[2]); // Casual male portrait
        break;
      default:
        handleSelectSample(SAMPLE_IMAGES[0]);
    }
  };

  const handleTriggerUpload = () => {
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    fileInputRef.current?.click();
  };

  const handleOpenHelpModal = () => {
    setInfoModal({
      isOpen: true,
      title: 'How to use CutColor',
      content:
        '1. Upload an image: Drag and drop any JPG, PNG, or WebP photo (up to 10 MB), or test with a sample photo.\n\n2. Automatic AI Segmentation: The browser-compatible AI model runs locally on your device to isolate the subject and create a 32-bit alpha transparency mask.\n\n3. Choose Solid Colors: Select from 17 curated color presets or enter any custom HEX value to preview instantly behind the subject.\n\n4. Real Export: Download full-resolution transparent PNG or solid-colored JPG with zero watermarks.',
    });
  };

  const handleOpenLegalModal = (docType: LegalDocType) => {
    setLegalModal({
      isOpen: true,
      docType,
    });
  };

  const navigateHome = () => {
    if (typeof window !== 'undefined' && window.history) {
      window.history.pushState({}, '', '/');
    }
    setCurrentView('home');
  };

  const sharedPageProps = {
    onNavigateHome: navigateHome,
    onTriggerUpload: handleTriggerUpload,
    onOpenHelpModal: handleOpenHelpModal,
  };

  const renderRouteView = () => {
    const PreloadedComponent = ssrPageCache[currentView];
    if (PreloadedComponent) {
      return <PreloadedComponent {...sharedPageProps} />;
    }

    const suspenseFallback = (
      <div className="min-h-screen bg-white flex items-center justify-center text-[#6B7280] text-[14px]">
        Loading page...
      </div>
    );

    switch (currentView) {
      case 'privacy':
        return (
          <React.Suspense fallback={suspenseFallback}>
            <LazyPrivacyPage {...sharedPageProps} />
          </React.Suspense>
        );
      case 'terms':
        return (
          <React.Suspense fallback={suspenseFallback}>
            <LazyTermsPage {...sharedPageProps} />
          </React.Suspense>
        );
      case 'about':
        return (
          <React.Suspense fallback={suspenseFallback}>
            <LazyAboutPage {...sharedPageProps} />
          </React.Suspense>
        );
      case 'contact':
        return (
          <React.Suspense fallback={suspenseFallback}>
            <LazyContactPage {...sharedPageProps} />
          </React.Suspense>
        );
      case 'how-it-works':
        return (
          <React.Suspense fallback={suspenseFallback}>
            <LazyHowItWorksPage {...sharedPageProps} />
          </React.Suspense>
        );
      case 'transparent-png-guide':
        return (
          <React.Suspense fallback={suspenseFallback}>
            <LazyTransparentPngGuidePage {...sharedPageProps} />
          </React.Suspense>
        );
      case 'white-background-guide':
        return (
          <React.Suspense fallback={suspenseFallback}>
            <LazyWhiteBackgroundGuidePage {...sharedPageProps} />
          </React.Suspense>
        );
      case 'change-color-guide':
        return (
          <React.Suspense fallback={suspenseFallback}>
            <LazyChangeColorGuidePage {...sharedPageProps} />
          </React.Suspense>
        );
      case 'editor':
        return (
          <React.Suspense
            fallback={
              <div className="min-h-screen bg-white flex items-center justify-center text-[#6B7280]">
                Loading editor workspace...
              </div>
            }
          >
            <LazyEditorWorkspace
              currentImage={currentImage}
              onNavigateHome={navigateHome}
              onChangeImage={handleTriggerUpload}
            />
          </React.Suspense>
        );
      case 'not-found':
        return (
          <>
            <Header
              currentView={currentView}
              onNavigateHome={navigateHome}
              onTriggerUpload={handleTriggerUpload}
              onOpenHelpModal={handleOpenHelpModal}
            />
            <main className="flex-1 flex items-center justify-center py-16 px-4 bg-[#F9FAFB]">
              <div className="max-w-lg w-full bg-white p-8 rounded-2xl border border-[#E5E7EB] text-center space-y-5 shadow-xs">
                <div className="inline-flex items-center justify-center px-3 py-1 rounded-md bg-indigo-50 border border-indigo-200 text-[#4F46E5] font-mono text-[13px] font-semibold">
                  404 • Page Not Found
                </div>
                <h1 className="text-[28px] sm:text-[32px] font-headline font-bold text-[#111827]">
                  We couldn&apos;t find that page
                </h1>
                <p className="text-[15px] text-[#4B5563] leading-relaxed">
                  The URL you requested does not exist on CutColor. Return to our free browser-based background remover and BG color changer tool or browse our guides below.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <a
                    href="/"
                    onClick={e => {
                      e.preventDefault();
                      navigateHome();
                    }}
                    className="bg-[#4F46E5] hover:bg-[#4338CA] text-white text-[14px] font-semibold px-5 py-2.5 rounded-xl transition-colors"
                  >
                    Open Background Remover Tool
                  </a>
                  <a
                    href="/how-it-works"
                    className="bg-white hover:bg-[#F9FAFB] text-[#111827] border border-[#E5E7EB] text-[14px] font-semibold px-5 py-2.5 rounded-xl transition-colors"
                  >
                    How CutColor Works
                  </a>
                </div>
              </div>
            </main>
            <Footer onOpenLegalModal={handleOpenLegalModal} onNavigateHome={navigateHome} />
          </>
        );
      default:
        return (
          <>
            <Header
              currentView={currentView}
              onNavigateHome={() => setCurrentView('home')}
              onTriggerUpload={handleTriggerUpload}
              onOpenHelpModal={handleOpenHelpModal}
            />

            <main className="flex-1">
              <HeroSection
                onSelectSample={handleSelectSample}
                onFileUpload={handleFileUpload}
                fileInputRef={fileInputRef}
              />

              <HowItWorksSection />

              <EdgeCaseComparison />

              <ShowcaseSection />

              <UseCasesSection
                onSelectUseCase={handleSelectUseCase}
                onSelectCategory={catId => {
                  if (catId === 'profile' || catId === 'linkedin') handleSelectUseCase('profile');
                  else if (catId === 'ecommerce') handleSelectUseCase('ecommerce');
                  else if (catId === 'id' || catId === 'id-visa') handleSelectUseCase('id');
                  else if (catId === 'social') handleSelectUseCase('social');
                  else handleSelectUseCase('profile');
                }}
              />

              <AdSenseUnit />

              <FaqSection />

              {/* Mobile Bottom Floating Action Bar */}
              <div className="md:hidden sticky bottom-0 z-30 p-3 bg-white/95 backdrop-blur-md border-t border-[#E5E7EB] shadow-lg">
                <button
                  type="button"
                  onClick={handleTriggerUpload}
                  className="w-full h-11 bg-[#4F46E5] hover:bg-[#4338CA] active:bg-[#3730A3] text-white font-semibold rounded-xl flex items-center justify-center gap-2 active:scale-95 shadow-md shadow-[#4F46E5]/20 cursor-pointer"
                >
                  <svg
                    aria-hidden="true"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="shrink-0"
                  >
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="17 8 12 3 7 8" />
                    <line x1="12" x2="12" y1="3" y2="15" />
                  </svg>
                  <span>Upload Image Now</span>
                </button>
              </div>
            </main>

            <Footer
              onOpenLegalModal={handleOpenLegalModal}
              onNavigateHome={() => setCurrentView('home')}
            />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111827]">
      {/* Hidden global input for file selection */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/png, image/jpeg, image/webp"
        className="hidden"
        onChange={e => {
          if (e.target.files && e.target.files.length > 0) {
            handleFileUpload(e.target.files[0]);
          }
        }}
      />

      {renderRouteView()}

      {/* Global Processing State Modal — Loaded on demand */}
      {isProcessing && (
        <React.Suspense fallback={null}>
          <LazyProcessingModal
            isOpen={isProcessing}
            title={processingTitle}
            subtitle={processingSubtitle}
            percent={processingPercent}
            onCancel={() => {
              uploadOpIdRef.current += 1;
              setIsProcessing(false);
            }}
          />
        </React.Suspense>
      )}

      {/* Global Error Modal — Loaded on demand */}
      {!!errorMessage && (
        <React.Suspense fallback={null}>
          <LazyErrorModal
            isOpen={!!errorMessage}
            title="Processing Error"
            errorMessage={errorMessage || ''}
            onDismiss={() => setErrorMessage(null)}
            onRetry={() => {
              setErrorMessage(null);
              handleTriggerUpload();
            }}
          />
        </React.Suspense>
      )}

      {/* Info / Guide Modal — Loaded on demand */}
      {infoModal.isOpen && (
        <React.Suspense fallback={null}>
          <LazyInfoModal
            isOpen={infoModal.isOpen}
            title={infoModal.title}
            content={infoModal.content}
            onClose={() => setInfoModal(prev => ({ ...prev, isOpen: false }))}
          />
        </React.Suspense>
      )}

      {/* Comprehensive Legal Documentation Modal — Loaded on demand */}
      {legalModal.isOpen && (
        <React.Suspense fallback={null}>
          <LazyLegalModal
            isOpen={legalModal.isOpen}
            initialDoc={legalModal.docType}
            onClose={() => setLegalModal(prev => ({ ...prev, isOpen: false }))}
          />
        </React.Suspense>
      )}
    </div>
  );
}

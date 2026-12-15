import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PageLoader from './components/PageLoader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatsAndTrust from './components/StatsAndTrust';
import AboutSection from './components/AboutSection';
import ProductCatalog, { GallerySection } from './components/ProductCatalog';
import WhySharamed from './components/WhySharamed';
import GlobalCoverage from './components/GlobalCoverage';
import ReviewsAndPartners from './components/ReviewsAndPartners';
import ContactAndFooter from './components/ContactAndFooter';
import ImageLightbox from './components/ImageLightbox';
import { PRODUCTS } from './data/catalog';
import { useSeo } from './hooks/useSeo';

const VALID_PAGES = new Set(['home', 'about', 'products', 'gallery', 'reviews', 'contact']);

function getPageFromHash() {
  const raw = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (raw === 'about-us') return 'about';
  return VALID_PAGES.has(raw) ? raw : 'home';
}

const SECTION_SEO = {
  home: {
    title: 'Sharamed — Trusted Online Pharmacy | Authentic Doorstep Delivery',
    description:
      'Sharamed Online Pharmacy delivers 100% authentic, pharma-grade tested medications directly to your doorstep worldwide.'
  },
  about: {
    title: 'About Sharamed Pharmacy | Mission & Global Reach',
    description:
      'Learn about Sharamed Online Pharmacy — verified suppliers, quality standards, leadership, and worldwide shipping hubs.'
  },
  products: {
    title: 'Medications Catalog | Sharamed Online Pharmacy',
    description:
      'Browse 43 verified pharmaceutical product packs across Anxiety Care, Pain Management, Sleep Care, and Specialty lines.'
  },
  gallery: {
    title: '3D Product Photo Gallery | Sharamed Online Pharmacy',
    description:
      'Explore all 43 verified product packs in an interactive 3D concave gallery wall and click any photo to view details.'
  },
  reviews: {
    title: 'Customer Reviews & Partners | Sharamed Online Pharmacy',
    description:
      'Read verified patient testimonials and explore Sharamed accreditation & global courier partners.'
  },
  contact: {
    title: 'Contact & Place Order | Sharamed Online Pharmacy',
    description:
      'Submit your inquiry or speak with Sharamed 24/7 pharmacy desk for tracked worldwide delivery.'
  }
};

export default function App() {
  const [activePage, setActivePage] = useState(getPageFromHash);
  const [lightboxItem, setLightboxItem] = useState(null);
  const [prefilledProduct, setPrefilledProduct] = useState('');
  const [loaderOpen, setLoaderOpen] = useState(true);
  const [loaderRunKey, setLoaderRunKey] = useState(0);
  const [pageRenderKey, setPageRenderKey] = useState(0);
  const previousPageRef = useRef(activePage);

  useEffect(() => {
    const onHashChange = () => {
      const next = getPageFromHash();
      setActivePage(next);
      previousPageRef.current = next;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = id => {
    const nextPage = VALID_PAGES.has(id) ? id : 'home';
    setActivePage(nextPage);
    previousPageRef.current = nextPage;
    if (window.location.hash !== `#${nextPage}`) {
      window.location.hash = nextPage;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const triggerLogoLoader = useCallback(() => {
    previousPageRef.current = activePage;
    setLightboxItem(null);
    setLoaderRunKey(k => k + 1);
    setLoaderOpen(true);
  }, [activePage]);

  const handleLoaderComplete = useCallback(() => {
    const prevPage = previousPageRef.current || 'home';
    setLoaderOpen(false);
    setActivePage(prevPage);
    setPageRenderKey(k => k + 1);
    if (window.location.hash !== `#${prevPage}`) {
      window.location.hash = prevPage;
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const currentSeo = lightboxItem
    ? {
        title: `${lightboxItem.name} (${lightboxItem.strength}) | Sharamed Pharmacy`,
        description: lightboxItem.description,
        activeSection: activePage
      }
    : {
        ...SECTION_SEO[activePage],
        activeSection: activePage
      };

  useSeo(currentSeo);

  const handleInquireProduct = product => {
    setPrefilledProduct(`${product.name} (${product.strength})`);
    navigateTo('contact');
  };

  const renderPage = () => {
    switch (activePage) {
      case 'about':
        return (
          <>
            <AboutSection
              onOpenLogo={triggerLogoLoader}
              onScrollTo={navigateTo}
            />
            <GlobalCoverage />
          </>
        );
      case 'products':
        return (
          <ProductCatalog
            onOpenImage={item => setLightboxItem(item)}
            onInquireProduct={handleInquireProduct}
          />
        );
      case 'gallery':
        return <GallerySection onOpenImage={item => setLightboxItem(item)} />;
      case 'reviews':
        return <ReviewsAndPartners />;
      case 'contact':
        return null;
      case 'home':
      default:
        return (
          <>
            <Hero
              onOpenImage={item => setLightboxItem(item)}
              onScrollTo={navigateTo}
            />
            <StatsAndTrust onNavigate={navigateTo} />
            <WhySharamed onOpenImage={item => setLightboxItem(item || PRODUCTS[4])} />
          </>
        );
    }
  };

  return (
    <div id="top">
      <PageLoader
        visible={loaderOpen}
        runKey={loaderRunKey}
        onComplete={handleLoaderComplete}
      />
      <Navbar
        activeSection={activePage}
        onNavigate={navigateTo}
        onOpenLogo={triggerLogoLoader}
      />

      {!loaderOpen && (
        <AnimatePresence mode="wait">
          <motion.main
            key={`${activePage}-${pageRenderKey}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
          >
            {renderPage()}
            <ContactAndFooter
              prefilledProduct={prefilledProduct}
              onOpenLogo={triggerLogoLoader}
              onNavigate={navigateTo}
              showContact={activePage === 'contact'}
            />
          </motion.main>
        </AnimatePresence>
      )}

      <ImageLightbox
        activeItem={lightboxItem}
        items={PRODUCTS}
        onClose={() => setLightboxItem(null)}
        onSelect={item => setLightboxItem(item)}
        onInquire={handleInquireProduct}
      />
    </div>
  );
}

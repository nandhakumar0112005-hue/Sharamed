import { useState, useEffect } from 'react';
import PageLoader from './components/PageLoader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatsAndTrust from './components/StatsAndTrust';
import AboutSection from './components/AboutSection';
import ProductCatalog from './components/ProductCatalog';
import WhySharamed from './components/WhySharamed';
import GlobalCoverage from './components/GlobalCoverage';
import ReviewsAndPartners from './components/ReviewsAndPartners';
import ContactAndFooter from './components/ContactAndFooter';
import ImageLightbox from './components/ImageLightbox';
import { PRODUCTS } from './data/catalog';
import { useSeo } from './hooks/useSeo';

const LOGO_PREVIEW = {
  id: 'sharamed-emblem',
  name: 'Sharamed Official Emblem',
  genericName: 'Brand Identity',
  strength: 'Verified Dispensary',
  manufacturer: 'Sharamed Online Pharmacy',
  packInfo: 'Shield & Capsule Mark',
  image: '/images/sharamed-logo.webp',
  thumb: '/images/sharamed-logo.webp',
  alt: 'Sharamed Online Pharmacy official shield logo',
  description: 'Official Sharamed Pharmacy crest symbolizing clinical precision, safety, and global patient care.'
};

const SECTION_SEO = {
  home: {
    title: 'Sharamed — Trusted Online Pharmacy | Authentic Doorstep Delivery',
    description:
      'Sharamed Online Pharmacy delivers 100% authentic, pharma-grade tested medications directly to your doorstep worldwide.'
  },
  about: {
    title: 'About Sharamed Pharmacy | 58k+ Deliveries & Quality Promise',
    description:
      'Learn why 4,809+ satisfied customers trust Sharamed for authentic, tested medications and fast international courier delivery.'
  },
  products: {
    title: 'Medications Catalog | Sharamed Online Pharmacy',
    description:
      'Browse 41 verified pharmaceutical product packs across Anxiety Care, Pain Management, Sleep Care, and Specialty lines.'
  },
  gallery: {
    title: 'Verified Product Photo Gallery | Sharamed Online Pharmacy',
    description:
      'Inspect high-resolution product photos, blister strips, and factory packaging seals from Sharamed inventory.'
  },
  reviews: {
    title: 'Customer Reviews & Global Couriers | Sharamed Online Pharmacy',
    description:
      'Read verified patient testimonials and explore Sharamed global shipping partners including UPS, USPS, FedEx, and DHL.'
  },
  contact: {
    title: 'Contact & Place Order | Sharamed Online Pharmacy',
    description:
      'Submit your order inquiry or speak with Sharamed 24/7 pharmacy desk for tracked worldwide delivery.'
  }
};

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [lightboxItem, setLightboxItem] = useState(null);
  const [prefilledProduct, setPrefilledProduct] = useState('');

  useEffect(() => {
    const ids = ['home', 'about', 'about-us', 'products', 'gallery', 'reviews', 'contact'];
    const observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id === 'about-us' ? 'about' : entry.target.id);
          }
        }
      },
      { rootMargin: '-30% 0px -50% 0px', threshold: 0.05 }
    );

    ids.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const currentSeo = lightboxItem
    ? {
        title: `${lightboxItem.name} (${lightboxItem.strength}) | Sharamed Pharmacy`,
        description: lightboxItem.description,
        activeSection
      }
    : {
        ...SECTION_SEO[activeSection],
        activeSection
      };

  useSeo(currentSeo);

  const scrollToSection = id => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleInquireProduct = product => {
    setPrefilledProduct(`${product.name} (${product.strength})`);
    scrollToSection('contact');
  };

  return (
    <div id="top">
      <PageLoader />
      <Navbar
        activeSection={activeSection}
        onNavigate={setActiveSection}
        onOpenLogo={() => setLightboxItem(LOGO_PREVIEW)}
      />

      <main>
        <Hero
          onOpenImage={item => setLightboxItem(item)}
          onScrollTo={scrollToSection}
        />

        <StatsAndTrust />

        <AboutSection
          onOpenImage={item => setLightboxItem(item)}
          onOpenLogo={() => setLightboxItem(LOGO_PREVIEW)}
          onScrollTo={scrollToSection}
        />

        <ProductCatalog
          onOpenImage={item => setLightboxItem(item)}
          onInquireProduct={handleInquireProduct}
        />

        <WhySharamed onOpenImage={item => setLightboxItem(item || PRODUCTS[4])} />

        <GlobalCoverage />

        <ReviewsAndPartners />

        <ContactAndFooter
          prefilledProduct={prefilledProduct}
          onOpenLogo={() => setLightboxItem(LOGO_PREVIEW)}
        />
      </main>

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

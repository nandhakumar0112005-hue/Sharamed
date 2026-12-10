import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MapPin, ShieldCheck, ArrowRight, Menu, X, Images } from 'lucide-react';
import GlassSurface from './GlassSurface';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'products', label: 'Products' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'contact', label: 'Contact' }
];

export default function Navbar({ activeSection, onNavigate, onOpenLogo }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = id => {
    setMobileOpen(false);
    onNavigate(id);
    const targetId = id === 'about' ? 'about-us' : id;
    const el = document.getElementById(targetId) || document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {/* Top Info Bar matching medlives.in */}
      <div className="top-utility-bar">
        <div className="container top-utility-inner">
          <div className="top-utility-links">
            <a href="mailto:medlivespharmacy@gmail.com" className="top-utility-item">
              <Mail size={14} />
              <span>medlivespharmacy@gmail.com</span>
            </a>
            <span className="top-utility-item">
              <MapPin size={14} />
              <span>New York, NY • Chennai, India</span>
            </span>
          </div>
          <div className="top-utility-links">
            <span className="top-utility-item" style={{ color: '#0b3c49', fontWeight: 600 }}>
              <ShieldCheck size={15} style={{ color: '#8fb569' }} />
              <span>100% Authentic Pharma-Grade Stock • Fast Global Delivery</span>
            </span>
          </div>
        </div>
      </div>

      {/* Floating Sticky ReactBits GlassSurface Navbar */}
      <header
        style={{
          position: 'sticky',
          top: scrolled ? 10 : 0,
          zIndex: 60,
          padding: scrolled ? '0 16px' : '0',
          transition: 'padding 0.3s ease, top 0.3s ease'
        }}
      >
        <div className="container" style={{ padding: scrolled ? 0 : '0 20px' }}>
          <GlassSurface
            width="100%"
            height="auto"
            borderRadius={scrolled ? 22 : 0}
            borderWidth={0.05}
            brightness={62}
            opacity={0.94}
            blur={14}
            displace={0.45}
            backgroundOpacity={scrolled ? 0.62 : 0.85}
            saturation={1.35}
            distortionScale={-140}
            redOffset={0}
            greenOffset={8}
            blueOffset={16}
            className="glass-light"
            style={{
              boxShadow: scrolled
                ? '0 16px 40px rgba(11, 60, 73, 0.14)'
                : '0 4px 20px rgba(19, 35, 47, 0.06)',
              border: scrolled ? '1px solid rgba(255, 255, 255, 0.65)' : 'none',
              borderBottom: '1px solid rgba(227, 237, 245, 0.85)'
            }}
          >
            <nav
              aria-label="Primary Navigation"
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 16,
                padding: '6px 14px'
              }}
            >
              {/* Brand Logo (clickable to zoom in lightbox too!) */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={onOpenLogo}
                  title="Click to inspect Sharamed emblem"
                  style={{
                    border: '2px solid rgba(212, 175, 90, 0.5)',
                    padding: 0,
                    width: 48,
                    height: 48,
                    borderRadius: 14,
                    overflow: 'hidden',
                    background: '#0b3c49',
                    boxShadow: '0 6px 16px rgba(11, 60, 73, 0.22)'
                  }}
                >
                  <img
                    src="/images/sharamed-logo.webp"
                    alt="Sharamed Online Pharmacy Shield Logo"
                    decoding="async"
                    fetchPriority="high"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </motion.button>
                <a
                  href="#home"
                  onClick={e => {
                    e.preventDefault();
                    handleNav('home');
                  }}
                  style={{ display: 'flex', flexDirection: 'column' }}
                >
                  <span
                    style={{
                      fontFamily: "'Poppins', sans-serif",
                      fontWeight: 800,
                      fontSize: 21,
                      letterSpacing: '-0.3px',
                      color: '#0b3c49',
                      lineHeight: 1.05
                    }}
                  >
                    Sharamed
                  </span>
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 600,
                      letterSpacing: '1.4px',
                      textTransform: 'uppercase',
                      color: '#e12454'
                    }}
                  >
                    Online Pharmacy
                  </span>
                </a>
              </div>

              {/* Desktop Navigation */}
              <ul
                className="desktop-nav-links"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  listStyle: 'none',
                  gap: 6,
                  margin: 0,
                  padding: 0
                }}
              >
                {NAV_ITEMS.map(item => {
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={e => {
                          e.preventDefault();
                          handleNav(item.id);
                        }}
                        style={{
                          position: 'relative',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 5,
                          padding: '9px 15px',
                          borderRadius: 999,
                          fontFamily: "'Poppins', sans-serif",
                          fontSize: 14,
                          fontWeight: isActive ? 600 : 500,
                          color: isActive ? '#e12454' : '#223645',
                          background: isActive ? 'rgba(225, 36, 84, 0.08)' : 'transparent',
                          transition: 'all 0.25s ease'
                        }}
                      >
                        {item.id === 'gallery' && <Images size={14} />}
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>

              {/* CTA & Mobile Menu Toggle */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <button
                  type="button"
                  onClick={() => handleNav('contact')}
                  className="btn-med-primary desktop-nav-cta"
                >
                  <span className="btn-circle">
                    <ArrowRight size={16} />
                  </span>
                  <span>Place Order</span>
                </button>

                <button
                  type="button"
                  aria-label="Toggle Menu"
                  className="mobile-menu-btn"
                  onClick={() => setMobileOpen(prev => !prev)}
                  style={{
                    display: 'none',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 44,
                    height: 44,
                    borderRadius: 12,
                    border: '1px solid #d9e6f0',
                    background: '#ffffff',
                    color: '#223645'
                  }}
                >
                  {mobileOpen ? <X size={20} /> : <Menu size={20} />}
                </button>
              </div>
            </nav>
          </GlassSurface>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.22 }}
              style={{
                background: 'rgba(255, 255, 255, 0.96)',
                backdropFilter: 'blur(16px)',
                borderBottom: '1px solid #e3edf5',
                padding: '16px 20px 22px',
                boxShadow: '0 18px 36px rgba(19, 35, 47, 0.12)'
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {NAV_ITEMS.map(item => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={e => {
                      e.preventDefault();
                      handleNav(item.id);
                    }}
                    style={{
                      padding: '12px 14px',
                      borderRadius: 12,
                      fontFamily: "'Poppins', sans-serif",
                      fontWeight: 600,
                      color: activeSection === item.id ? '#e12454' : '#223645',
                      background: activeSection === item.id ? 'rgba(225, 36, 84, 0.08)' : 'transparent'
                    }}
                  >
                    {item.label}
                  </a>
                ))}
                <button
                  type="button"
                  onClick={() => handleNav('contact')}
                  className="btn-med-primary"
                  style={{ marginTop: 10, justifyContent: 'center' }}
                >
                  <span className="btn-circle">
                    <ArrowRight size={16} />
                  </span>
                  <span>Contact To Place Order</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Package,
  Building2,
  Pill,
  Truck,
  CheckCircle2
} from 'lucide-react';
import GlassSurface from './GlassSurface';

export default function ImageLightbox({
  activeItem,
  items,
  onClose,
  onSelect
}) {
  const [ zoom, setZoom ] = useState(1);

  useEffect(() => {
    setZoom(1);
    if (!activeItem || !items.length) return;
    const idx = items.findIndex(item => item.id === activeItem.id);
    if (idx >= 0) {
      const next = items[ (idx + 1) % items.length ];
      const prev = items[ (idx - 1 + items.length) % items.length ];
      if (next?.image) new Image().src = next.image;
      if (prev?.image) new Image().src = prev.image;
    }
  }, [ activeItem?.id, items ]);

  useEffect(() => {
    if (!activeItem) return undefined;
    const onKey = e => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') handleStep(1);
      if (e.key === 'ArrowLeft') handleStep(-1);
      if (e.key === '+' || e.key === '=') setZoom(z => Math.min(2.6, Number((z + 0.35).toFixed(2))));
      if (e.key === '-') setZoom(z => Math.max(1, Number((z - 0.35).toFixed(2))));
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  });

  if (!activeItem) return null;

  const currentIdx = items.findIndex(item => item.id === activeItem.id);

  const handleStep = dir => {
    if (!items.length || currentIdx === -1) return;
    const nextIdx = (currentIdx + dir + items.length) % items.length;
    onSelect(items[ nextIdx ]);
  };

  return (
    <AnimatePresence>
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={activeItem.name}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 120,
          background: 'rgba(5, 19, 27, 0.88)',
          backdropFilter: 'blur(16px)',
          display: 'grid',
          placeItems: 'center',
          padding: '20px'
        }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.28, ease: [ 0.22, 1, 0.36, 1 ] }}
          onClick={e => e.stopPropagation()}
          style={{
            width: '100%',
            maxWidth: 1120,
            maxHeight: '90vh',
            overflow: 'hidden',
            borderRadius: 28,
            background: 'linear-gradient(145deg, #071e29 0%, #0b3544 100%)',
            border: 'none',
            boxShadow: '0 32px 80px rgba(0, 0, 0, 0.6)'
          }}
        >
          {/* Split View: Frameless Image on Left Side, Laser-Reflected Details on Right Side */}
          <div className="lightbox-split-grid">
            {/* LEFT SIDE — Frameless Product Image + Laser Scanner & Mirror Reflection */}
            <div
              style={{
                position: 'relative',
                background: 'radial-gradient(circle at 50% 42%, #0a2a38 0%, #04131c 75%)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '26px 24px',
                minHeight: 380,
                maxHeight: '88vh',
                overflow: zoom > 1 ? 'auto' : 'hidden',
                scrollbarWidth: 'none',
                msOverflowStyle: 'none'
              }}
            >
              {/* Soft Ambient Laser Backlight */}
              <motion.div
                key={`aura-${activeItem.id}`}
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: [ 0.15, 0.45, 0.26 ], scale: [ 0.92, 1.05, 1 ] }}
                transition={{ duration: 1.2, ease: 'easeOut' }}
                style={{
                  position: 'absolute',
                  width: 320,
                  height: 320,
                  borderRadius: '50%',
                  background:
                    'radial-gradient(circle, rgba(56, 224, 248, 0.22) 0%, rgba(243, 212, 133, 0.1) 48%, transparent 72%)',
                  filter: 'blur(26px)',
                  pointerEvents: 'none'
                }}
              />

              {/* Frameless Clicked Product Image + Scanning Beam */}
              <div
                key={`scan-stage-${activeItem.id}`}
                style={{
                  position: 'relative',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  maxWidth: '100%',
                  overflow: 'hidden',
                  borderRadius: 14
                }}
              >
                <motion.img
                  key={activeItem.id}
                  initial={{ opacity: 0, scale: 0.94, filter: 'brightness(0.75)' }}
                  animate={{ opacity: 1, scale: 1, filter: 'brightness(1)' }}
                  transition={{ duration: 0.35, ease: [ 0.22, 1, 0.36, 1 ] }}
                  src={activeItem.image}
                  alt={activeItem.alt || activeItem.name}
                  onClick={() => setZoom(z => (z > 1 ? 1 : 1.75))}
                  style={{
                    display: 'block',
                    maxWidth: '100%',
                    maxHeight: zoom > 1 ? '76vh' : '58vh',
                    width: 'auto',
                    height: 'auto',
                    objectFit: 'contain',
                    borderRadius: 14,
                    transform: `scale(${zoom})`,
                    transformOrigin: 'center center',
                    transition: 'transform 0.25s ease',
                    cursor: zoom > 1 ? 'zoom-out' : 'zoom-in',
                    boxShadow: '0 18px 44px rgba(0, 0, 0, 0.45)'
                  }}
                />

                {/* Animated Laser Scanner Sweep Over Product Image */}
                {zoom === 1 && (
                  <motion.div
                    aria-hidden="true"
                    initial={{ top: '-12%', opacity: 0 }}
                    animate={{
                      top: [ '-8%', '102%', '10%' ],
                      opacity: [ 0, 1, 1, 0 ]
                    }}
                    transition={{
                      duration: 1.55,
                      times: [ 0, 0.45, 0.85, 1 ],
                      ease: 'easeInOut'
                    }}
                    style={{
                      position: 'absolute',
                      left: 0,
                      right: 0,
                      height: 46,
                      background:
                        'linear-gradient(180deg, rgba(56, 224, 248, 0) 0%, rgba(56, 224, 248, 0.24) 72%, rgba(125, 249, 255, 0.95) 95%, rgba(243, 212, 133, 0.8) 100%)',
                      borderBottom: '2px solid #9ff7ff',
                      boxShadow: '0 4px 18px rgba(56, 224, 248, 0.85)',
                      pointerEvents: 'none'
                    }}
                  />
                )}
              </div>

              {/* Glossy Mirror Reflection Underneath Clicked Product Image */}
              {zoom === 1 && (
                <motion.div
                  key={`mirror-${activeItem.id}`}
                  aria-hidden="true"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 0.34, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.15 }}
                  style={{
                    position: 'relative',
                    marginTop: 6,
                    maxWidth: '78%',
                    height: 68,
                    overflow: 'hidden',
                    pointerEvents: 'none',
                    WebkitMaskImage:
                      'linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.28) 45%, transparent 95%)',
                    maskImage:
                      'linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.28) 45%, transparent 95%)'
                  }}
                >
                  <img
                    src={activeItem.image}
                    alt=""
                    style={{
                      maxHeight: 150,
                      width: 'auto',
                      objectFit: 'contain',
                      borderRadius: 12,
                      transform: 'scaleY(-1)',
                      filter: 'blur(1.4px) saturate(1.15)',
                      opacity: 0.82
                    }}
                  />
                </motion.div>
              )}

              {/* Horizontal Laser Projection Beams Shooting from Image -> Details */}
              <div
                key={`beams-${activeItem.id}`}
                aria-hidden="true"
                className="lightbox-laser-bridge"
                style={{
                  position: 'absolute',
                  top: '50%',
                  right: -2,
                  width: 90,
                  height: 110,
                  transform: 'translateY(-50%)',
                  pointerEvents: 'none',
                  overflow: 'visible'
                }}
              >
                {[ 18, 52, 86 ].map((topPx, i) => (
                  <motion.div
                    key={topPx}
                    initial={{ scaleX: 0, opacity: 0 }}
                    animate={{ scaleX: [ 0, 1.35, 1 ], opacity: [ 0, 0.95, 0.28 ] }}
                    transition={{
                      duration: 0.7,
                      delay: 0.18 + i * 0.08,
                      ease: [ 0.22, 1, 0.36, 1 ]
                    }}
                    style={{
                      position: 'absolute',
                      top: topPx,
                      right: -48,
                      width: 110,
                      height: i === 1 ? 2.5 : 1.5,
                      transformOrigin: 'left center',
                      background:
                        i === 1
                          ? 'linear-gradient(90deg, rgba(125,249,255,0.95), rgba(243,212,133,0.9), rgba(125,249,255,0))'
                          : 'linear-gradient(90deg, rgba(56,224,248,0.85), rgba(56,224,248,0))',
                      boxShadow: '0 0 12px rgba(56, 224, 248, 0.8)'
                    }}
                  />
                ))}
              </div>
            </div>

            {/* RIGHT SIDE — Laser-Projected Product Details with Reflection Sheen */}
            <div
              key={`details-${activeItem.id}`}
              style={{
                position: 'relative',
                padding: '24px 26px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 18,
                overflowY: 'auto',
                overflowX: 'hidden',
                scrollbarWidth: 'none',
                msOverflowStyle: 'none',
                maxHeight: '88vh',
                color: '#ffffff'
              }}
            >
              {/* Diagonal Glass Reflection Sheen Sweep Across Details Panel */}
              <motion.div
                aria-hidden="true"
                initial={{ x: '-140%', opacity: 0 }}
                animate={{ x: [ '-140%', '180%' ], opacity: [ 0, 0.45, 0 ] }}
                transition={{ duration: 1.05, delay: 0.22, ease: 'easeInOut' }}
                style={{
                  position: 'absolute',
                  top: 0,
                  bottom: 0,
                  left: 0,
                  width: '48%',
                  transform: 'skewX(-18deg)',
                  background:
                    'linear-gradient(90deg, transparent 0%, rgba(125, 249, 255, 0.16) 45%, rgba(243, 212, 133, 0.16) 55%, transparent 100%)',
                  pointerEvents: 'none',
                  zIndex: 3
                }}
              />

              <div style={{ position: 'relative', zIndex: 2 }}>
                {/* Top Controls Row */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 10,
                    marginBottom: 20
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    {currentIdx >= 0 && (
                      <>
                        <button
                          type="button"
                          aria-label="Previous product"
                          onClick={() => handleStep(-1)}
                          style={toolBtnStyle}
                        >
                          <ChevronLeft size={18} />
                        </button>
                        <span
                          style={{
                            padding: '5px 12px',
                            borderRadius: 999,
                            background: 'rgba(255, 255, 255, 0.08)',
                            border: '1px solid rgba(255, 255, 255, 0.16)',
                            fontSize: 12,
                            fontWeight: 600,
                            color: '#f3d485'
                          }}
                        >
                          {currentIdx + 1} / {items.length}
                        </span>
                        <button
                          type="button"
                          aria-label="Next product"
                          onClick={() => handleStep(1)}
                          style={toolBtnStyle}
                        >
                          <ChevronRight size={18} />
                        </button>
                      </>
                    )}
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <button
                      type="button"
                      aria-label="Zoom out"
                      onClick={() => setZoom(z => Math.max(1, Number((z - 0.35).toFixed(2))))}
                      style={toolBtnStyle}
                    >
                      <ZoomOut size={16} />
                    </button>
                    <span style={{ fontSize: 12, fontWeight: 600, color: '#f3d485', minWidth: 40, textAlign: 'center' }}>
                      {Math.round(zoom * 100)}%
                    </span>
                    <button
                      type="button"
                      aria-label="Zoom in"
                      onClick={() => setZoom(z => Math.min(2.6, Number((z + 0.35).toFixed(2))))}
                      style={toolBtnStyle}
                    >
                      <ZoomIn size={16} />
                    </button>
                    <button
                      type="button"
                      aria-label="Reset zoom"
                      onClick={() => setZoom(1)}
                      style={toolBtnStyle}
                    >
                      <RotateCcw size={15} />
                    </button>
                    <button
                      type="button"
                      aria-label="Close preview"
                      onClick={onClose}
                      style={{ ...toolBtnStyle, background: '#e12454', borderColor: '#e12454' }}
                    >
                      <X size={18} />
                    </button>
                  </div>
                </div>

                {/* Category & Verification Badges */}
                <ReflectedDetailReveal delay={0.14}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
                    {activeItem.category && (
                      <span
                        style={{
                          padding: '5px 12px',
                          borderRadius: 999,
                          background: 'rgba(143, 181, 105, 0.18)',
                          border: '1px solid rgba(143, 181, 105, 0.45)',
                          color: '#b7de91',
                          fontSize: 12,
                          fontWeight: 600
                        }}
                      >
                        {activeItem.category}
                      </span>
                    )}
                    {activeItem.badge && (
                      <span
                        style={{
                          padding: '5px 12px',
                          borderRadius: 999,
                          background: 'rgba(225, 36, 84, 0.88)',
                          color: '#ffffff',
                          fontSize: 12,
                          fontWeight: 600
                        }}
                      >
                        {activeItem.badge}
                      </span>
                    )}
                  </div>
                </ReflectedDetailReveal>

                {/* Product Name & Generic Active Ingredient */}
                <ReflectedDetailReveal delay={0.2}>
                  <h2
                    style={{
                      color: '#ffffff',
                      fontSize: 'clamp(1.35rem, 2.2vw, 1.85rem)',
                      fontWeight: 700,
                      marginBottom: 6
                    }}
                  >
                    {activeItem.name}
                  </h2>
                  <p style={{ color: '#f3d485', fontSize: 14.5, fontWeight: 600, marginBottom: 18 }}>
                    Active Ingredient: {activeItem.genericName || 'Pharmaceutical Formulation'}
                  </p>
                </ReflectedDetailReveal>

                {/* GlassSurface Full Specifications Grid with Mirror Reflection Rim */}
                <ReflectedDetailReveal delay={0.28}>
                  <GlassSurface
                    width="100%"
                    height="auto"
                    borderRadius={18}
                    blur={10}
                    displace={0.35}
                    backgroundOpacity={0.1}
                    className="glass-dark"
                    style={{
                      border: '1px solid rgba(125, 249, 255, 0.28)',
                      boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.22), 0 12px 30px rgba(0,0,0,0.22)',
                      marginBottom: 18
                    }}
                  >
                    <div
                      style={{
                        width: '100%',
                        padding: '10px 12px',
                        display: 'grid',
                        gridTemplateColumns: 'repeat(2, 1fr)',
                        gap: 14
                      }}
                    >
                      <SpecItem icon={Pill} label="Strength / Dosage" value={activeItem.strength} />
                      <SpecItem icon={Building2} label="Manufacturer" value={activeItem.manufacturer} />
                      <SpecItem icon={Package} label="Pack Format" value={activeItem.packInfo} />
                      <SpecItem icon={Truck} label="Shipping" value="Express Worldwide" />
                    </div>
                  </GlassSurface>
                </ReflectedDetailReveal>

                {/* Full Description */}
                <ReflectedDetailReveal delay={0.36}>
                  <div style={{ marginBottom: 18 }}>
                    <div
                      style={{
                        fontSize: 12,
                        textTransform: 'uppercase',
                        letterSpacing: '1px',
                        color: '#8fb569',
                        fontWeight: 600,
                        marginBottom: 6
                      }}
                    >
                      Product Overview
                    </div>
                    <p style={{ color: 'rgba(235, 245, 250, 0.88)', fontSize: 14.5, lineHeight: 1.7, margin: 0 }}>
                      {activeItem.description}
                    </p>
                  </div>
                </ReflectedDetailReveal>

                {/* Quality & Assurance Checklist */}
                <ReflectedDetailReveal delay={0.44}>
                  <div style={{ display: 'grid', gap: 8 }}>
                    {[
                      '100% authentic factory-sealed pharmaceutical packaging',
                      'Batch-verified quality & temperature-controlled storage',
                      'Discreet, tamper-proof express doorstep courier delivery'
                    ].map(line => (
                      <div
                        key={line}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 9,
                          fontSize: 13.5,
                          color: 'rgba(226, 241, 248, 0.84)'
                        }}
                      >
                        <CheckCircle2 size={15} style={{ color: '#8fb569', flexShrink: 0 }} />
                        <span>{line}</span>
                      </div>
                    ))}
                  </div>
                </ReflectedDetailReveal>
              </div>

              {/* Bottom Verified Status Footer (Details-only, no ordering button) */}
              <ReflectedDetailReveal delay={0.5}>
                <div
                  style={{
                    position: 'relative',
                    zIndex: 2,
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 12,
                    paddingTop: 14,
                    borderTop: '1px solid rgba(125, 249, 255, 0.16)'
                  }}
                >
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontSize: 13, color: '#b7de91', fontWeight: 500 }}>
                    <ShieldCheck size={16} />
                    <span>Verified Batch Information • Genuine Pharmaceutical Stock</span>
                  </div>
                </div>
              </ReflectedDetailReveal>
            </div>
          </div>
        </motion.div>

        <style>{`
          .lightbox-split-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            width: 100%;
          }
          @media (max-width: 860px) {
            .lightbox-split-grid {
              grid-template-columns: 1fr;
            }
            .lightbox-laser-bridge {
              display: none !important;
            }
          }
        `}</style>
      </motion.div>
    </AnimatePresence>
  );
}

function ReflectedDetailReveal({ children, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -24, filter: 'blur(6px)' }}
      animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
      transition={{ duration: 0.48, delay, ease: [ 0.22, 1, 0.36, 1 ] }}
    >
      {children}
    </motion.div>
  );
}

function SpecItem({ icon: Icon, label, value }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
      <div
        style={{
          width: 34,
          height: 34,
          borderRadius: 10,
          background: 'rgba(255, 255, 255, 0.08)',
          color: '#f3d485',
          display: 'grid',
          placeItems: 'center',
          flexShrink: 0
        }}
      >
        <Icon size={16} />
      </div>
      <div>
        <div style={{ fontSize: 11, color: 'rgba(210, 229, 238, 0.72)' }}>{label}</div>
        <div style={{ fontSize: 13.5, fontWeight: 600, color: '#ffffff' }}>{value || 'Verified'}</div>
      </div>
    </div>
  );
}

const toolBtnStyle = {
  width: 36,
  height: 36,
  borderRadius: 10,
  border: '1px solid rgba(255, 255, 255, 0.22)',
  background: 'rgba(255, 255, 255, 0.08)',
  color: '#ffffff',
  display: 'grid',
  placeItems: 'center'
};

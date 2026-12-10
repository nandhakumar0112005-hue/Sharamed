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
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    setZoom(1);
    if (!activeItem || !items.length) return;
    const idx = items.findIndex(item => item.id === activeItem.id);
    if (idx >= 0) {
      const next = items[(idx + 1) % items.length];
      const prev = items[(idx - 1 + items.length) % items.length];
      if (next?.image) new Image().src = next.image;
      if (prev?.image) new Image().src = prev.image;
    }
  }, [activeItem?.id, items]);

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
    onSelect(items[nextIdx]);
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
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          onClick={e => e.stopPropagation()}
          style={{
            width: '100%',
            maxWidth: 1120,
            maxHeight: '90vh',
            overflow: 'hidden',
            borderRadius: 28,
            background: 'linear-gradient(145deg, #071e29 0%, #0b3544 100%)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            boxShadow: '0 32px 80px rgba(0, 0, 0, 0.6)'
          }}
        >
          {/* Split View: ONLY Image on Left Side, ALL Product Details on Right Side */}
          <div className="lightbox-split-grid">
            {/* LEFT SIDE — ONLY the clicked product image */}
            <div
              style={{
                position: 'relative',
                background: '#05151e',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 20,
                minHeight: 360,
                maxHeight: '88vh',
                overflow: 'auto',
                borderRight: '1px solid rgba(255, 255, 255, 0.1)'
              }}
            >
              <motion.img
                key={activeItem.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
                src={activeItem.image}
                alt={activeItem.alt || activeItem.name}
                onClick={() => setZoom(z => (z > 1 ? 1 : 1.75))}
                style={{
                  maxWidth: '100%',
                  maxHeight: '78vh',
                  width: 'auto',
                  height: 'auto',
                  objectFit: 'contain',
                  borderRadius: 16,
                  transform: `scale(${zoom})`,
                  transformOrigin: 'center center',
                  transition: 'transform 0.25s ease',
                  cursor: zoom > 1 ? 'zoom-out' : 'zoom-in',
                  boxShadow: '0 18px 44px rgba(0, 0, 0, 0.45)'
                }}
              />
            </div>

            {/* RIGHT SIDE — Complete Product Details & Controls */}
            <div
              style={{
                padding: '24px 26px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 18,
                overflowY: 'auto',
                maxHeight: '88vh',
                color: '#ffffff'
              }}
            >
              <div>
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

                {/* Product Name & Generic Active Ingredient */}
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

                {/* GlassSurface Full Specifications Grid */}
                <GlassSurface
                  width="100%"
                  height="auto"
                  borderRadius={18}
                  blur={10}
                  displace={0.35}
                  backgroundOpacity={0.1}
                  className="glass-dark"
                  style={{
                    border: '1px solid rgba(255, 255, 255, 0.16)',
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

                {/* Full Description */}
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

                {/* Quality & Assurance Checklist */}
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
              </div>

              {/* Bottom Verified Status Footer (Details-only, no ordering button) */}
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 12,
                  paddingTop: 14,
                  borderTop: '1px solid rgba(255, 255, 255, 0.12)'
                }}
              >
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontSize: 13, color: '#b7de91', fontWeight: 500 }}>
                  <ShieldCheck size={16} />
                  <span>Verified Batch Information • Genuine Pharmaceutical Stock</span>
                </div>
              </div>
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
          }
        `}</style>
      </motion.div>
    </AnimatePresence>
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

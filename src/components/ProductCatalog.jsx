import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ZoomIn, Sparkles, Grid, LayoutGrid, CheckCircle2 } from 'lucide-react';
import GlassSurface from './GlassSurface';
import ConcaveCarousel from './ConcaveCarousel';
import { CATEGORIES, PRODUCTS } from '../data/catalog';

export default function ProductCatalog({ onOpenImage }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAllCatalog, setShowAllCatalog] = useState(false);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter(item => {
      const catMatch = selectedCategory === 'All' || item.category === selectedCategory;
      const textMatch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.genericName.toLowerCase().includes(q) ||
        item.manufacturer.toLowerCase().includes(q) ||
        item.strength.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [selectedCategory, searchQuery]);

  const visibleProducts = showAllCatalog ? filteredProducts : filteredProducts.slice(0, 12);

  return (
    <>
      {/* Main Filterable Product Catalog Section */}
      <section
        id="products"
        style={{
          padding: '84px 0',
          background: '#ffffff',
          position: 'relative'
        }}
      >
        <div className="container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: 24,
              marginBottom: 34
            }}
          >
            <div>
              <span className="section-eyebrow">
                <Sparkles size={14} /> Verified Medications Catalog
              </span>
              <h2 className="section-heading">Our Pharmaceutical Products</h2>
              <p className="section-sub" style={{ margin: 0 }}>
                Click any product image to view high-resolution packaging, batch seals, and formulation details.
              </p>
            </div>

            {/* Search Input inside GlassSurface */}
            <div style={{ minWidth: 280, flex: '0 1 340px' }}>
              <GlassSurface
                width="100%"
                height={52}
                borderRadius={999}
                blur={10}
                displace={0.3}
                backgroundOpacity={0.6}
                className="glass-light"
                style={{
                  border: '1px solid #d8e6f1',
                  boxShadow: '0 8px 24px rgba(19, 35, 47, 0.06)'
                }}
              >
                <div
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: '0 14px'
                  }}
                >
                  <Search size={18} style={{ color: '#e12454', flexShrink: 0 }} />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={e => {
                      setSearchQuery(e.target.value);
                      setShowAllCatalog(true);
                    }}
                    placeholder="Search Xanax, Valium, Ksalol, 10mg..."
                    aria-label="Search pharmaceutical products"
                    style={{
                      width: '100%',
                      border: 'none',
                      background: 'transparent',
                      fontSize: 14,
                      color: '#223645',
                      outline: 'none'
                    }}
                  />
                </div>
              </GlassSurface>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 10,
              marginBottom: 32
            }}
          >
            {CATEGORIES.map(cat => {
              const active = selectedCategory === cat;
              const count =
                cat === 'All'
                  ? PRODUCTS.length
                  : PRODUCTS.filter(p => p.category === cat).length;
              return (
                <motion.button
                  key={cat}
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setSelectedCategory(cat)}
                  style={{
                    padding: '10px 18px',
                    borderRadius: 999,
                    border: active ? '1px solid #e12454' : '1px solid #dbe7f0',
                    background: active ? '#e12454' : '#f4f9fd',
                    color: active ? '#ffffff' : '#223645',
                    fontFamily: "'Poppins', sans-serif",
                    fontSize: 13.5,
                    fontWeight: 600,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    boxShadow: active ? '0 8px 20px rgba(225, 36, 84, 0.25)' : 'none',
                    transition: 'all 0.25s ease'
                  }}
                >
                  <span>{cat}</span>
                  <span
                    style={{
                      fontSize: 11.5,
                      padding: '2px 8px',
                      borderRadius: 999,
                      background: active ? 'rgba(255,255,255,0.22)' : '#ffffff',
                      color: active ? '#ffffff' : '#0b3c49'
                    }}
                  >
                    {count}
                  </span>
                </motion.button>
              );
            })}
          </div>

          {/* Product Grid */}
          {filteredProducts.length === 0 ? (
            <div
              style={{
                textAlign: 'center',
                padding: '54px 20px',
                borderRadius: 24,
                background: '#f4f9fd',
                border: '1px dashed #c4d7e6'
              }}
            >
              <h3 style={{ marginBottom: 8 }}>No matching medications found</h3>
              <p style={{ marginBottom: 18 }}>
                Try another search term or reset your category filter to browse all {PRODUCTS.length} items.
              </p>
              <button
                type="button"
                className="btn-med-primary"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
              >
                <span className="btn-circle">
                  <LayoutGrid size={16} />
                </span>
                <span>Show All Products</span>
              </button>
            </div>
          ) : (
            <motion.div layout className="products-grid">
              <AnimatePresence>
                {visibleProducts.map((product, idx) => (
                  <motion.article
                    layout
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.35, delay: Math.min(idx * 0.03, 0.3) }}
                    whileHover={{ y: -6 }}
                    style={{
                      borderRadius: 22,
                      background: '#ffffff',
                      border: '1px solid #e3edf5',
                      boxShadow: '0 10px 30px rgba(19, 35, 47, 0.06)',
                      overflow: 'hidden',
                      display: 'flex',
                      flexDirection: 'column'
                    }}
                  >
                    {/* Clickable Image Area */}
                    <div
                      onClick={() => onOpenImage(product)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={e => e.key === 'Enter' && onOpenImage(product)}
                      aria-label={`Inspect ${product.name} photo`}
                      style={{
                        position: 'relative',
                        height: 225,
                        overflow: 'hidden',
                        background: '#0b2532',
                        cursor: 'zoom-in'
                      }}
                    >
                      <motion.img
                        src={product.thumb || product.image}
                        alt={product.alt}
                        loading="lazy"
                        decoding="async"
                        onMouseEnter={() => {
                          const img = new Image();
                          img.src = product.image;
                        }}
                        whileHover={{ scale: 1.07 }}
                        transition={{ duration: 0.4 }}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover'
                        }}
                      />

                      {/* Top Badge */}
                      <span
                        style={{
                          position: 'absolute',
                          top: 12,
                          left: 12,
                          padding: '5px 11px',
                          borderRadius: 999,
                          background: 'rgba(11, 60, 73, 0.85)',
                          backdropFilter: 'blur(8px)',
                          color: '#f3d485',
                          fontSize: 11,
                          fontWeight: 600,
                          border: '1px solid rgba(212, 175, 90, 0.35)'
                        }}
                      >
                        {product.badge}
                      </span>

                      {/* Strength Pill */}
                      <span
                        style={{
                          position: 'absolute',
                          top: 12,
                          right: 12,
                          padding: '5px 10px',
                          borderRadius: 999,
                          background: 'rgba(225, 36, 84, 0.9)',
                          color: '#ffffff',
                          fontSize: 11,
                          fontWeight: 600
                        }}
                      >
                        {product.strength}
                      </span>

                      {/* Bottom Glass Zoom Prompt */}
                      <div
                        style={{
                          position: 'absolute',
                          bottom: 10,
                          right: 10,
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 6,
                          padding: '6px 12px',
                          borderRadius: 999,
                          background: 'rgba(255, 255, 255, 0.9)',
                          backdropFilter: 'blur(8px)',
                          color: '#0b3c49',
                          fontSize: 11.5,
                          fontWeight: 600,
                          boxShadow: '0 6px 16px rgba(0,0,0,0.18)'
                        }}
                      >
                        <ZoomIn size={13} /> Click to View
                      </div>
                    </div>

                    {/* Card Details */}
                    <div
                      style={{
                        padding: '18px 18px 20px',
                        display: 'flex',
                        flexDirection: 'column',
                        flex: 1
                      }}
                    >
                      <div
                        style={{
                          fontSize: 11.5,
                          fontWeight: 600,
                          color: '#8fb569',
                          textTransform: 'uppercase',
                          letterSpacing: '0.8px',
                          marginBottom: 4
                        }}
                      >
                        {product.category}
                      </div>
                      <h3 style={{ fontSize: 17, fontWeight: 700, color: '#223645', marginBottom: 6 }}>
                        {product.name}
                      </h3>
                      <p style={{ fontSize: 13.5, color: '#647589', margin: '0 0 12px', flex: 1 }}>
                        {product.description}
                      </p>

                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          fontSize: 12,
                          color: '#0b3c49',
                          padding: '8px 10px',
                          borderRadius: 10,
                          background: '#f4f9fd',
                          marginBottom: 14
                        }}
                      >
                        <span>{product.manufacturer}</span>
                        <strong>{product.packInfo}</strong>
                      </div>

                      <div style={{ display: 'flex' }}>
                        <button
                          type="button"
                          onClick={() => onOpenImage(product)}
                          style={{
                            width: '100%',
                            padding: '10px 14px',
                            borderRadius: 12,
                            border: 'none',
                            background: '#0b3c49',
                            color: '#ffffff',
                            fontSize: 13,
                            fontWeight: 600,
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: 6
                          }}
                        >
                          <ZoomIn size={14} /> View Product Details
                        </button>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>
          )}

          {/* Toggle Show All */}
          {filteredProducts.length > 12 && (
            <div style={{ textAlign: 'center', marginTop: 38 }}>
              <button
                type="button"
                onClick={() => setShowAllCatalog(prev => !prev)}
                className="btn-med-green"
              >
                <span className="btn-circle">
                  <Grid size={16} />
                </span>
                <span>
                  {showAllCatalog
                    ? 'Show Compact View (12)'
                    : `View All ${filteredProducts.length} Medications`}
                </span>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Full Clickable Photo Showcase Gallery (Every Image Clickable!) */}
      <section
        id="gallery"
        style={{
          position: 'relative',
          padding: '84px 0',
          background: 'linear-gradient(135deg, #092431 0%, #0d3a48 60%, #174b5b 100%)',
          overflow: 'hidden'
        }}
      >
        <div
          aria-hidden="true"
          className="animate-orb-2"
          style={{
            position: 'absolute',
            top: '-12%',
            right: '-6%',
            width: 420,
            height: 420,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(225, 36, 84, 0.34), transparent 70%)'
          }}
        />
        <div
          aria-hidden="true"
          className="animate-orb-1"
          style={{
            position: 'absolute',
            bottom: '-10%',
            left: '-5%',
            width: 380,
            height: 380,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(143, 181, 105, 0.3), transparent 70%)'
          }}
        />

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div style={{ textAlign: 'center', marginBottom: 24 }}>
            <span className="section-eyebrow" style={{ color: '#f3d485' }}>
              <CheckCircle2 size={14} /> 3D Concave Curved Gallery Wall
            </span>
            <h2 className="section-heading" style={{ color: '#ffffff' }}>
              Interactive Product Image Gallery
            </h2>
            <p className="section-sub" style={{ color: 'rgba(229, 242, 248, 0.84)', margin: '0 auto' }}>
              All {PRODUCTS.length} verified stock photographs curving around you — scroll or drag to explore, and click any product image to view its details.
            </p>
          </div>
        </div>

        {/* Frameless Full-Width 3D Concave Carousel */}
        <div style={{ position: 'relative', zIndex: 2, width: '100%' }}>
          <ConcaveCarousel items={PRODUCTS} onSelectItem={onOpenImage} />
        </div>
      </section>
    </>
  );
}

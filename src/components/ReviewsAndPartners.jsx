import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import {
  Star,
  Quote,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Plus
} from 'lucide-react';
import GlassSurface from './GlassSurface';
import PartnerSvgLogo, { PARTNER_LIST } from './PartnerLogos';
import { FEATURED_REVIEWS, MORE_REVIEWS } from '../data/reviews';

const EASE_OUT = [0.22, 1, 0.36, 1];

function AnimatedQuoteText({ quote, activeKey, featured = false }) {
  if (!featured) {
    return (
      <p
        style={{
          fontSize: 15,
          fontStyle: 'italic',
          color: '#4b5f71',
          marginTop: 18,
          marginBottom: 14,
          lineHeight: '26px',
          maxWidth: 740,
          marginLeft: 'auto',
          marginRight: 'auto'
        }}
      >
        <span style={{ color: '#e12454', fontWeight: 700, marginRight: 3 }}>&ldquo;</span>
        {quote}
        <span style={{ color: '#e12454', fontWeight: 700, marginLeft: 3 }}>&rdquo;</span>
      </p>
    );
  }

  const words = quote.split(/\s+/).filter(Boolean);
  const chunks = [];
  for (let i = 0; i < words.length; i += 3) {
    chunks.push(words.slice(i, i + 3).join(' '));
  }

  return (
    <p
      key={`quote-${activeKey}`}
      style={{
        fontSize: 16.5,
        fontStyle: 'italic',
        color: '#4b5f71',
        marginTop: 20,
        marginBottom: 14,
        lineHeight: '29px',
        maxWidth: 740,
        marginLeft: 'auto',
        marginRight: 'auto'
      }}
    >
      <span style={{ color: '#e12454', fontWeight: 700, marginRight: 3 }}>&ldquo;</span>
      {chunks.map((chunk, idx) => (
        <motion.span
          key={`${activeKey}-${idx}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.28,
            delay: 0.04 + Math.min(idx * 0.018, 0.22),
            ease: EASE_OUT
          }}
          style={{
            display: 'inline-block',
            marginRight: idx < chunks.length - 1 ? '0.28em' : 0
          }}
        >
          {chunk}
        </motion.span>
      ))}
      <span style={{ color: '#e12454', fontWeight: 700, marginLeft: 3 }}>&rdquo;</span>
    </p>
  );
}

function FeedbackCard({ review, featured = false }) {
  return (
    <GlassSurface
      width="100%"
      height="100%"
      borderRadius={featured ? 26 : 22}
      blur={10}
      displace={0.32}
      refraction={false}
      backgroundOpacity={0.88}
      className="glass-light"
      style={{
        border: '1px solid #e7eaee',
        boxShadow: featured
          ? '0 20px 48px rgba(19, 35, 47, 0.07)'
          : '0 10px 26px rgba(19, 35, 47, 0.05)'
      }}
    >
      <div
        style={{
          width: '100%',
          padding: featured ? '34px 28px 40px' : '26px 22px 32px',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '100%'
        }}
      >
        <div style={{ width: '100%' }}>
          {/* Circular Reviewer Avatar + Crimson Quote Badge */}
          <div
            style={{
              position: 'relative',
              width: 80,
              height: 80,
              borderRadius: '50%',
              display: 'inline-block',
              marginBottom: 20
            }}
          >
            <img
              src="/images/reviewer-avatar.webp"
              alt={review.author}
              loading="lazy"
              decoding="async"
              style={{
                width: 80,
                height: 80,
                borderRadius: '50%',
                objectFit: 'cover',
                border: '3px solid #ffffff',
                boxShadow: '0 10px 24px rgba(19, 35, 47, 0.14)'
              }}
            />
            <span
              aria-hidden="true"
              style={{
                width: 28,
                height: 28,
                background: '#ffffff',
                color: '#e12454',
                borderRadius: '50%',
                position: 'absolute',
                right: -10,
                bottom: 0,
                display: 'grid',
                placeItems: 'center',
                boxShadow: '0 6px 14px rgba(225, 36, 84, 0.22)',
                border: '1px solid #f4dde4'
              }}
            >
              <Quote size={14} />
            </span>
          </div>

          {/* Author Name & Country/Product Subtitle */}
          <div>
            <h4
              style={{
                fontFamily: "'Poppins', sans-serif",
                fontSize: 20,
                fontWeight: 600,
                color: '#223645',
                marginBottom: 6
              }}
            >
              {review.author}
            </h4>
            {review.location && (
              <span
                style={{
                  display: 'inline-block',
                  fontSize: 14.5,
                  fontWeight: 500,
                  color: '#0b3c49',
                  padding: '3px 12px',
                  borderRadius: 999,
                  background: '#eef6fb',
                  border: '1px solid #dbe9f4'
                }}
              >
                {review.location}
              </span>
            )}
          </div>

          {/* Italic Review Quote */}
          <AnimatedQuoteText quote={review.quote} activeKey={review.id} featured={featured} />
        </div>

        {/* Centered Star Rating Row */}
        <div
          aria-label={`${review.rating} out of 5 stars`}
          style={{
            marginTop: 8,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 5
          }}
        >
          {Array.from({ length: 5 }).map((_, i) => {
            const filled = i < review.rating;
            return (
              <span key={i} style={{ display: 'inline-flex' }}>
                <Star
                  size={17}
                  fill={filled ? '#f3b63a' : 'transparent'}
                  color={filled ? '#f3b63a' : '#cbd7e3'}
                />
              </span>
            );
          })}
        </div>
      </div>
    </GlassSurface>
  );
}

export default function ReviewsAndPartners() {
  const sectionRef = useRef(null);
  const partnersRef = useRef(null);
  const isSectionVisible = useInView(sectionRef, { margin: '120px 0px' });
  const isPartnersVisible = useInView(partnersRef, { margin: '120px 0px' });

  const [activeIdx, setActiveIdx] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const [loadedExtraCount, setLoadedExtraCount] = useState(0);

  const totalFeatured = FEATURED_REVIEWS.length;

  useEffect(() => {
    if (!isSectionVisible || paused || totalFeatured <= 1) return undefined;
    const timer = setInterval(() => {
      setDirection(1);
      setActiveIdx(prev => (prev + 1) % totalFeatured);
    }, 4200);
    return () => clearInterval(timer);
  }, [isSectionVisible, paused, totalFeatured]);

  const stepReview = dir => {
    setDirection(dir);
    setActiveIdx(prev => (prev + dir + totalFeatured) % totalFeatured);
  };

  const activeReview = FEATURED_REVIEWS[activeIdx];
  const visibleMore = MORE_REVIEWS.slice(0, loadedExtraCount);
  const remainingMore = MORE_REVIEWS.length - visibleMore.length;

  const handleLoadMore = () => {
    if (remainingMore > 0) {
      setLoadedExtraCount(prev => Math.min(MORE_REVIEWS.length, prev + 12));
    } else {
      setLoadedExtraCount(0);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="reviews"
      style={{
        padding: '72px 0 84px',
        background: 'linear-gradient(180deg, #f4f9fd 0%, #ffffff 100%)'
      }}
    >
      <div className="container">
        {/* Heading + Breadcrumb (immediately crisp with zero scroll delay) */}
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <span className="section-eyebrow">Sharamed Online Pharmacy &gt; Reviews</span>
          <h2 className="section-heading" style={{ marginBottom: 10 }}>
            Customer Reviews
          </h2>
          <div
            style={{
              width: 84,
              height: 3.5,
              borderRadius: 999,
              margin: '0 auto 14px',
              background: 'linear-gradient(90deg, #e12454 0%, #d4af5a 55%, #8fb569 100%)'
            }}
          />
          <p className="section-sub" style={{ margin: '0 auto' }}>
            Verified feedback from 4,809+ patients across USA, UK, Europe, UAE &amp; Australia.
          </p>
        </div>

        {/* Primary Featured Testimonial Carousel */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          style={{
            position: 'relative',
            maxWidth: 940,
            margin: '0 auto 32px'
          }}
        >
          {/* Slider Top Controls Bar */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 14,
              gap: 12
            }}
          >
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
              <span
                style={{
                  padding: '5px 13px',
                  borderRadius: 999,
                  background: '#0b3c49',
                  color: '#f3d485',
                  fontSize: 12,
                  fontWeight: 700
                }}
              >
                {activeIdx + 1} / {totalFeatured}
              </span>
              <span style={{ fontSize: 13, color: '#647589', fontWeight: 500 }}>
                Verified Client Feedback
              </span>
            </div>

            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <button
                type="button"
                aria-label="Previous review"
                onClick={() => stepReview(-1)}
                style={sliderBtnStyle}
              >
                <ChevronLeft size={17} />
              </button>
              <button
                type="button"
                aria-label={paused ? 'Resume reviews slideshow' : 'Pause reviews slideshow'}
                onClick={() => setPaused(p => !p)}
                style={{
                  ...sliderBtnStyle,
                  width: 'auto',
                  padding: '0 12px',
                  gap: 6,
                  fontSize: 12,
                  fontWeight: 600
                }}
              >
                {paused ? <Play size={13} /> : <Pause size={13} />}
                <span>{paused ? 'Play' : 'Auto'}</span>
              </button>
              <button
                type="button"
                aria-label="Next review"
                onClick={() => stepReview(1)}
                style={sliderBtnStyle}
              >
                <ChevronRight size={17} />
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={activeReview.id}
              custom={direction}
              initial={{ opacity: 0, x: direction > 0 ? 28 : -28 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction > 0 ? -28 : 28 }}
              transition={{ duration: 0.28, ease: EASE_OUT }}
            >
              <FeedbackCard review={activeReview} featured />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Load More Reviews Button */}
        <div style={{ textAlign: 'center', marginBottom: visibleMore.length ? 36 : 56 }}>
          <button
            type="button"
            onClick={handleLoadMore}
            className="btn-med-primary"
          >
            <span className="btn-circle">
              <Plus
                size={16}
                style={{
                  transform: remainingMore === 0 ? 'rotate(45deg)' : 'rotate(0deg)',
                  transition: 'transform 0.25s ease'
                }}
              />
            </span>
            <span>
              {visibleMore.length === 0
                ? `Load More.. (${MORE_REVIEWS.length} More Reviews)`
                : remainingMore > 0
                  ? `Load More.. (${remainingMore} Remaining)`
                  : 'Hide Extra Reviews'}
            </span>
          </button>
        </div>

        {/* Expanded Extra Reviews Grid (lightweight frosted cards, immediate display) */}
        {visibleMore.length > 0 && (
          <div className="reviews-grid" style={{ marginBottom: 60 }}>
            {visibleMore.map(rev => (
              <div key={rev.id} style={{ height: '100%' }}>
                <FeedbackCard review={rev} />
              </div>
            ))}
          </div>
        )}

        {/* Our Partners & Sites — Pure Crisp Vector SVG Logos + GPU CSS Jump, Shake & Shadow */}
        <div
          ref={partnersRef}
          style={{
            background: '#ffffff',
            borderRadius: 28,
            padding: '40px 18px 34px',
            textAlign: 'center'
          }}
        >
          <div style={{ marginBottom: 40 }}>
            <h2 className="section-heading" style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.4rem)' }}>
              Our Partners &amp; Sites
            </h2>
          </div>

          <div className="partners-logos-grid">
            {PARTNER_LIST.map((partner, idx) => (
              <PartnerLogoItem
                key={partner.id}
                partner={partner}
                idx={idx}
                active={isPartnersVisible}
              />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .partners-logos-grid {
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 44px 28px;
          align-items: center;
          justify-items: center;
        }
        @media (max-width: 1024px) {
          .partners-logos-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 36px 24px;
          }
        }
        @media (max-width: 560px) {
          .partners-logos-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 30px 18px;
          }
        }
      `}</style>
    </section>
  );
}

function PartnerLogoItem({ partner, idx, active }) {
  const delaySec = `${((idx % 5) * 0.28).toFixed(2)}s`;

  return (
    <div
      className="partner-logo-card"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-end',
        width: '100%',
        minHeight: 196,
        padding: '8px 6px',
        cursor: 'pointer'
      }}
    >
      {/* Pure GPU CSS Jumping + Left-Right Shaking Vector SVG Logo */}
      <div
        className={`partner-logo-anim ${active ? '' : 'gpu-anim-paused'}`}
        style={{
          animationDelay: delaySec,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          height: 156,
          width: '100%'
        }}
      >
        <PartnerSvgLogo id={partner.id} name={partner.name} />
      </div>

      {/* Pure GPU CSS Ground Shadow Synchronized with Logo Jump & Shake */}
      <div
        aria-hidden="true"
        className={`partner-shadow-anim ${active ? '' : 'gpu-anim-paused'}`}
        style={{
          animationDelay: delaySec,
          width: '78%',
          maxWidth: 165,
          height: 16,
          marginTop: 10,
          borderRadius: '50%',
          background:
            'radial-gradient(ellipse at center, rgba(11, 60, 73, 0.34) 0%, rgba(19, 35, 47, 0.14) 50%, rgba(19, 35, 47, 0) 76%)',
          pointerEvents: 'none'
        }}
      />
    </div>
  );
}

const sliderBtnStyle = {
  width: 36,
  height: 36,
  borderRadius: 999,
  border: '1px solid #d5e3ef',
  background: '#ffffff',
  color: '#0b3c49',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  boxShadow: '0 6px 14px rgba(19, 35, 47, 0.06)'
};

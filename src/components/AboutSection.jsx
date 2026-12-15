import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Check, Target, Sparkles, Quote, ArrowRight, ShieldCheck } from 'lucide-react';
import GlassSurface from './GlassSurface';

const WHY_CHOOSE_POINTS = [
  {
    num: '1. Wide Selection:',
    desc: 'Prescription, wellness, and OTC medications curated in one catalog.'
  },
  {
    num: '2. 100% Certified:',
    desc: 'Sourced strictly from verified, reputable pharmaceutical manufacturers.'
  },
  {
    num: '3. Private & Secure:',
    desc: 'Fast browsing with tamper-sealed, discreet doorstep packaging.'
  },
  {
    num: '4. Pharmacist Guidance:',
    desc: 'Licensed pharmacy specialists available to answer product questions.'
  },
  {
    num: '5. Reliable Delivery:',
    desc: 'Tracked express dispatch and responsive client support on every order.'
  }
];

const LEADERSHIP_QUOTES = [
  {
    name: 'Thara T P',
    role: 'Founder & CEO',
    quote:
      'Our promise at Sharamed Online Pharmacy is simple: authentic, lab-verified medications delivered safely and discreetly. Every order is backed by strict quality checks and honest service.'
  },
  {
    name: 'Shara R T',
    role: 'Managing Director',
    quote:
      'We bring together genuine WHO-GMP products, transparent pricing, and dedicated pharmacist support so your healthcare needs are met on time, every time.'
  }
];

const EASE_OUT = [ 0.22, 1, 0.36, 1 ];

function AnimatedBorderFrame({
  children,
  borderRadius = 28,
  borderWidth = 2,
  gradient = 'linear-gradient(125deg, #0b3c49 0%, #d4af5a 32%, #8fb569 65%, #e12454 100%)',
  boxShadow = '0 22px 52px rgba(11, 60, 73, 0.14)',
  style = {}
}) {
  return (
    <div
      style={{
        borderRadius,
        padding: borderWidth,
        background: gradient,
        boxShadow,
        ...style
      }}
    >
      {children}
    </div>
  );
}

export default function AboutSection({ onOpenLogo, onScrollTo }) {
  const sectionRef = useRef(null);
  const isSectionVisible = useInView(sectionRef, { margin: '140px 0px' });
  const animStateClass = isSectionVisible ? '' : 'gpu-anim-paused';

  return (
    <section
      ref={sectionRef}
      id="about-us"
      style={{
        padding: '72px 0 84px',
        background: 'linear-gradient(180deg, #ffffff 0%, #f7fbfe 52%, #ffffff 100%)',
        position: 'relative',
        overflow: 'hidden',
        borderTop: '1px solid #e3edf5',
        borderBottom: '1px solid #e3edf5'
      }}
    >
      <div className="container">
        {/* Block 1: Welcome + Our Mission inside Bordered Showcase Frame */}
        <div style={{ marginBottom: 64 }}>
          <AnimatedBorderFrame
            borderRadius={32}
            borderWidth={2}
            gradient="linear-gradient(125deg, rgba(11,60,73,0.45) 0%, rgba(212,175,90,0.85) 35%, rgba(143,181,105,0.65) 70%, rgba(225,36,84,0.55) 100%)"
            boxShadow="0 20px 52px rgba(19, 35, 47, 0.08)"
          >
            <div
              style={{
                borderRadius: 30,
                background: 'linear-gradient(145deg, #ffffff 0%, #f5fafe 100%)',
                padding: 'clamp(20px, 3.2vw, 38px)'
              }}
            >
              <div className="why-grid">
                {/* Left Visual Column with Gradient Border & Centered Sharamed Logo */}
                <div style={{ position: 'relative' }}>
                  <AnimatedBorderFrame
                    borderRadius={28}
                    borderWidth={2}
                    gradient="linear-gradient(135deg, #f3d485 0%, #0f5d6e 38%, #e12454 72%, #d4af5a 100%)"
                    boxShadow="0 22px 48px rgba(11, 60, 73, 0.22)"
                  >
                    <div
                      style={{
                        position: 'relative',
                        borderRadius: 26,
                        padding: 18,
                        background: 'linear-gradient(145deg, #0b3c49 0%, #164e5f 100%)'
                      }}
                    >
                      <div
                        onClick={onOpenLogo}
                        role="button"
                        tabIndex={0}
                        onKeyDown={e => e.key === 'Enter' && onOpenLogo()}
                        style={{
                          position: 'relative',
                          borderRadius: 20,
                          overflow: 'hidden',
                          height: 380,
                          cursor: 'zoom-in',
                          background:
                            'radial-gradient(circle at 50% 45%, #124d5f 0%, #0a2e3b 58%, #071e29 100%)',
                          border: '1px solid rgba(243, 212, 133, 0.28)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          padding: 32
                        }}
                      >
                        {/* Rotating Orbital Ring (pure GPU CSS) */}
                        <div
                          aria-hidden="true"
                          className={`about-spin-slow ${animStateClass}`}
                          style={{
                            position: 'absolute',
                            width: 280,
                            height: 280,
                            borderRadius: '50%',
                            border: '1.5px dashed rgba(243, 212, 133, 0.28)',
                            pointerEvents: 'none'
                          }}
                        />

                        {/* Golden Radial Backlight Glow */}
                        <div
                          aria-hidden="true"
                          style={{
                            position: 'absolute',
                            width: 280,
                            height: 280,
                            borderRadius: '50%',
                            background:
                              'radial-gradient(circle, rgba(243, 212, 133, 0.28) 0%, rgba(212, 175, 90, 0.1) 48%, transparent 72%)',
                            pointerEvents: 'none'
                          }}
                        />

                        {/* Floating Shield Logo + Pure GPU Glint Sweep */}
                        <div
                          className={`about-float-y ${animStateClass}`}
                          style={{
                            position: 'relative',
                            width: 'min(246px, 72%)',
                            maxHeight: 276
                          }}
                        >
                          <img
                            src="/images/sharamed-shield.webp"
                            alt="Sharamed Online Pharmacy Official Logo"
                            loading="lazy"
                            decoding="async"
                            style={{
                              width: '100%',
                              height: 'auto',
                              maxHeight: 276,
                              objectFit: 'contain'
                            }}
                          />
                          <div
                            aria-hidden="true"
                            style={{
                              position: 'absolute',
                              inset: 0,
                              WebkitMaskImage: 'url(/images/sharamed-shield.webp)',
                              maskImage: 'url(/images/sharamed-shield.webp)',
                              WebkitMaskSize: '100% 100%',
                              maskSize: '100% 100%',
                              WebkitMaskRepeat: 'no-repeat',
                              maskRepeat: 'no-repeat',
                              overflow: 'hidden',
                              pointerEvents: 'none'
                            }}
                          >
                            <div
                              className={`about-glint-sweep ${animStateClass}`}
                              style={{
                                position: 'absolute',
                                top: '-25%',
                                bottom: '-25%',
                                left: 0,
                                width: '48%',
                                background:
                                  'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,248,220,0.72) 50%, rgba(255,255,255,0) 100%)'
                              }}
                            />
                          </div>
                        </div>

                        <div
                          style={{
                            position: 'absolute',
                            inset: 0,
                            background: 'linear-gradient(to top, rgba(7, 30, 41, 0.45), transparent 36%)',
                            display: 'flex',
                            alignItems: 'flex-end',
                            justifyContent: 'space-between',
                            padding: 18,
                            pointerEvents: 'none'
                          }}
                        >
                          <span
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: 7,
                              padding: '6px 12px',
                              borderRadius: 999,
                              background: 'rgba(255,255,255,0.92)',
                              color: '#0b3c49',
                              fontSize: 12,
                              fontWeight: 700,
                              border: '1px solid rgba(212, 175, 90, 0.55)'
                            }}
                          >
                            <Sparkles size={14} /> Click Logo
                          </span>
                        </div>
                      </div>

                      {/* Floating GlassSurface Brand Logo Overlay (GPU frosted) */}
                      <div style={{ marginTop: 14 }}>
                        <GlassSurface
                          width="100%"
                          height="auto"
                          borderRadius={18}
                          blur={10}
                          refraction={false}
                          backgroundOpacity={0.14}
                          className="glass-dark"
                          style={{ border: '1px solid rgba(243, 212, 133, 0.35)' }}
                        >
                          <div
                            onClick={onOpenLogo}
                            role="button"
                            tabIndex={0}
                            onKeyDown={e => e.key === 'Enter' && onOpenLogo()}
                            style={{
                              width: '100%',
                              padding: '8px 14px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              gap: 12,
                              color: '#ffffff',
                              cursor: 'pointer'
                            }}
                          >
                            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                              <img
                                src="/images/sharamed-logo.webp"
                                alt="Sharamed Logo"
                                loading="lazy"
                                decoding="async"
                                style={{
                                  width: 48,
                                  height: 48,
                                  borderRadius: 12,
                                  objectFit: 'cover',
                                  border: '1px solid rgba(212, 175, 90, 0.65)'
                                }}
                              />
                              <div>
                                <strong style={{ display: 'block', fontSize: 15 }}>
                                  Sharamed Pharmacy Shield
                                </strong>
                                <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.78)' }}>
                                  Certified Quality &amp; Doorstep Fulfillment
                                </span>
                              </div>
                            </div>
                            <ShieldCheck size={22} style={{ color: '#8fb569', flexShrink: 0 }} />
                          </div>
                        </GlassSurface>
                      </div>
                    </div>
                  </AnimatedBorderFrame>
                </div>

                {/* Right Copy Column — Instant Clarity, Zero Scroll Delay */}
                <div>
                  <div style={{ display: 'inline-block', marginBottom: 10 }}>
                    <h5
                      style={{
                        fontSize: 15,
                        fontWeight: 600,
                        color: '#e12454',
                        textTransform: 'uppercase',
                        letterSpacing: '1.4px',
                        marginBottom: 6
                      }}
                    >
                      About Us
                    </h5>
                    <div
                      style={{
                        height: 3,
                        borderRadius: 999,
                        background: 'linear-gradient(90deg, #e12454 0%, #d4af5a 60%, #8fb569 100%)'
                      }}
                    />
                  </div>

                  <h2 className="section-heading" style={{ marginBottom: 16 }}>
                    Welcome to Sharamed Online Pharmacy
                  </h2>

                  <p style={{ fontSize: 15.5, color: '#647589', lineHeight: 1.75, marginBottom: 26 }}>
                    At Sharamed Online Pharmacy, we bring verified, lab-tested medications straight to your doorstep — combining clinical quality, clear product previews, and discreet worldwide delivery.
                  </p>

                  {/* Our Mission Box with Gradient Border (GPU frosted GlassSurface) */}
                  <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2, ease: EASE_OUT }}>
                    <AnimatedBorderFrame
                      borderRadius={22}
                      borderWidth={1.5}
                      gradient="linear-gradient(125deg, rgba(143,181,105,0.85) 0%, rgba(15,93,110,0.6) 50%, rgba(212,175,90,0.85) 100%)"
                      boxShadow="0 12px 30px rgba(19, 35, 47, 0.06)"
                    >
                      <GlassSurface
                        width="100%"
                        height="auto"
                        borderRadius={20}
                        blur={10}
                        refraction={false}
                        backgroundOpacity={0.86}
                        className="glass-light"
                      >
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16, padding: '18px 20px' }}>
                          <div
                            style={{
                              width: 52,
                              height: 52,
                              borderRadius: 14,
                              background: 'rgba(143, 181, 105, 0.16)',
                              border: '1px solid rgba(143, 181, 105, 0.4)',
                              color: '#749a4e',
                              display: 'grid',
                              placeItems: 'center',
                              flexShrink: 0
                            }}
                          >
                            <Target size={26} />
                          </div>
                          <div>
                            <h3 style={{ fontSize: 20, fontWeight: 700, color: '#223645', marginBottom: 8 }}>
                              Our Mission
                            </h3>
                            <p style={{ margin: 0, fontSize: 14.5, color: '#647589', lineHeight: 1.7 }}>
                              Making trusted healthcare accessible worldwide through verified suppliers, fair pricing, and dependable home delivery.
                            </p>
                          </div>
                        </div>
                      </GlassSurface>
                    </AnimatedBorderFrame>
                  </motion.div>
                </div>
              </div>
            </div>
          </AnimatedBorderFrame>
        </div>

        {/* Block 2: Our Approch / Why Choose Us? with Gradient Border (GPU frosted) */}
        <div style={{ marginBottom: 64 }}>
          <AnimatedBorderFrame
            borderRadius={30}
            borderWidth={2}
            gradient="linear-gradient(125deg, #f3d485 0%, #e12454 36%, #0f5d6e 70%, #8fb569 100%)"
            boxShadow="0 24px 52px rgba(11, 60, 73, 0.22)"
          >
            <div
              style={{
                position: 'relative',
                borderRadius: 28,
                padding: 'clamp(26px, 4vw, 44px)',
                background: 'linear-gradient(135deg, #071e29 0%, #0b3c49 58%, #154e5f 100%)',
                color: '#ffffff',
                overflow: 'hidden'
              }}
            >
              <GlassSurface
                width="100%"
                height="auto"
                borderRadius={24}
                blur={10}
                refraction={false}
                backgroundOpacity={0.12}
                className="glass-dark"
                style={{ border: '1px solid rgba(243, 212, 133, 0.28)' }}
              >
                <div style={{ width: '100%', padding: '16px 18px' }}>
                  <div style={{ maxWidth: 880 }}>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        fontSize: 13,
                        fontWeight: 600,
                        letterSpacing: '1.2px',
                        textTransform: 'uppercase',
                        color: '#f3d485',
                        marginBottom: 8
                      }}
                    >
                      <Sparkles size={14} /> Our Approch
                    </span>
                    <h2 style={{ color: '#ffffff', fontSize: 'clamp(1.6rem, 3vw, 2.25rem)', marginBottom: 12 }}>
                      Why Choose Us?
                    </h2>
                    <p style={{ color: 'rgba(235, 245, 250, 0.86)', fontSize: 15, marginBottom: 24 }}>
                      Five clear promises behind every Sharamed order:
                    </p>

                    <ul
                      style={{
                        listStyle: 'none',
                        margin: '0 0 28px',
                        padding: 0,
                        display: 'grid',
                        gap: 12
                      }}
                    >
                      {WHY_CHOOSE_POINTS.map(point => (
                        <motion.li
                          key={point.num}
                          whileHover={{ x: 6 }}
                          transition={{ duration: 0.2, ease: EASE_OUT }}
                          style={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: 12,
                            fontSize: 14.5,
                            color: 'rgba(245, 250, 252, 0.92)',
                            lineHeight: 1.65,
                            padding: '10px 14px',
                            borderRadius: 14,
                            background: 'rgba(255, 255, 255, 0.04)',
                            border: '1px solid rgba(243, 212, 133, 0.16)'
                          }}
                        >
                          <span
                            style={{
                              width: 26,
                              height: 26,
                              borderRadius: '50%',
                              background: '#8fb569',
                              color: '#ffffff',
                              display: 'grid',
                              placeItems: 'center',
                              flexShrink: 0,
                              marginTop: 2
                            }}
                          >
                            <Check size={14} strokeWidth={3} />
                          </span>
                          <span>
                            <strong style={{ color: '#f3d485' }}>{point.num}</strong> {point.desc}
                          </span>
                        </motion.li>
                      ))}
                    </ul>

                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => onScrollTo('contact')}
                      className="btn-med-primary"
                    >
                      <span className="btn-circle">
                        <ArrowRight size={16} />
                      </span>
                      <span>make appointment</span>
                    </motion.button>
                  </div>
                </div>
              </GlassSurface>
            </div>
          </AnimatedBorderFrame>
        </div>

        {/* Block 3: Leadership Section with Bordered Cards (GPU frosted) */}
        <div style={{ textAlign: 'center', marginBottom: 34 }}>
          <span className="section-eyebrow">Leadership Message</span>
          <h2 className="section-heading">Sharamed Online Pharmacy</h2>
        </div>

        <div className="reviews-grid">
          {LEADERSHIP_QUOTES.map(leader => (
            <motion.div
              key={leader.name}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.22, ease: EASE_OUT }}
              style={{ height: '100%' }}
            >
              <AnimatedBorderFrame
                borderRadius={26}
                borderWidth={2}
                gradient="linear-gradient(130deg, rgba(11,60,73,0.45) 0%, rgba(225,36,84,0.6) 45%, rgba(212,175,90,0.85) 100%)"
                boxShadow="0 14px 34px rgba(19, 35, 47, 0.07)"
                style={{ height: '100%', display: 'flex' }}
              >
                <GlassSurface
                  width="100%"
                  height="100%"
                  borderRadius={24}
                  blur={10}
                  refraction={false}
                  backgroundOpacity={0.92}
                  className="glass-light"
                >
                  <div
                    style={{
                      padding: '24px 22px',
                      width: '100%',
                      textAlign: 'center',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      height: '100%'
                    }}
                  >
                    <div>
                      <div
                        style={{
                          width: 52,
                          height: 52,
                          borderRadius: '50%',
                          background: 'rgba(225, 36, 84, 0.1)',
                          border: '1px solid rgba(225, 36, 84, 0.25)',
                          color: '#e12454',
                          display: 'grid',
                          placeItems: 'center',
                          margin: '0 auto 16px'
                        }}
                      >
                        <Quote size={24} />
                      </div>
                      <p style={{ fontSize: 14.5, color: '#647589', lineHeight: 1.75, marginBottom: 20 }}>
                        {leader.quote}
                      </p>
                    </div>
                    <div style={{ borderTop: '1px solid #d9e7f3', paddingTop: 14 }}>
                      <h3 style={{ fontSize: 19, fontWeight: 700, color: '#223645', marginBottom: 4 }}>
                        {leader.name}
                      </h3>
                      <span
                        style={{
                          fontSize: 13,
                          fontWeight: 600,
                          color: '#8fb569',
                          textTransform: 'capitalize'
                        }}
                      >
                        {leader.role}
                      </span>
                    </div>
                  </div>
                </GlassSurface>
              </AnimatedBorderFrame>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

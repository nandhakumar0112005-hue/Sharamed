import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { PackageCheck, Users, ShieldCheck, Headphones } from 'lucide-react';
import GlassSurface from './GlassSurface';

function CountUp({ target, suffix = '' }) {
  const [ val, setVal ] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1500;
    const startTime = performance.now();
    let rafId = 0;

    const tick = now => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      start = Math.round(eased * target);
      setVal(start);
      if (progress < 1) rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [ inView, target ]);

  return (
    <span ref={ref}>
      {val.toLocaleString()}
      {suffix}
    </span>
  );
}

const STATS = [
  {
    icon: PackageCheck,
    value: 58,
    suffix: 'k+',
    title: 'Successful Deliveries',
    desc: 'Committed to timely, discreet, and tamper-safe doorstep delivery worldwide.',
    accent: '#e12454'
  },
  {
    icon: Users,
    value: 4809,
    suffix: '+',
    title: 'Satisfied Customers',
    desc: 'Thousands of repeat clients rely on our verified pharmaceutical service.',
    accent: '#8fb569'
  },
  {
    icon: ShieldCheck,
    value: 100,
    suffix: '%',
    title: 'Lab-Tested Quality',
    desc: 'Every batch is sourced from WHO-GMP & certified pharmaceutical manufacturers.',
    accent: '#0b3c49'
  },
  {
    icon: Headphones,
    value: 24,
    suffix: '/7',
    title: 'Dedicated Care Desk',
    desc: 'Fast, responsive order guidance and shipment tracking around the clock.',
    accent: '#d4af5a'
  }
];

export default function StatsAndTrust() {
  return (
    <section
      id="about"
      style={{
        position: 'relative',
        padding: '0 0 76px',
        background: 'linear-gradient(180deg, #f4f9fd 0%, #ffffff 100%)'
      }}
    >
      {/* Overlapping Counter Cards */}
      <div className="container" style={{ position: 'relative', zIndex: 5, marginTop: -38 }}>
        <div className="stats-grid">
          {STATS.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                whileHover={{ y: -6 }}
              >
                <GlassSurface
                  width="100%"
                  height="100%"
                  borderRadius={22}
                  blur={12}
                  displace={0.35}
                  backgroundOpacity={0.85}
                  distortionScale={-110}
                  className="glass-light"
                  style={{
                    border: '1px solid rgba(255,255,255,0.9)',
                    boxShadow: '0 16px 38px rgba(19, 35, 47, 0.08)'
                  }}
                >
                  <div style={{ padding: '18px 16px', width: '100%', textAlign: 'left' }}>
                    <div
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: 14,
                        background: `${stat.accent}18`,
                        color: stat.accent,
                        display: 'grid',
                        placeItems: 'center',
                        marginBottom: 14
                      }}
                    >
                      <Icon size={24} />
                    </div>
                    <h2
                      style={{
                        fontSize: 34,
                        fontWeight: 800,
                        color: stat.accent,
                        marginBottom: 4
                      }}
                    >
                      <CountUp target={stat.value} suffix={stat.suffix} />
                    </h2>
                    <h3 style={{ fontSize: 16, fontWeight: 700, color: '#223645', marginBottom: 8 }}>
                      {stat.title}
                    </h3>
                    <p style={{ fontSize: 13.5, color: '#647589', margin: 0, lineHeight: 1.55 }}>
                      {stat.desc}
                    </p>
                  </div>
                </GlassSurface>
              </motion.div>
            );
          })}
        </div>

        {/* medlives.in Signature Trust Banner with GlassSurface */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          style={{
            marginTop: 52,
            position: 'relative',
            borderRadius: 28,
            overflow: 'hidden',
            background: 'linear-gradient(125deg, #0b3c49 0%, #223645 55%, #163d4d 100%)',
            padding: '44px 36px',
            boxShadow: '0 24px 54px rgba(11, 60, 73, 0.18)'
          }}
        >
          {/* Ambient blobs behind GlassSurface */}
          <div
            aria-hidden="true"
            className="animate-orb-1"
            style={{
              position: 'absolute',
              top: -40,
              right: -30,
              width: 260,
              height: 260,
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(225, 36, 84, 0.45), transparent 70%)'
            }}
          />
          <div
            aria-hidden="true"
            className="animate-orb-2"
            style={{
              position: 'absolute',
              bottom: -50,
              left: '15%',
              width: 240,
              height: 240,
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(143, 181, 105, 0.35), transparent 70%)'
            }}
          />

          <GlassSurface
            width="100%"
            height="auto"
            borderRadius={22}
            blur={12}
            displace={0.5}
            backgroundOpacity={0.12}
            distortionScale={-140}
            className="glass-dark"
            style={{ border: '1px solid rgba(255,255,255,0.2)' }}
          >
            <div
              style={{
                width: '100%',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 24,
                padding: '16px 20px'
              }}
            >
              <div style={{ maxWidth: 680 }}>
                <span
                  style={{
                    display: 'inline-block',
                    fontSize: 12.5,
                    fontWeight: 600,
                    letterSpacing: '1.5px',
                    textTransform: 'uppercase',
                    color: '#f3d485',
                    marginBottom: 8
                  }}
                >
                  Sharamed Promise
                </span>
                <h2
                  style={{
                    color: '#ffffff',
                    fontSize: 'clamp(1.45rem, 2.6vw, 2.05rem)',
                    fontWeight: 700,
                    marginBottom: 10
                  }}
                >
                  Trust Us To Be There To Help All & Make Things Well Again.
                </h2>
                <p style={{ color: 'rgba(235, 245, 250, 0.85)', margin: 0, fontSize: 15 }}>
                  At Sharamed, our mission is to ensure every patient receives verified, quality-controlled pharmaceutical products with transparent packaging inspection and dependable doorstep care.
                </p>
              </div>

              <a href="#products" className="btn-med-primary">
                <span className="btn-circle">
                  <ShieldCheck size={17} />
                </span>
                <span>Explore Catalog</span>
              </a>
            </div>
          </GlassSurface>
        </motion.div>
      </div>
    </section>
  );
}

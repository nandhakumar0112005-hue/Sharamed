import { motion } from 'framer-motion';
import { ShieldCheck, Truck, BadgePercent, Smile, CheckCircle2 } from 'lucide-react';
import GlassSurface from './GlassSurface';

const PILLARS = [
  {
    icon: ShieldCheck,
    title: 'Authentic Drugs',
    color: '#e12454',
    text: '100% top-quality branded medications ensuring real pharma-grade tested meds are sourced and quality-checked every month.'
  },
  {
    icon: Truck,
    title: 'Quick-to-Door Deliveries',
    color: '#8fb569',
    text: 'We ensure discreet, tamper-proof, well-packaged delivery of products right to your doorstep in a timely, tracked manner.'
  },
  {
    icon: BadgePercent,
    title: 'Pocket-Friendly',
    color: '#0b3c49',
    text: 'Our range of seasonal discounts, bundle offers, and savings schemes keeps essential healthcare affordable every single time.'
  },
  {
    icon: Smile,
    title: 'Customer-Friendly',
    color: '#d4af5a',
    text: 'With fast catalog search, clear visual product inspection, and simple inquiry & billing, order from the comfort of your home.'
  }
];

export default function WhySharamed({ onOpenImage }) {
  return (
    <section
      style={{
        padding: '88px 0',
        background: '#f4f9fd',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <div className="container">
        <div className="why-grid">
          {/* Left Column - 4 Pillars matching medlives.in */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-eyebrow">Why Choose Us</span>
            <h2 className="section-heading">Why SHARAMED Online Pharmacy?</h2>
            <p className="section-sub" style={{ marginBottom: 28 }}>
              Modeled for speed, pharmaceutical transparency, and reliable international fulfillment — trusted by returning patients and wholesale partners alike.
            </p>

            <div style={{ display: 'grid', gap: 16 }}>
              {PILLARS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.08 }}
                    whileHover={{ x: 6 }}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 16,
                      padding: 18,
                      borderRadius: 18,
                      background: '#ffffff',
                      border: '1px solid #e1ecf5',
                      boxShadow: '0 8px 24px rgba(19, 35, 47, 0.04)'
                    }}
                  >
                    <div
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: 14,
                        background: `${item.color}18`,
                        color: item.color,
                        display: 'grid',
                        placeItems: 'center',
                        flexShrink: 0
                      }}
                    >
                      <Icon size={24} />
                    </div>
                    <div>
                      <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 5 }}>{item.title}</h3>
                      <p style={{ margin: 0, fontSize: 14, color: '#647589' }}>{item.text}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Right Column - GlassSurface Layered Visual Showcase */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            style={{ position: 'relative' }}
          >
            <div
              style={{
                position: 'relative',
                borderRadius: 28,
                overflow: 'hidden',
                background: 'linear-gradient(145deg, #0b3c49 0%, #1b5668 100%)',
                padding: 26,
                boxShadow: '0 26px 56px rgba(11, 60, 73, 0.22)'
              }}
            >
              <div
                aria-hidden="true"
                className="animate-orb-1"
                style={{
                  position: 'absolute',
                  top: -30,
                  left: -30,
                  width: 240,
                  height: 240,
                  borderRadius: '50%',
                  background: 'radial-gradient(circle, rgba(225, 36, 84, 0.4), transparent 70%)'
                }}
              />

              <div
                onClick={() =>
                  onOpenImage({
                    id: 'why-assorted-stock',
                    name: 'Sharamed Quality-Controlled Dispensary Stock',
                    genericName: 'Multi-Line Pharmaceutical Inventory',
                    strength: 'WHO-GMP Verified',
                    manufacturer: 'Global Certified Labs',
                    category: 'Quality Assurance',
                    packInfo: 'Sealed Factory Containers',
                    badge: '100% Authentic',
                    image: '/images/products/assorted-pharmacy-stock.webp',
                    thumb: '/images/thumbs/assorted-pharmacy-stock.webp',
                    alt: 'Sharamed quality-controlled pharmaceutical inventory bottles',
                    description: 'Sealed factory-original pharmaceutical inventory stored under clinical standards.'
                  })
                }
                role="button"
                tabIndex={0}
                onKeyDown={e => e.key === 'Enter' && onOpenImage()}
                style={{
                  borderRadius: 20,
                  overflow: 'hidden',
                  height: 330,
                  cursor: 'zoom-in',
                  position: 'relative'
                }}
              >
                <img
                  src="/images/products/assorted-pharmacy-stock.webp"
                  alt="Sharamed authentic pharmaceutical stock"
                  loading="lazy"
                  decoding="async"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>

              <div style={{ marginTop: 18 }}>
                <GlassSurface
                  width="100%"
                  height="auto"
                  borderRadius={20}
                  blur={12}
                  displace={0.45}
                  backgroundOpacity={0.14}
                  distortionScale={-140}
                  className="glass-dark"
                  style={{ border: '1px solid rgba(255,255,255,0.22)' }}
                >
                  <div
                    style={{
                      width: '100%',
                      padding: '10px 14px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 14,
                      color: '#fff'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <img
                        src="/images/sharamed-logo.webp"
                        alt="Sharamed Emblem"
                        loading="lazy"
                        decoding="async"
                        style={{
                          width: 48,
                          height: 48,
                          borderRadius: 12,
                          objectFit: 'cover',
                          border: '1px solid rgba(212,175,90,0.6)'
                        }}
                      />
                      <div>
                        <div style={{ fontWeight: 700, fontSize: 15 }}>Sharamed Verification Seal</div>
                        <div style={{ fontSize: 12.5, color: 'rgba(255,255,255,0.78)' }}>
                          Batch-inspected & vacuum-sealed before dispatch
                        </div>
                      </div>
                    </div>
                    <CheckCircle2 size={24} style={{ color: '#8fb569', flexShrink: 0 }} />
                  </div>
                </GlassSurface>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

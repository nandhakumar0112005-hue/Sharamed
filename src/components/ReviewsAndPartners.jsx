import { motion } from 'framer-motion';
import { Star, Quote, Award, ShieldCheck, Truck, Package } from 'lucide-react';
import GlassSurface from './GlassSurface';
import { REVIEWS } from '../data/catalog';

const PARTNERS = [
  { name: 'WHO-GMP Certified', sub: 'Manufacturing Standard', icon: ShieldCheck },
  { name: 'NABP Verified Quality', sub: 'Pharmacy Compliance', icon: Award },
  { name: 'UPS Express', sub: 'Global Air Courier', icon: Truck },
  { name: 'USPS Priority', sub: 'Domestic Tracked', icon: Package },
  { name: 'DHL Worldwide', sub: 'International Express', icon: Truck },
  { name: 'FedEx Medical', sub: 'Priority Fulfillment', icon: ShieldCheck }
];

export default function ReviewsAndPartners() {
  return (
    <section
      id="reviews"
      style={{
        padding: '84px 0',
        background: 'linear-gradient(180deg, #f4f9fd 0%, #ffffff 100%)'
      }}
    >
      <div className="container">
        {/* Verified Reviews */}
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <span className="section-eyebrow">Verified Patient Feedback</span>
          <h2 className="section-heading">Customer Reviews</h2>
          <p className="section-sub" style={{ margin: '0 auto' }}>
            Join over 4,809+ satisfied customers worldwide who trust Sharamed for authentic medications and timely doorstep delivery.
          </p>
        </div>

        <div className="reviews-grid" style={{ marginBottom: 68 }}>
          {REVIEWS.map((rev, idx) => (
            <motion.article
              key={rev.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -4 }}
            >
              <GlassSurface
                width="100%"
                height="100%"
                borderRadius={22}
                blur={10}
                displace={0.35}
                backgroundOpacity={0.82}
                className="glass-light"
                style={{
                  border: '1px solid #e1ecf5',
                  boxShadow: '0 12px 30px rgba(19, 35, 47, 0.05)'
                }}
              >
                <div style={{ padding: '16px 18px', width: '100%' }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: 12
                    }}
                  >
                    <div style={{ display: 'flex', gap: 3, color: '#d4af5a' }}>
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star key={i} size={16} fill="#d4af5a" />
                      ))}
                    </div>
                    <Quote size={22} style={{ color: '#e12454', opacity: 0.45 }} />
                  </div>

                  <p style={{ fontSize: 14.5, color: '#223645', marginBottom: 14, lineHeight: 1.65 }}>
                    "{rev.quote}"
                  </p>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      borderTop: '1px solid #e7eff6',
                      paddingTop: 12
                    }}
                  >
                    <div>
                      <strong style={{ display: 'block', fontSize: 14.5, color: '#223645' }}>
                        {rev.author}
                      </strong>
                      <span style={{ fontSize: 12.5, color: '#647589' }}>{rev.location}</span>
                    </div>
                    <span
                      style={{
                        padding: '4px 10px',
                        borderRadius: 999,
                        background: 'rgba(143, 181, 105, 0.16)',
                        color: '#5a7d38',
                        fontSize: 11.5,
                        fontWeight: 600
                      }}
                    >
                      {rev.product}
                    </span>
                  </div>
                </div>
              </GlassSurface>
            </motion.article>
          ))}
        </div>

        {/* Partners & Logistics Sites matching medlives.in */}
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <h2 className="section-heading" style={{ fontSize: '1.85rem' }}>
            Our Partners & Courier Networks
          </h2>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))',
            gap: 16
          }}
        >
          {PARTNERS.map((partner, idx) => {
            const Icon = partner.icon;
            return (
              <motion.div
                key={partner.name}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                whileHover={{ y: -4 }}
                style={{
                  padding: '20px 14px',
                  borderRadius: 18,
                  background: '#ffffff',
                  border: '1px solid #e3edf5',
                  textAlign: 'center',
                  boxShadow: '0 8px 22px rgba(19, 35, 47, 0.04)'
                }}
              >
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 12,
                    background: '#f4f9fd',
                    color: '#0b3c49',
                    display: 'grid',
                    placeItems: 'center',
                    margin: '0 auto 10px'
                  }}
                >
                  <Icon size={22} />
                </div>
                <strong style={{ display: 'block', fontSize: 14, color: '#223645' }}>
                  {partner.name}
                </strong>
                <span style={{ fontSize: 12, color: '#647589' }}>{partner.sub}</span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

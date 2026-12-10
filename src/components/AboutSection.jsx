import { motion } from 'framer-motion';
import { Check, Target, Sparkles, Quote, ArrowRight, ZoomIn, ShieldCheck } from 'lucide-react';
import GlassSurface from './GlassSurface';

const WHY_CHOOSE_POINTS = [
  {
    num: '1. Extensive Range of Products:',
    desc: 'We offer a comprehensive selection of prescription medications, over-the-counter drugs, wellness products, and more. Our catalog is continuously updated to ensure you find everything you need in one place.'
  },
  {
    num: '2. Certified and Trusted:',
    desc: 'All our products are sourced from reputable manufacturers and suppliers, ensuring they meet the highest standards of quality and safety. We are committed to maintaining the trust and satisfaction of our customers.'
  },
  {
    num: '3. Easy and Secure Shopping:',
    desc: 'Our user-friendly website is designed to provide a hassle-free shopping experience. With secure payment options and discreet packaging, we prioritize your privacy and convenience.'
  },
  {
    num: '4. Expert Guidance:',
    desc: 'Our team includes licensed pharmacists and healthcare professionals who are available to provide expert advice and answer any questions you may have about our products and services.'
  },
  {
    num: '5. Customer-Centric Approach:',
    desc: 'At MedLives, customer satisfaction is at the heart of everything we do. We are dedicated to offering personalized service, timely delivery, and exceptional support to ensure a positive experience every time you shop with us.'
  }
];

const LEADERSHIP_QUOTES = [
  {
    name: 'Richard G Benjamin',
    role: 'founder & CEO',
    quote:
      'At MEDLIVES, we are dedicated to transforming the healthcare experience by providing safe, reliable, and convenient access to a wide range of pharmaceutical products and services. We understand the importance of trust in healthcare, and we work tirelessly to earn and maintain that trust through our rigorous quality standards and customer-centric approach. Your well-being is our foremost priority, and we remain steadfast in our mission to serve you with integrity and professionalism. Thank you for placing your trust in MEDLIVES.'
  },
  {
    name: 'Prakash R',
    role: 'Managing Director',
    quote:
      'At MEDLIVES, we are committed to setting the standard in online pharmaceutical care. As we continue to innovate and expand, we remain focused on our core values: providing timely, accessible, and affordable medical products, supported by a team of experienced professionals who prioritize your health and safety above all else. Thank you for placing your confidence in MEDLIVES. We look forward to supporting your healthcare journey with the utmost professionalism and care.'
  }
];

export default function AboutSection({ onOpenImage, onOpenLogo, onScrollTo }) {
  const previewFeature = {
    id: 'about-feature-stock',
    name: 'Sharamed Quality-Controlled Dispensary',
    genericName: 'Authentic Branded Medications',
    strength: '100% Tested',
    manufacturer: 'Certified Global Suppliers',
    packInfo: 'Tamper-Sealed Stock',
    image: '/images/products/assorted-pharmacy-stock.webp',
    thumb: '/images/thumbs/assorted-pharmacy-stock.webp',
    alt: 'Sharamed certified pharmaceutical inventory',
    description:
      'High-quality branded medications and healthcare products prepared for discreet doorstep delivery.'
  };

  return (
    <section
      id="about-us"
      style={{
        padding: '84px 0',
        background: '#ffffff',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <div className="container">
        {/* Block 1: Welcome + Our Mission (Exact structure from medlives.in/about/, Sharamed WebP image & logo) */}
        <div className="why-grid" style={{ marginBottom: 72 }}>
          {/* Left Visual Column with Sharamed WebP Image & Logo */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            style={{ position: 'relative' }}
          >
            <div
              style={{
                position: 'relative',
                borderRadius: 28,
                padding: 18,
                background: 'linear-gradient(145deg, #0b3c49 0%, #164e5f 100%)',
                boxShadow: '0 24px 54px rgba(11, 60, 73, 0.2)'
              }}
            >
              <div
                onClick={() => onOpenImage(previewFeature)}
                role="button"
                tabIndex={0}
                onKeyDown={e => e.key === 'Enter' && onOpenImage(previewFeature)}
                style={{
                  position: 'relative',
                  borderRadius: 20,
                  overflow: 'hidden',
                  height: 390,
                  cursor: 'zoom-in',
                  background: '#081f2a'
                }}
              >
                <img
                  src="/images/products/assorted-pharmacy-stock.webp"
                  alt="Sharamed Online Pharmacy authentic pharmaceutical stock"
                  loading="lazy"
                  decoding="async"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to top, rgba(7, 30, 41, 0.72), transparent 50%)',
                    display: 'flex',
                    alignItems: 'flex-end',
                    justifyContent: 'space-between',
                    padding: 18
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
                      fontWeight: 700
                    }}
                  >
                    <ZoomIn size={14} /> Click to View Image
                  </span>
                </div>
              </div>

              {/* Floating GlassSurface Brand Logo Overlay */}
              <div style={{ marginTop: 14 }}>
                <GlassSurface
                  width="100%"
                  height="auto"
                  borderRadius={18}
                  blur={12}
                  displace={0.4}
                  backgroundOpacity={0.14}
                  className="glass-dark"
                  style={{ border: '1px solid rgba(255,255,255,0.22)' }}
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
                        <strong style={{ display: 'block', fontSize: 15 }}>Sharamed Pharmacy Shield</strong>
                        <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.78)' }}>
                          Certified Quality & Doorstep Fulfillment
                        </span>
                      </div>
                    </div>
                    <ShieldCheck size={22} style={{ color: '#8fb569', flexShrink: 0 }} />
                  </div>
                </GlassSurface>
              </div>
            </div>
          </motion.div>

          {/* Right Copy Column - Exact Text from medlives.in/about/ */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
          >
            <h5
              style={{
                fontSize: 15,
                fontWeight: 600,
                color: '#e12454',
                textTransform: 'uppercase',
                letterSpacing: '1.2px',
                marginBottom: 10
              }}
            >
              About Us
            </h5>
            <h2 className="section-heading" style={{ marginBottom: 18 }}>
              Welcome to MedLives Online Pharmacy
            </h2>

            <p style={{ fontSize: 15.5, color: '#647589', lineHeight: 1.75, marginBottom: 28 }}>
              At MedLives, we are dedicated to providing a convenient and reliable online pharmacy experience, bringing high-quality medications and healthcare products directly to your doorstep. Our mission is to ensure that our customers have access to a wide range of pharmaceuticals and health-related products, all while enjoying the ease and comfort of online shopping.
            </p>

            {/* Our Mission Box */}
            <GlassSurface
              width="100%"
              height="auto"
              borderRadius={20}
              blur={10}
              displace={0.35}
              backgroundOpacity={0.75}
              className="glass-light"
              style={{
                border: '1px solid #dfebf4',
                boxShadow: '0 12px 30px rgba(19, 35, 47, 0.05)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16, padding: '16px 18px' }}>
                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: 14,
                    background: 'rgba(143, 181, 105, 0.16)',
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
                    Our mission is to make healthcare accessible to everyone, everywhere. We believe in empowering our customers with the knowledge and resources they need to take charge of their health. By offering a seamless online platform, we strive to bridge the gap between quality healthcare products and those who need them.
                  </p>
                </div>
              </div>
            </GlassSurface>
          </motion.div>
        </div>

        {/* Block 2: Our Approch / Why Choose Us? (Exact 5-point list + make appointment CTA) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          style={{
            position: 'relative',
            borderRadius: 28,
            padding: '44px 36px',
            background: 'linear-gradient(135deg, #071e29 0%, #0b3c49 58%, #154e5f 100%)',
            color: '#ffffff',
            marginBottom: 72,
            overflow: 'hidden',
            boxShadow: '0 26px 56px rgba(11, 60, 73, 0.22)'
          }}
        >
          <div
            aria-hidden="true"
            className="animate-orb-1"
            style={{
              position: 'absolute',
              top: -50,
              right: -40,
              width: 300,
              height: 300,
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(225, 36, 84, 0.38), transparent 70%)'
            }}
          />

          <GlassSurface
            width="100%"
            height="auto"
            borderRadius={24}
            blur={12}
            displace={0.45}
            backgroundOpacity={0.12}
            className="glass-dark"
            style={{ border: '1px solid rgba(255,255,255,0.2)' }}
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
                  We believe in empowering our customers with the knowledge and resources they need to take charge of their health. By offering a seamless online platform, we strive to bridge the gap between quality healthcare products and those who need them.
                </p>

                <ul
                  style={{
                    listStyle: 'none',
                    margin: '0 0 28px',
                    padding: 0,
                    display: 'grid',
                    gap: 14
                  }}
                >
                  {WHY_CHOOSE_POINTS.map(point => (
                    <li
                      key={point.num}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: 12,
                        fontSize: 14.5,
                        color: 'rgba(245, 250, 252, 0.92)',
                        lineHeight: 1.65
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
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => onScrollTo('contact')}
                  className="btn-med-primary"
                >
                  <span className="btn-circle">
                    <ArrowRight size={16} />
                  </span>
                  <span>make appointment</span>
                </button>
              </div>
            </div>
          </GlassSurface>
        </motion.div>

        {/* Block 3: Leadership Section (Exact quotes & authors from medlives.in/about/) */}
        <div style={{ textAlign: 'center', marginBottom: 38 }}>
          <span className="section-eyebrow">Leadership Message</span>
          <h2 className="section-heading">MedLives</h2>
        </div>

        <div className="reviews-grid">
          {LEADERSHIP_QUOTES.map((leader, idx) => (
            <motion.div
              key={leader.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <GlassSurface
                width="100%"
                height="100%"
                borderRadius={24}
                blur={10}
                displace={0.35}
                backgroundOpacity={0.85}
                className="glass-light"
                style={{
                  border: '1px solid #e1ecf5',
                  boxShadow: '0 14px 36px rgba(19, 35, 47, 0.06)'
                }}
              >
                <div
                  style={{
                    padding: '22px 20px',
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
                  <div style={{ borderTop: '1px solid #e8f0f6', paddingTop: 14 }}>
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
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

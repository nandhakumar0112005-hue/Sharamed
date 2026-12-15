import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  MapPin,
  Phone,
  Globe,
  Send,
  CheckCircle2,
  User,
  FileText,
  MessageSquare,
  ArrowUp
} from 'lucide-react';
import GlassSurface from './GlassSurface';

const QUICK_MENU = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'products', label: 'Products', href: '#products' },
  { id: 'gallery', label: 'Gallery', href: '#gallery' },
  { id: 'reviews', label: 'Reviews', href: '#reviews' },
  { id: 'contact', label: 'Contact', href: '#contact' }
];

const PRODUCT_LINES = [
  'Medical Home Care',
  'Neurology Sargery',
  'Body Surgery',
  'Blood Cancer',
  'Allergic Issue',
  'Dental Care'
];

export default function ContactAndFooter({ prefilledProduct, onOpenLogo, onNavigate, showContact = true }) {
  const [form, setForm] = useState({
    YourName: '',
    YourEmail: '',
    YourPhone: '',
    YourSubject: '',
    YourMessage: ''
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefilledProduct) {
      setForm(prev => ({
        ...prev,
        YourSubject: `Order Inquiry: ${prefilledProduct}`,
        YourMessage: `Hello, I would like pricing and delivery availability for ${prefilledProduct}.`
      }));
      setSubmitted(false);
    }
  }, [prefilledProduct]);

  const handleSubmit = e => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      {showContact && (
      <section
        id="contact"
        style={{
          padding: '72px 0 0',
          background: '#f4f9fd'
        }}
      >
        <div className="container">
          {/* Top 3 Contact Info Cards (Mail Here / Visit Here / Call Here) */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 24,
              marginBottom: 60
            }}
          >
            <motion.a
              href="mailto:sharamedpharmacy@gmail.com"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              whileHover={{ y: -6 }}
              style={{ display: 'block' }}
            >
              <GlassSurface
                width="100%"
                height="100%"
                borderRadius={22}
                blur={10}
                refraction={false}
                displace={0.35}
                backgroundOpacity={0.86}
                className="glass-light"
                style={{
                  border: '1px solid #e1ecf5',
                  boxShadow: '0 14px 34px rgba(19, 35, 47, 0.06)'
                }}
              >
                <div style={{ padding: '24px 18px', textAlign: 'center', width: '100%' }}>
                  <div
                    style={{
                      width: 68,
                      height: 68,
                      borderRadius: '50%',
                      background: 'rgba(225, 36, 84, 0.1)',
                      color: '#e12454',
                      display: 'grid',
                      placeItems: 'center',
                      margin: '0 auto 16px'
                    }}
                  >
                    <Mail size={28} />
                  </div>
                  <h3 style={{ fontSize: 22, fontWeight: 700, color: '#223645', marginBottom: 8 }}>
                    Mail Here
                  </h3>
                  <p style={{ margin: 0, fontSize: 15, color: '#647589', wordBreak: 'break-word' }}>
                    sharamedpharmacy@gmail.com
                  </p>
                </div>
              </GlassSurface>
            </motion.a>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.08 }}
              whileHover={{ y: -6 }}
            >
              <GlassSurface
                width="100%"
                height="100%"
                borderRadius={22}
                blur={10}
                refraction={false}
                displace={0.35}
                backgroundOpacity={0.86}
                className="glass-light"
                style={{
                  border: '1px solid #e1ecf5',
                  boxShadow: '0 14px 34px rgba(19, 35, 47, 0.06)'
                }}
              >
                <div style={{ padding: '24px 18px', textAlign: 'center', width: '100%' }}>
                  <div
                    style={{
                      width: 68,
                      height: 68,
                      borderRadius: '50%',
                      background: 'rgba(143, 181, 105, 0.14)',
                      color: '#749a4e',
                      display: 'grid',
                      placeItems: 'center',
                      margin: '0 auto 16px'
                    }}
                  >
                    <MapPin size={28} />
                  </div>
                  <h3 style={{ fontSize: 22, fontWeight: 700, color: '#223645', marginBottom: 8 }}>
                    Visit Here
                  </h3>
                  <p style={{ margin: 0, fontSize: 15, color: '#647589' }}>
                    📍New York, NY. 📍Chennai, India .
                  </p>
                </div>
              </GlassSurface>
            </motion.div>

            <motion.a
              href="tel:+18507923815"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.16 }}
              whileHover={{ y: -6 }}
              style={{ display: 'block' }}
            >
              <GlassSurface
                width="100%"
                height="100%"
                borderRadius={22}
                blur={10}
                refraction={false}
                displace={0.35}
                backgroundOpacity={0.86}
                className="glass-light"
                style={{
                  border: '1px solid #e1ecf5',
                  boxShadow: '0 14px 34px rgba(19, 35, 47, 0.06)'
                }}
              >
                <div style={{ padding: '24px 18px', textAlign: 'center', width: '100%' }}>
                  <div
                    style={{
                      width: 68,
                      height: 68,
                      borderRadius: '50%',
                      background: 'rgba(11, 60, 73, 0.1)',
                      color: '#0b3c49',
                      display: 'grid',
                      placeItems: 'center',
                      margin: '0 auto 16px'
                    }}
                  >
                    <Phone size={28} />
                  </div>
                  <h3 style={{ fontSize: 22, fontWeight: 700, color: '#223645', marginBottom: 8 }}>
                    Call Here
                  </h3>
                  <p style={{ margin: 0, fontSize: 15, color: '#647589' }}>+1 850 792-3815 .</p>
                </div>
              </GlassSurface>
            </motion.a>
          </div>

          {/* Form Section Heading ("Anything On your Mind" / "Estimate Your Idea") */}
          <div style={{ textAlign: 'center', marginBottom: 34 }}>
            <h5
              style={{
                fontSize: 15,
                fontWeight: 600,
                color: '#e12454',
                textTransform: 'uppercase',
                letterSpacing: '1.3px',
                marginBottom: 8
              }}
            >
              Anything On your Mind
            </h5>
            <h2 className="section-heading">Estimate Your Idea</h2>
          </div>

          {/* Exact 5-Field Contact Form wrapped in ReactBits GlassSurface */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.55 }}
            style={{
              position: 'relative',
              maxWidth: 960,
              margin: '0 auto 72px',
              borderRadius: 28,
              padding: 32,
              background: 'linear-gradient(135deg, #0b3c49 0%, #174c5d 100%)',
              boxShadow: '0 24px 56px rgba(11, 60, 73, 0.22)',
              overflow: 'hidden'
            }}
          >
            <div
              aria-hidden="true"
              className="animate-orb-1"
              style={{
                position: 'absolute',
                top: -40,
                right: -40,
                width: 240,
                height: 240,
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(225, 36, 84, 0.4), transparent 70%)'
              }}
            />

            <GlassSurface
              width="100%"
              height="auto"
              borderRadius={22}
              blur={10}
              refraction={false}
              displace={0.45}
              backgroundOpacity={0.12}
              className="glass-dark"
              style={{ border: '1px solid rgba(255,255,255,0.22)' }}
            >
              <div style={{ width: '100%', padding: '16px 18px' }}>
                {submitted ? (
                  <div style={{ textAlign: 'center', padding: '36px 16px', color: '#fff' }}>
                    <CheckCircle2 size={48} style={{ color: '#8fb569', margin: '0 auto 14px' }} />
                    <h3 style={{ color: '#ffffff', fontSize: 22, marginBottom: 8 }}>
                      Message Received!
                    </h3>
                    <p style={{ color: 'rgba(255,255,255,0.84)', marginBottom: 20 }}>
                      Thank you, <strong>{form.YourName || 'Customer'}</strong>. Your message regarding{' '}
                      <strong>{form.YourSubject || 'Pharmacy Inquiry'}</strong> has been submitted.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="btn-med-green"
                    >
                      <span className="btn-circle">
                        <Send size={15} />
                      </span>
                      <span>Send Another Message</span>
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 16, width: '100%' }}>
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                        gap: 16
                      }}
                    >
                      <div style={{ position: 'relative' }}>
                        <User size={16} style={fieldIconStyle} />
                        <input
                          type="text"
                          name="YourName"
                          required
                          placeholder="Your Name"
                          value={form.YourName}
                          onChange={e => setForm({ ...form, YourName: e.target.value })}
                          style={inputStyle}
                        />
                      </div>

                      <div style={{ position: 'relative' }}>
                        <Mail size={16} style={fieldIconStyle} />
                        <input
                          type="email"
                          name="YourEmail"
                          required
                          placeholder="Your Email"
                          value={form.YourEmail}
                          onChange={e => setForm({ ...form, YourEmail: e.target.value })}
                          style={inputStyle}
                        />
                      </div>

                      <div style={{ position: 'relative' }}>
                        <Phone size={16} style={fieldIconStyle} />
                        <input
                          type="text"
                          name="YourPhone"
                          placeholder="Your Phone"
                          value={form.YourPhone}
                          onChange={e => setForm({ ...form, YourPhone: e.target.value })}
                          style={inputStyle}
                        />
                      </div>

                      <div style={{ position: 'relative' }}>
                        <FileText size={16} style={fieldIconStyle} />
                        <input
                          type="text"
                          name="YourSubject"
                          placeholder="Your Subject"
                          value={form.YourSubject}
                          onChange={e => setForm({ ...form, YourSubject: e.target.value })}
                          style={inputStyle}
                        />
                      </div>
                    </div>

                    <div style={{ position: 'relative' }}>
                      <MessageSquare size={16} style={{ ...fieldIconStyle, top: 16 }} />
                      <textarea
                        name="YourMessage"
                        rows={5}
                        required
                        placeholder="Your Message"
                        value={form.YourMessage}
                        onChange={e => setForm({ ...form, YourMessage: e.target.value })}
                        style={{ ...inputStyle, paddingTop: 14, resize: 'vertical' }}
                      />
                    </div>

                    <div style={{ textAlign: 'center', marginTop: 6 }}>
                      <button type="submit" className="btn-med-primary">
                        <span className="btn-circle">
                          <Send size={16} />
                        </span>
                        <span>get action</span>
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </GlassSurface>
          </motion.div>
        </div>

        {/* Embedded Google Map from medlives.in/contact/ */}
        <div style={{ width: '100%', height: 340, borderTop: '1px solid #dbe7f0' }}>
          <iframe
            loading="lazy"
            src="https://maps.google.com/maps?q=New%20York%2C%20NY.&t=m&z=10&output=embed&iwloc=near"
            title="New York, NY."
            aria-label="New York, NY."
            style={{ width: '100%', height: '100%', border: 0, display: 'block' }}
          />
        </div>
      </section>
      )}

      {/* Dark Navy Footer matching medlives.in (#13232F & #0d1b26) with Sharamed WebP logo */}
      <footer style={{ background: '#13232f', color: 'rgba(255,255,255,0.78)', paddingTop: 68 }}>
        <div className="container" style={{ paddingBottom: 52 }}>
          <div className="footer-grid">
            {/* Brand Column */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                <button
                  type="button"
                  onClick={onOpenLogo}
                  style={{
                    padding: 0,
                    width: 52,
                    height: 52,
                    borderRadius: 14,
                    overflow: 'hidden',
                    border: '2px solid rgba(212,175,90,0.55)',
                    background: '#0b3c49'
                  }}
                >
                  <img
                    src="/images/sharamed-logo.webp"
                    alt="Sharamed Pharmacy Logo"
                    loading="lazy"
                    decoding="async"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </button>
                <div>
                  <h3 style={{ color: '#ffffff', fontSize: 22, fontWeight: 800 }}>Sharamed</h3>
                  <span style={{ fontSize: 12, color: '#8fb569', fontWeight: 600 }}>
                    Online Pharmacy
                  </span>
                </div>
              </div>
              <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.7)', lineHeight: 1.7 }}>
                Trusted online pharmacy delivering lab-verified medications safely and discreetly to your doorstep worldwide.
              </p>
            </div>

            {/* Quick Menu */}
            <div>
              <h3 style={{ color: '#ffffff', fontSize: 18, marginBottom: 18 }}>Quick Menu</h3>
              <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 10 }}>
                {QUICK_MENU.map(link => (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      onClick={e => {
                        e.preventDefault();
                        onNavigate?.(link.id);
                      }}
                      style={{ color: 'rgba(255,255,255,0.75)', fontSize: 14 }}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Products */}
            <div>
              <h3 style={{ color: '#ffffff', fontSize: 18, marginBottom: 18 }}>Products</h3>
              <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 10 }}>
                {PRODUCT_LINES.map(cat => (
                  <li key={cat}>
                    <a
                      href="#products"
                      onClick={e => {
                        e.preventDefault();
                        onNavigate?.('products');
                      }}
                      style={{ color: 'rgba(255,255,255,0.75)', fontSize: 14 }}
                    >
                      {cat}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 style={{ color: '#ffffff', fontSize: 18, marginBottom: 18 }}>Contact Info</h3>
              <div style={{ display: 'grid', gap: 12, fontSize: 14 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Mail size={16} style={{ color: '#e12454', flexShrink: 0 }} />
                  <span>sharamedpharmacy@gmail.com</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Globe size={16} style={{ color: '#8fb569', flexShrink: 0 }} />
                  <span>sharamed.in</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <MapPin size={16} style={{ color: '#d4af5a', flexShrink: 0 }} />
                  <span>New York, NY. Chennai, India .</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Phone size={16} style={{ color: '#8fb569', flexShrink: 0 }} />
                  <span>+1 850 792-3815</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div style={{ background: '#0d1b26', padding: '18px 0' }}>
          <div
            className="container"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
              fontSize: 13.5,
              color: 'rgba(255,255,255,0.68)'
            }}
          >
            <span>Copyright ©{new Date().getFullYear()} Sharamed Online Pharmacy. All Rights Reserved.</span>
            <a
              href="#top"
              onClick={e => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              aria-label="Scroll back to top"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '7px 14px',
                borderRadius: 999,
                background: 'rgba(255,255,255,0.08)',
                color: '#ffffff',
                fontSize: 12.5,
                fontWeight: 600
              }}
            >
              <ArrowUp size={14} /> Back to Top
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}

const inputStyle = {
  width: '100%',
  padding: '13px 14px 13px 40px',
  borderRadius: 12,
  border: '1px solid rgba(255,255,255,0.22)',
  background: 'rgba(255,255,255,0.96)',
  color: '#223645',
  fontSize: 14,
  outline: 'none'
};

const fieldIconStyle = {
  position: 'absolute',
  left: 14,
  top: '50%',
  transform: 'translateY(-50%)',
  color: '#e12454',
  pointerEvents: 'none'
};

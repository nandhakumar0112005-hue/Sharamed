import { useState } from 'react';
import { motion } from 'framer-motion';
import { Globe2, Plane, Clock, MapPin } from 'lucide-react';
import GlassSurface from './GlassSurface';
import { COUNTRIES } from '../data/catalog';

export default function GlobalCoverage() {
  const [activeCountry, setActiveCountry] = useState(COUNTRIES[0]);

  return (
    <section
      style={{
        padding: '84px 0',
        background: '#ffffff',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 42 }}>
          <span className="section-eyebrow">
            <Globe2 size={14} /> Worldwide Fulfillment
          </span>
          <h2 className="section-heading">Our Countries</h2>
          <p className="section-sub" style={{ margin: '0 auto' }}>
            Fast, discreet, customs-cleared express courier routes connecting major global destinations.
          </p>
        </div>

        {/* Interactive Map Container with GlassSurface Overlay */}
        <div
          style={{
            position: 'relative',
            borderRadius: 28,
            overflow: 'hidden',
            background: 'linear-gradient(135deg, #071e29 0%, #0d3a48 55%, #164f61 100%)',
            padding: '32px 24px',
            boxShadow: '0 24px 60px rgba(11, 60, 73, 0.2)'
          }}
        >
          {/* Ambient glow */}
          <div
            aria-hidden="true"
            className="animate-orb-1"
            style={{
              position: 'absolute',
              top: '15%',
              left: '25%',
              width: 320,
              height: 320,
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(143, 181, 105, 0.28), transparent 70%)'
            }}
          />

          {/* Interactive Pin Map Canvas */}
          <div
            style={{
              position: 'relative',
              height: 320,
              borderRadius: 20,
              background:
                'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.01) 100%)',
              border: '1px solid rgba(255,255,255,0.12)',
              overflow: 'hidden',
              marginBottom: 22
            }}
          >
            {/* Subtle world grid lines */}
            <svg
              viewBox="0 0 1000 420"
              preserveAspectRatio="none"
              aria-hidden="true"
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.25 }}
            >
              <defs>
                <pattern id="worldGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="0.7" />
                </pattern>
              </defs>
              <rect width="1000" height="420" fill="url(#worldGrid)" />
              {/* Stylized continents silhouette paths */}
              <path
                d="M110,95 Q190,65 270,115 Q295,165 245,215 Q195,220 155,175 Z"
                fill="rgba(143,181,105,0.22)"
              />
              <path
                d="M235,235 Q285,245 305,310 Q275,375 235,345 Q215,285 235,235 Z"
                fill="rgba(143,181,105,0.18)"
              />
              <path
                d="M430,85 Q520,60 580,105 Q570,165 495,160 Q435,145 430,85 Z"
                fill="rgba(212,175,90,0.2)"
              />
              <path
                d="M465,175 Q540,175 565,245 Q535,335 485,315 Q450,245 465,175 Z"
                fill="rgba(212,175,90,0.15)"
              />
              <path
                d="M585,100 Q725,75 815,145 Q785,225 675,220 Q605,190 585,100 Z"
                fill="rgba(143,181,105,0.24)"
              />
              <path
                d="M765,275 Q845,260 880,315 Q850,365 785,345 Q755,310 765,275 Z"
                fill="rgba(225,36,84,0.22)"
              />
            </svg>

            {/* Interactive Country Pins */}
            {COUNTRIES.map(country => {
              const isSelected = activeCountry.code === country.code;
              return (
                <button
                  key={country.code}
                  type="button"
                  onClick={() => setActiveCountry(country)}
                  style={{
                    position: 'absolute',
                    left: country.x,
                    top: country.y,
                    transform: 'translate(-50%, -50%)',
                    background: 'transparent',
                    border: 'none',
                    padding: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 4,
                    zIndex: isSelected ? 4 : 2
                  }}
                >
                  <span style={{ position: 'relative', display: 'grid', placeItems: 'center' }}>
                    {isSelected && (
                      <span
                        className="pulse-ring"
                        style={{
                          position: 'absolute',
                          width: 34,
                          height: 34,
                          borderRadius: '50%',
                          background: 'rgba(225, 36, 84, 0.5)'
                        }}
                      />
                    )}
                    <span
                      style={{
                        width: isSelected ? 18 : 13,
                        height: isSelected ? 18 : 13,
                        borderRadius: '50%',
                        background: isSelected ? '#e12454' : '#8fb569',
                        border: '2px solid #ffffff',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.4)',
                        transition: 'all 0.25s ease'
                      }}
                    />
                  </span>
                  <span
                    style={{
                      padding: '3px 9px',
                      borderRadius: 999,
                      background: isSelected ? '#e12454' : 'rgba(7, 30, 41, 0.85)',
                      color: '#ffffff',
                      fontSize: 11,
                      fontWeight: 600,
                      whiteSpace: 'nowrap',
                      border: '1px solid rgba(255,255,255,0.2)'
                    }}
                  >
                    {country.name}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Selected Country GlassSurface Summary + Country Pills */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 16
            }}
          >
            <GlassSurface
              width="auto"
              height="auto"
              borderRadius={18}
              blur={12}
              displace={0.4}
              refraction={false}
              backgroundOpacity={0.14}
              className="glass-dark"
              style={{ border: '1px solid rgba(255,255,255,0.2)' }}
            >
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  gap: 20,
                  padding: '8px 14px',
                  color: '#ffffff'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <MapPin size={18} style={{ color: '#e12454' }} />
                  <div>
                    <div style={{ fontSize: 11, color: '#f3d485', fontWeight: 600 }}>Active Corridor</div>
                    <strong style={{ fontSize: 15 }}>{activeCountry.name}</strong>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13.5 }}>
                  <Clock size={16} style={{ color: '#8fb569' }} />
                  <span>{activeCountry.eta}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13.5 }}>
                  <Plane size={16} style={{ color: '#d4af5a' }} />
                  <span>{activeCountry.region} Tracked Air</span>
                </div>
              </div>
            </GlassSurface>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {COUNTRIES.map(c => (
                <motion.button
                  key={c.code}
                  type="button"
                  whileHover={{ y: -2 }}
                  onClick={() => setActiveCountry(c)}
                  style={{
                    padding: '8px 14px',
                    borderRadius: 999,
                    border:
                      activeCountry.code === c.code
                        ? '1px solid #d4af5a'
                        : '1px solid rgba(255,255,255,0.2)',
                    background:
                      activeCountry.code === c.code
                        ? 'rgba(212, 175, 90, 0.22)'
                        : 'rgba(255,255,255,0.08)',
                    color: '#ffffff',
                    fontSize: 12.5,
                    fontWeight: 600
                  }}
                >
                  {c.name}
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

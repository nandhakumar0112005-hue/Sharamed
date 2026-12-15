import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function PageLoader({ visible: controlledVisible, runKey = 0, onComplete }) {
  const [internalVisible, setInternalVisible] = useState(true);
  const DURATION_MS = 3400;

  const isControlled = typeof controlledVisible === 'boolean';
  const visible = isControlled ? controlledVisible : internalVisible;

  useEffect(() => {
    if (!visible) return undefined;
    const timer = setTimeout(() => {
      if (isControlled) {
        onComplete?.();
      } else {
        setInternalVisible(false);
      }
    }, DURATION_MS);
    return () => clearTimeout(timer);
  }, [visible, runKey, isControlled, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key={`sharamed-logo-loader-${runKey}`}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Sharamed Loading"
          role="status"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 250,
            background: 'radial-gradient(circle at 50% 45%, #0c3b49 0%, #071e29 56%, #041017 100%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 24
          }}
        >
          {/* Logo Only — No Bubble Frame, No Text Indicator */}
          <div
            style={{
              position: 'relative',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            {/* Subtle Backlit Golden Aura behind Logo */}
            <motion.div
              aria-hidden="true"
              animate={{
                scale: [0.85, 1.08, 0.96, 1.24],
                opacity: [0.25, 0.55, 0.45, 0.85]
              }}
              transition={{
                duration: 3.3,
                times: [0, 0.45, 0.7, 1],
                ease: 'easeInOut'
              }}
              style={{
                position: 'absolute',
                top: '42%',
                width: 280,
                height: 280,
                transform: 'translateY(-50%)',
                borderRadius: '50%',
                background:
                  'radial-gradient(circle, rgba(243, 212, 133, 0.34) 0%, rgba(212, 175, 90, 0.14) 50%, transparent 72%)',
                filter: 'blur(32px)',
                pointerEvents: 'none'
              }}
            />

            {/* Large Floating Sharamed Shield Logo + Final Shine Sweep */}
            <motion.div
              initial={{ opacity: 0, scale: 0.82, y: 14 }}
              animate={{
                opacity: [0, 1, 1, 1],
                scale: [0.82, 1.0, 0.98, 1.05],
                y: [14, -8, 4, -4]
              }}
              transition={{
                duration: 3.25,
                times: [0, 0.32, 0.68, 1],
                ease: 'easeInOut'
              }}
              style={{
                position: 'relative',
                width: 'clamp(200px, 28vw, 256px)',
                height: 'auto',
                zIndex: 2,
                filter:
                  'drop-shadow(0 18px 28px rgba(212, 175, 90, 0.42)) drop-shadow(0 0 38px rgba(243, 212, 133, 0.28))'
              }}
            >
              <img
                src="/images/sharamed-shield.webp"
                alt="Sharamed Logo"
                fetchPriority="high"
                style={{
                  width: '100%',
                  height: 'auto',
                  display: 'block'
                }}
              />

              {/* Diagonal Golden-White Shine Sweep Masked Exactly to Shield Shape */}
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
                <motion.div
                  initial={{ x: '-140%', opacity: 0 }}
                  animate={{
                    x: ['-140%', '-140%', '160%'],
                    opacity: [0, 0, 1, 0.9, 0]
                  }}
                  transition={{
                    duration: 3.2,
                    times: [0, 0.62, 0.88, 0.95, 1],
                    ease: 'easeInOut'
                  }}
                  style={{
                    position: 'absolute',
                    top: '-30%',
                    bottom: '-30%',
                    width: '55%',
                    transform: 'skewX(-24deg)',
                    background:
                      'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,248,220,0.85) 50%, rgba(255,255,255,0) 100%)',
                    filter: 'blur(4px)'
                  }}
                />
              </div>
            </motion.div>

            {/* Golden Shadow Directly Underneath the Logo */}
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{
                opacity: [0, 0.85, 0.65, 1],
                scaleX: [0.7, 0.95, 1.04, 1.12],
                scaleY: [0.8, 0.95, 1.0, 1.05]
              }}
              transition={{
                duration: 3.25,
                times: [0, 0.35, 0.7, 1],
                ease: 'easeInOut'
              }}
              style={{
                width: 'clamp(190px, 26vw, 240px)',
                height: 36,
                marginTop: 14,
                borderRadius: '50%',
                background:
                  'radial-gradient(ellipse at center, rgba(243, 212, 133, 0.78) 0%, rgba(212, 175, 90, 0.42) 45%, rgba(212, 175, 90, 0) 74%)',
                filter: 'blur(10px)',
                pointerEvents: 'none',
                zIndex: 1
              }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

import { useEffect, useRef, useState, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, ZoomIn } from 'lucide-react';

/**
 * Frameless 3D Concave Gallery Wall ("curves around the viewer").
 * Supports mouse-wheel/trackpad scroll, pointer drag inertia, and auto-glide.
 */
export default function ConcaveCarousel({ items = [], onSelectItem }) {
  const stageRef = useRef(null);
  const offsetRef = useRef(0);
  const velocityRef = useRef(0);
  const isVisibleRef = useRef(true);
  const dragRef = useRef({
    active: false,
    startX: 0,
    lastX: 0,
    moved: false
  });

  const [paused, setPaused] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState(-1);
  const [tiltY, setTiltY] = useState(0);
  const [, setRenderTick] = useState(0);

  const count = items.length;
  const visibleArcCount = Math.min(11, Math.max(5, count));

  const prefetchFull = url => {
    if (!url) return;
    const img = new Image();
    img.src = url;
  };

  // Pause 60fps 3D gallery loop whenever scrolled away from viewport
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;
    const io = new IntersectionObserver(
      entries => {
        isVisibleRef.current = entries.some(entry => entry.isIntersecting);
      },
      { rootMargin: '220px 0px' }
    );
    io.observe(stage);
    return () => io.disconnect();
  }, []);

  // Animation & inertia loop (only ticks when gallery is near/in viewport)
  useEffect(() => {
    if (!count) return undefined;
    let rafId = 0;
    let lastTime = performance.now();

    const loop = now => {
      const dt = Math.min(0.05, (now - lastTime) * 0.001);
      lastTime = now;

      if (isVisibleRef.current && !document.hidden && !dragRef.current.active) {
        if (Math.abs(velocityRef.current) > 0.0008) {
          offsetRef.current += velocityRef.current * dt;
          velocityRef.current *= Math.pow(0.05, dt);
          offsetRef.current = ((offsetRef.current % count) + count) % count;
          setRenderTick(t => (t + 1) % 100000);
        } else if (!paused && hoveredIdx === -1) {
          offsetRef.current += dt * 0.42;
          offsetRef.current = ((offsetRef.current % count) + count) % count;
          setRenderTick(t => (t + 1) % 100000);
        }
      }

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [count, paused, hoveredIdx]);

  // Smooth wheel response without blocking normal vertical page scrolling
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || !count) return undefined;

    const handleWheel = e => {
      const isHorizontalIntent = e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY);
      const rawDelta = isHorizontalIntent ? (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) : e.deltaY;
      const clamped = Math.max(-160, Math.min(160, rawDelta));

      if (isHorizontalIntent) {
        e.preventDefault();
        offsetRef.current = ((offsetRef.current + clamped * 0.0038) % count + count) % count;
        velocityRef.current = Math.max(-9, Math.min(9, velocityRef.current + clamped * 0.032));
      } else {
        // Gentle spin while allowing vertical page scroll to stay silky-smooth
        velocityRef.current = Math.max(-4.5, Math.min(4.5, velocityRef.current + clamped * 0.014));
      }
    };

    stage.addEventListener('wheel', handleWheel, { passive: false });
    return () => stage.removeEventListener('wheel', handleWheel);
  }, [count]);

  const stepBy = useCallback(
    delta => {
      if (!count) return;
      velocityRef.current += delta * 2.8;
    },
    [count]
  );

  const handlePointerDown = e => {
    dragRef.current = {
      active: true,
      startX: e.clientX,
      lastX: e.clientX,
      moved: false
    };
    velocityRef.current = 0;
  };

  const handlePointerMove = e => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (rect) {
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      setTiltY(ny * -7);
    }

    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.lastX;
    if (Math.abs(e.clientX - dragRef.current.startX) > 6) {
      dragRef.current.moved = true;
    }
    dragRef.current.lastX = e.clientX;
    offsetRef.current = ((offsetRef.current - dx * 0.011) % count + count) % count;
  };

  const handlePointerUp = e => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.lastX;
    velocityRef.current = -dx * 0.25;
    dragRef.current.active = false;
  };

  if (!count) return null;

  const halfWindow = Math.floor(visibleArcCount / 2);
  const centerFloat = offsetRef.current;
  const baseIdx = Math.floor(centerFloat);
  const frac = centerFloat - baseIdx;

  const radius = 920;
  const angleStep = 0.245;

  const slots = [];
  for (let offset = -halfWindow - 1; offset <= halfWindow + 1; offset++) {
    const rel = offset - frac;
    const absRel = Math.abs(rel);
    if (absRel > halfWindow + 0.95) continue;

    const itemIdx = (((baseIdx + offset) % count) + count) % count;
    const item = items[itemIdx];
    const theta = rel * angleStep;

    const x = radius * Math.sin(theta);
    const z = radius * (1 - Math.cos(theta)) * 0.94;
    const rotateYDeg = (-theta * 180) / Math.PI;

    const edgeFade = Math.max(0, Math.min(1, 1 - Math.max(0, absRel - (halfWindow - 0.45)) * 1.05));
    const isHovered = hoveredIdx === itemIdx;
    const cardScale = isHovered ? 1.07 : 1;

    slots.push({
      key: `${item.id}-${offset}`,
      item,
      itemIdx,
      absRel,
      x,
      z,
      rotateYDeg,
      edgeFade,
      isHovered,
      cardScale
    });
  }

  slots.sort((a, b) => a.z - b.z);

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        userSelect: 'none'
      }}
    >
      {/* Frameless Full-Width 3D Perspective Stage */}
      <div
        ref={stageRef}
        tabIndex={0}
        onKeyDown={e => {
          if (e.key === 'ArrowRight') stepBy(1.4);
          if (e.key === 'ArrowLeft') stepBy(-1.4);
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={e => {
          handlePointerUp(e);
          setTiltY(0);
          setHoveredIdx(-1);
        }}
        style={{
          position: 'relative',
          height: 410,
          width: '100%',
          overflow: 'hidden',
          perspective: '1220px',
          perspectiveOrigin: '50% 50%',
          cursor: dragRef.current.active ? 'grabbing' : 'grab',
          touchAction: 'pan-y',
          outline: 'none'
        }}
      >
        {/* Subtle Ambient Glow */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: '14% 12%',
            borderRadius: '50%',
            background:
              'radial-gradient(ellipse at center, rgba(94, 234, 212, 0.14) 0%, rgba(212, 175, 90, 0.08) 45%, transparent 72%)',
            filter: 'blur(26px)',
            pointerEvents: 'none'
          }}
        />

        {/* Concave 3D Cylinder Container */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            transformStyle: 'preserve-3d',
            transform: `rotateX(${tiltY}deg) translateZ(-140px)`,
            transition: 'transform 0.25s ease-out'
          }}
        >
          {slots.map(({ key, item, itemIdx, x, z, rotateYDeg, edgeFade, isHovered, cardScale, absRel }) => {
            const isCenter = absRel < 0.55;
            return (
              <div
                key={key}
                onMouseEnter={() => {
                  setHoveredIdx(itemIdx);
                  prefetchFull(item.image);
                }}
                onMouseLeave={() => setHoveredIdx(-1)}
                onClick={() => {
                  if (dragRef.current.moved) return;
                  onSelectItem(item);
                }}
                role="button"
                tabIndex={0}
                onKeyDown={e => e.key === 'Enter' && onSelectItem(item)}
                aria-label={`View details for ${item.name}`}
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '50%',
                  width: 230,
                  height: 310,
                  marginLeft: -115,
                  marginTop: -155,
                  borderRadius: 20,
                  overflow: 'hidden',
                  cursor: 'pointer',
                  opacity: edgeFade,
                  transformStyle: 'preserve-3d',
                  transform: `translate3d(${x.toFixed(2)}px, ${isHovered ? -8 : 0}px, ${z.toFixed(2)}px) rotateY(${rotateYDeg.toFixed(2)}deg) scale(${cardScale})`,
                  border: 'none',
                  boxShadow: isHovered
                    ? '0 24px 52px rgba(0, 0, 0, 0.6), 0 0 28px rgba(243, 212, 133, 0.28)'
                    : '0 18px 40px rgba(4, 18, 26, 0.52)',
                  background: '#081e29',
                  transition: 'box-shadow 0.25s ease'
                }}
              >
                <img
                  src={item.thumb || item.image}
                  alt={item.alt}
                  draggable={false}
                  loading="lazy"
                  decoding="async"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    pointerEvents: 'none'
                  }}
                />

                {/* Top Strength & Click Prompt */}
                <div
                  style={{
                    position: 'absolute',
                    top: 10,
                    left: 10,
                    right: 10,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    pointerEvents: 'none'
                  }}
                >
                  <span
                    style={{
                      padding: '4px 9px',
                      borderRadius: 999,
                      background: 'rgba(225, 36, 84, 0.9)',
                      color: '#ffffff',
                      fontSize: 10.5,
                      fontWeight: 600
                    }}
                  >
                    {item.strength}
                  </span>
                  <span
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: '50%',
                      background: isHovered ? '#f3d485' : 'rgba(255,255,255,0.2)',
                      color: isHovered ? '#071e29' : '#ffffff',
                      backdropFilter: 'blur(6px)',
                      display: 'grid',
                      placeItems: 'center',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    <ZoomIn size={14} />
                  </span>
                </div>

                {/* Bottom Caption */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 'auto 0 0 0',
                    padding: '32px 12px 12px',
                    background:
                      'linear-gradient(to top, rgba(5, 19, 27, 0.95) 0%, rgba(5, 19, 27, 0.58) 65%, transparent 100%)',
                    pointerEvents: 'none'
                  }}
                >
                  <div
                    style={{
                      fontSize: 10.5,
                      fontWeight: 600,
                      color: '#f3d485',
                      textTransform: 'uppercase',
                      letterSpacing: '0.6px',
                      marginBottom: 2
                    }}
                  >
                    {item.manufacturer}
                  </div>
                  <div
                    style={{
                      fontFamily: "'Poppins', sans-serif",
                      fontSize: 13.5,
                      fontWeight: 600,
                      color: '#ffffff',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis'
                    }}
                  >
                    {item.name}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Clean Minimal Controls Centered Below Without Outer Frame */}
      <div
        className="container"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          marginTop: 10,
          color: 'rgba(229, 242, 248, 0.84)',
          fontSize: 12.5
        }}
      >
        <span>
          Scroll, drag, or use arrows to spin • Click any product image to view details
        </span>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <button
            type="button"
            aria-label="Scroll concave gallery left"
            onClick={() => stepBy(-1.4)}
            style={ctrlBtnStyle}
          >
            <ChevronLeft size={16} />
          </button>
          <button
            type="button"
            aria-label={paused ? 'Resume gallery rotation' : 'Pause gallery rotation'}
            onClick={() => setPaused(p => !p)}
            style={{
              ...ctrlBtnStyle,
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
            aria-label="Scroll concave gallery right"
            onClick={() => stepBy(1.4)}
            style={ctrlBtnStyle}
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

const ctrlBtnStyle = {
  height: 34,
  width: 34,
  borderRadius: 999,
  border: '1px solid rgba(255, 255, 255, 0.24)',
  background: 'rgba(255, 255, 255, 0.08)',
  color: '#ffffff',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center'
};

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { ArrowRight, ShieldCheck, Sparkles, ZoomIn } from 'lucide-react';
import GlassSurface from './GlassSurface';
import { PRODUCTS } from '../data/catalog';

const HUBS = [
  { name: 'London', metric: 'Priority Air', lat: 51.5, lon: -0.1 },
  { name: 'New York', metric: 'US Hub', lat: 40.7, lon: -74.0 },
  { name: 'Chennai', metric: 'India Hub', lat: 13.08, lon: 80.27 },
  { name: 'Toronto', metric: 'Tracked', lat: 43.65, lon: -79.38 },
  { name: 'Frankfurt', metric: 'EU Courier', lat: 50.11, lon: 8.68 },
  { name: 'Dubai', metric: 'Express', lat: 25.2, lon: 55.27 },
  { name: 'Sydney', metric: 'AU Dispatch', lat: -33.86, lon: 151.2 },
  { name: 'Singapore', metric: 'APAC Hub', lat: 1.35, lon: 103.82 }
];

// Great-circle live courier arcs connecting hub indices
const ROUTES = [
  [ 1, 0 ], // New York -> London
  [ 0, 4 ], // London -> Frankfurt
  [ 2, 5 ], // Chennai -> Dubai
  [ 5, 0 ], // Dubai -> London
  [ 1, 3 ], // New York -> Toronto
  [ 2, 7 ], // Chennai -> Singapore
  [ 7, 6 ], // Singapore -> Sydney
  [ 4, 2 ]  // Frankfurt -> Chennai
];

const TRUST_STATUS = [
  '58k+ Successful Deliveries · 4,809+ Satisfied Clients',
  '100% Lab-Tested Genuine Stock · Tracked Doorstep Courier',
  'Click here to inspect featured verified Sharamed packaging'
];

function latLonToVec(latDeg, lonDeg) {
  const lat = (latDeg * Math.PI) / 180;
  const lon = (lonDeg * Math.PI) / 180;
  return {
    x: Math.cos(lat) * Math.cos(lon),
    y: Math.sin(lat),
    z: Math.cos(lat) * Math.sin(lon)
  };
}

function slerpVec(a, b, t) {
  const dot = Math.min(1, Math.max(-1, a.x * b.x + a.y * b.y + a.z * b.z));
  const omega = Math.acos(dot);
  if (omega < 0.001) {
    return {
      x: a.x + (b.x - a.x) * t,
      y: a.y + (b.y - a.y) * t,
      z: a.z + (b.z - a.z) * t
    };
  }
  const sinO = Math.sin(omega);
  const wa = Math.sin((1 - t) * omega) / sinO;
  const wb = Math.sin(t * omega) / sinO;
  // Lift arc slightly off sphere surface for realistic 3D flight trajectory
  const lift = 1 + Math.sin(t * Math.PI) * 0.14;
  return {
    x: (a.x * wa + b.x * wb) * lift,
    y: (a.y * wa + b.y * wb) * lift,
    z: (a.z * wa + b.z * wb) * lift
  };
}

function buildSphereData(count = 260) {
  const pts = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    pts.push({
      x: Math.cos(theta) * r,
      y,
      z: Math.sin(theta) * r
    });
  }

  const edges = [];
  const seen = new Set();
  const maxDistSq = 0.21;

  for (let i = 0; i < pts.length; i++) {
    const neighbors = [];
    for (let j = 0; j < pts.length; j++) {
      if (i === j) continue;
      const dx = pts[ i ].x - pts[ j ].x;
      const dy = pts[ i ].y - pts[ j ].y;
      const dz = pts[ i ].z - pts[ j ].z;
      const d2 = dx * dx + dy * dy + dz * dz;
      if (d2 < maxDistSq) neighbors.push({ j, d2 });
    }
    neighbors.sort((a, b) => a.d2 - b.d2);
    for (let k = 0; k < Math.min(4, neighbors.length); k++) {
      const a = Math.min(i, neighbors[ k ].j);
      const b = Math.max(i, neighbors[ k ].j);
      const key = `${a}-${b}`;
      if (!seen.has(key)) {
        seen.add(key);
        edges.push([ a, b ]);
      }
    }
  }

  // Subtle ambient drifting micro-particles in background
  const particles = Array.from({ length: 42 }, (_, idx) => ({
    angle: (idx * 2.399) % (Math.PI * 2),
    dist: 1.06 + (idx % 9) * 0.045,
    speed: 0.08 + (idx % 5) * 0.03,
    size: 0.9 + (idx % 3) * 0.55,
    phase: idx * 0.7
  }));

  const hubs = HUBS.map(h => ({
    ...h,
    vec: latLonToVec(h.lat, h.lon)
  }));

  return { pts, edges, hubs, particles };
}

function rotatePoint(p, rotY, rotX) {
  const cosY = Math.cos(rotY);
  const sinY = Math.sin(rotY);
  const x1 = p.x * cosY - p.z * sinY;
  const z1 = p.x * sinY + p.z * cosY;

  const cosX = Math.cos(rotX);
  const sinX = Math.sin(rotX);
  const y2 = p.y * cosX - z1 * sinX;
  const z2 = p.y * sinX + z1 * cosX;

  return { x: x1, y: y2, z: z2 };
}

function projectPoint(r, cx, cy, radius) {
  const camDist = 3.1;
  const scale = camDist / (camDist - r.z);
  return {
    sx: cx + r.x * radius * scale,
    sy: cy - r.y * radius * scale,
    scale,
    z: r.z
  };
}

function NetworkGlobeCanvas() {
  const canvasRef = useRef(null);
  const wrapRef = useRef(null);
  const pointerRef = useRef({
    targetTilt: 0.24,
    currentTilt: 0.24,
    targetYawBoost: 0,
    currentYawBoost: 0,
    clickPulses: []
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const data = buildSphereData(260);
    let width = 0;
    let height = 0;
    let dpr = 1;
    let visible = true;
    let rafId = 0;
    const startTime = performance.now();

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      dpr = Math.min(2, window.devicePixelRatio || 1);
      width = Math.max(280, Math.round(rect.width));
      height = Math.max(280, Math.round(rect.height));
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    const io = new IntersectionObserver(entries => {
      visible = entries.some(e => e.isIntersecting);
      if (visible && !rafId) rafId = requestAnimationFrame(draw);
    });
    io.observe(wrap);

    const draw = now => {
      rafId = 0;
      if (!visible || document.hidden) return;
      rafId = requestAnimationFrame(draw);

      const elapsed = (now - startTime) * 0.001;
      const ptr = pointerRef.current;
      ptr.currentTilt += (ptr.targetTilt - ptr.currentTilt) * 0.06;
      ptr.currentYawBoost += (ptr.targetYawBoost - ptr.currentYawBoost) * 0.05;

      const rotY = elapsed * 0.26 + ptr.currentYawBoost;
      const rotX = ptr.currentTilt + Math.sin(elapsed * 0.45) * 0.04;

      // Dual sweeping deploy pulses
      const waveA = 1.2 - ((elapsed * 0.44) % 1) * 2.4;
      const waveB = 1.2 - (((elapsed * 0.44 + 0.5) % 1)) * 2.4;
      const originA = rotatePoint(data.hubs[ 0 ].vec, rotY, rotX);
      const originB = rotatePoint(data.hubs[ 2 ].vec, rotY, rotX);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const radius = Math.min(width, height) * 0.41;
      const cx = width * 0.54;
      const cy = height * 0.47;

      // 1. Volumetric 3D Atmosphere & Fresnel Rim Glow
      const outerHalo = ctx.createRadialGradient(cx, cy, radius * 0.72, cx, cy, radius * 1.32);
      outerHalo.addColorStop(0, 'rgba(94, 234, 212, 0.16)');
      outerHalo.addColorStop(0.45, 'rgba(212, 175, 90, 0.09)');
      outerHalo.addColorStop(1, 'rgba(7, 30, 41, 0)');
      ctx.fillStyle = outerHalo;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.32, 0, Math.PI * 2);
      ctx.fill();

      // Volumetric shaded globe core (lit from top-left)
      const coreGrad = ctx.createRadialGradient(
        cx - radius * 0.34,
        cy - radius * 0.34,
        radius * 0.08,
        cx,
        cy,
        radius * 1.04
      );
      coreGrad.addColorStop(0, 'rgba(24, 96, 114, 0.42)');
      coreGrad.addColorStop(0.55, 'rgba(11, 52, 66, 0.58)');
      coreGrad.addColorStop(0.88, 'rgba(6, 26, 36, 0.78)');
      coreGrad.addColorStop(1, 'rgba(94, 234, 212, 0.22)');
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.02, 0, Math.PI * 2);
      ctx.fill();

      // Crisp spherical Fresnel rim stroke
      ctx.strokeStyle = 'rgba(94, 234, 212, 0.25)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.01, 0, Math.PI * 2);
      ctx.stroke();

      // 2. Subtle Orbital Satellite Ring around Globe
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.32 + Math.sin(elapsed * 0.3) * 0.04);
      ctx.scale(1, 0.28);
      ctx.strokeStyle = 'rgba(243, 212, 133, 0.22)';
      ctx.lineWidth = 1.4;
      ctx.setLineDash([ 5, 9 ]);
      ctx.beginPath();
      ctx.arc(0, 0, radius * 1.24, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      // Moving orbital satellite dot
      const satAngle = elapsed * 0.75;
      const sxSat = Math.cos(satAngle) * radius * 1.24;
      const sySat = Math.sin(satAngle) * radius * 1.24;
      ctx.fillStyle = '#f3d485';
      ctx.beginPath();
      ctx.arc(sxSat, sySat, 3.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // 3. Ambient Space Dust Particles
      for (let p = 0; p < data.particles.length; p++) {
        const pt = data.particles[ p ];
        const ang = pt.angle + elapsed * pt.speed;
        const px = cx + Math.cos(ang) * radius * pt.dist;
        const py = cy + Math.sin(ang) * radius * pt.dist * 0.88;
        const twinkle = 0.35 + 0.65 * Math.abs(Math.sin(elapsed * 1.4 + pt.phase));
        ctx.fillStyle = `rgba(186, 230, 253, ${0.42 * twinkle})`;
        ctx.beginPath();
        ctx.arc(px, py, pt.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Clean expired click ripples
      ptr.clickPulses = ptr.clickPulses.filter(cp => elapsed - cp.born < 2.2);

      // 4. Project all 3D mesh vertices
      const projected = new Array(data.pts.length);
      for (let i = 0; i < data.pts.length; i++) {
        const r = rotatePoint(data.pts[ i ], rotY, rotX);
        const proj = projectPoint(r, cx, cy, radius);
        const dotA = r.x * originA.x + r.y * originA.y + r.z * originA.z;
        const dotB = r.x * originB.x + r.y * originB.y + r.z * originB.z;
        let pulseGlow = Math.max(
          Math.exp(-Math.pow((dotA - waveA) / 0.22, 2)),
          Math.exp(-Math.pow((dotB - waveB) / 0.22, 2)) * 0.85
        );

        // Interactive click wave boost
        for (let c = 0; c < ptr.clickPulses.length; c++) {
          const cp = ptr.clickPulses[ c ];
          const age = elapsed - cp.born;
          const cpRot = rotatePoint(cp.vec, rotY, rotX);
          const d = r.x * cpRot.x + r.y * cpRot.y + r.z * cpRot.z;
          const targetDot = 1 - age * 0.95;
          pulseGlow = Math.max(pulseGlow, Math.exp(-Math.pow((d - targetDot) / 0.2, 2)) * (1 - age / 2.2));
        }

        projected[ i ] = { ...proj, pulse: pulseGlow };
      }

      // 5. Draw 3D Network Mesh Edges
      ctx.lineCap = 'round';
      for (let e = 0; e < data.edges.length; e++) {
        const [ ia, ib ] = data.edges[ e ];
        const a = projected[ ia ];
        const b = projected[ ib ];
        const zAvg = (a.z + b.z) * 0.5;
        if (zAvg < -0.52) continue;

        const frontFade = Math.max(0.06, (zAvg + 0.55) / 1.55);
        const edgePulse = Math.max(a.pulse, b.pulse);
        const alpha = Math.min(0.95, 0.1 + frontFade * 0.32 + edgePulse * 0.55);

        ctx.strokeStyle =
          edgePulse > 0.35
            ? `rgba(243, 212, 133, ${alpha})`
            : `rgba(94, 234, 212, ${alpha * 0.8})`;
        ctx.lineWidth = edgePulse > 0.35 ? 1.5 : 0.85;
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
        ctx.stroke();
      }

      // 6. Draw 3D Network Vertices
      for (let i = 0; i < projected.length; i++) {
        const p = projected[ i ];
        if (p.z < -0.45) continue;
        const front = Math.max(0.15, (p.z + 0.55) / 1.55);
        const rDot = (1.1 + p.pulse * 1.8) * (0.85 + front * 0.3);
        const alpha = Math.min(0.98, 0.2 + front * 0.45 + p.pulse * 0.55);
        ctx.fillStyle =
          p.pulse > 0.38
            ? `rgba(255, 245, 210, ${alpha})`
            : `rgba(143, 181, 105, ${alpha})`;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, rDot, 0, Math.PI * 2);
        ctx.fill();
      }

      // 7. Great-Circle Express Flight Arcs + Shooting Light Packets
      for (let rIdx = 0; rIdx < ROUTES.length; rIdx++) {
        const [ fromI, toI ] = ROUTES[ rIdx ];
        const va = data.hubs[ fromI ].vec;
        const vb = data.hubs[ toI ].vec;

        // Draw arc spline in 18 steps
        const steps = 18;
        let prevProj = null;
        for (let s = 0; s <= steps; s++) {
          const t = s / steps;
          const v = slerpVec(va, vb, t);
          const rot = rotatePoint(v, rotY, rotX);
          const proj = projectPoint(rot, cx, cy, radius);
          if (prevProj && (proj.z > -0.15 || prevProj.z > -0.15)) {
            const zVis = Math.max(0.08, (Math.min(proj.z, prevProj.z) + 0.25) / 1.25);
            ctx.strokeStyle = `rgba(243, 212, 133, ${0.32 * zVis})`;
            ctx.lineWidth = 1.35;
            ctx.beginPath();
            ctx.moveTo(prevProj.sx, prevProj.sy);
            ctx.lineTo(proj.sx, proj.sy);
            ctx.stroke();
          }
          prevProj = proj;
        }

        // Animated glowing courier comet racing along the 3D arc
        const packetT = (elapsed * 0.42 + rIdx * 0.19) % 1;
        const tailSteps = 6;
        for (let k = 0; k < tailSteps; k++) {
          const tk = Math.max(0, packetT - k * 0.025);
          const v = slerpVec(va, vb, tk);
          const rot = rotatePoint(v, rotY, rotX);
          if (rot.z < -0.12) continue;
          const proj = projectPoint(rot, cx, cy, radius);
          const fade = (1 - k / tailSteps) * Math.min(1, (rot.z + 0.2) / 0.5);
          ctx.fillStyle =
            k === 0
              ? `rgba(255, 255, 255, ${fade})`
              : `rgba(225, 36, 84, ${fade * 0.85})`;
          ctx.beginPath();
          ctx.arc(proj.sx, proj.sy, k === 0 ? 3.2 : 2.3 - k * 0.25, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 8. Draw Active Hub Beacons with Expanding Pulse Rings & Labels
      for (let h = 0; h < data.hubs.length; h++) {
        const hub = data.hubs[ h ];
        const r = rotatePoint(hub.vec, rotY, rotX);
        if (r.z < 0.05) continue;

        const proj = projectPoint(r, cx, cy, radius);
        const visibility = Math.min(1, (r.z - 0.05) / 0.35);

        const dotA = r.x * originA.x + r.y * originA.y + r.z * originA.z;
        const waveHit = Math.exp(-Math.pow((dotA - waveA) / 0.28, 2));
        const ringCycle = (elapsed * 0.85 + h * 0.21) % 1;

        // Dual concentric expanding rings
        ctx.strokeStyle = `rgba(243, 212, 133, ${(1 - ringCycle) * 0.8 * visibility})`;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(proj.sx, proj.sy, 4 + ringCycle * 22, 0, Math.PI * 2);
        ctx.stroke();

        const ring2 = (ringCycle + 0.5) % 1;
        ctx.strokeStyle = `rgba(94, 234, 212, ${(1 - ring2) * 0.55 * visibility})`;
        ctx.lineWidth = 1.0;
        ctx.beginPath();
        ctx.arc(proj.sx, proj.sy, 4 + ring2 * 18, 0, Math.PI * 2);
        ctx.stroke();

        // Bright beacon core
        ctx.fillStyle = `rgba(255, 255, 255, ${(0.84 + waveHit * 0.16) * visibility})`;
        ctx.shadowColor = 'rgba(243, 212, 133, 0.95)';
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.arc(proj.sx, proj.sy, 3.4 + waveHit * 1.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        if (r.z > 0.2) {
          ctx.font = '600 12.5px "Poppins", sans-serif';
          ctx.fillStyle = `rgba(255, 255, 255, ${0.96 * visibility})`;
          ctx.fillText(hub.name, proj.sx + 11, proj.sy + 4);
          const nameW = ctx.measureText(hub.name).width;
          ctx.font = '500 11px "Rubik", sans-serif';
          ctx.fillStyle = `rgba(186, 230, 253, ${0.86 * visibility})`;
          ctx.fillText(hub.metric, proj.sx + 17 + nameW, proj.sy + 4);
        }
      }
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      onMouseMove={e => {
        const rect = e.currentTarget.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        pointerRef.current.targetTilt = 0.24 + ny * 0.42;
        pointerRef.current.targetYawBoost = nx * 0.55;
      }}
      onMouseLeave={() => {
        pointerRef.current.targetTilt = 0.24;
        pointerRef.current.targetYawBoost = 0;
      }}
      onClick={e => {
        const rect = e.currentTarget.getBoundingClientRect();
        const nx = Math.max(-0.85, Math.min(0.85, ((e.clientX - rect.left) / rect.width - 0.54) * 2.1));
        const ny = Math.max(-0.85, Math.min(0.85, -((e.clientY - rect.top) / rect.height - 0.47) * 2.1));
        const nz = Math.sqrt(Math.max(0.05, 1 - nx * nx - ny * ny));
        pointerRef.current.clickPulses.push({
          vec: { x: nx, y: ny, z: nz },
          born: performance.now() * 0.001
        });
      }}
      title="Move mouse or click globe to trigger dispatch pulse"
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        cursor: 'grab'
      }}
    >
      <canvas
        ref={canvasRef}
        aria-label="Interactive realistic 3D global pharmacy delivery network globe"
        style={{ width: '100%', height: '100%', display: 'block' }}
      />
    </div>
  );
}

export default function Hero({ onOpenImage, onScrollTo }) {
  const [ statusIdx, setStatusIdx ] = useState(0);
  const heroRef = useRef(null);
  const isHeroVisible = useInView(heroRef, { margin: '150px 0px' });

  useEffect(() => {
    if (!isHeroVisible) return undefined;
    const timer = setInterval(() => {
      setStatusIdx(prev => (prev + 1) % TRUST_STATUS.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [ isHeroVisible ]);

  return (
    <section
      ref={heroRef}
      id="home"
      style={{
        position: 'relative',
        overflow: 'hidden',
        background: 'linear-gradient(135deg, #071e29 0%, #0b3c49 52%, #154d5f 100%)',
        color: '#ffffff',
        minHeight: 'clamp(600px, 85vh, 780px)',
        display: 'flex',
        alignItems: 'center'
      }}
    >
      {/* Dynamic floating ambient orbs behind GlassSurface & Globe */}
      <div
        aria-hidden="true"
        className="animate-orb-1"
        style={{
          position: 'absolute',
          top: '-12%',
          left: '-6%',
          width: 440,
          height: 440,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(225, 36, 84, 0.24) 0%, transparent 70%)',
          pointerEvents: 'none'
        }}
      />
      <div
        aria-hidden="true"
        className="animate-orb-2"
        style={{
          position: 'absolute',
          bottom: '-18%',
          right: '24%',
          width: 480,
          height: 480,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(143, 181, 105, 0.18) 0%, transparent 70%)',
          pointerEvents: 'none'
        }}
      />

      {/* Right-Edge Realistic 3D Network Globe (outer div keeps translateY(-50%) intact) */}
      <div
        className="hero26-globe-wrap"
        style={{
          position: 'absolute',
          top: '44%',
          right: '-8%',
          transform: 'translateY(-50%)',
          width: 'min(65vw, 760px)',
          height: 'min(65vw, 760px)',
          zIndex: 1,
          pointerEvents: 'auto'
        }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9, x: 40 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.9, ease: [ 0.22, 1, 0.36, 1 ] }}
          style={{ width: '100%', height: '100%' }}
        >
          <NetworkGlobeCanvas />
        </motion.div>
      </div>

      {/* Left Column with Original Sharamed Online Pharmacy Content */}
      <div className="container" style={{ position: 'relative', zIndex: 2, padding: '80px 20px' }}>
        <div style={{ maxWidth: 590 }}>
          {/* Original Eyebrow Badge */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            style={{ marginBottom: 18 }}
          >
            <GlassSurface
              width="fit-content"
              height="auto"
              borderRadius={999}
              borderWidth={0.06}
              brightness={44}
              opacity={0.92}
              blur={12}
              displace={0.45}
              backgroundOpacity={0.12}
              saturation={1.35}
              distortionScale={-120}
              className="glass-dark"
              style={{ border: '1px solid rgba(255, 255, 255, 0.18)' }}
            >
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '3px 12px',
                  fontSize: 12,
                  fontWeight: 600,
                  letterSpacing: '1px',
                  textTransform: 'uppercase',
                  color: '#f7e5b4'
                }}
              >
                <motion.span
                  animate={isHeroVisible ? { rotate: [ 0, 14, -14, 0 ], scale: [ 1, 1.15, 1 ] } : false}
                  transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                  style={{ display: 'inline-flex' }}
                >
                  <Sparkles size={14} style={{ color: '#d4af5a' }} />
                </motion.span>
                <span>Welcome To Our Trusted Global Dispensary</span>
              </div>
            </GlassSurface>
          </motion.div>

          {/* Original Brand Name & Title with Shimmer Accent */}
          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [ 0.22, 1, 0.36, 1 ] }}
            style={{
              fontFamily: "'Poppins', sans-serif",
              fontSize: 'clamp(2.45rem, 5vw, 4rem)',
              fontWeight: 800,
              color: '#ffffff',
              lineHeight: 1.09,
              letterSpacing: '-0.8px',
              marginBottom: 20
            }}
          >
            Sharamed Online
            <br />
            <motion.span
              animate={isHeroVisible ? { backgroundPosition: [ '0% 50%', '100% 50%', '0% 50%' ] } : false}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                background: 'linear-gradient(90deg, #f3d485 0%, #8fb569 50%, #f3d485 100%)',
                backgroundSize: '200% auto',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}
            >
              Pharmacy
            </motion.span>
          </motion.h1>

          {/* Original Sharamed Hero Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: [ 0.22, 1, 0.36, 1 ] }}
            style={{
              fontSize: 16.5,
              color: 'rgba(229, 242, 248, 0.88)',
              lineHeight: 1.65,
              maxWidth: 500,
              marginBottom: 32
            }}
          >
            Genuine,{' '}
            <strong style={{ color: '#ffffff' }}>lab-tested medications</strong>{' '}
            delivered straight to your doorstep — discreet packaging with tracked global dispatch.
          </motion.p>

          {/* Dual Animated Pill Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24 }}
            style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 14, marginBottom: 40 }}
          >
            <motion.button
              type="button"
              whileHover={{ scale: 1.05, y: -2, backgroundColor: '#8fb569' }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 360, damping: 20 }}
              onClick={() => onScrollTo('contact')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 9,
                padding: '13px 24px',
                borderRadius: 999,
                border: 'none',
                background: '#e12454',
                color: '#ffffff',
                fontFamily: "'Poppins', sans-serif",
                fontSize: 14.5,
                fontWeight: 600,
                boxShadow: '0 10px 28px rgba(225, 36, 84, 0.38)'
              }}
            >
              <span>Contact To Place Order</span>
              <ArrowRight size={16} />
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ scale: 1.05, y: -2, backgroundColor: 'rgba(143, 181, 105, 0.26)' }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 360, damping: 20 }}
              onClick={() => onScrollTo('products')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '13px 24px',
                borderRadius: 999,
                border: '1px solid rgba(143, 181, 105, 0.55)',
                background: 'rgba(143, 181, 105, 0.14)',
                color: '#ffffff',
                fontFamily: "'Poppins', sans-serif",
                fontSize: 14.5,
                fontWeight: 600
              }}
            >
              <ZoomIn size={15} style={{ color: '#f3d485' }} />
              <span>Browse {PRODUCTS.length} Products</span>
            </motion.button>
          </motion.div>

          {/* Animated Live Status Pill (GlassSurface + Smooth Text Swap) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.32 }}
            whileHover={{ scale: 1.02 }}
            onClick={() => onOpenImage(PRODUCTS[ 0 ])}
            role="button"
            tabIndex={0}
            onKeyDown={e => e.key === 'Enter' && onOpenImage(PRODUCTS[ 0 ])}
            title="Click to view verified Sharamed product packaging"
            style={{ width: 'fit-content', maxWidth: '100%', cursor: 'pointer' }}
          >
            <GlassSurface
              width="fit-content"
              height="auto"
              borderRadius={999}
              borderWidth={0.05}
              brightness={40}
              opacity={0.92}
              blur={12}
              displace={0.45}
              backgroundOpacity={0.12}
              saturation={1.3}
              distortionScale={-110}
              className="glass-dark"
              style={{
                border: '1px solid rgba(255, 255, 255, 0.18)',
                background: 'rgba(255, 255, 255, 0.06)'
              }}
            >
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '4px 12px',
                  fontSize: 13,
                  color: '#e2f1f8',
                  minHeight: 24
                }}
              >
                <span style={{ position: 'relative', display: 'grid', placeItems: 'center' }}>
                  <span
                    className="pulse-ring"
                    style={{
                      position: 'absolute',
                      width: 18,
                      height: 18,
                      borderRadius: '50%',
                      background: 'rgba(143, 181, 105, 0.6)'
                    }}
                  />
                  <ShieldCheck size={15} style={{ color: '#8fb569', flexShrink: 0 }} />
                </span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={statusIdx}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.32 }}
                  >
                    {TRUST_STATUS[ statusIdx ]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </GlassSurface>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .hero26-globe-wrap {
            top: 42% !important;
            right: -28% !important;
            width: 520px !important;
            height: 520px !important;
            opacity: 0.52;
          }
        }
        @media (max-width: 600px) {
          .hero26-globe-wrap {
            top: 38% !important;
            right: -45% !important;
            width: 440px !important;
            height: 440px !important;
            opacity: 0.4;
          }
        }
      `}</style>
    </section>
  );
}

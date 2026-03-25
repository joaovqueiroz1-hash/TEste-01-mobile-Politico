import { useState, useEffect, useRef, useCallback } from "react";
import * as THREE from "three";

const WA = "https://wa.me/5511999999999?text=Quero%20agendar%20uma%20sess%C3%A3o%20estrat%C3%A9gica";
const LOGO_SRC = "data:image/webp;base64,UklGRoAEAABXRUJQVlA4WAoAAAAYAAAA2wAAHAAAQUxQSCIDAAABoFVrW9joeiUg4ZMQCTj466A4aB0UBxMHiYMeBxwHlfBJQMJzESBpMmvNbURMgLZG301/znUg689p9N3+HutA1hdXjjUpQb6UQZEUYfmGw1WMvtvfYx3I+lJOB4bfY3KffyOj7/atqGN/i29f5zWw6M9hPmDXC1N65GaKoTHFaCMWo41YjNOuEOMkaUp5+7hNB1mMcWrYLeVmiqEzxSiFKaWc9aK/6Go2V4Y/d0lvmEcc5hGH+0CIcZIiFL0qg34/ILyAYpIezvDn3nDQo7I1H7CrWWXr28r2JUWoAxGooReBMBBhaX0AqrtXtq9d0aE+JWlh6022P50X7Sf9RVdzKDGoO81AlCrE3grwr7fCoiPA8xTUnFYgjoUfoJgkJfCHqTslh9hiuVmQ9Bmwq91g0fgNipRh6YTK/5XSc4jHvINGZ5iHokN9qulgGo6wtLLa9BedoPr+fyMzxB2qVClADa0E9xlCK4LrGNOwgQ+EH6CYmgZFOyvemvbZGY5MIwVszxtMKpBaBVeE3FrheUzRzkrtRYf6VDdC3uO90CmdRWdY8v5pxEF7V4hSgtIwWKQP3ggV7BQOrfADFFM/fUPd3LFTRB37tVAhbFaYpAxxk6DoXA71qdEnR+4K3lj0e2mG58ZxSQHmzRvuJ5uB11A+g8w39ptFKJJucJekQg2SgetkSg7FBhKscfe0S7Y6i34zFQjSCra5wVNKsJxO5uD3oaxDd0gyPzSc7Q22p0DYZMgy+E/bUClSgel8UgZenQjLOSJHLjrbDP/2VKq2AYoS3BuaIRh8dAXdHNwaAcqeD37I8xA7XYSy4wFLQwUmx9WOkJ9wv4bsA/W5UYE4ZlAOSUcsOp0KfG7WCfEFWCvCG5aOPlQHu4iUgcUkJfD71AuxwHxIPMIuYE7T3SvNrG4FmHoZYNFlFB3cJM003d0rW7dD9Nm36AKytW76JaqfAVc/bOKFZG/gJSl9NoPFdEzcZwcEs3BQMAsNSdMt5e0jTUGjwczCgMzMNGhmkmQWJJnZHjOTZGYjkplZkKQQ0yNvH+kW1DSzPUp7Fv0tbfUh+yMAVlA4IHYAAABwBgCdASrcAB0APkUaikQioaEbZAAoBES0gzgxwCBAfgB+gH8AADTfKLMonAxAj1BCguMOJ1gNmwJ/YAAA/v06khaxwL//C53//wqn+XB+/+rIcban7K3v///4QYWAqKv//8ICGj/vBdCaCfLQCm/gq8GwAAAARVhJRroAAABFeGlmAABJSSoACAAAAAYAEgEDAAEAAAABAAAAGgEFAAEAAABWAAAAGwEFAAEAAABeAAAAKAEDAAEAAAACAAAAEwIDAAEAAAABAAAAaYcEAAEAAABmAAAAAAAAAEgAAAABAAAASAAAAAEAAAAGAACQBwAEAAAAMDIxMAGRBwAEAAAAAQIDAACgBwAEAAAAMDEwMAGgAwABAAAA//8AAAKgBAABAAAA3AAAAAOgBAABAAAAHQAAAAAAAAA=";

/* ══════════════════════════════════════════
   GLOBAL STYLES + FONTS
   ══════════════════════════════════════════ */
function Fonts() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,300;1,400;1,500;1,600;1,700&family=Space+Mono:wght@400;700&display=swap');
      :root {
        --font: 'Poppins', sans-serif;
        --mono: 'Space Mono', monospace;
        --accent: #5B2D8E;
        --dark: #080808;
        --muted: #888;
      }
      * { margin: 0; padding: 0; box-sizing: border-box; }
      html { scroll-behavior: smooth; }
      body { background: var(--dark); color: #fff; overflow-x: hidden; cursor: none; }
      a, button { cursor: none; }
      ::selection { background: var(--accent); color: #fff; }

      @keyframes fadeUp { from { opacity:0; transform:translateY(24px); } to { opacity:1; transform:translateY(0); } }
      @keyframes marquee { 0% { transform:translateX(0); } 100% { transform:translateX(-50%); } }
      @keyframes grain {
        0%,100% { transform:translate(0,0) }
        10% { transform:translate(-5%,-10%) }
        30% { transform:translate(3%,2%) }
        50% { transform:translate(-2%,4%) }
        70% { transform:translate(7%,-6%) }
        90% { transform:translate(-1%,3%) }
      }
      @keyframes borderDraw {
        from { clip-path: inset(0 100% 0 0); }
        to { clip-path: inset(0 0 0 0); }
      }
      @keyframes countPulse {
        0%,100% { transform: scale(1); }
        50% { transform: scale(1.05); }
      }

      .grain-overlay {
        position: fixed; top: -50%; left: -50%; width: 200%; height: 200%;
        background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.03'/%3E%3C/svg%3E");
        pointer-events: none; z-index: 9998; opacity: 0.4;
        animation: grain 0.5s steps(1) infinite;
      }
    `}</style>
  );
}

/* ══════════════════════════════════════════
   CUSTOM CURSOR
   ══════════════════════════════════════════ */
function CustomCursor() {
  const dot = useRef(null);
  const ring = useRef(null);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    const move = (e) => {
      if (dot.current) { dot.current.style.left = e.clientX + "px"; dot.current.style.top = e.clientY + "px"; }
      if (ring.current) { ring.current.style.left = e.clientX + "px"; ring.current.style.top = e.clientY + "px"; }
    };
    const over = () => setHovering(true);
    const out = () => setHovering(false);

    window.addEventListener("mousemove", move);
    document.querySelectorAll("a, button, [data-hover]").forEach(el => {
      el.addEventListener("mouseenter", over);
      el.addEventListener("mouseleave", out);
    });

    const obs = new MutationObserver(() => {
      document.querySelectorAll("a, button, [data-hover]").forEach(el => {
        el.removeEventListener("mouseenter", over);
        el.removeEventListener("mouseleave", out);
        el.addEventListener("mouseenter", over);
        el.addEventListener("mouseleave", out);
      });
    });
    obs.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", move);
      obs.disconnect();
    };
  }, []);

  return (
    <>
      <div ref={dot} style={{
        position: "fixed", width: "6px", height: "6px", background: "#fff", borderRadius: "50%",
        pointerEvents: "none", zIndex: 99999, transform: "translate(-50%,-50%)",
        transition: "width 0.2s, height 0.2s, background 0.2s",
        ...(hovering ? { width: "8px", height: "8px", background: "var(--accent)" } : {}),
      }} />
      <div ref={ring} style={{
        position: "fixed", width: hovering ? "48px" : "32px", height: hovering ? "48px" : "32px",
        border: `1px solid ${hovering ? "var(--accent)" : "rgba(255,255,255,0.3)"}`,
        borderRadius: "50%", pointerEvents: "none", zIndex: 99998,
        transform: "translate(-50%,-50%)", transition: "all 0.15s cubic-bezier(0.16,1,0.3,1)",
        mixBlendMode: "difference",
      }} />
    </>
  );
}

/* ══════════════════════════════════════════
   THREE.JS PARTICLE SCENE (enhanced)
   ══════════════════════════════════════════ */
function ParticleField() {
  const mount = useRef(null);
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!mount.current) return;
    let w = window.innerWidth, h = window.innerHeight;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, w / h, 1, 1000);
    camera.position.z = 300;
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.current.appendChild(renderer.domElement);

    // Particles
    const count = 2200;
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    const vel = new Float32Array(count);
    const sizes = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i*3]=(Math.random()-0.5)*900; pos[i*3+1]=(Math.random()-0.5)*900; pos[i*3+2]=(Math.random()-0.5)*700;
      vel[i] = 0.06 + Math.random() * 0.22;
      sizes[i] = 0.5 + Math.random() * 2;
    }
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("size", new THREE.BufferAttribute(sizes, 1));
    const mat = new THREE.PointsMaterial({ size: 1.4, color: new THREE.Color("#5B2D8E"), transparent: true, opacity: 0.3, sizeAttenuation: true });
    const points = new THREE.Points(geo, mat);
    scene.add(points);

    // Wire icosahedron
    const wireGeo = new THREE.IcosahedronGeometry(110, 2);
    const wireMat = new THREE.MeshBasicMaterial({ color: new THREE.Color("#5B2D8E"), wireframe: true, transparent: true, opacity: 0.04 });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    scene.add(wireMesh);

    // Second smaller wire
    const wire2 = new THREE.Mesh(
      new THREE.OctahedronGeometry(50, 1),
      new THREE.MeshBasicMaterial({ color: new THREE.Color("#5B2D8E"), wireframe: true, transparent: true, opacity: 0.03 })
    );
    wire2.position.set(80, -40, -60);
    scene.add(wire2);

    const onMove = (e) => { mouse.current.x = (e.clientX / w - 0.5) * 2; mouse.current.y = -(e.clientY / h - 0.5) * 2; };
    window.addEventListener("mousemove", onMove);

    let raf, time = 0;
    const animate = () => {
      raf = requestAnimationFrame(animate);
      time += 0.005;
      const p = geo.attributes.position.array;
      for (let i = 0; i < count; i++) { p[i*3+1] -= vel[i]; if (p[i*3+1] < -450) p[i*3+1] = 450; }
      geo.attributes.position.needsUpdate = true;

      points.rotation.y = time * 0.06;
      wireMesh.rotation.x = time * 0.2;
      wireMesh.rotation.y = time * 0.35;
      wire2.rotation.x = -time * 0.3;
      wire2.rotation.z = time * 0.15;

      camera.position.x += (mouse.current.x * 40 - camera.position.x) * 0.015;
      camera.position.y += (mouse.current.y * 40 - camera.position.y) * 0.015;
      camera.lookAt(scene.position);
      renderer.render(scene, camera);
    };
    animate();

    const onResize = () => { w = window.innerWidth; h = window.innerHeight; camera.aspect = w / h; camera.updateProjectionMatrix(); renderer.setSize(w, h); };
    window.addEventListener("resize", onResize);

    return () => { cancelAnimationFrame(raf); window.removeEventListener("mousemove", onMove); window.removeEventListener("resize", onResize); if (mount.current?.contains(renderer.domElement)) mount.current.removeChild(renderer.domElement); renderer.dispose(); };
  }, []);

  return <div ref={mount} style={{ position: "absolute", inset: 0, zIndex: 0 }} />;
}

/* ══════════════════════════════════════════
   HOOKS
   ══════════════════════════════════════════ */
function useScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => { const h = () => { const t = document.body.scrollHeight - window.innerHeight; setP(t > 0 ? window.scrollY / t : 0); }; window.addEventListener("scroll", h, { passive: true }); return () => window.removeEventListener("scroll", h); }, []);
  return p;
}

function useReveal(threshold = 0.1) {
  const ref = useRef(null);
  const [v, setV] = useState(false);
  useEffect(() => { const el = ref.current; if (!el) return; const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setV(true); obs.disconnect(); } }, { threshold }); obs.observe(el); return () => obs.disconnect(); }, [threshold]);
  return [ref, v];
}

function useCountUp(end, inView, dur = 1800) {
  const [val, setVal] = useState(0);
  useEffect(() => { if (!inView) return; const st = performance.now(); const tick = (now) => { const p = Math.min((now - st) / dur, 1); setVal(Math.round((1 - Math.pow(1 - p, 4)) * end)); if (p < 1) requestAnimationFrame(tick); }; requestAnimationFrame(tick); }, [inView, end, dur]);
  return val;
}

/* ══════════════════════════════════════════
   UI PRIMITIVES
   ══════════════════════════════════════════ */
function Reveal({ children, delay = 0, className = "", style = {} }) {
  const [ref, vis] = useReveal();
  return <div ref={ref} className={className} style={{ ...style, opacity: vis ? 1 : 0, transform: vis ? "translateY(0) scale(1)" : "translateY(50px) scale(0.98)", transition: `all 0.9s cubic-bezier(0.16,1,0.3,1) ${delay}s` }}>{children}</div>;
}

function Parallax({ children, speed = 0.3, className = "" }) {
  const ref = useRef(null);
  const [offset, setOffset] = useState(0);
  useEffect(() => { const h = () => { if (!ref.current) return; const rect = ref.current.getBoundingClientRect(); setOffset((rect.top + rect.height / 2 - window.innerHeight / 2) * speed * -1); }; window.addEventListener("scroll", h, { passive: true }); h(); return () => window.removeEventListener("scroll", h); }, [speed]);
  return <div ref={ref} className={className} style={{ transform: `translateY(${offset}px)`, willChange: "transform" }}>{children}</div>;
}

/* ── 3D Tilt Card ── */
function TiltCard({ children, style: extra = {} }) {
  const ref = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [glow, setGlow] = useState({ x: 50, y: 50 });

  const handleMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    setTilt({ x: (y - 0.5) * -12, y: (x - 0.5) * 12 });
    setGlow({ x: x * 100, y: y * 100 });
  };
  const handleLeave = () => { setTilt({ x: 0, y: 0 }); setGlow({ x: 50, y: 50 }); };

  return (
    <div ref={ref} data-hover onMouseMove={handleMove} onMouseLeave={handleLeave} style={{
      ...extra, perspective: "800px", transformStyle: "preserve-3d",
      transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
      transition: "transform 0.2s ease-out",
      background: `radial-gradient(circle at ${glow.x}% ${glow.y}%, rgba(91,45,142,0.06) 0%, transparent 60%), var(--dark)`,
    }}>{children}</div>
  );
}

/* ── Magnetic Button ── */
function MagneticButton({ children, href, variant = "primary", style: extraStyle = {} }) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const base = variant === "primary"
    ? { background: "var(--accent)", color: "#fff", border: "none" }
    : { background: "transparent", color: "#fff", border: "1px solid rgba(255,255,255,0.2)" };

  const defaultClick = (e) => { if (!href || href === WA) { e.preventDefault(); window.dispatchEvent(new Event("openContactModal")); } };

  return (
    <a ref={ref} href={href || "#"} data-hover
      target={(!href || href === WA) ? undefined : "_blank"}
      rel={(!href || href === WA) ? undefined : "noopener noreferrer"}
      onClick={defaultClick}
      onMouseMove={e => { const r = ref.current.getBoundingClientRect(); setPos({ x: (e.clientX - r.left - r.width/2)*0.12, y: (e.clientY - r.top - r.height/2)*0.12 }); }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setPos({ x:0, y:0 }); setHovered(false); }}
      style={{
        ...base, ...extraStyle, display: "inline-flex", alignItems: "center", gap: "10px",
        padding: "18px 40px", fontFamily: "var(--font)", fontSize: "13px", fontWeight: 700,
        letterSpacing: "0.08em", textTransform: "uppercase", textDecoration: "none",
        transition: "all 0.4s cubic-bezier(0.16,1,0.3,1)",
        transform: `translate(${pos.x}px, ${pos.y}px) scale(${hovered ? 1.05 : 1})`,
        boxShadow: hovered && variant === "primary" ? "0 10px 50px rgba(91,45,142,0.35)" : "none",
      }}
    >{children}</a>
  );
}

/* ══════════════════════════════════════════
   NAVIGATION
   ══════════════════════════════════════════ */
function DockNav() {
  const [scrolled, setScrolled] = useState(false);
  const [hIdx, setHIdx] = useState(-1);
  useEffect(() => { const h = () => setScrolled(window.scrollY > 100); window.addEventListener("scroll", h, { passive: true }); return () => window.removeEventListener("scroll", h); }, []);

  const items = [
    { l: "Início", h: "#top" }, { l: "Números", h: "#numeros" }, { l: "Serviços", h: "#servicos" },
    { l: "Método", h: "#metodo" }, { l: "Legislação", h: "#legislacao" }, { l: "Pacotes", h: "#pacotes" },
  ];
  const getScale = (i) => { if (hIdx === -1) return 1; const d = Math.abs(i - hIdx); return d === 0 ? 1.35 : d === 1 ? 1.15 : 1; };

  return (
    <nav style={{ position: "fixed", bottom: scrolled ? "28px" : "-100px", left: "50%", transform: "translateX(-50%)", zIndex: 100, transition: "bottom 0.5s cubic-bezier(0.16,1,0.3,1)" }}>
      <div style={{ display: "flex", alignItems: "flex-end", gap: "4px", padding: "8px 12px", background: "rgba(20,20,20,0.85)", backdropFilter: "blur(20px) saturate(180%)", WebkitBackdropFilter: "blur(20px) saturate(180%)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "18px" }}>
        {items.map((item, i) => (
          <a key={i} href={item.h} data-hover onMouseEnter={() => setHIdx(i)} onMouseLeave={() => setHIdx(-1)}
            style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "8px 16px", fontFamily: "var(--mono)", fontSize: "10px", letterSpacing: "0.05em", color: hIdx === i ? "#fff" : "rgba(255,255,255,0.5)", textDecoration: "none", textTransform: "uppercase", borderRadius: "10px", background: hIdx === i ? "rgba(91,45,142,0.2)" : "transparent", transform: `scale(${getScale(i)})`, transformOrigin: "bottom center", transition: "all 0.25s cubic-bezier(0.16,1,0.3,1)", whiteSpace: "nowrap" }}
          >{item.l}</a>
        ))}
        <div style={{ width: "1px", height: "24px", background: "rgba(255,255,255,0.1)", margin: "0 8px", flexShrink: 0 }} />
        <a href="#" data-hover onClick={(e) => { e.preventDefault(); window.dispatchEvent(new Event("openContactModal")); }}
          onMouseEnter={() => setHIdx(items.length)} onMouseLeave={() => setHIdx(-1)}
          style={{ display: "flex", alignItems: "center", padding: "8px 20px", fontFamily: "var(--mono)", fontSize: "10px", letterSpacing: "0.05em", color: "#fff", textDecoration: "none", textTransform: "uppercase", borderRadius: "10px", background: "var(--accent)", fontWeight: 700, transform: `scale(${hIdx === items.length ? 1.2 : 1})`, transformOrigin: "bottom center", transition: "all 0.25s cubic-bezier(0.16,1,0.3,1)", whiteSpace: "nowrap" }}
        >Agendar</a>
      </div>
    </nav>
  );
}

function TopBar() {
  const [show, setShow] = useState(true);
  const last = useRef(0);
  useEffect(() => { const h = () => { const y = window.scrollY; setShow(y < 100 || y < last.current); last.current = y; }; window.addEventListener("scroll", h, { passive: true }); return () => window.removeEventListener("scroll", h); }, []);
  return (
    <header style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 90, padding: "20px 40px", display: "flex", justifyContent: "space-between", alignItems: "center", transition: "transform 0.4s cubic-bezier(0.16,1,0.3,1), opacity 0.4s", transform: show ? "translateY(0)" : "translateY(-100%)", opacity: show ? 1 : 0, mixBlendMode: "difference" }}>
      <a href="#top" data-hover style={{ textDecoration: "none", display: "flex", alignItems: "center" }}>
        <img src={LOGO_SRC} alt="FlowLinker" style={{ height: "22px", width: "auto", opacity: 0.95 }} />
      </a>
      <a href="#" data-hover onClick={(e) => { e.preventDefault(); window.dispatchEvent(new Event("openContactModal")); }} style={{ fontFamily: "var(--mono)", fontSize: "11px", color: "#fff", textDecoration: "none", letterSpacing: "0.1em", textTransform: "uppercase", padding: "10px 24px", border: "1px solid rgba(255,255,255,0.3)", transition: "all 0.3s" }}>Contato</a>
    </header>
  );
}

function ProgressBar() {
  const p = useScrollProgress();
  return <div style={{ position: "fixed", top: 0, left: 0, right: 0, height: "2px", zIndex: 999, background: "rgba(255,255,255,0.05)" }}><div style={{ height: "100%", width: `${p*100}%`, background: "var(--accent)", transition: "width 0.05s linear" }} /></div>;
}

function Marquee({ text, speed = 30 }) {
  const c = `${text}   ·   `.repeat(10);
  return (
    <div style={{ overflow: "hidden", padding: "24px 0", borderTop: "1px solid rgba(255,255,255,0.04)", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
      <div style={{ display: "flex", whiteSpace: "nowrap", animation: `marquee ${speed}s linear infinite` }}>
        <span style={{ fontFamily: "var(--font)", fontSize: "clamp(14px, 2vw, 18px)", fontWeight: 300, color: "rgba(255,255,255,0.06)", letterSpacing: "0.05em", textTransform: "uppercase" }}>{c}</span>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════
   HERO
   ══════════════════════════════════════════ */
function Hero() {
  const [time, setTime] = useState({ d:0, h:0, m:0, s:0 });
  useEffect(() => {
    const tick = () => { const diff = new Date("2026-10-04") - new Date(); if (diff <= 0) return; setTime({ d: Math.floor(diff/86400000), h: Math.floor((diff%86400000)/3600000), m: Math.floor((diff%3600000)/60000), s: Math.floor((diff%60000)/1000) }); };
    tick(); const id = setInterval(tick, 1000); return () => clearInterval(id);
  }, []);

  return (
    <section id="top" style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", overflow: "hidden" }}>
      <ParticleField />
      <div style={{ position: "relative", zIndex: 10, maxWidth: "1200px", margin: "0 auto", padding: "140px 40px 80px", width: "100%" }}>
        <Reveal>
          <div style={{ fontFamily: "var(--mono)", fontSize: "11px", letterSpacing: "0.2em", color: "var(--muted)", marginBottom: "40px", textTransform: "uppercase", display: "flex", alignItems: "center", gap: "12px" }}>
            <span style={{ width: "32px", height: "1px", background: "var(--accent)", display: "inline-block" }} />
            Marketing Político Digital &nbsp;/&nbsp; Eleições 2026
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <h1 style={{ fontFamily: "var(--font)", fontSize: "clamp(42px, 7vw, 96px)", fontWeight: 800, lineHeight: 1, marginBottom: "12px", maxWidth: "900px", letterSpacing: "-0.03em" }}>
            Candidato sem estratégia
          </h1>
        </Reveal>
        <Reveal delay={0.18}>
          <h1 style={{ fontFamily: "var(--font)", fontSize: "clamp(42px, 7vw, 96px)", fontWeight: 800, lineHeight: 1, marginBottom: "40px", maxWidth: "900px", letterSpacing: "-0.03em" }}>
            é <span style={{ color: "var(--accent)", fontStyle: "italic" }}>turista na eleição.</span>
          </h1>
        </Reveal>

        <Reveal delay={0.28}>
          <p style={{ fontFamily: "var(--font)", fontSize: "clamp(15px, 1.6vw, 18px)", fontWeight: 300, lineHeight: 1.7, color: "rgba(255,255,255,0.45)", maxWidth: "560px", marginBottom: "48px" }}>
            Já estruturamos <strong style={{ color: "#fff", fontWeight: 600 }}>+47 campanhas eleitorais</strong> com estratégia digital completa — tráfego pago, IA dentro da lei, distribuição em escala e conteúdo que <strong style={{ color: "#fff", fontWeight: 600 }}>converte atenção em voto</strong>.
          </p>
        </Reveal>

        <Reveal delay={0.38}>
          <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", marginBottom: "64px" }}>
            <MagneticButton>Sessão estratégica gratuita</MagneticButton>
            <MagneticButton href="#metodo" variant="ghost">Conheça o método</MagneticButton>
          </div>
        </Reveal>

        <Reveal delay={0.48}>
          <div style={{ display: "flex", alignItems: "center", gap: "32px" }}>
            <span style={{ fontFamily: "var(--font)", fontSize: "11px", fontWeight: 500, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--muted)" }}>Faltam para o 1º turno</span>
            <div style={{ display: "flex", gap: "20px" }}>
              {[["d","dias"],["h","hrs"],["m","min"],["s","seg"]].map(([k, label]) => (
                <div key={k} style={{ textAlign: "center" }}>
                  <div style={{ fontFamily: "var(--font)", fontSize: "28px", fontWeight: 800, color: "var(--accent)", lineHeight: 1, fontVariantNumeric: "tabular-nums", animation: k === "s" ? "countPulse 1s ease infinite" : "none" }}>
                    {String(time[k]).padStart(2, "0")}
                  </div>
                  <div style={{ fontFamily: "var(--mono)", fontSize: "9px", color: "var(--muted)", textTransform: "uppercase", marginTop: "4px", letterSpacing: "0.1em" }}>{label}</div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
      <div style={{ position: "absolute", right: "40px", top: "50%", transform: "translateY(-50%) rotate(90deg)", fontFamily: "var(--mono)", fontSize: "10px", letterSpacing: "0.3em", color: "rgba(255,255,255,0.06)", textTransform: "uppercase", whiteSpace: "nowrap" }}>+47 campanhas eleitorais estruturadas</div>
    </section>
  );
}

/* ══════════════════════════════════════════
   NUMBERS (scroll-driven horizontal)
   ══════════════════════════════════════════ */
function StatItem({ end, suffix, label }) {
  const [ref, vis] = useReveal();
  const val = useCountUp(end, vis);
  return (
    <div ref={ref} style={{ minWidth: "220px" }}>
      <div style={{ fontFamily: "var(--font)", fontSize: "clamp(56px, 7vw, 80px)", fontWeight: 800, lineHeight: 1, color: "#fff", letterSpacing: "-0.03em" }}>
        {val}<span style={{ color: "var(--accent)" }}>{suffix}</span>
      </div>
      <div style={{ fontFamily: "var(--mono)", fontSize: "10px", letterSpacing: "0.15em", color: "var(--muted)", textTransform: "uppercase", marginTop: "12px" }}>{label}</div>
    </div>
  );
}

function Numbers() {
  const ref = useRef(null);
  const [offset, setOffset] = useState(0);
  useEffect(() => { const h = () => { if (!ref.current) return; const rect = ref.current.getBoundingClientRect(); const p = Math.max(0, Math.min(1, 1 - (rect.top + rect.height) / (window.innerHeight + rect.height))); setOffset(p * -280); }; window.addEventListener("scroll", h, { passive: true }); return () => window.removeEventListener("scroll", h); }, []);

  return (
    <section id="numeros" ref={ref} style={{ padding: "120px 0", overflow: "hidden", borderTop: "1px solid rgba(255,255,255,0.04)" }}>
      <div style={{ transform: `translateX(${offset}px)`, transition: "transform 0.05s linear", display: "flex", gap: "72px", paddingLeft: "40px" }}>
        <StatItem end={47} suffix="+" label="campanhas eleitorais" />
        <StatItem end={89} suffix="%" label="taxa de eleição" />
        <StatItem end={12} suffix="M+" label="eleitores alcançados" />
        <StatItem end={6} suffix="" label="estados de atuação" />
        <StatItem end={350} suffix="+" label="conteúdos por mês" />
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════
   DIAGNÓSTICO (3D tilt cards)
   ══════════════════════════════════════════ */
function Diagnostico() {
  const items = [
    { n: "01", title: "Perfil morto", text: "Publica todo dia e ninguém engaja. Sem estratégia, conteúdo é ruído — e ruído não ganha eleição." },
    { n: "02", title: "Sem tráfego pago", text: "Conta com alcance orgânico enquanto o adversário paga pra aparecer no feed do seu eleitor. Quem não investe, desaparece." },
    { n: "03", title: "Risco de cassação", text: "As novas regras do TSE para IA são severas. Conteúdo sem rotulagem = multa, cassação e inelegibilidade." },
    { n: "04", title: "Começou tarde", text: "Pré-campanha não é opcional. Quem constrói audiência agora chega em outubro com autoridade. Quem espera, corre atrás." },
    { n: "05", title: "Comunicação invisível", text: "Mesma estética genérica de todo político. O eleitor não distingue, não lembra, não vota. Diferenciação é sobrevivência." },
    { n: "06", title: "Zero dados", text: "Sem monitoramento, sem métricas, sem inteligência competitiva. Decidir no achismo é apostar o mandato na sorte." },
  ];

  return (
    <section style={{ padding: "140px 40px", maxWidth: "1200px", margin: "0 auto" }}>
      <Reveal>
        <div style={{ fontFamily: "var(--mono)", fontSize: "11px", letterSpacing: "0.2em", color: "var(--accent)", textTransform: "uppercase", marginBottom: "20px", display: "flex", alignItems: "center", gap: "12px" }}>
          <span style={{ width: "32px", height: "1px", background: "var(--accent)", display: "inline-block" }} /> Diagnóstico
        </div>
        <h2 style={{ fontFamily: "var(--font)", fontSize: "clamp(32px, 4.5vw, 56px)", fontWeight: 800, lineHeight: 1.05, marginBottom: "16px", maxWidth: "650px", letterSpacing: "-0.02em" }}>Seu candidato se reconhece aqui?</h2>
        <p style={{ fontFamily: "var(--font)", fontSize: "15px", fontWeight: 300, color: "rgba(255,255,255,0.3)", marginBottom: "72px", maxWidth: "500px" }}>
          Esses são os erros que vemos em <strong style={{ color: "#fff", fontWeight: 600 }}>9 de cada 10</strong> pré-candidatos. Todos têm solução.
        </p>
      </Reveal>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: "16px" }}>
        {items.map((item, i) => (
          <Reveal key={i} delay={i * 0.06}>
            <TiltCard style={{ padding: "48px 40px", border: "1px solid rgba(255,255,255,0.04)", height: "100%" }}>
              <span style={{ fontFamily: "var(--mono)", fontSize: "12px", color: "var(--accent)", letterSpacing: "0.1em" }}>{item.n}</span>
              <h3 style={{ fontFamily: "var(--font)", fontSize: "20px", fontWeight: 700, marginTop: "16px", marginBottom: "12px" }}>{item.title}</h3>
              <p style={{ fontFamily: "var(--font)", fontSize: "14px", fontWeight: 300, lineHeight: 1.7, color: "rgba(255,255,255,0.35)" }}>{item.text}</p>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════
   BEFORE / AFTER (new interactive section)
   ══════════════════════════════════════════ */
function BeforeAfter() {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef(null);
  const dragging = useRef(false);

  const handleMove = useCallback((clientX) => {
    if (!containerRef.current || !dragging.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const pos = Math.max(5, Math.min(95, ((clientX - rect.left) / rect.width) * 100));
    setSliderPos(pos);
  }, []);

  useEffect(() => {
    const up = () => { dragging.current = false; };
    const move = (e) => handleMove(e.touches ? e.touches[0].clientX : e.clientX);
    window.addEventListener("mouseup", up);
    window.addEventListener("mousemove", move);
    window.addEventListener("touchend", up);
    window.addEventListener("touchmove", move);
    return () => { window.removeEventListener("mouseup", up); window.removeEventListener("mousemove", move); window.removeEventListener("touchend", up); window.removeEventListener("touchmove", move); };
  }, [handleMove]);

  const beforeItems = ["Perfil sem identidade visual", "Posts genéricos sem estratégia", "0 de tráfego pago", "Sem monitoramento", "Comunicação reativa"];
  const afterItems = ["Marca política forte e memorável", "Conteúdo diário com propósito", "Tráfego segmentado por região", "Dashboard de métricas em tempo real", "Comunicação proativa e blindada"];

  return (
    <section style={{ padding: "140px 40px", maxWidth: "1200px", margin: "0 auto" }}>
      <Reveal>
        <div style={{ fontFamily: "var(--mono)", fontSize: "11px", letterSpacing: "0.2em", color: "var(--accent)", textTransform: "uppercase", marginBottom: "20px", display: "flex", alignItems: "center", gap: "12px" }}>
          <span style={{ width: "32px", height: "1px", background: "var(--accent)", display: "inline-block" }} /> Transformação
        </div>
        <h2 style={{ fontFamily: "var(--font)", fontSize: "clamp(32px, 4.5vw, 56px)", fontWeight: 800, lineHeight: 1.05, marginBottom: "72px", letterSpacing: "-0.02em" }}>
          Antes vs. <span style={{ fontStyle: "italic", fontWeight: 400, color: "var(--accent)" }}>depois de nós.</span>
        </h2>
      </Reveal>

      <Reveal delay={0.1}>
        <div
          ref={containerRef}
          onMouseDown={() => { dragging.current = true; }}
          onTouchStart={() => { dragging.current = true; }}
          data-hover
          style={{ position: "relative", height: "420px", overflow: "hidden", border: "1px solid rgba(255,255,255,0.06)", userSelect: "none" }}
        >
          {/* Before side */}
          <div style={{ position: "absolute", inset: 0, width: `${sliderPos}%`, overflow: "hidden", background: "rgba(255,255,255,0.01)", borderRight: "2px solid var(--accent)" }}>
            <div style={{ padding: "48px 40px" }}>
              <div style={{ fontFamily: "var(--mono)", fontSize: "11px", color: "var(--muted)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "32px" }}>Sem a FlowCampaign</div>
              {beforeItems.map((t, i) => (
                <div key={i} style={{ display: "flex", gap: "16px", marginBottom: "20px", alignItems: "center" }}>
                  <span style={{ fontFamily: "var(--mono)", fontSize: "14px", color: "rgba(255,255,255,0.15)" }}>✕</span>
                  <span style={{ fontFamily: "var(--font)", fontSize: "15px", fontWeight: 300, color: "rgba(255,255,255,0.3)" }}>{t}</span>
                </div>
              ))}
            </div>
          </div>

          {/* After side */}
          <div style={{ position: "absolute", inset: 0, left: `${sliderPos}%`, right: 0, overflow: "hidden", background: "rgba(91,45,142,0.03)" }}>
            <div style={{ padding: "48px 40px" }}>
              <div style={{ fontFamily: "var(--mono)", fontSize: "11px", color: "var(--accent)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "32px" }}>Com a FlowCampaign</div>
              {afterItems.map((t, i) => (
                <div key={i} style={{ display: "flex", gap: "16px", marginBottom: "20px", alignItems: "center" }}>
                  <span style={{ fontFamily: "var(--mono)", fontSize: "14px", color: "var(--accent)" }}>—</span>
                  <span style={{ fontFamily: "var(--font)", fontSize: "15px", fontWeight: 500, color: "rgba(255,255,255,0.7)" }}>{t}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Slider handle */}
          <div style={{ position: "absolute", top: 0, bottom: 0, left: `${sliderPos}%`, transform: "translateX(-50%)", width: "40px", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 10 }}>
            <div style={{ width: "40px", height: "40px", borderRadius: "50%", background: "var(--accent)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 20px rgba(91,45,142,0.4)" }}>
              <span style={{ fontFamily: "var(--mono)", fontSize: "14px", color: "#fff" }}>↔</span>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ══════════════════════════════════════════
   SERVIÇOS (accordion + detail)
   ══════════════════════════════════════════ */
function Servicos() {
  const [active, setActive] = useState(0);
  const services = [
    { title: "Estratégia de Campanha", text: "Planejamento completo de pré-campanha a eleição. Narrativa, posicionamento, calendário editorial e metas mensuráveis. Cada decisão baseada em dados e inteligência competitiva — não em achismo." },
    { title: "Tráfego Pago Eleitoral", text: "Meta Ads, Google Ads e TikTok Ads com segmentação cirúrgica por região, idade e interesses. Otimização diária com rastreamento de custo por recall de nome. Cada real investido tem retorno medido." },
    { title: "FlowLinker — Distribuição em Escala", text: "Compartilhamento orgânico massivo: grupos segmentados, DMs direcionadas aos seguidores de adversários, viralização controlada. Alcance que agências convencionais não conseguem entregar." },
    { title: "Conteúdo que Converte Eleitor", text: "Carrosséis, Reels, Stories e roteiros de vídeo criados para gerar reconhecimento de nome e converter atenção em intenção de voto. Nada genérico — tudo sob medida pro perfil do candidato." },
    { title: "IA Estratégica Dentro da Lei", text: "Utilizamos inteligência artificial para otimizar criação, segmentação e análise — sempre com rotulagem conforme Resolução TSE 23.757/2026. Vantagem competitiva sem risco jurídico." },
    { title: "Gestão de Crise e Monitoramento", text: "Monitoramento contínuo de menções e sentimento. Protocolo de resposta rápida e comunicação reativa preparada. Protegemos a imagem do candidato antes que o dano escale." },
  ];

  return (
    <section id="servicos" style={{ padding: "140px 40px", maxWidth: "1200px", margin: "0 auto" }}>
      <Reveal>
        <div style={{ fontFamily: "var(--mono)", fontSize: "11px", letterSpacing: "0.2em", color: "var(--accent)", textTransform: "uppercase", marginBottom: "20px", display: "flex", alignItems: "center", gap: "12px" }}>
          <span style={{ width: "32px", height: "1px", background: "var(--accent)", display: "inline-block" }} /> Serviços
        </div>
        <h2 style={{ fontFamily: "var(--font)", fontSize: "clamp(32px, 4.5vw, 56px)", fontWeight: 800, lineHeight: 1.05, marginBottom: "72px", maxWidth: "600px", letterSpacing: "-0.02em" }}>
          O arsenal completo<br /><span style={{ fontStyle: "italic", fontWeight: 400, color: "var(--accent)" }}>para eleger.</span>
        </h2>
      </Reveal>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0", minHeight: "420px" }}>
        <div style={{ borderRight: "1px solid rgba(255,255,255,0.06)" }}>
          {services.map((s, i) => (
            <div key={i} onClick={() => setActive(i)} data-hover style={{ padding: "22px 32px 22px 0", borderBottom: "1px solid rgba(255,255,255,0.06)", cursor: "pointer", transition: "padding-left 0.3s", paddingLeft: active === i ? "12px" : "0" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ display: "flex", gap: "20px", alignItems: "baseline" }}>
                  <span style={{ fontFamily: "var(--mono)", fontSize: "11px", color: active === i ? "var(--accent)" : "var(--muted)", transition: "color 0.3s" }}>0{i+1}</span>
                  <span style={{ fontFamily: "var(--font)", fontSize: "16px", fontWeight: active === i ? 700 : 400, color: active === i ? "#fff" : "rgba(255,255,255,0.35)", transition: "all 0.3s" }}>{s.title}</span>
                </div>
                <span style={{ fontFamily: "var(--mono)", fontSize: "18px", color: active === i ? "var(--accent)" : "rgba(255,255,255,0.1)", transform: active === i ? "rotate(45deg)" : "rotate(0deg)", transition: "all 0.3s", display: "inline-block" }}>+</span>
              </div>
            </div>
          ))}
        </div>

        <div style={{ padding: "40px 0 40px 56px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <div key={active} style={{ animation: "fadeUp 0.5s ease forwards" }}>
            <span style={{ fontFamily: "var(--font)", fontSize: "64px", fontWeight: 800, color: "rgba(91,45,142,0.06)", lineHeight: 1 }}>0{active+1}</span>
            <h3 style={{ fontFamily: "var(--font)", fontSize: "28px", fontWeight: 700, marginTop: "12px", marginBottom: "16px", letterSpacing: "-0.01em" }}>{services[active].title}</h3>
            <p style={{ fontFamily: "var(--font)", fontSize: "15px", fontWeight: 300, lineHeight: 1.8, color: "rgba(255,255,255,0.4)", maxWidth: "440px" }}>{services[active].text}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════
   MÉTODO, LEGISLAÇÃO, DEPOIMENTOS, PACOTES, CTA, FOOTER
   (replicated with enhancements)
   ══════════════════════════════════════════ */
function Metodo() {
  const phases = [
    { n:"01", title:"Diagnóstico", period:"Semana 1–2", desc:"Auditoria completa: perfil do candidato, concorrentes, mapeamento de região e definição do eleitor-alvo com pesquisa de sentimento." },
    { n:"02", title:"Arquitetura", period:"Semana 3–4", desc:"Narrativa central, identidade visual, calendário de conteúdo e plano de tráfego segmentado. Cada peça com propósito e KPI." },
    { n:"03", title:"Execução", period:"Contínuo", desc:"Produção diária, gestão de anúncios com otimização em tempo real, ativação do FlowLinker e monitoramento de métricas." },
    { n:"04", title:"Eleição", period:"Últimos 45 dias", desc:"Intensificação total: mobilização de base, gestão de crise, cobertura de agenda e operação de guerra até a urna." },
  ];
  return (
    <section id="metodo" style={{ padding: "140px 40px", maxWidth: "1200px", margin: "0 auto" }}>
      <Reveal>
        <div style={{ fontFamily: "var(--mono)", fontSize: "11px", letterSpacing: "0.2em", color: "var(--accent)", textTransform: "uppercase", marginBottom: "20px", display: "flex", alignItems: "center", gap: "12px" }}><span style={{ width: "32px", height: "1px", background: "var(--accent)", display: "inline-block" }} /> Método</div>
        <h2 style={{ fontFamily: "var(--font)", fontSize: "clamp(32px, 4.5vw, 56px)", fontWeight: 800, lineHeight: 1.05, marginBottom: "72px", maxWidth: "700px", letterSpacing: "-0.02em" }}>Do zero ao mandato<br /><span style={{ fontStyle: "italic", fontWeight: 400, color: "var(--accent)" }}>em quatro fases.</span></h2>
      </Reveal>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px" }}>
        {phases.map((p, i) => (
          <Reveal key={i} delay={i*0.12}>
            <Parallax speed={0.04*(i+1)}>
              <TiltCard style={{ padding: "48px 28px", height: "100%", border: "1px solid rgba(255,255,255,0.04)" }}>
                <div style={{ fontFamily: "var(--font)", fontSize: "60px", fontWeight: 800, color: "rgba(91,45,142,0.06)", lineHeight: 1, marginBottom: "20px" }}>{p.n}</div>
                <div style={{ fontFamily: "var(--mono)", fontSize: "10px", letterSpacing: "0.15em", color: "var(--accent)", textTransform: "uppercase", marginBottom: "14px" }}>{p.period}</div>
                <h3 style={{ fontFamily: "var(--font)", fontSize: "20px", fontWeight: 700, marginBottom: "14px" }}>{p.title}</h3>
                <p style={{ fontFamily: "var(--font)", fontSize: "13px", fontWeight: 300, lineHeight: 1.7, color: "rgba(255,255,255,0.35)" }}>{p.desc}</p>
              </TiltCard>
            </Parallax>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Legislacao() {
  return (
    <section id="legislacao" style={{ padding: "140px 40px", maxWidth: "1200px", margin: "0 auto" }}>
      <Reveal>
        <div style={{ fontFamily: "var(--mono)", fontSize: "11px", letterSpacing: "0.2em", color: "var(--accent)", textTransform: "uppercase", marginBottom: "20px", display: "flex", alignItems: "center", gap: "12px" }}><span style={{ width: "32px", height: "1px", background: "var(--accent)", display: "inline-block" }} /> Resolução TSE 23.757/2026</div>
        <h2 style={{ fontFamily: "var(--font)", fontSize: "clamp(32px, 4.5vw, 56px)", fontWeight: 800, lineHeight: 1.05, marginBottom: "16px", maxWidth: "700px", letterSpacing: "-0.02em" }}>IA nas eleições:<br /><span style={{ fontStyle: "italic", fontWeight: 400, color: "var(--accent)" }}>o que muda agora.</span></h2>
        <p style={{ fontFamily: "var(--font)", fontSize: "15px", fontWeight: 300, lineHeight: 1.7, color: "rgba(255,255,255,0.3)", maxWidth: "560px", marginBottom: "72px" }}>O TSE publicou em março de 2026 as 14 resoluções para o pleito. Quem não domina as regras,<strong style={{ color: "#fff", fontWeight: 600 }}> arrisca o mandato</strong>. Nós protegemos seu candidato.</p>
      </Reveal>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
        <Reveal delay={0.1}>
          <TiltCard style={{ padding: "48px", border: "1px solid rgba(34,197,94,0.1)", height: "100%" }}>
            <div style={{ fontFamily: "var(--font)", fontSize: "13px", fontWeight: 700, letterSpacing: "0.1em", color: "#22c55e", textTransform: "uppercase", marginBottom: "32px" }}>Permitido com rotulagem</div>
            {["Vídeos, animações e tratamento de imagem gerados por IA","Chatbots identificados como automação","Monitoramento de redes e análise de tendências","Dublagem e locução sintética rotulada","Menção a candidatura na pré-campanha (sem pedir voto)"].map((t,i) => (
              <div key={i} style={{ display: "flex", gap: "16px", marginBottom: "16px", alignItems: "baseline" }}>
                <span style={{ fontFamily: "var(--mono)", fontSize: "12px", color: "#22c55e", flexShrink: 0 }}>—</span>
                <span style={{ fontFamily: "var(--font)", fontSize: "14px", fontWeight: 300, lineHeight: 1.6, color: "rgba(255,255,255,0.5)" }}>{t}</span>
              </div>
            ))}
          </TiltCard>
        </Reveal>
        <Reveal delay={0.2}>
          <TiltCard style={{ padding: "48px", border: "1px solid rgba(91,45,142,0.1)", height: "100%" }}>
            <div style={{ fontFamily: "var(--font)", fontSize: "13px", fontWeight: 700, letterSpacing: "0.1em", color: "var(--accent)", textTransform: "uppercase", marginBottom: "32px" }}>Proibido — risco de cassação</div>
            {["Deepfakes e montagens sem rotulagem obrigatória","Conteúdo com IA nos 3 dias antes da votação (voz/imagem)","Plataformas recomendando candidatos via IA","Material com nudez ou violência política via IA","Republicação de conteúdo removido pela Justiça Eleitoral"].map((t,i) => (
              <div key={i} style={{ display: "flex", gap: "16px", marginBottom: "16px", alignItems: "baseline" }}>
                <span style={{ fontFamily: "var(--mono)", fontSize: "12px", color: "var(--accent)", flexShrink: 0 }}>—</span>
                <span style={{ fontFamily: "var(--font)", fontSize: "14px", fontWeight: 300, lineHeight: 1.6, color: "rgba(255,255,255,0.5)" }}>{t}</span>
              </div>
            ))}
          </TiltCard>
        </Reveal>
      </div>
      <Reveal delay={0.3}><div style={{ textAlign: "center", marginTop: "56px" }}><p style={{ fontFamily: "var(--font)", fontWeight: 300, fontSize: "14px", color: "rgba(255,255,255,0.3)", marginBottom: "24px" }}>Não arrisque a candidatura. <strong style={{ color: "#fff", fontWeight: 600 }}>Fale com quem domina cada artigo.</strong></p><MagneticButton>Consultoria gratuita sobre IA + TSE</MagneticButton></div></Reveal>
    </section>
  );
}

function Depoimentos() {
  const items = [
    { text: "Começamos com um perfil irrelevante e zero reconhecimento. Em 90 dias, o candidato era referência absoluta na região. A estratégia de conteúdo e tráfego transformou tudo.", author: "Coordenador de campanha, Deputado Estadual", tag: "Eleito — 2º mais votado da coligação" },
    { text: "O FlowLinker foi divisor de águas. Nosso conteúdo alcançou comunidades que nem sabíamos que existiam. Alcance massivo com investimento mínimo.", author: "Assessor parlamentar, Vereador", tag: "Eleito — de suplente a titular" },
    { text: "A equipe domina tráfego pago como nenhuma agência que já trabalhamos. Cada centavo rastreado e otimizado. Resultado mensurável do primeiro ao último dia.", author: "Candidato a Deputado Federal", tag: "Eleito — maior votação da região" },
  ];
  return (
    <section style={{ padding: "140px 40px", maxWidth: "1200px", margin: "0 auto", borderTop: "1px solid rgba(255,255,255,0.04)" }}>
      <Reveal>
        <div style={{ fontFamily: "var(--mono)", fontSize: "11px", letterSpacing: "0.2em", color: "var(--accent)", textTransform: "uppercase", marginBottom: "20px", display: "flex", alignItems: "center", gap: "12px" }}><span style={{ width: "32px", height: "1px", background: "var(--accent)", display: "inline-block" }} /> Referências</div>
        <h2 style={{ fontFamily: "var(--font)", fontSize: "clamp(32px, 4.5vw, 56px)", fontWeight: 800, lineHeight: 1.05, marginBottom: "72px", letterSpacing: "-0.02em" }}>Quem trabalhou com a gente,<br /><span style={{ fontStyle: "italic", fontWeight: 400, color: "var(--accent)" }}>venceu.</span></h2>
      </Reveal>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px" }}>
        {items.map((item, i) => (
          <Reveal key={i} delay={i*0.1}>
            <TiltCard style={{ padding: "48px 36px", display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%", border: "1px solid rgba(255,255,255,0.04)" }}>
              <div>
                <span style={{ fontFamily: "var(--font)", fontSize: "48px", fontWeight: 800, color: "rgba(91,45,142,0.06)", lineHeight: 1 }}>"</span>
                <p style={{ fontFamily: "var(--font)", fontSize: "15px", fontWeight: 300, lineHeight: 1.7, color: "rgba(255,255,255,0.55)", fontStyle: "italic", marginBottom: "40px", marginTop: "-16px" }}>{item.text}</p>
              </div>
              <div>
                <p style={{ fontFamily: "var(--font)", fontSize: "13px", fontWeight: 500, color: "rgba(255,255,255,0.3)", marginBottom: "12px" }}>{item.author}</p>
                <span style={{ fontFamily: "var(--mono)", fontSize: "10px", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--accent)", padding: "6px 12px", background: "rgba(91,45,142,0.08)", display: "inline-block" }}>{item.tag}</span>
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Pacotes() {
  const plans = [
    { name: "Suporte", sub: "Assessoria Pontual", items: ["Consultoria estratégica mensal (2 reuniões)","Auditoria de perfil e conteúdo existente","Planejamento de pauta mensal","Orientação sobre regras TSE e IA","Relatório mensal de performance","Canal direto via WhatsApp"] },
    { name: "Estratégia", sub: "Gestão Completa", featured: true, items: ["Tudo do Suporte","Gestão completa de Instagram, TikTok e Facebook","12–16 peças criativas por mês","Stories diários gerenciados","Tráfego pago — Meta Ads com otimização diária","FlowLinker — distribuição em escala","Monitoramento de concorrentes","Relatórios semanais com ajustes em tempo real"] },
    { name: "Eleição Total", sub: "Operação 360°", items: ["Tudo do Estratégia","Produção audiovisual completa (roteiro + gravação)","Gestão de crise 24h","IA estratégica dentro da lei","WhatsApp com listas segmentadas","SEO local para Google","Treinamento de oratória e postura para vídeo","Assessoria para horário eleitoral gratuito"] },
  ];
  return (
    <section id="pacotes" style={{ padding: "140px 40px", maxWidth: "1200px", margin: "0 auto" }}>
      <Reveal>
        <div style={{ fontFamily: "var(--mono)", fontSize: "11px", letterSpacing: "0.2em", color: "var(--accent)", textTransform: "uppercase", marginBottom: "20px", display: "flex", alignItems: "center", gap: "12px" }}><span style={{ width: "32px", height: "1px", background: "var(--accent)", display: "inline-block" }} /> Investimento</div>
        <h2 style={{ fontFamily: "var(--font)", fontSize: "clamp(32px, 4.5vw, 56px)", fontWeight: 800, lineHeight: 1.05, marginBottom: "8px", letterSpacing: "-0.02em" }}>Três caminhos. <span style={{ fontStyle: "italic", fontWeight: 400, color: "var(--accent)" }}>Um objetivo.</span></h2>
        <p style={{ fontFamily: "var(--font)", fontSize: "14px", fontWeight: 300, color: "rgba(255,255,255,0.3)", marginBottom: "72px" }}>Valores sob consulta — cada campanha é única.</p>
      </Reveal>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px" }}>
        {plans.map((plan, i) => (
          <Reveal key={i} delay={i*0.1}>
            <TiltCard style={{ padding: "56px 36px", display: "flex", flexDirection: "column", height: "100%", borderTop: plan.featured ? "2px solid var(--accent)" : "1px solid rgba(255,255,255,0.04)", border: plan.featured ? "2px solid rgba(91,45,142,0.2)" : "1px solid rgba(255,255,255,0.04)" }}>
              {plan.featured && <span style={{ fontFamily: "var(--mono)", fontSize: "9px", letterSpacing: "0.2em", color: "var(--accent)", textTransform: "uppercase", marginBottom: "16px" }}>Mais procurado</span>}
              <h3 style={{ fontFamily: "var(--font)", fontSize: "32px", fontWeight: 800, marginBottom: "4px", letterSpacing: "-0.02em" }}>{plan.name}</h3>
              <span style={{ fontFamily: "var(--mono)", fontSize: "11px", color: "var(--muted)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "32px" }}>{plan.sub}</span>
              <div style={{ flex: 1 }}>
                {plan.items.map((item, j) => (
                  <div key={j} style={{ display: "flex", gap: "12px", marginBottom: "14px", alignItems: "baseline" }}>
                    <span style={{ fontFamily: "var(--mono)", fontSize: "10px", color: plan.featured ? "var(--accent)" : "rgba(255,255,255,0.12)" }}>—</span>
                    <span style={{ fontFamily: "var(--font)", fontSize: "13px", fontWeight: 300, color: "rgba(255,255,255,0.45)" }}>{item}</span>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: "40px" }}>
                <MagneticButton variant={plan.featured ? "primary" : "ghost"} style={{ width: "100%", justifyContent: "center" }}>Consultar</MagneticButton>
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function CTAFinal() {
  return (
    <section style={{ position: "relative", padding: "200px 40px", textAlign: "center", overflow: "hidden", background: "linear-gradient(180deg, var(--dark) 0%, #120808 100%)" }}>
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", fontFamily: "var(--font)", fontSize: "clamp(120px, 20vw, 300px)", fontWeight: 900, color: "rgba(91,45,142,0.04)", whiteSpace: "nowrap", pointerEvents: "none", lineHeight: 1 }}>2026</div>
      <div style={{ position: "relative", zIndex: 10 }}>
        <Reveal><h2 style={{ fontFamily: "var(--font)", fontSize: "clamp(36px, 5.5vw, 72px)", fontWeight: 800, lineHeight: 1, marginBottom: "24px", maxWidth: "750px", margin: "0 auto 24px", letterSpacing: "-0.03em" }}>A eleição já começou.<br /><span style={{ fontStyle: "italic", fontWeight: 400, color: "var(--accent)" }}>E o seu candidato?</span></h2></Reveal>
        <Reveal delay={0.1}><p style={{ fontFamily: "var(--font)", fontSize: "16px", fontWeight: 300, lineHeight: 1.7, color: "rgba(255,255,255,0.35)", maxWidth: "500px", margin: "0 auto 40px" }}>Cada dia sem estratégia é um dia que o adversário avança. Agende uma sessão estratégica gratuita e descubra<strong style={{ color: "#fff", fontWeight: 600 }}> como vamos eleger seu candidato.</strong></p></Reveal>
        <Reveal delay={0.2}><MagneticButton>Agendar sessão gratuita agora</MagneticButton></Reveal>
        <Reveal delay={0.3}><p style={{ fontFamily: "var(--mono)", fontSize: "10px", letterSpacing: "0.2em", color: "rgba(255,255,255,0.12)", textTransform: "uppercase", marginTop: "48px" }}>Vagas limitadas — máximo 5 candidatos por ciclo eleitoral</p></Reveal>
      </div>
    </section>
  );
}

function PageFooter() {
  return (
    <footer style={{ padding: "40px", borderTop: "1px solid rgba(255,255,255,0.04)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px" }}>
      <img src={LOGO_SRC} alt="FlowLinker" style={{ height: "18px", width: "auto", opacity: 0.7 }} />
      <span style={{ fontFamily: "var(--mono)", fontSize: "10px", color: "rgba(255,255,255,0.15)", letterSpacing: "0.1em" }}>© 2026 — Este site não configura propaganda eleitoral.</span>
    </footer>
  );
}

/* ══════════════════════════════════════════
   LEAD SYSTEM (replicated from uploaded file)
   ══════════════════════════════════════════ */
function useLeads() {
  const [leads, setLeads] = useState([]);
  const addLead = (lead) => setLeads(prev => [...prev, { ...lead, id: Date.now(), date: new Date().toISOString() }]);
  const clearLeads = () => { if (window.confirm("Tem certeza que deseja apagar todos os leads?")) setLeads([]); };
  return { leads, addLead, clearLeads };
}

function ContactModal({ isOpen, onClose, onSubmit }) {
  const [fd, setFd] = useState({ name: "", whatsapp: "", isCandidate: "Sim", state: "", role: "" });
  if (!isOpen) return null;
  const submit = (e) => { e.preventDefault(); onSubmit(fd); onClose(); setFd({ name: "", whatsapp: "", isCandidate: "Sim", state: "", role: "" }); alert("Informações enviadas com sucesso! Entraremos em contato."); };
  const inp = { width: "100%", padding: "14px 16px", border: "1px solid rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.03)", color: "#fff", fontFamily: "var(--font)", fontSize: "14px", outline: "none", borderRadius: "0" };
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 9999, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(0,0,0,0.85)", backdropFilter: "blur(12px)" }}>
      <div style={{ background: "var(--dark)", border: "1px solid rgba(255,255,255,0.08)", padding: "48px", width: "100%", maxWidth: "480px", position: "relative" }}>
        <button onClick={onClose} data-hover style={{ position: "absolute", top: "16px", right: "24px", background: "transparent", border: "none", color: "#fff", fontSize: "24px" }}>×</button>
        <div style={{ fontFamily: "var(--mono)", fontSize: "10px", letterSpacing: "0.2em", color: "var(--accent)", textTransform: "uppercase", marginBottom: "8px" }}>Sessão Estratégica</div>
        <h3 style={{ fontFamily: "var(--font)", fontSize: "24px", fontWeight: 700, marginBottom: "32px" }}>Agende sua sessão gratuita</h3>
        <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <input required placeholder="Nome completo" value={fd.name} onChange={e => setFd({...fd, name: e.target.value})} style={inp} />
          <input required placeholder="WhatsApp (com DDD)" value={fd.whatsapp} onChange={e => setFd({...fd, whatsapp: e.target.value})} style={inp} />
          <select required value={fd.isCandidate} onChange={e => setFd({...fd, isCandidate: e.target.value})} style={inp}>
            <option value="Sim">Sou Candidato</option>
            <option value="Não">Não sou Candidato (Assessor/Equipe)</option>
          </select>
          {fd.isCandidate === "Não" && <input required placeholder="Qual o seu cargo?" value={fd.role} onChange={e => setFd({...fd, role: e.target.value})} style={inp} />}
          <input required placeholder="Estado (Ex: SP, RJ, MG)" value={fd.state} onChange={e => setFd({...fd, state: e.target.value})} style={inp} />
          <button type="submit" data-hover style={{ background: "var(--accent)", color: "#fff", padding: "16px", border: "none", fontFamily: "var(--font)", fontWeight: 700, fontSize: "14px", letterSpacing: "0.05em", textTransform: "uppercase", marginTop: "8px", transition: "transform 0.2s, box-shadow 0.2s" }}
            onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.02)"; e.currentTarget.style.boxShadow = "0 8px 30px rgba(91,45,142,0.3)"; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "none"; }}
          >Enviar e Agendar</button>
        </form>
      </div>
    </div>
  );
}

function AdminView({ isOpen, onClose, leads, onClear }) {
  const [authed, setAuthed] = useState(false);
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [error, setError] = useState("");
  const [showPass, setShowPass] = useState(false);

  // Reset login state when modal closes
  useEffect(() => {
    if (!isOpen) { setAuthed(false); setEmail(""); setPass(""); setError(""); setShowPass(false); }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");
    const validEmail = "contato@marketingpolitico.com.br";
    const validPass = "Viverdedrop@5";
    if (email.trim().toLowerCase() === validEmail && pass === validPass) {
      setAuthed(true);
    } else {
      setError("E-mail ou senha incorretos.");
      setPass("");
    }
  };

  const inp = { width: "100%", padding: "14px 16px", border: "1px solid rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.03)", color: "#fff", fontFamily: "var(--font)", fontSize: "14px", outline: "none", borderRadius: "0" };

  // ── LOGIN SCREEN ──
  if (!authed) {
    return (
      <div style={{ position: "fixed", inset: 0, zIndex: 10000, background: "rgba(0,0,0,0.92)", backdropFilter: "blur(16px)", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ background: "var(--dark)", border: "1px solid rgba(255,255,255,0.08)", padding: "56px 48px", width: "100%", maxWidth: "420px", position: "relative" }}>
          <button onClick={onClose} data-hover style={{ position: "absolute", top: "16px", right: "24px", background: "transparent", border: "none", color: "rgba(255,255,255,0.3)", fontSize: "24px", transition: "color 0.2s" }}
            onMouseEnter={e => e.currentTarget.style.color = "#fff"}
            onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.3)"}
          >×</button>

          {/* Lock icon */}
          <div style={{ width: "48px", height: "48px", border: "2px solid rgba(91,45,142,0.3)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "32px" }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
          </div>

          <div style={{ fontFamily: "var(--mono)", fontSize: "10px", letterSpacing: "0.2em", color: "var(--accent)", textTransform: "uppercase", marginBottom: "8px" }}>Acesso Restrito</div>
          <h3 style={{ fontFamily: "var(--font)", fontSize: "24px", fontWeight: 700, marginBottom: "8px" }}>Painel Administrativo</h3>
          <p style={{ fontFamily: "var(--font)", fontSize: "13px", fontWeight: 300, color: "rgba(255,255,255,0.3)", marginBottom: "32px" }}>Insira suas credenciais para acessar os leads.</p>

          <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div>
              <label style={{ fontFamily: "var(--mono)", fontSize: "10px", letterSpacing: "0.1em", color: "var(--muted)", textTransform: "uppercase", display: "block", marginBottom: "8px" }}>E-mail</label>
              <input
                type="email"
                required
                placeholder="seu@email.com"
                value={email}
                onChange={e => { setEmail(e.target.value); setError(""); }}
                style={inp}
                autoFocus
              />
            </div>

            <div>
              <label style={{ fontFamily: "var(--mono)", fontSize: "10px", letterSpacing: "0.1em", color: "var(--muted)", textTransform: "uppercase", display: "block", marginBottom: "8px" }}>Senha</label>
              <div style={{ position: "relative" }}>
                <input
                  type={showPass ? "text" : "password"}
                  required
                  placeholder="••••••••"
                  value={pass}
                  onChange={e => { setPass(e.target.value); setError(""); }}
                  style={{ ...inp, paddingRight: "48px" }}
                />
                <button
                  type="button"
                  data-hover
                  onClick={() => setShowPass(!showPass)}
                  style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", background: "transparent", border: "none", color: "var(--muted)", fontSize: "12px", fontFamily: "var(--mono)" }}
                >
                  {showPass ? "ocultar" : "ver"}
                </button>
              </div>
            </div>

            {error && (
              <div style={{ fontFamily: "var(--font)", fontSize: "13px", color: "var(--accent)", padding: "12px 16px", background: "rgba(91,45,142,0.08)", border: "1px solid rgba(91,45,142,0.15)", display: "flex", alignItems: "center", gap: "8px" }}>
                <span style={{ fontSize: "16px" }}>!</span> {error}
              </div>
            )}

            <button type="submit" data-hover style={{
              background: "var(--accent)", color: "#fff", padding: "16px", border: "none",
              fontFamily: "var(--font)", fontWeight: 700, fontSize: "14px", letterSpacing: "0.05em",
              textTransform: "uppercase", marginTop: "8px", transition: "transform 0.2s, box-shadow 0.2s",
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.02)"; e.currentTarget.style.boxShadow = "0 8px 30px rgba(91,45,142,0.3)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "none"; }}
            >Entrar</button>
          </form>
        </div>
      </div>
    );
  }

  // ── ADMIN DASHBOARD ──
  const th = { padding: "16px", textAlign: "left", color: "rgba(255,255,255,0.5)", textTransform: "uppercase", fontSize: "11px", letterSpacing: "0.1em", fontFamily: "var(--mono)" };
  const td = { padding: "16px", fontSize: "14px", fontFamily: "var(--font)" };

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 10000, background: "var(--dark)", color: "#fff", overflowY: "auto", padding: "40px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", maxWidth: "1200px", margin: "0 auto 32px" }}>
        <div>
          <h2 style={{ fontFamily: "var(--font)", fontSize: "32px", fontWeight: 800, marginBottom: "4px" }}>Admin: Leads</h2>
          <span style={{ fontFamily: "var(--mono)", fontSize: "10px", color: "var(--muted)", letterSpacing: "0.1em" }}>{leads.length} lead{leads.length !== 1 ? "s" : ""} recebido{leads.length !== 1 ? "s" : ""}</span>
        </div>
        <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
          <span style={{ fontFamily: "var(--mono)", fontSize: "10px", color: "rgba(255,255,255,0.2)", letterSpacing: "0.05em" }}>contato@marketingpolitico.com.br</span>
          <button onClick={onClear} data-hover style={{ background: "transparent", color: "var(--accent)", border: "1px solid rgba(91,45,142,0.3)", padding: "10px 20px", fontFamily: "var(--mono)", fontSize: "11px", letterSpacing: "0.05em", textTransform: "uppercase", transition: "all 0.2s" }}
            onMouseEnter={e => { e.currentTarget.style.background = "rgba(91,45,142,0.1)"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}
          >Apagar tudo</button>
          <button onClick={() => { setAuthed(false); onClose(); }} data-hover style={{ background: "rgba(255,255,255,0.05)", color: "#fff", border: "1px solid rgba(255,255,255,0.1)", padding: "10px 20px", fontFamily: "var(--mono)", fontSize: "11px", letterSpacing: "0.05em", textTransform: "uppercase", transition: "all 0.2s" }}
            onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.1)"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.05)"; }}
          >Sair</button>
        </div>
      </div>
      <div style={{ maxWidth: "1200px", margin: "0 auto", overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead><tr style={{ borderBottom: "1px solid rgba(255,255,255,0.1)" }}><th style={th}>Data</th><th style={th}>Nome</th><th style={th}>WhatsApp</th><th style={th}>Candidato?</th><th style={th}>Cargo</th><th style={th}>Estado</th></tr></thead>
          <tbody>
            {leads.length === 0 ? <tr><td colSpan="6" style={{ ...td, textAlign: "center", color: "rgba(255,255,255,0.3)", padding: "48px 16px" }}>Nenhum lead recebido ainda.</td></tr>
            : leads.map(l => (
              <tr key={l.id} style={{ borderBottom: "1px solid rgba(255,255,255,0.04)", transition: "background 0.2s" }}
                onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.02)"}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}
              >
                <td style={td}>{new Date(l.date).toLocaleString()}</td>
                <td style={{ ...td, fontWeight: 600 }}>{l.name}</td>
                <td style={td}>{l.whatsapp}</td>
                <td style={td}><span style={{ padding: "4px 10px", fontSize: "11px", fontFamily: "var(--mono)", background: l.isCandidate === "Sim" ? "rgba(34,197,94,0.1)" : "rgba(255,255,255,0.05)", color: l.isCandidate === "Sim" ? "#22c55e" : "var(--muted)", letterSpacing: "0.05em" }}>{l.isCandidate}</span></td>
                <td style={td}>{l.role || "—"}</td>
                <td style={td}>{l.state}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════
   APP
   ══════════════════════════════════════════ */
export default function App() {
  const { leads, addLead, clearLeads } = useLeads();
  const [isModalOpen, setModalOpen] = useState(false);
  const [isAdminOpen, setAdminOpen] = useState(false);

  useEffect(() => {
    const onOpen = () => setModalOpen(true);
    window.addEventListener("openContactModal", onOpen);
    const onKey = (e) => { if (e.ctrlKey && e.shiftKey && (e.key === "a" || e.key === "A")) setAdminOpen(true); };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("openContactModal", onOpen); window.removeEventListener("keydown", onKey); };
  }, []);

  return (
    <div style={{ background: "var(--dark)", color: "#fff", minHeight: "100vh" }}>
      <Fonts />
      <div className="grain-overlay" />
      <CustomCursor />
      <ProgressBar />
      <TopBar />
      <DockNav />
      <Hero />
      <Marquee text="ESTRATÉGIA DIGITAL   ·   TRÁFEGO PAGO   ·   FLOWLINKER   ·   IA DENTRO DA LEI   ·   +47 CAMPANHAS   ·   CONTEÚDO QUE ELEGE" speed={35} />
      <Numbers />
      <Diagnostico />
      <BeforeAfter />
      <Marquee text="PRÉ-CAMPANHA   ·   REELS   ·   CARROSSÉIS   ·   STORIES   ·   WHATSAPP   ·   META ADS   ·   TIKTOK ADS   ·   GESTÃO DE CRISE" speed={40} />
      <Servicos />
      <Metodo />
      <Legislacao />
      <Depoimentos />
      <Pacotes />
      <CTAFinal />
      <PageFooter />

      <ContactModal isOpen={isModalOpen} onClose={() => setModalOpen(false)} onSubmit={addLead} />
      <AdminView isOpen={isAdminOpen} onClose={() => setAdminOpen(false)} leads={leads} onClear={clearLeads} />
      <button onClick={() => setAdminOpen(true)} data-hover style={{ position: "fixed", bottom: "16px", right: "16px", background: "transparent", border: "none", color: "rgba(255,255,255,0.04)", fontSize: "10px", zIndex: 999 }}>Admin</button>
    </div>
  );
}

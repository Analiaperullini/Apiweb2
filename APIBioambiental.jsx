import React, { useRef, useCallback, useState, useEffect } from "react";

const SERVICES = [
  {
    id: 1,
    title: "Diseño Sustentable",
    desc: "Arquitectura que respeta el ciclo natural del entorno construido.",
    img: "./images/fachada.png",
    accent: "#4a7c59",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: 48, height: 48 }}>
        <path d="M24 4C14 4 7 13 7 22c0 8 5 14 11 17l2 1v4h8v-4l2-1c6-3 11-9 11-17 0-9-7-18-17-18z" fill="#4a7c59" opacity="0.9"/>
        <path d="M24 10c-5 0-10 5-10 12 0 4 2 7 5 9" stroke="#c9a84c" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="24" y1="28" x2="24" y2="44" stroke="#c9a84c" strokeWidth="1.5"/>
        <line x1="18" y1="36" x2="24" y2="32" stroke="#c9a84c" strokeWidth="1.5"/>
        <line x1="30" y1="34" x2="24" y2="30" stroke="#c9a84c" strokeWidth="1.5"/>
      </svg>
    ),
  },
  {
    id: 2,
    title: "Gestión Ambiental",
    desc: "Planificación integral de recursos y residuos en cada etapa del proyecto.",
    img: "./images/capabase.png",
    accent: "#2d5a3d",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: 48, height: 48 }}>
        <circle cx="24" cy="24" r="16" stroke="#4a7c59" strokeWidth="2" fill="none"/>
        <path d="M24 8 A16 16 0 0 1 40 24" stroke="#c9a84c" strokeWidth="2.5" strokeLinecap="round"/>
        <path d="M40 24 A16 16 0 0 1 24 40" stroke="#4a7c59" strokeWidth="2.5" strokeLinecap="round"/>
        <path d="M24 40 A16 16 0 0 1 8 24" stroke="#c9a84c" strokeWidth="2.5" strokeLinecap="round"/>
        <path d="M8 24 A16 16 0 0 1 24 8" stroke="#4a7c59" strokeWidth="2.5" strokeLinecap="round"/>
        <polygon points="24,4 20,10 28,10" fill="#c9a84c"/>
        <polygon points="44,24 38,20 38,28" fill="#c9a84c"/>
        <polygon points="24,44 28,38 20,38" fill="#c9a84c"/>
        <polygon points="4,24 10,28 10,20" fill="#c9a84c"/>
      </svg>
    ),
  },
  {
    id: 3,
    title: "Eficiencia Energética",
    desc: "Sistemas pasivos y activos para reducir el consumo al mínimo posible.",
    img: "./images/instalaciones.png",
    accent: "#5a6e1a",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: 48, height: 48 }}>
        <circle cx="24" cy="24" r="10" fill="#c9a84c" opacity="0.8"/>
        <circle cx="24" cy="24" r="6" fill="#f5f0e8"/>
        {[0,45,90,135,180,225,270,315].map((deg, i) => (
          <line
            key={i}
            x1={24 + 13 * Math.cos((deg * Math.PI) / 180)}
            y1={24 + 13 * Math.sin((deg * Math.PI) / 180)}
            x2={24 + 18 * Math.cos((deg * Math.PI) / 180)}
            y2={24 + 18 * Math.sin((deg * Math.PI) / 180)}
            stroke="#c9a84c"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        ))}
        <path d="M22 8 L19 18 L23 18 L20 28 L28 16 L23 16 L26 8 Z" fill="#4a7c59" opacity="0.9"/>
      </svg>
    ),
  },
  {
    id: 4,
    title: "Bioclimática",
    desc: "Diseño orientado al clima local: vientos, sol y humedad como aliados.",
    img: "./images/vigas.png",
    accent: "#1a4a5a",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: 48, height: 48 }}>
        <path d="M8 24 Q16 16 24 24 Q32 32 40 24" stroke="#4a7c59" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
        <path d="M8 30 Q16 22 24 30 Q32 38 40 30" stroke="#c9a84c" strokeWidth="2" strokeLinecap="round" fill="none"/>
        <circle cx="32" cy="14" r="7" fill="none" stroke="#f5f0e8" strokeWidth="1.5"/>
        <path d="M20 14 Q26 10 32 14 Q38 18 32 22 Q26 26 24 22" fill="#4a7c59" opacity="0.7"/>
        <circle cx="32" cy="14" r="3" fill="#c9a84c"/>
      </svg>
    ),
  },
  {
    id: 5,
    title: "Impacto Ambiental",
    desc: "Evaluación rigurosa del ciclo de vida y huella ecológica de cada obra.",
    img: "./images/instalaciones.png",
    accent: "#3a2a1a",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: 48, height: 48 }}>
        <circle cx="20" cy="22" r="12" stroke="#4a7c59" strokeWidth="2" fill="none"/>
        <circle cx="20" cy="22" r="5" fill="#4a7c59" opacity="0.6"/>
        <line x1="29" y1="31" x2="42" y2="44" stroke="#c9a84c" strokeWidth="3" strokeLinecap="round"/>
        <line x1="20" y1="10" x2="20" y2="7" stroke="#c9a84c" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="20" y1="35" x2="20" y2="38" stroke="#c9a84c" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="8" y1="22" x2="5" y2="22" stroke="#c9a84c" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="32" y1="22" x2="35" y2="22" stroke="#c9a84c" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    id: 6,
    title: "Construcción Verde",
    desc: "Materialidad responsable, certificación y obra de bajo impacto.",
    img: "./images/vigas.png",
    accent: "#1a3a1a",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: 48, height: 48 }}>
        <rect x="10" y="22" width="28" height="20" rx="1" stroke="#4a7c59" strokeWidth="2" fill="none"/>
        <polygon points="8,22 24,8 40,22" stroke="#c9a84c" strokeWidth="2" fill="none"/>
        <rect x="19" y="30" width="10" height="12" rx="1" fill="#4a7c59" opacity="0.7"/>
        <path d="M30 16 C30 12 34 10 36 13 C38 10 42 11 41 15 C44 15 44 19 41 19 L30 19 Z" fill="#4a7c59" opacity="0.9"/>
      </svg>
    ),
  },
];

function useMouse3D(ref) {
  const stateRef = useRef({ rotX: 0, rotY: 0, mouseX: 0.5, mouseY: 0.5, active: false });
  const rafRef = useRef(null);
  const targetRef = useRef({ rotX: 0, rotY: 0, mouseX: 0.5, mouseY: 0.5 });
  const [display, setDisplay] = useState({ rotX: 0, rotY: 0, mouseX: 0.5, mouseY: 0.5, active: false });

  const animate = useCallback(() => {
    const s = stateRef.current;
    const t = targetRef.current;
    const ease = s.active ? 0.12 : 0.06;
    const tRotX = s.active ? t.rotX : 0;
    const tRotY = s.active ? t.rotY : 0;

    s.rotX += (tRotX - s.rotX) * ease;
    s.rotY += (tRotY - s.rotY) * ease;
    s.mouseX += (t.mouseX - s.mouseX) * ease;
    s.mouseY += (t.mouseY - s.mouseY) * ease;

    setDisplay({ rotX: s.rotX, rotY: s.rotY, mouseX: s.mouseX, mouseY: s.mouseY, active: s.active });

    if (
      Math.abs(tRotX - s.rotX) > 0.01 ||
      Math.abs(tRotY - s.rotY) > 0.01 ||
      Math.abs(t.mouseX - s.mouseX) > 0.001 ||
      Math.abs(t.mouseY - s.mouseY) > 0.001
    ) {
      rafRef.current = requestAnimationFrame(animate);
    } else {
      rafRef.current = null;
    }
  }, []);

  const startRaf = useCallback(() => {
    if (!rafRef.current) rafRef.current = requestAnimationFrame(animate);
  }, [animate]);

  const onMouseMove = useCallback((e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    targetRef.current.rotY = (x - 0.5) * 22;
    targetRef.current.rotX = (0.5 - y) * 16;
    targetRef.current.mouseX = x;
    targetRef.current.mouseY = y;
    startRaf();
  }, [ref, startRaf]);

  const onMouseEnter = useCallback(() => {
    stateRef.current.active = true;
    targetRef.current = { ...targetRef.current };
    startRaf();
  }, [startRaf]);

  const onMouseLeave = useCallback(() => {
    stateRef.current.active = false;
    targetRef.current.rotX = 0;
    targetRef.current.rotY = 0;
    startRaf();
  }, [startRaf]);

  useEffect(() => () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); }, []);

  return { display, onMouseMove, onMouseEnter, onMouseLeave };
}

function Card3D({ service }) {
  const cardRef = useRef(null);
  const { display, onMouseMove, onMouseEnter, onMouseLeave } = useMouse3D(cardRef);
  const { rotX, rotY, mouseX, mouseY, active } = display;
  const [hovered, setHovered] = useState(false);

  const handleEnter = useCallback(() => { onMouseEnter(); setHovered(true); }, [onMouseEnter]);
  const handleLeave = useCallback(() => { onMouseLeave(); setHovered(false); }, [onMouseLeave]);

  const glowX = mouseX * 100;
  const glowY = mouseY * 100;

  return (
    <div
      style={{
        perspective: "900px",
        perspectiveOrigin: "50% 50%",
        width: "100%",
        cursor: "pointer",
      }}
    >
      <div
        ref={cardRef}
        onMouseMove={onMouseMove}
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
        style={{
          position: "relative",
          width: "100%",
          height: 420,
          borderRadius: 16,
          overflow: "hidden",
          border: `1px solid rgba(201,168,76,${hovered ? 0.7 : 0.25})`,
          boxShadow: hovered
            ? `0 30px 80px rgba(0,0,0,0.7), 0 0 0 1px rgba(201,168,76,0.3), inset 0 1px 0 rgba(201,168,76,0.2)`
            : `0 8px 32px rgba(0,0,0,0.5)`,
          transform: `rotateX(${rotX}deg) rotateY(${rotY}deg)`,
          transition: active ? "box-shadow 0.2s, border-color 0.2s" : "transform 0.55s cubic-bezier(0.23,1,0.32,1), box-shadow 0.4s, border-color 0.3s",
          transformStyle: "preserve-3d",
          willChange: "transform",
          background: "#0d1a0d",
        }}
      >
        {/* Layer 1: Background image Z: -20px */}
        <div
          style={{
            position: "absolute",
            inset: -8,
            transform: `translateZ(-20px) scale(${hovered ? 1.04 : 1})`,
            transition: active ? "transform 0.1s ease-out" : "transform 0.55s cubic-bezier(0.23,1,0.32,1)",
            backgroundImage: `url(${service.img})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "brightness(0.55) saturate(0.8)",
          }}
        />

        {/* Layer 2: Gradient overlay Z: 0px */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: `translateZ(0px)`,
            background: `linear-gradient(160deg, ${service.accent}cc 0%, rgba(10,20,10,0.75) 60%, rgba(201,168,76,0.08) 100%)`,
            mixBlendMode: "multiply",
          }}
        />

        {/* Dynamic glow following cursor */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: `translateZ(2px)`,
            background: `radial-gradient(circle at ${glowX}% ${glowY}%, rgba(201,168,76,${hovered ? 0.18 : 0}) 0%, transparent 55%)`,
            transition: active ? "background 0.05s" : "background 0.4s",
            pointerEvents: "none",
          }}
        />

        {/* Cursor light particle */}
        {hovered && (
          <div
            style={{
              position: "absolute",
              left: `calc(${glowX}% - 4px)`,
              top: `calc(${glowY}% - 4px)`,
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: "rgba(255,255,255,0.95)",
              boxShadow: "0 0 12px 4px rgba(201,168,76,0.6), 0 0 4px 1px #fff",
              transform: `translateZ(10px)`,
              pointerEvents: "none",
              transition: "left 0.05s, top 0.05s",
            }}
          />
        )}

        {/* Layer 3: Icon Z: +20px */}
        <div
          style={{
            position: "absolute",
            top: 28,
            left: 28,
            transform: `translateZ(20px)`,
            transition: active ? "transform 0.1s ease-out" : "transform 0.55s cubic-bezier(0.23,1,0.32,1)",
            filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.5))",
          }}
        >
          {service.icon}
        </div>

        {/* Thin gold divider */}
        <div
          style={{
            position: "absolute",
            left: 28,
            top: 94,
            width: hovered ? 64 : 40,
            height: 1,
            background: "linear-gradient(90deg, #c9a84c, transparent)",
            transform: `translateZ(22px)`,
            transition: "width 0.4s ease",
          }}
        />

        {/* Layer 4: Title + description Z: +40px */}
        <div
          style={{
            position: "absolute",
            bottom: 80,
            left: 28,
            right: 28,
            transform: `translateZ(40px)`,
            transition: active ? "transform 0.1s ease-out" : "transform 0.55s cubic-bezier(0.23,1,0.32,1)",
          }}
        >
          <h3
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: 26,
              fontWeight: 600,
              color: "#f5f0e8",
              margin: "0 0 10px 0",
              lineHeight: 1.2,
              letterSpacing: "0.01em",
              textShadow: "0 2px 12px rgba(0,0,0,0.6)",
            }}
          >
            {service.title}
          </h3>
          <p
            style={{
              fontFamily: "'DM Sans', system-ui, sans-serif",
              fontSize: 13.5,
              fontWeight: 400,
              color: "rgba(245,240,232,0.72)",
              margin: 0,
              lineHeight: 1.6,
              letterSpacing: "0.015em",
            }}
          >
            {service.desc}
          </p>
        </div>

        {/* Layer 5: "Ver más" button Z: +60px — only on hover */}
        <div
          style={{
            position: "absolute",
            bottom: 24,
            left: 28,
            transform: `translateZ(60px)`,
            opacity: hovered ? 1 : 0,
            transition: "opacity 0.3s ease",
            pointerEvents: hovered ? "auto" : "none",
          }}
        >
          <button
            style={{
              fontFamily: "'DM Sans', system-ui, sans-serif",
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "#1a2f1a",
              background: "linear-gradient(90deg, #c9a84c, #e0c26a)",
              border: "none",
              borderRadius: 4,
              padding: "8px 20px",
              cursor: "pointer",
              boxShadow: "0 4px 16px rgba(201,168,76,0.4)",
            }}
          >
            Ver más →
          </button>
        </div>

        {/* Corner accent */}
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            width: 60,
            height: 60,
            background: `conic-gradient(from 225deg at 100% 0%, rgba(201,168,76,0.15) 0deg, transparent 90deg)`,
            transform: `translateZ(5px)`,
          }}
        />
      </div>
    </div>
  );
}

function HeroText() {
  const [visible, setVisible] = useState(false);
  useEffect(() => { const t = setTimeout(() => setVisible(true), 100); return () => clearTimeout(t); }, []);

  return (
    <div
      style={{
        textAlign: "center",
        padding: "100px 24px 80px",
        maxWidth: 760,
        margin: "0 auto",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(32px)",
        transition: "opacity 1s ease, transform 1s ease",
      }}
    >
      <p
        style={{
          fontFamily: "'DM Sans', system-ui, sans-serif",
          fontSize: 11,
          fontWeight: 600,
          letterSpacing: "0.3em",
          textTransform: "uppercase",
          color: "#c9a84c",
          margin: "0 0 24px 0",
        }}
      >
        Ingeniería Bioambiental
      </p>
      <h2
        style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontSize: "clamp(38px, 6vw, 68px)",
          fontWeight: 300,
          color: "#f5f0e8",
          margin: "0 0 24px 0",
          lineHeight: 1.1,
          letterSpacing: "-0.01em",
        }}
      >
        Cada espacio, <em style={{ fontStyle: "italic", color: "#c9a84c" }}>en armonía</em>
        <br />con su entorno
      </h2>
      <p
        style={{
          fontFamily: "'DM Sans', system-ui, sans-serif",
          fontSize: 16,
          fontWeight: 400,
          color: "rgba(245,240,232,0.6)",
          margin: "0 auto",
          maxWidth: 520,
          lineHeight: 1.75,
        }}
      >
        Proyectamos edificios que respiran con el paisaje, optimizan sus recursos
        y minimizan su huella sobre el territorio.
      </p>
    </div>
  );
}

export default function APIBioambiental() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Sans:wght@300;400;600&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { background: #0d160d; }
        ::selection { background: rgba(201,168,76,0.3); color: #f5f0e8; }
      `}</style>

      <div
        style={{
          minHeight: "100vh",
          background: `
            radial-gradient(ellipse at 20% 10%, rgba(74,124,89,0.12) 0%, transparent 50%),
            radial-gradient(ellipse at 80% 80%, rgba(201,168,76,0.06) 0%, transparent 50%),
            #0d160d
          `,
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Grain overlay */}
        <div
          aria-hidden
          style={{
            position: "fixed",
            inset: 0,
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E")`,
            backgroundRepeat: "repeat",
            backgroundSize: "128px",
            pointerEvents: "none",
            zIndex: 0,
            opacity: 0.6,
          }}
        />

        {/* HEADER */}
        <header
          style={{
            position: "sticky",
            top: 0,
            zIndex: 100,
            backdropFilter: "blur(16px)",
            background: "rgba(13,22,13,0.82)",
            borderBottom: "1px solid rgba(201,168,76,0.12)",
            padding: "0 40px",
            height: 68,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            {/* Logo mark */}
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
              <polygon points="18,3 33,28 3,28" stroke="#c9a84c" strokeWidth="1.5" fill="none"/>
              <circle cx="18" cy="20" r="5" fill="#4a7c59" opacity="0.9"/>
              <line x1="18" y1="3" x2="18" y2="15" stroke="#c9a84c" strokeWidth="1" opacity="0.6"/>
            </svg>
            <div>
              <div
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: 20,
                  fontWeight: 600,
                  color: "#f5f0e8",
                  letterSpacing: "0.04em",
                  lineHeight: 1,
                }}
              >
                API
              </div>
              <div
                style={{
                  fontFamily: "'DM Sans', system-ui, sans-serif",
                  fontSize: 9.5,
                  fontWeight: 400,
                  color: "rgba(201,168,76,0.75)",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  lineHeight: 1,
                  marginTop: 3,
                }}
              >
                Estudio de Ingeniería Bioambiental
              </div>
            </div>
          </div>

          <nav style={{ display: "flex", gap: 32, alignItems: "center" }}>
            {["Servicios", "Proyectos", "Metodología", "Contacto"].map((item) => (
              <a
                key={item}
                href="#"
                style={{
                  fontFamily: "'DM Sans', system-ui, sans-serif",
                  fontSize: 13,
                  fontWeight: 400,
                  color: "rgba(245,240,232,0.55)",
                  textDecoration: "none",
                  letterSpacing: "0.04em",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => (e.target.style.color = "#c9a84c")}
                onMouseLeave={(e) => (e.target.style.color = "rgba(245,240,232,0.55)")}
              >
                {item}
              </a>
            ))}
          </nav>
        </header>

        {/* MAIN */}
        <main style={{ position: "relative", zIndex: 1 }}>
          {/* Hero */}
          <HeroText />

          {/* Thin gold rule */}
          <div
            style={{
              width: 1,
              height: 60,
              background: "linear-gradient(to bottom, transparent, #c9a84c, transparent)",
              margin: "0 auto 64px",
            }}
          />

          {/* Section label */}
          <div
            style={{
              textAlign: "center",
              marginBottom: 48,
            }}
          >
            <span
              style={{
                fontFamily: "'DM Sans', system-ui, sans-serif",
                fontSize: 10,
                fontWeight: 600,
                letterSpacing: "0.35em",
                textTransform: "uppercase",
                color: "rgba(201,168,76,0.6)",
              }}
            >
              Nuestros Servicios
            </span>
          </div>

          {/* Cards Grid */}
          <div
            style={{
              maxWidth: 1140,
              margin: "0 auto",
              padding: "0 32px 120px",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: 28,
            }}
          >
            {SERVICES.map((svc) => (
              <Card3D key={svc.id} service={svc} />
            ))}
          </div>
        </main>

        {/* FOOTER */}
        <footer
          style={{
            borderTop: "1px solid rgba(201,168,76,0.1)",
            padding: "40px 40px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            position: "relative",
            zIndex: 1,
          }}
        >
          <span
            style={{
              fontFamily: "'DM Sans', system-ui, sans-serif",
              fontSize: 12,
              color: "rgba(245,240,232,0.3)",
              letterSpacing: "0.04em",
            }}
          >
            © 2026 API — Ingeniería Bioambiental
          </span>
          <span
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: 13,
              fontStyle: "italic",
              color: "rgba(201,168,76,0.4)",
            }}
          >
            Construir con la naturaleza, no contra ella.
          </span>
        </footer>
      </div>
    </>
  );
}

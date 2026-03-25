import { useState, useEffect, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

/* ─── DATA ───────────────────────────────────────────────────────────
   1.jpg = product jar (white tin with L logo)
   2.jpg = woman holding cream jar (lifestyle)
   3.jpg = woman applying face mask (lifestyle)
   4.jpg = woman applying serum with dropper (lifestyle)
   5.jpg = woman applying eye cream (lifestyle)
─────────────────────────────────────────────────────────────────── */

const SLIDES = [
  { src: "/2.jpg", label: "Velvet Moisturiser" },
  { src: "/4.jpg", label: "Radiance Serum" },
  { src: "/3.jpg", label: "Renewal Exfoliant" },
  { src: "/5.jpg", label: "Petal Eye Cream" },
];

const PRODUCTS = [
  { img: "/4.jpg", name: "Radiance Serum",     desc: "Vitamin C + Niacinamide that illuminates and evens skin tone overnight.", price: "$68" },
  { img: "/2.jpg", name: "Velvet Moisturiser", desc: "Shea butter and hyaluronic acid in a weightless satin-finish cream.", price: "$54" },
  { img: "/3.jpg", name: "Renewal Exfoliant",  desc: "Coffee and enzyme blend that resurfaces and brightens dull skin in minutes.", price: "$52" },
  { img: "/5.jpg", name: "Petal Eye Cream",    desc: "Ceramide-rich eye cream that de-puffs, lifts and smooths the delicate eye area.", price: "$60" },
];

const RITUALS = [
  { icon: "🌿", title: "Cleanse",  text: "Begin with intention. Our gentle balm cleanser dissolves impurities while preserving the skin's protective barrier." },
  { icon: "💧", title: "Treat",    text: "Layer serums lightest to richest. Clinical actives penetrate at depth and work through the night while you rest." },
  { icon: "✨", title: "Nourish",  text: "Seal with our signature moisturiser — a veil of hydration that plumps, protects, and perfects by morning." },
];

const CONTACT_LINKS = [
  { icon: "✉️", label: "Email",     value: "hello@lumiere.skin",  href: "mailto:hello@lumiere.skin" },
  { icon: "📸", label: "Instagram", value: "@lumiere.skin",        href: "https://instagram.com/lumiere.skin" },
  { icon: "🎵", label: "TikTok",    value: "@lumiereskin",         href: "https://tiktok.com/@lumiereskin" },
  { icon: "𝕏",  label: "Twitter/X", value: "@LumiereSkin",        href: "https://x.com/LumiereSkin" },
];

const NAV_LINKS = ["collection", "ritual", "story", "contact"];

/* ─── HOOKS ─────────────────────────────────────────────────────── */
function useIsMobile() {
  const [mobile, setMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );
  useEffect(() => {
    const fn = () => setMobile(window.innerWidth < 768);
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);
  return mobile;
}

/* ─── FADE UP ────────────────────────────────────────────────────── */
function FadeUp({ children, delay = 0, style = {} }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  return (
    <motion.div
      ref={ref}
      style={style}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  );
}

/* ─── SECTION HEADER ─────────────────────────────────────────────── */
function SectionHead({ label, heading, light = false }) {
  return (
    <div style={{ marginBottom: 8 }}>
      <p style={{
        fontSize: "0.68rem", letterSpacing: "0.22em", textTransform: "uppercase",
        color: light ? "#c4a48c" : "#b08b6e", marginBottom: 14,
      }}>{label}</p>
      <div style={{ width: 44, height: 1, background: light ? "rgba(196,164,140,0.4)" : "#d4baa4", marginBottom: 20 }} />
      <h2
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "clamp(1.85rem, 5vw, 3.2rem)",
          fontWeight: 400, lineHeight: 1.1,
          color: light ? "#f5ede4" : "#2c1f14",
        }}
        dangerouslySetInnerHTML={{ __html: heading }}
      />
    </div>
  );
}

/* ─── CAROUSEL ───────────────────────────────────────────────────── */
function Carousel() {
  const [current, setCurrent] = useState(0);
  const [dir, setDir] = useState(1);
  const total = SLIDES.length;

  const go = (i) => { setDir(i >= current ? 1 : -1); setCurrent(i); };
  const prev = () => go((current - 1 + total) % total);
  const next = () => go((current + 1) % total);

  useEffect(() => {
    const t = setInterval(() => {
      setDir(1);
      setCurrent((c) => (c + 1) % total);
    }, 4500);
    return () => clearInterval(t);
  }, []);

  const variants = {
    enter: (d) => ({ x: d > 0 ? "100%" : "-100%", opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit:  (d) => ({ x: d > 0 ? "-100%" : "100%", opacity: 0 }),
  };

  return (
    <div style={{
      position: "relative", width: "100%", borderRadius: 4,
      overflow: "hidden", background: "#e8e0d6", aspectRatio: "4/5",
    }}>
      <AnimatePresence custom={dir} mode="wait">
        <motion.div
          key={current} custom={dir} variants={variants}
          initial="enter" animate="center" exit="exit"
          transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
          style={{ position: "absolute", inset: 0 }}
        >
          <img
            src={SLIDES[current].src}
            alt={SLIDES[current].label}
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", display: "block" }}
          />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(28,16,6,0.65) 0%, transparent 52%)" }} />
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.28, duration: 0.42 }}
            style={{
              position: "absolute", bottom: 28, left: 22,
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(1rem, 3.5vw, 1.55rem)",
              color: "#f5ede4", letterSpacing: "0.04em", fontWeight: 300, margin: 0,
            }}
          >
            {SLIDES[current].label}
          </motion.p>
        </motion.div>
      </AnimatePresence>

      {[{ fn: prev, label: "←", pos: "left" }, { fn: next, label: "→", pos: "right" }].map(({ fn, label, pos }) => (
        <button key={pos} onClick={fn} style={{
          position: "absolute", top: "50%", [pos]: 12, transform: "translateY(-50%)",
          background: "rgba(245,237,228,0.14)", backdropFilter: "blur(8px)",
          border: "1px solid rgba(245,237,228,0.28)", color: "#f5ede4",
          width: 36, height: 36, borderRadius: "50%", cursor: "pointer",
          fontFamily: "serif", fontSize: "0.9rem",
          display: "flex", alignItems: "center", justifyContent: "center",
          zIndex: 2, flexShrink: 0,
        }}>{label}</button>
      ))}

      <div style={{ position: "absolute", bottom: 12, right: 14, display: "flex", gap: 6, zIndex: 2 }}>
        {SLIDES.map((_, i) => (
          <button key={i} onClick={() => go(i)} style={{
            width: i === current ? 20 : 7, height: 7,
            borderRadius: 4, border: "none", cursor: "pointer",
            background: i === current ? "#f5ede4" : "rgba(245,237,228,0.4)",
            transition: "all 0.35s ease", padding: 0,
          }} />
        ))}
      </div>
    </div>
  );
}

/* ─── MAIN ───────────────────────────────────────────────────────── */
export default function SkincareLanding() {
  const [menuOpen, setMenuOpen] = useState(false);
  const isMobile = useIsMobile();

  const dark  = "#2c1f14";
  const mid   = "#6b4f38";
  const cream = "#faf6f1";
  const warm  = "#f2ebe2";
  const serif = "'Cormorant Garamond', serif";
  const px    = isMobile ? "5vw" : "8vw";
  const py    = isMobile ? "64px" : "96px";

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,400&family=Jost:wght@300;400;500&display=swap"
        rel="stylesheet"
      />
      <style>{`
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { overflow-x: hidden; }
        a { text-decoration: none; color: inherit; }
        button { font-family: inherit; }
        .p-card { transition: transform 0.3s ease, box-shadow 0.3s ease !important; }
        .p-card:hover { transform: translateY(-5px) !important; box-shadow: 0 14px 40px rgba(44,31,20,0.13) !important; }
        .c-link:hover { background: rgba(245,237,228,0.13) !important; border-color: rgba(245,237,228,0.3) !important; }
        .nav-a:hover  { color: #2c1f14 !important; }
        .btn-dk:hover { opacity: 0.85 !important; }
        .btn-ol:hover { background: #2c1f14 !important; color: #f5ede4 !important; }
      `}</style>

      <div style={{ fontFamily: "'Jost', sans-serif", background: cream, color: dark, overflowX: "hidden" }}>

        {/* ── NAVBAR ─────────────────────────────────────────────── */}
        <nav style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 300,
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: `16px ${px}`,
          background: "rgba(250,246,241,0.93)", backdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(44,31,20,0.07)",
        }}>
          {/* Logo with product jar */}
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <img src="/logo.png" alt="Lumière" style={{ width: 32, height: 32, borderRadius: "50%", objectFit: "cover" }} />
            <span style={{ fontFamily: serif, fontSize: "1.35rem", fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase" }}>
              Lumière
            </span>
          </div>

          {!isMobile && (
            <ul style={{ display: "flex", gap: 34, listStyle: "none" }}>
              {NAV_LINKS.map((l) => (
                <li key={l}>
                  <a href={`#${l}`} className="nav-a" style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: mid, transition: "color 0.2s" }}>
                    {l[0].toUpperCase() + l.slice(1)}
                  </a>
                </li>
              ))}
            </ul>
          )}

          {isMobile && (
            <button
              onClick={() => setMenuOpen((o) => !o)}
              style={{ background: "none", border: "none", cursor: "pointer", padding: 6, display: "flex", flexDirection: "column", gap: 5 }}
              aria-label="Toggle menu"
            >
              {[0, 1, 2].map((i) => (
                <motion.span
                  key={i}
                  animate={
                    menuOpen
                      ? i === 0 ? { rotate: 45,  y: 6.5, opacity: 1 }
                      : i === 1 ? { opacity: 0 }
                      : { rotate: -45, y: -6.5, opacity: 1 }
                      : { rotate: 0, y: 0, opacity: 1 }
                  }
                  transition={{ duration: 0.2 }}
                  style={{ display: "block", width: 22, height: 1.5, background: dark, transformOrigin: "center" }}
                />
              ))}
            </button>
          )}
        </nav>

        {/* Mobile drawer */}
        <AnimatePresence>
          {menuOpen && isMobile && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              style={{
                position: "fixed", top: 57, left: 0, right: 0, zIndex: 290,
                background: "rgba(250,246,241,0.98)", backdropFilter: "blur(20px)",
                borderBottom: "1px solid rgba(44,31,20,0.08)",
                padding: "8px 5vw 20px",
              }}
            >
              {NAV_LINKS.map((l, i) => (
                <motion.a
                  key={l}
                  href={`#${l}`}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.18 }}
                  style={{
                    display: "block", padding: "14px 0",
                    fontSize: "0.88rem", letterSpacing: "0.14em", textTransform: "uppercase",
                    color: mid, borderBottom: "1px solid rgba(44,31,20,0.06)",
                  }}
                >
                  {l[0].toUpperCase() + l.slice(1)}
                </motion.a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── HERO ────────────────────────────────────────────────── */}
        <section
          id="collection"
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
            alignItems: "center",
            gap: isMobile ? 36 : 60,
            padding: isMobile ? "104px 5vw 64px" : "128px 8vw 80px",
            minHeight: isMobile ? "unset" : "100vh",
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: isMobile ? 22 : 0, x: isMobile ? 0 : -28 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            <span style={{ fontSize: "0.66rem", letterSpacing: "0.24em", textTransform: "uppercase", color: "#b08b6e", display: "block", marginBottom: 18 }}>
              Clean · Conscious · Luxurious
            </span>
            <h1 style={{
              fontFamily: serif,
              fontSize: isMobile ? "clamp(2.6rem, 12vw, 3.6rem)" : "clamp(2.8rem, 5.5vw, 4.8rem)",
              fontWeight: 400, lineHeight: 1.07, color: dark, marginBottom: 22,
            }}>
              Skin that<br />remembers<br /><em>itself.</em>
            </h1>
            <p style={{ fontSize: "0.92rem", lineHeight: 1.85, color: mid, maxWidth: 400, marginBottom: 36 }}>
              Crafted with rare botanicals and clinical-grade actives, Lumière restores your skin to its most radiant, essential self.
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <a href="#collection" className="btn-dk" style={{ padding: "13px 30px", background: dark, color: "#f5ede4", fontSize: "0.71rem", letterSpacing: "0.17em", textTransform: "uppercase", borderRadius: 2, transition: "opacity 0.2s", display: "inline-block" }}>
                Shop Now
              </a>
              <a href="#ritual" className="btn-ol" style={{ padding: "13px 30px", border: `1px solid ${dark}`, color: dark, fontSize: "0.71rem", letterSpacing: "0.17em", textTransform: "uppercase", borderRadius: 2, transition: "all 0.22s", display: "inline-block" }}>
                Our Ritual
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: isMobile ? 0.05 : 0.14 }}
          >
            <Carousel />
          </motion.div>
        </section>

        {/* ── PRODUCTS ────────────────────────────────────────────── */}
        <section style={{ padding: `${py} ${px}`, background: cream }}>
          <FadeUp>
            <SectionHead label="Our Collection" heading="Formulated for<br/>real results." />
          </FadeUp>
          <div style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr 1fr" : "repeat(4, 1fr)",
            gap: isMobile ? 14 : 24,
            marginTop: 48,
          }}>
            {PRODUCTS.map((p, i) => (
              <FadeUp key={p.name} delay={i * 0.08}>
                <div className="p-card" style={{
                  background: "#fff", borderRadius: 3,
                  overflow: "hidden", height: "100%",
                  boxShadow: "0 2px 20px rgba(44,31,20,0.06)",
                }}>
                  <img src={p.img} alt={p.name} style={{ width: "100%", aspectRatio: "3/4", objectFit: "cover", objectPosition: "top", display: "block" }} />
                  <div style={{ padding: isMobile ? "12px 12px 16px" : "20px 18px 24px" }}>
                    <p style={{ fontFamily: serif, fontSize: isMobile ? "1rem" : "1.2rem", fontWeight: 500, marginBottom: 6, color: dark }}>{p.name}</p>
                    {!isMobile && <p style={{ fontSize: "0.82rem", color: "#7a5c44", lineHeight: 1.7, marginBottom: 12 }}>{p.desc}</p>}
                    <span style={{ fontSize: "0.88rem", fontWeight: 600, color: dark }}>{p.price}</span>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </section>

        {/* ── RITUAL ──────────────────────────────────────────────── */}
        <section id="ritual" style={{ padding: `${py} ${px}`, background: warm }}>
          <FadeUp>
            <SectionHead label="The Lumière Ritual" heading="Skincare as<br/>ceremony." />
          </FadeUp>
          <div style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)",
            gap: isMobile ? 28 : 44,
            marginTop: 48,
          }}>
            {RITUALS.map((r, i) => (
              <FadeUp key={r.title} delay={i * 0.1}>
                <div style={{ paddingTop: 4 }}>
                  <div style={{ fontSize: "1.5rem", marginBottom: 14 }}>{r.icon}</div>
                  <p style={{ fontFamily: serif, fontSize: "1.18rem", fontWeight: 500, marginBottom: 10, color: dark }}>{r.title}</p>
                  <p style={{ fontSize: "0.86rem", color: "#7a5c44", lineHeight: 1.8 }}>{r.text}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </section>

        {/* ── STORY ───────────────────────────────────────────────── */}
        {/* Using 5.jpg (woman applying eye cream) — clean, editorial, works perfectly as brand story image */}
        <section id="story" style={{ padding: `${py} ${px}`, background: cream }}>
          <div style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
            gap: isMobile ? 36 : 72,
            alignItems: "center",
          }}>
            <FadeUp>
              <img
                src="/5.jpg"
                alt="Our story"
                style={{
                  width: "100%",
                  aspectRatio: isMobile ? "4/3" : "4/5",
                  objectFit: "cover",
                  objectPosition: "top",
                  borderRadius: 3,
                  display: "block",
                }}
              />
            </FadeUp>
            <FadeUp delay={isMobile ? 0.04 : 0.15}>
              <SectionHead label="Our Story" heading="Born from a<br/>botanist's obsession." />
              <p style={{ fontSize: "0.92rem", color: mid, lineHeight: 1.88, marginTop: 24, marginBottom: 16 }}>
                Lumière began in a small Parisian laboratory where our founder — a trained botanist — spent years isolating active compounds from rare flowers found across alpine meadows and coastal cliffs.
              </p>
              <p style={{ fontSize: "0.92rem", color: mid, lineHeight: 1.88, marginBottom: 36 }}>
                Every formula is rooted in science and guided by nature. No fillers, no compromises, no shortcuts. Just skin that genuinely glows from within.
              </p>
              <a href="#contact" className="btn-dk" style={{ display: "inline-block", padding: "13px 30px", background: dark, color: "#f5ede4", fontSize: "0.71rem", letterSpacing: "0.17em", textTransform: "uppercase", borderRadius: 2, transition: "opacity 0.2s" }}>
                Get in Touch
              </a>
            </FadeUp>
          </div>
        </section>

        {/* ── CONTACT ─────────────────────────────────────────────── */}
        <section id="contact" style={{
          background: dark,
          padding: `${py} ${px}`,
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
          gap: isMobile ? 40 : 72,
          alignItems: "center",
        }}>
          <FadeUp>
            <SectionHead label="Get in Touch" heading="We'd love to<br/>hear from you." light />
            <p style={{ fontSize: "0.9rem", color: "#c4a48c", lineHeight: 1.82, marginTop: 20 }}>
              Questions about your skin type, a product query, or just saying hello — reach us through any of the channels below.
            </p>
          </FadeUp>
          <FadeUp delay={isMobile ? 0.04 : 0.13}>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {CONTACT_LINKS.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  target={l.href.startsWith("mailto") ? "_self" : "_blank"}
                  rel="noreferrer"
                  className="c-link"
                  style={{
                    display: "flex", alignItems: "center", gap: 16,
                    padding: "15px 18px",
                    background: "rgba(245,237,228,0.055)",
                    border: "1px solid rgba(245,237,228,0.1)",
                    borderRadius: 3, color: "#f5ede4",
                    transition: "background 0.22s, border-color 0.22s",
                  }}
                >
                  <span style={{ fontSize: "1.1rem", width: 26, textAlign: "center", flexShrink: 0 }}>{l.icon}</span>
                  <span>
                    <span style={{ fontSize: "0.65rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#b08b6e", display: "block", marginBottom: 2 }}>
                      {l.label}
                    </span>
                    <span style={{ fontSize: "0.9rem" }}>{l.value}</span>
                  </span>
                </a>
              ))}
            </div>
          </FadeUp>
        </section>

        {/* ── FOOTER ──────────────────────────────────────────────── */}
        <footer style={{
          padding: `20px ${px}`,
          background: cream,
          display: "flex", justifyContent: "space-between", alignItems: "center",
          borderTop: "1px solid rgba(44,31,20,0.08)",
          flexWrap: "wrap", gap: 10,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <img src="/logo.png" alt="Lumière" style={{ width: 24, height: 24, borderRadius: "50%", objectFit: "cover" }} />
            <span style={{ fontFamily: serif, fontSize: "0.95rem", letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 600, color: dark }}>
              Lumière
            </span>
          </div>
          <span style={{ fontSize: "0.7rem", color: "#a08070", letterSpacing: "0.06em" }}>
            © 2026 Lumière. All rights reserved.
          </span>
        </footer>

      </div>
    </>
  );
}

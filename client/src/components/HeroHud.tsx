/* Hero HUD Section — Connection-aware background with scan-line overlay
 * Design: Obsidian Data-Stream | Accent: #00FF41 | Font: Space Mono
 * PERF: Detects slow connections via navigator.connection API.
 *       Serves static glitch image on slow/2g/3g, full bg on fast.
 *       Explicit aspect-ratio on portrait to prevent CLS.
 */
import { useEffect, useState, useMemo } from "react";
import { motion } from "framer-motion";
import { MANIFEST } from "@/lib/manifest";

function useSlowConnection(): boolean {
  const [isSlow, setIsSlow] = useState(false);
  useEffect(() => {
    const nav = navigator as any;
    const conn = nav.connection || nav.mozConnection || nav.webkitConnection;
    if (conn) {
      const check = () => {
        const ect = conn.effectiveType;
        const dl = conn.downlink;
        setIsSlow(ect === "slow-2g" || ect === "2g" || ect === "3g" || (dl !== undefined && dl < 1.5));
      };
      check();
      conn.addEventListener?.("change", check);
      return () => conn.removeEventListener?.("change", check);
    }
  }, []);
  return isSlow;
}

export default function HeroHud() {
  const [displayText, setDisplayText] = useState("");
  const [showCursor, setShowCursor] = useState(true);
  const isSlow = useSlowConnection();
  const fullText = MANIFEST.profile.mission;

  // Typewriter effect
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i <= fullText.length) {
        setDisplayText(fullText.slice(0, i));
        i++;
      } else {
        clearInterval(interval);
      }
    }, 40);
    return () => clearInterval(interval);
  }, []);

  // Cursor blink
  useEffect(() => {
    const blink = setInterval(() => setShowCursor((p) => !p), 530);
    return () => clearInterval(blink);
  }, []);

  // Connection-aware background: on slow connections, use a minimal CSS fallback
  const heroBgStyle = useMemo(() => {
    if (isSlow) {
      // Lightweight CSS-only "glitch" gradient — no image download
      return {
        background: `
          linear-gradient(135deg, #000000 0%, #0a1a0a 25%, #000000 50%, #051005 75%, #000000 100%),
          repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(0,255,65,0.03) 2px, rgba(0,255,65,0.03) 4px)
        `,
      };
    }
    return {
      backgroundImage: `url(${MANIFEST.assets.heroBg})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
    };
  }, [isSlow]);

  return (
    <section id="hero" className="relative w-full h-screen overflow-hidden" role="banner" aria-label="Moses Digital Engine Command Center">
      {/* Background — connection-aware */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0" style={heroBgStyle} />
      </div>

      {/* Dark overlay */}
      <div className="absolute inset-0 z-10 bg-black/80" />

      {/* Scan-line filter */}
      <div
        className="absolute inset-0 z-20 pointer-events-none"
        style={{
          background:
            "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,255,65,0.02) 2px, rgba(0,255,65,0.02) 4px)",
        }}
        aria-hidden="true"
      />

      {/* HUD Corner Decorations */}
      <div className="absolute top-4 left-4 z-30 w-8 h-8 border-t border-l border-[#00FF41]/40" aria-hidden="true" />
      <div className="absolute top-4 right-4 z-30 w-8 h-8 border-t border-r border-[#00FF41]/40 lg:right-16" aria-hidden="true" />
      <div className="absolute bottom-12 left-4 z-30 w-8 h-8 border-b border-l border-[#00FF41]/40" aria-hidden="true" />
      <div className="absolute bottom-12 right-4 z-30 w-8 h-8 border-b border-r border-[#00FF41]/40 lg:right-16" aria-hidden="true" />

      {/* HUD Top-left coordinates */}
      <div className="absolute top-6 left-14 z-30 font-mono text-[10px] text-[#00FF41]/40 tracking-widest hidden sm:block" aria-hidden="true">
        41.8781°N 87.6298°W — CHICAGO
      </div>

      {/* HUD Top-right status */}
      <div className="absolute top-6 right-14 z-30 font-mono text-[10px] text-[#00FF41]/40 tracking-widest items-center gap-2 hidden sm:flex lg:right-28" aria-hidden="true">
        <span className="w-1.5 h-1.5 rounded-full bg-[#00FF41] status-live" />
        SIGNAL.ACTIVE
      </div>

      {/* Main Content — asymmetric layout */}
      <div className="relative z-30 h-full flex items-center">
        <div className="w-full max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 flex items-center justify-between gap-8">
          {/* Left: Text content */}
          <motion.div
            className="flex-1 max-w-2xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            {/* Logo + Index */}
            <div className="flex items-center gap-4 mb-4">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663298995484/U6HsdytG8m7XV6mdwJ3Apu/moses-logo_eb58265e.png"
                alt="Moses Digital Engine Logo"
                className="w-10 h-10 sm:w-12 sm:h-12 invert"
                width={48}
                height={48}
                decoding="async"
              />
              <span className="font-mono text-[11px] text-[#00FF41]/50 tracking-[0.3em] uppercase">
                001 — Command Center
              </span>
            </div>

            {/* Name */}
            <h1 className="font-sans text-5xl sm:text-7xl lg:text-8xl font-bold text-[#E0E0E0] tracking-tight leading-[0.9] mb-2">
              MOSES
            </h1>
            <h2 className="font-mono text-xs sm:text-sm text-[#8A8A8A] tracking-[0.15em] uppercase mb-8">
              {MANIFEST.profile.name}
            </h2>

            {/* Tagline */}
            <div className="font-mono text-xs sm:text-sm text-[#00FF41] tracking-wider uppercase mb-6">
              [ {MANIFEST.profile.tagline} ]
            </div>

            {/* Mission — typewriter */}
            <div className="font-mono text-sm sm:text-base text-[#E0E0E0]/80 max-w-xl leading-relaxed" aria-live="polite">
              <span className="text-[#00FF41]" aria-hidden="true">&gt; </span>
              {displayText}
              <span
                className="inline-block w-[2px] h-[1em] bg-[#00FF41] ml-0.5 align-middle"
                style={{ opacity: showCursor ? 1 : 0 }}
                aria-hidden="true"
              />
            </div>

            {/* CTA row */}
            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href="#contact"
                className="hud-glow-border px-5 py-2.5 border border-[#00FF41]/40 bg-[#00FF41]/10 font-mono text-xs text-[#00FF41] hover:bg-[#00FF41]/20 transition-colors tracking-wider focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00FF41]"
              >
                CONNECT →
              </a>
              <a
                href="#nodes"
                className="hud-glow-border px-5 py-2.5 border border-[#00FF41]/20 font-mono text-xs text-[#8A8A8A] hover:text-[#E0E0E0] hover:border-[#00FF41]/40 transition-colors tracking-wider focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00FF41]"
              >
                EXPLORE NODES
              </a>
            </div>
          </motion.div>

          {/* Right: Portrait — desktop only, explicit dimensions for CLS prevention */}
          <motion.div
            className="hidden lg:block w-72 xl:w-80 flex-shrink-0"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <div className="relative hud-glow-border border border-[#00FF41]/20 overflow-hidden">
              {/* Corner brackets */}
              <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-[#00FF41]/50 z-10" aria-hidden="true" />
              <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-[#00FF41]/50 z-10" aria-hidden="true" />
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-[#00FF41]/50 z-10" aria-hidden="true" />
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-[#00FF41]/50 z-10" aria-hidden="true" />

              {/* Portrait with explicit aspect-ratio to prevent CLS */}
              <div style={{ aspectRatio: "2/3" }}>
                <img
                  src="https://d2xsxph8kpxj0f.cloudfront.net/310519663298995484/U6HsdytG8m7XV6mdwJ3Apu/moses-culture-02_73d06594.png"
                  alt="Moses — William Thomas Gibson II, Recording Artist and AI Strategist, seated in white attire"
                  className="w-full h-full object-cover grayscale-[30%] contrast-[1.1]"
                  width={320}
                  height={480}
                  decoding="async"
                />
              </div>

              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" aria-hidden="true" />

              {/* Scan-line on portrait */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,255,65,0.03) 2px, rgba(0,255,65,0.03) 4px)",
                }}
                aria-hidden="true"
              />

              {/* Label */}
              <div className="absolute bottom-3 left-3 right-3 flex justify-between items-end">
                <span className="font-mono text-[9px] text-[#00FF41]/50 tracking-widest">
                  IDENTITY.VERIFIED
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#00FF41] status-live" aria-hidden="true" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-16 left-6 sm:left-12 lg:left-20 z-30 font-mono text-[10px] text-[#00FF41]/40 tracking-widest"
        animate={{ opacity: [0.2, 0.6, 0.2] }}
        transition={{ duration: 2, repeat: Infinity }}
        aria-hidden="true"
      >
        [ SCROLL TO NAVIGATE ]
      </motion.div>
    </section>
  );
}

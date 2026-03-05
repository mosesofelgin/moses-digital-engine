/* Home Page — Moses Digital Engine Command Center
 * Design: Obsidian Data-Stream HUD
 * Accent: #00FF41 (Phosphor Green)
 * Font: Space Mono (mono), Space Grotesk (display)
 * Single-page HUD layout — Mobile-First
 * P0: All nodes hard-wired, terminal mapped to same logic
 * P2: 200ms transitions, glow borders, active states
 */
import { useState, useEffect, useCallback } from "react";
import HeroHud from "@/components/HeroHud";
import VideoShowcase from "@/components/VideoShowcase";
import NeuralNav from "@/components/NeuralNav";
import MatrixGallery from "@/components/MatrixGallery";
import CredentialsSection from "@/components/CredentialsSection";
import ContactNode from "@/components/ContactNode";
import TerminalCli from "@/components/TerminalCli";
import HudStatusBar from "@/components/HudStatusBar";
import Footer from "@/components/Footer";

const NAV_ITEMS = [
  { id: "hero", label: "001", title: "CMD" },
  { id: "videos", label: "VID", title: "VID" },
  { id: "nodes", label: "002", title: "NET" },
  { id: "gallery", label: "003", title: "GAL" },
  { id: "credentials", label: "004", title: "SYS" },
  { id: "contact", label: "005", title: "CON" },
];

export default function Home() {
  const [activeNode, setActiveNode] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState("hero");
  const [terminalExpanded, setTerminalExpanded] = useState(false);

  // Track active section on scroll
  useEffect(() => {
    const sectionIds = NAV_ITEMS.map(n => n.id);
    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight / 3;
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const bottom = top + el.offsetHeight;
          if (scrollPos >= top && scrollPos < bottom) {
            setActiveSection(id);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNodeSelect = useCallback((nodeId: string) => {
    setActiveNode(prev => prev === nodeId ? null : nodeId);
  }, []);

  const handleTerminalNavigate = useCallback((section: string) => {
    const el = document.getElementById(section);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#000000] text-[#E0E0E0] relative">
      {/* Accessibility: Skip to main content link */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Global scan-line overlay */}
      <div className="scanlines" aria-hidden="true" />

      {/* Side navigation — desktop */}
      <nav className="fixed right-4 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col gap-3" aria-label="Section navigation">
        {NAV_ITEMS.map(item => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={`group flex items-center gap-2 transition-all duration-200 ${
              activeSection === item.id ? 'opacity-100' : 'opacity-30 hover:opacity-70'
            }`}
            title={item.title}
            aria-label={`Navigate to ${item.title} section`}
            aria-current={activeSection === item.id ? "true" : undefined}
          >
            <span className="font-mono text-[9px] text-[#00FF41] opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
              {item.label}
            </span>
            <div className={`transition-all duration-200 ${
              activeSection === item.id
                ? 'w-6 h-[2px] bg-[#00FF41]'
                : 'w-3 h-[2px] bg-[#00FF41]/40 group-hover:w-5 group-hover:bg-[#00FF41]/60'
            }`} />
          </a>
        ))}
      </nav>

      {/* GitHub persistent icon — top right */}
      <a
        href="https://github.com/mosesofelgin"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed top-4 right-4 z-50 w-10 h-10 flex items-center justify-center bg-[#0A0A0A]/80 backdrop-blur-sm hover:bg-[#00FF41]/10 transition-all duration-200 group lg:right-16"
        style={{
          border: "1px solid rgba(0, 255, 65, 0.2)",
          boxShadow: "0 0 4px rgba(0, 255, 65, 0.03)",
        }}
        aria-label="Visit GitHub profile — mosesofelgin"
      >
        <svg className="w-4 h-4 text-[#8A8A8A] group-hover:text-[#00FF41] transition-colors duration-200" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
        </svg>
      </a>

      {/* ===== MAIN CONTENT ===== */}
      <main id="main-content">
        <HeroHud />

        {/* Video section */}
        <div id="videos" className="bg-[#030303]">
          <VideoShowcase />
        </div>

        <NeuralNav onNodeSelect={handleNodeSelect} activeNode={activeNode} />
        <MatrixGallery />
        <CredentialsSection />
        <ContactNode />

        {/* Terminal section */}
        <div id="terminal-section" className="bg-[#030303] relative">
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `url(https://d2xsxph8kpxj0f.cloudfront.net/310519663298995484/U6HsdytG8m7XV6mdwJ3Apu/terminal-section-bg-FP6rbstwGf7dWcJyLN35ov.webp)`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
            aria-hidden="true"
          />
          <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
            <div className="mb-8">
              <span className="font-mono text-[11px] text-[#00FF41]/50 tracking-[0.3em] uppercase block mb-3">
                006 — Command Line
              </span>
              <h2 className="font-sans text-3xl sm:text-4xl font-bold text-[#E0E0E0] tracking-tight mb-4">
                TERMINAL
              </h2>
              <p className="font-mono text-sm text-[#8A8A8A] max-w-lg">
                Direct system access. Type commands to navigate, explore, and connect.
              </p>
            </div>
            <TerminalCli
              onNavigate={handleTerminalNavigate}
              isExpanded={terminalExpanded}
              onToggle={() => setTerminalExpanded(prev => !prev)}
            />
          </div>
        </div>
      </main>

      <Footer />
      <HudStatusBar activeSection={activeSection} />
    </div>
  );
}

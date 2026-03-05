/* Footer — Persistent bottom section with GitHub, links, and branding
 * Design: Obsidian Data-Stream | Accent: #00FF41 | Font: Space Mono
 * P1: 44px touch targets on mobile, direct GitHub proof links
 * P2: 0.5px glow border on top edge
 */
import { MANIFEST } from "@/lib/manifest";

export default function Footer() {
  return (
    <footer
      className="relative bg-[#050505] py-12 pb-16 sm:pb-12"
      style={{
        borderTop: "1px solid rgba(0, 255, 65, 0.15)",
        boxShadow: "0 -2px 8px rgba(0, 255, 65, 0.02)",
      }}
      role="contentinfo"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-2">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663298995484/U6HsdytG8m7XV6mdwJ3Apu/moses-logo_eb58265e.png"
                alt="Moses Digital Engine Logo"
                className="w-8 h-8 invert"
                width={32}
                height={32}
                decoding="async"
              />
              <h3 className="font-sans text-lg font-bold text-[#E0E0E0]">
                MOSES
              </h3>
            </div>
            <p className="font-mono text-[11px] text-[#8A8A8A] leading-relaxed mb-4">
              {MANIFEST.profile.tagline}
            </p>
            <p className="font-mono text-[10px] text-[#8A8A8A]/50">
              {MANIFEST.profile.mission}
            </p>
          </div>

          {/* Nodes */}
          <nav aria-label="System nodes">
            <span className="font-mono text-[10px] text-[#00FF41]/50 tracking-widest uppercase block mb-4">
              SYSTEM NODES
            </span>
            <div className="space-y-1">
              {MANIFEST.nodes.map(node => (
                <a
                  key={node.id}
                  href={node.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 font-mono text-xs text-[#8A8A8A] hover:text-[#00FF41] transition-colors duration-200 min-h-[44px] sm:min-h-0 py-1"
                >
                  <span className="text-[#00FF41]/30" aria-hidden="true">→</span>
                  <span>{node.title}</span>
                </a>
              ))}
            </div>
          </nav>

          {/* Connect */}
          <div>
            <span className="font-mono text-[10px] text-[#00FF41]/50 tracking-widest uppercase block mb-4">
              CONNECT
            </span>
            <div className="space-y-1">
              <a
                href={MANIFEST.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-mono text-xs text-[#8A8A8A] hover:text-[#00FF41] transition-colors duration-200 min-h-[44px] sm:min-h-0 py-1"
                aria-label="GitHub profile for mosesofelgin"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
                <span>GitHub — @{MANIFEST.github.username}</span>
              </a>
              <a
                href={`${MANIFEST.github.url}/moses-digital-engine`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-mono text-xs text-[#8A8A8A] hover:text-[#00FF41] transition-colors duration-200 min-h-[44px] sm:min-h-0 py-1"
                aria-label="View this site's source code on GitHub"
              >
                <span className="text-[#00FF41]/30" aria-hidden="true">&lt;/&gt;</span>
                <span>View Source — moses-digital-engine</span>
              </a>
              <a
                href="#contact"
                className="flex items-center gap-2 font-mono text-xs text-[#8A8A8A] hover:text-[#00FF41] transition-colors duration-200 min-h-[44px] sm:min-h-0 py-1"
              >
                <span className="text-[#00FF41]/30" aria-hidden="true">◉</span>
                <span>Contact Node</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4" style={{ borderTop: "1px solid rgba(0, 255, 65, 0.08)" }}>
          <span className="font-mono text-[10px] text-[#8A8A8A]/40">
            &copy; {new Date().getFullYear()} {MANIFEST.profile.name}. {MANIFEST.credentials.company}.
          </span>
          <span className="font-mono text-[10px] text-[#00FF41]/20 tracking-widest">
            MOSES DIGITAL ENGINE v{MANIFEST.meta.version}
          </span>
        </div>
      </div>
    </footer>
  );
}

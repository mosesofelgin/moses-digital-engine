/* Neural Navigation — 5-node interactive hub connecting the digital pillars
 * Design: Obsidian Data-Stream | Accent: #00FF41 | Font: Space Mono
 * P0: Hard-wired node links — clicking opens external URLs or expands detail panel
 * P0: Music node triggers video scroll + autoplay
 * P2: 0.5px glow borders, 200ms transitions, active glow indicator
 */
import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MANIFEST } from "@/lib/manifest";

const NODE_ICONS: Record<string, string> = {
  culture: "♫",
  identity: "◉",
  innovation: "⬡",
  engine: "</>",
  strategy: "▣",
};

interface NeuralNavProps {
  onNodeSelect: (nodeId: string) => void;
  activeNode: string | null;
}

export default function NeuralNav({ onNodeSelect, activeNode }: NeuralNavProps) {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  const handleNodeClick = useCallback((nodeId: string) => {
    // Toggle the detail panel
    onNodeSelect(nodeId);

    // P0: One-click playback — Music node scrolls to video and triggers play
    if (nodeId === "culture") {
      const videoSection = document.getElementById("videos");
      if (videoSection) {
        videoSection.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [onNodeSelect]);

  const handleOpenExternal = useCallback((url: string, e: React.MouseEvent) => {
    e.stopPropagation();
    window.open(url, "_blank", "noopener,noreferrer");
  }, []);

  return (
    <section id="nodes" className="relative py-24 sm:py-32 overflow-hidden" role="navigation" aria-label="System Nodes">
      {/* Background */}
      <div className="absolute inset-0 bg-[#050505]" />
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url(${MANIFEST.assets.neuralNodes})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section header */}
        <div className="mb-16">
          <span className="font-mono text-[11px] text-[#00FF41]/50 tracking-[0.3em] uppercase block mb-3">
            002 — Neural Network
          </span>
          <h2 className="font-sans text-3xl sm:text-4xl font-bold text-[#E0E0E0] tracking-tight mb-4">
            SYSTEM NODES
          </h2>
          <p className="font-mono text-sm text-[#8A8A8A] max-w-lg">
            Five interconnected pillars forming the digital ecosystem.
            Select a node to access its data stream.
          </p>
        </div>

        {/* Node Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {MANIFEST.nodes.map((node, index) => {
            const isActive = activeNode === node.id;
            const isHovered = hoveredNode === node.id;

            return (
              <motion.button
                key={node.id}
                onClick={() => handleNodeClick(node.id)}
                onMouseEnter={() => setHoveredNode(node.id)}
                onMouseLeave={() => setHoveredNode(null)}
                className={`
                  relative text-left p-6 transition-all duration-200 group
                  min-h-[44px] min-w-[44px]
                  ${isActive
                    ? "bg-[#00FF41]/5"
                    : "bg-[#0A0A0A]/80 hover:bg-[#0A0A0A]"
                  }
                `}
                style={{
                  border: "1px solid",
                  borderColor: isActive
                    ? "rgba(0, 255, 65, 0.6)"
                    : isHovered
                      ? "rgba(0, 255, 65, 0.4)"
                      : "rgba(0, 255, 65, 0.15)",
                  boxShadow: isActive
                    ? "0 0 12px rgba(0, 255, 65, 0.15), inset 0 0 12px rgba(0, 255, 65, 0.05)"
                    : isHovered
                      ? "0 0 8px rgba(0, 255, 65, 0.08)"
                      : "0 0 4px rgba(0, 255, 65, 0.03)",
                }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.08 }}
                aria-label={`${node.title} — ${node.status}. ${node.description || node.focus || ""}`}
                aria-pressed={isActive}
                role="button"
              >
                {/* Corner brackets */}
                <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-[#00FF41]/40 transition-all duration-200 group-hover:w-5 group-hover:h-5 group-hover:border-[#00FF41]/80" aria-hidden="true" />
                <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-[#00FF41]/40 transition-all duration-200 group-hover:w-5 group-hover:h-5 group-hover:border-[#00FF41]/80" aria-hidden="true" />
                <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-[#00FF41]/40 transition-all duration-200 group-hover:w-5 group-hover:h-5 group-hover:border-[#00FF41]/80" aria-hidden="true" />
                <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-[#00FF41]/40 transition-all duration-200 group-hover:w-5 group-hover:h-5 group-hover:border-[#00FF41]/80" aria-hidden="true" />

                {/* Active glow indicator */}
                {isActive && (
                  <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#00FF41] node-pulse" aria-hidden="true" />
                )}

                {/* Node header */}
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-lg text-[#00FF41]" aria-hidden="true">
                    {NODE_ICONS[node.id] || "●"}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className={`w-1.5 h-1.5 rounded-full ${isActive ? "bg-[#00FF41] status-live" : "bg-[#00FF41]/40"}`} aria-hidden="true" />
                    <span className="font-mono text-[10px] text-[#00FF41]/60 uppercase tracking-wider">
                      {node.status}
                    </span>
                  </div>
                </div>

                {/* Node index */}
                <span className="font-mono text-[10px] text-[#8A8A8A]/50 tracking-widest block mb-1" aria-hidden="true">
                  {String(index + 1).padStart(3, "0")}
                </span>

                {/* Node title */}
                <h3
                  className={`font-sans text-xl font-semibold mb-2 transition-colors duration-200 ${
                    isActive || isHovered ? "text-[#00FF41]" : "text-[#E0E0E0]"
                  }`}
                >
                  {node.title}
                </h3>

                {/* Description */}
                <p className="font-mono text-xs text-[#8A8A8A] leading-relaxed mb-4">
                  {node.description || node.focus || ""}
                </p>

                {/* Action indicator */}
                <div className="flex items-center gap-2 font-mono text-[10px] text-[#00FF41]/50 uppercase tracking-wider">
                  <span className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">→</span>
                  <span>{isActive ? "ACTIVE" : "ACCESS NODE"}</span>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Active node detail panel — P0: hard-wired links */}
        <AnimatePresence mode="wait">
          {activeNode && (
            <motion.div
              key={activeNode}
              initial={{ opacity: 0, height: 0, y: -10 }}
              animate={{ opacity: 1, height: "auto", y: 0 }}
              exit={{ opacity: 0, height: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="mt-8 bg-[#0A0A0A]/90 p-6 sm:p-8"
              style={{
                border: "1px solid rgba(0, 255, 65, 0.2)",
                boxShadow: "0 0 16px rgba(0, 255, 65, 0.06), inset 0 0 8px rgba(0, 255, 65, 0.02)",
              }}
              role="region"
              aria-label={`${MANIFEST.nodes.find(n => n.id === activeNode)?.title} detail panel`}
            >
              {(() => {
                const node = MANIFEST.nodes.find((n) => n.id === activeNode);
                if (!node) return null;
                return (
                  <div>
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-3">
                      <div className="flex items-center gap-3">
                        <span className="w-2 h-2 rounded-full bg-[#00FF41] status-live" aria-hidden="true" />
                        <span className="font-mono text-sm text-[#00FF41] uppercase tracking-wider">
                          {node.title} — Data Stream
                        </span>
                      </div>
                      {/* P0: Hard-wired external link */}
                      <button
                        onClick={(e) => handleOpenExternal(node.url, e)}
                        className="font-mono text-xs text-[#00FF41]/60 hover:text-[#00FF41] transition-colors px-4 py-2 min-h-[44px] min-w-[44px] flex items-center"
                        style={{
                          border: "1px solid rgba(0, 255, 65, 0.2)",
                          boxShadow: "0 0 4px rgba(0, 255, 65, 0.05)",
                        }}
                        aria-label={`Open ${node.title} in new tab`}
                      >
                        OPEN SOURCE →
                      </button>
                    </div>
                    <p className="font-mono text-sm text-[#8A8A8A] leading-relaxed mb-4">
                      {node.description || node.focus}
                    </p>
                    {node.primary_video && (
                      <div className="mt-4">
                        <span className="font-mono text-[10px] text-[#00FF41]/40 tracking-widest uppercase block mb-2">
                          PRIMARY VIDEO FEED
                        </span>
                        <a
                          href={node.primary_video}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono text-xs text-[#E0E0E0] hover:text-[#00FF41] transition-colors underline underline-offset-4 decoration-[#00FF41]/30 min-h-[44px] inline-flex items-center"
                        >
                          ▶ {node.primary_video}
                        </a>
                      </div>
                    )}
                    <div className="mt-4 pt-4 border-t border-[#00FF41]/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                      <span className="font-mono text-[10px] text-[#8A8A8A]/50">
                        NODE.URL: {node.url}
                      </span>
                      <button
                        onClick={(e) => handleOpenExternal(node.url, e)}
                        className="font-mono text-[10px] text-[#00FF41]/40 hover:text-[#00FF41] transition-colors min-h-[44px] flex items-center"
                      >
                        VISIT PILLAR →
                      </button>
                    </div>
                  </div>
                );
              })()}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

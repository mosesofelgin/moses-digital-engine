/* Neural Navigation — 5-node interactive hub connecting the digital pillars
 * Design: Obsidian Data-Stream | Accent: #00FF41 | Font: Space Mono
 * Features: Animated node connections, status indicators, glitch transitions
 */
import { useState } from "react";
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

  return (
    <section id="nodes" className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[#050505]" />
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url(${MANIFEST.assets.neuralNodes})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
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
                onClick={() => onNodeSelect(node.id)}
                onMouseEnter={() => setHoveredNode(node.id)}
                onMouseLeave={() => setHoveredNode(null)}
                className={`
                  relative text-left p-6 border transition-all duration-300 group
                  ${isActive
                    ? 'border-[#00FF41]/60 bg-[#00FF41]/5'
                    : 'border-[#00FF41]/15 bg-[#0A0A0A]/80 hover:border-[#00FF41]/40 hover:bg-[#0A0A0A]'
                  }
                `}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                {/* Corner brackets */}
                <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-[#00FF41]/40 transition-all duration-300 group-hover:w-5 group-hover:h-5 group-hover:border-[#00FF41]/80" />
                <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-[#00FF41]/40 transition-all duration-300 group-hover:w-5 group-hover:h-5 group-hover:border-[#00FF41]/80" />
                <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-[#00FF41]/40 transition-all duration-300 group-hover:w-5 group-hover:h-5 group-hover:border-[#00FF41]/80" />
                <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-[#00FF41]/40 transition-all duration-300 group-hover:w-5 group-hover:h-5 group-hover:border-[#00FF41]/80" />

                {/* Node header */}
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-lg text-[#00FF41]">
                    {NODE_ICONS[node.id] || "●"}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-[#00FF41] status-live' : 'bg-[#00FF41]/40'}`} />
                    <span className="font-mono text-[10px] text-[#00FF41]/60 uppercase tracking-wider">
                      {node.status}
                    </span>
                  </div>
                </div>

                {/* Node index */}
                <span className="font-mono text-[10px] text-[#8A8A8A]/50 tracking-widest block mb-1">
                  {String(index + 1).padStart(3, '0')}
                </span>

                {/* Node title */}
                <h3 className={`font-sans text-xl font-semibold mb-2 transition-colors duration-300 ${isActive || isHovered ? 'text-[#00FF41]' : 'text-[#E0E0E0]'}`}>
                  {node.title}
                </h3>

                {/* Description */}
                <p className="font-mono text-xs text-[#8A8A8A] leading-relaxed mb-4">
                  {node.description || node.focus || ""}
                </p>

                {/* Action indicator */}
                <div className="flex items-center gap-2 font-mono text-[10px] text-[#00FF41]/50 uppercase tracking-wider">
                  <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                  <span>{isActive ? 'ACTIVE' : 'ACCESS NODE'}</span>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Active node detail panel */}
        <AnimatePresence mode="wait">
          {activeNode && (
            <motion.div
              key={activeNode}
              initial={{ opacity: 0, height: 0, y: -10 }}
              animate={{ opacity: 1, height: 'auto', y: 0 }}
              exit={{ opacity: 0, height: 0, y: -10 }}
              transition={{ duration: 0.4 }}
              className="mt-8 border border-[#00FF41]/20 bg-[#0A0A0A]/90 p-6 sm:p-8"
            >
              {(() => {
                const node = MANIFEST.nodes.find(n => n.id === activeNode);
                if (!node) return null;
                return (
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <span className="w-2 h-2 rounded-full bg-[#00FF41] status-live" />
                        <span className="font-mono text-sm text-[#00FF41] uppercase tracking-wider">
                          {node.title} — Data Stream
                        </span>
                      </div>
                      <a
                        href={node.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-xs text-[#00FF41]/60 hover:text-[#00FF41] transition-colors border border-[#00FF41]/20 hover:border-[#00FF41]/50 px-3 py-1.5"
                      >
                        OPEN SOURCE →
                      </a>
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
                          className="font-mono text-xs text-[#E0E0E0] hover:text-[#00FF41] transition-colors underline underline-offset-4 decoration-[#00FF41]/30"
                        >
                          {node.primary_video}
                        </a>
                      </div>
                    )}
                    <div className="mt-4 pt-4 border-t border-[#00FF41]/10">
                      <span className="font-mono text-[10px] text-[#8A8A8A]/50">
                        NODE.URL: {node.url}
                      </span>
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

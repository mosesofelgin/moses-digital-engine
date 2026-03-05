/* Matrix Gallery — Brand image masonry grid with metadata hover
 * Design: Obsidian Data-Stream | Accent: #00FF41 | Font: Space Mono
 * P2: 0.5px glow borders, 200-300ms transitions, CLS-safe images
 */
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BRAND_IMAGES, type BrandImage } from "@/lib/brandImages";

type FilterCategory = "all" | "culture" | "identity" | "innovation";

export default function MatrixGallery() {
  const [filter, setFilter] = useState<FilterCategory>("all");
  const [selectedImage, setSelectedImage] = useState<BrandImage | null>(null);
  const [hoveredImage, setHoveredImage] = useState<string | null>(null);

  const filtered = filter === "all" ? BRAND_IMAGES : BRAND_IMAGES.filter((img) => img.category === filter);

  const filters: { label: string; value: FilterCategory }[] = [
    { label: "ALL", value: "all" },
    { label: "CULTURE", value: "culture" },
    { label: "IDENTITY", value: "identity" },
    { label: "INNOVATION", value: "innovation" },
  ];

  return (
    <section id="gallery" className="relative py-24 sm:py-32 overflow-hidden" role="region" aria-label="Brand Image Gallery">
      <div className="absolute inset-0 bg-[#080808]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section header */}
        <div className="mb-12">
          <span className="font-mono text-[11px] text-[#00FF41]/50 tracking-[0.3em] uppercase block mb-3">
            003 — Matrix Gallery
          </span>
          <h2 className="font-sans text-3xl sm:text-4xl font-bold text-[#E0E0E0] tracking-tight mb-4">
            BRAND ARCHIVE
          </h2>
          <p className="font-mono text-sm text-[#8A8A8A] max-w-lg mb-8">
            Curated brand imagery. Hover to inspect metadata — dominant hex palette, resolution, and timestamp.
          </p>

          {/* Filter bar */}
          <div className="flex flex-wrap gap-1 font-mono text-[11px]" role="tablist" aria-label="Filter gallery by category">
            {filters.map((f) => (
              <button
                key={f.value}
                onClick={() => setFilter(f.value)}
                className="px-3 py-1.5 transition-all duration-200 tracking-wider min-h-[44px] sm:min-h-0"
                style={{
                  border: `1px solid ${
                    filter === f.value ? "rgba(0, 255, 65, 0.6)" : "rgba(0, 255, 65, 0.15)"
                  }`,
                  boxShadow: filter === f.value ? "0 0 8px rgba(0, 255, 65, 0.08)" : "none",
                  background: filter === f.value ? "rgba(0, 255, 65, 0.08)" : "transparent",
                  color: filter === f.value ? "#00FF41" : "#8A8A8A",
                }}
                role="tab"
                aria-selected={filter === f.value}
                aria-label={`Filter by ${f.label}`}
              >
                {f.label}
              </button>
            ))}
            <span className="ml-auto text-[#8A8A8A]/50 self-center" aria-live="polite">
              {filtered.length} ASSETS
            </span>
          </div>
        </div>

        {/* Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4" role="tabpanel">
          <AnimatePresence mode="popLayout">
            {filtered.map((img, index) => (
              <motion.div
                key={img.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25, delay: index * 0.03 }}
                className="relative break-inside-avoid group cursor-pointer"
                onMouseEnter={() => setHoveredImage(img.id)}
                onMouseLeave={() => setHoveredImage(null)}
                onClick={() => setSelectedImage(img)}
              >
                {/* Image with glow border */}
                <div
                  className="relative overflow-hidden transition-all duration-200"
                  style={{
                    border: `1px solid ${
                      hoveredImage === img.id ? "rgba(0, 255, 65, 0.4)" : "rgba(0, 255, 65, 0.1)"
                    }`,
                    boxShadow:
                      hoveredImage === img.id
                        ? "0 0 12px rgba(0, 255, 65, 0.08)"
                        : "0 0 4px rgba(0, 255, 65, 0.02)",
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label={`View ${img.title} — ${img.category} category`}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedImage(img);
                    }
                  }}
                >
                  {/* Corner brackets */}
                  <div className="absolute top-0 left-0 w-2.5 h-2.5 border-t border-l border-[#00FF41]/30 z-20 transition-all duration-200 group-hover:w-4 group-hover:h-4 group-hover:border-[#00FF41]/70" aria-hidden="true" />
                  <div className="absolute top-0 right-0 w-2.5 h-2.5 border-t border-r border-[#00FF41]/30 z-20 transition-all duration-200 group-hover:w-4 group-hover:h-4 group-hover:border-[#00FF41]/70" aria-hidden="true" />
                  <div className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b border-l border-[#00FF41]/30 z-20 transition-all duration-200 group-hover:w-4 group-hover:h-4 group-hover:border-[#00FF41]/70" aria-hidden="true" />
                  <div className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b border-r border-[#00FF41]/30 z-20 transition-all duration-200 group-hover:w-4 group-hover:h-4 group-hover:border-[#00FF41]/70" aria-hidden="true" />

                  {/* CLS-safe image with aspect-ratio */}
                  <div style={{ aspectRatio: "2/3" }}>
                    <img
                      src={img.url}
                      alt={`${img.title} — ${img.description}`}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      loading="lazy"
                      decoding="async"
                      width={1024}
                      height={1536}
                    />
                  </div>

                  {/* Hover metadata overlay */}
                  <div
                    className={`absolute inset-0 bg-black/75 backdrop-blur-sm transition-opacity duration-200 flex flex-col justify-end p-4 ${
                      hoveredImage === img.id ? "opacity-100" : "opacity-0"
                    }`}
                    aria-hidden={hoveredImage !== img.id}
                  >
                    {/* Scan-line effect on overlay */}
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background:
                          "repeating-linear-gradient(0deg, transparent, transparent 1px, rgba(0,255,65,0.03) 1px, rgba(0,255,65,0.03) 2px)",
                      }}
                      aria-hidden="true"
                    />

                    <div className="relative z-10">
                      <h4 className="font-mono text-sm text-[#00FF41] mb-2 tracking-wide">{img.title}</h4>

                      <div className="space-y-1.5 font-mono text-[10px]">
                        <div className="flex justify-between">
                          <span className="text-[#8A8A8A]">RES:</span>
                          <span className="text-[#E0E0E0]">{img.resolution}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#8A8A8A]">TYPE:</span>
                          <span className="text-[#E0E0E0]">{img.fileType}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#8A8A8A]">CAT:</span>
                          <span className="text-[#E0E0E0] uppercase">{img.category}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-[#8A8A8A]">TS:</span>
                          <span className="text-[#E0E0E0]">{img.timestamp}</span>
                        </div>

                        {/* Hex palette */}
                        <div className="pt-2 border-t border-[#00FF41]/15 mt-2">
                          <span className="text-[#8A8A8A] block mb-1.5">DOMINANT HEX:</span>
                          <div className="flex gap-1.5 items-center">
                            {img.dominantHex.map((hex, i) => (
                              <div key={i} className="flex items-center gap-1">
                                <div
                                  className="w-3 h-3"
                                  style={{
                                    backgroundColor: hex,
                                    border: "1px solid rgba(0, 255, 65, 0.2)",
                                  }}
                                />
                                <span className="text-[9px] text-[#8A8A8A]/70 hidden sm:inline">{hex}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Image label below */}
                <div className="mt-2 flex justify-between items-center font-mono text-[10px]">
                  <span className="text-[#8A8A8A]/60">{img.filename}</span>
                  <span className="text-[#00FF41]/30">{img.category.toUpperCase()}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Lightbox with glow border */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            onClick={() => setSelectedImage(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedImage.title} — full view`}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="relative max-w-4xl w-full flex flex-col lg:flex-row gap-6"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Image */}
              <div
                className="relative flex-1"
                style={{
                  border: "1px solid rgba(0, 255, 65, 0.2)",
                  boxShadow: "0 0 20px rgba(0, 255, 65, 0.06)",
                }}
              >
                <img src={selectedImage.url} alt={`${selectedImage.title} — ${selectedImage.description}`} className="w-full h-auto" />
              </div>

              {/* Metadata panel */}
              <div
                className="lg:w-72 p-6"
                style={{
                  border: "1px solid rgba(0, 255, 65, 0.2)",
                  boxShadow: "0 0 12px rgba(0, 255, 65, 0.04)",
                  background: "#0A0A0A",
                }}
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-[10px] text-[#00FF41]/50 tracking-widest uppercase">
                    Asset Metadata
                  </span>
                  <button
                    onClick={() => setSelectedImage(null)}
                    className="font-mono text-sm text-[#8A8A8A] hover:text-[#00FF41] transition-colors duration-200 min-h-[44px] min-w-[44px] flex items-center justify-center"
                    aria-label="Close lightbox"
                  >
                    [X]
                  </button>
                </div>

                <h3 className="font-sans text-lg font-semibold text-[#E0E0E0] mb-2">{selectedImage.title}</h3>
                <p className="font-mono text-xs text-[#8A8A8A] mb-6 leading-relaxed">{selectedImage.description}</p>

                <div className="space-y-3 font-mono text-xs">
                  <div className="flex justify-between border-b border-[#00FF41]/10 pb-2">
                    <span className="text-[#8A8A8A]">FILENAME</span>
                    <span className="text-[#E0E0E0]">{selectedImage.filename}</span>
                  </div>
                  <div className="flex justify-between border-b border-[#00FF41]/10 pb-2">
                    <span className="text-[#8A8A8A]">RESOLUTION</span>
                    <span className="text-[#E0E0E0]">{selectedImage.resolution}</span>
                  </div>
                  <div className="flex justify-between border-b border-[#00FF41]/10 pb-2">
                    <span className="text-[#8A8A8A]">FORMAT</span>
                    <span className="text-[#E0E0E0]">{selectedImage.fileType}</span>
                  </div>
                  <div className="flex justify-between border-b border-[#00FF41]/10 pb-2">
                    <span className="text-[#8A8A8A]">CATEGORY</span>
                    <span className="text-[#00FF41] uppercase">{selectedImage.category}</span>
                  </div>
                  <div className="flex justify-between border-b border-[#00FF41]/10 pb-2">
                    <span className="text-[#8A8A8A]">TIMESTAMP</span>
                    <span className="text-[#E0E0E0]">{selectedImage.timestamp}</span>
                  </div>

                  {/* Hex palette */}
                  <div className="pt-2">
                    <span className="text-[#8A8A8A] block mb-3">DOMINANT PALETTE</span>
                    <div className="space-y-1.5">
                      {selectedImage.dominantHex.map((hex, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <div
                            className="w-4 h-4"
                            style={{
                              backgroundColor: hex,
                              border: "1px solid rgba(0, 255, 65, 0.2)",
                            }}
                          />
                          <span className="text-[#E0E0E0]">{hex}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

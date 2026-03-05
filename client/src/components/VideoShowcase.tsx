/* Video Showcase — Lazy-loaded YouTube video players
 * Design: Obsidian Data-Stream | Accent: #00FF41 | Font: Space Mono
 * Features: Click-to-play thumbnails, lazy loading, HUD frame
 */
import { useState } from "react";
import { motion } from "framer-motion";
import { MANIFEST, getYouTubeId } from "@/lib/manifest";

interface VideoCard {
  id: string;
  title: string;
  description: string;
  videoUrl: string;
}

const VIDEOS: VideoCard[] = [
  {
    id: "culture-video",
    title: "Music — Primary Feed",
    description: MANIFEST.nodes[0].description || "",
    videoUrl: MANIFEST.nodes[0].primary_video || "",
  },
  {
    id: "identity-video",
    title: "Identity — The Journey",
    description: MANIFEST.nodes[1].description || "",
    videoUrl: MANIFEST.nodes[1].primary_video || "",
  },
];

export default function VideoShowcase() {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  return (
    <div className="py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-10">
          <span className="font-mono text-[11px] text-[#00FF41]/50 tracking-[0.3em] uppercase block mb-3">
            VIDEO FEEDS
          </span>
          <h3 className="font-sans text-2xl font-bold text-[#E0E0E0] tracking-tight">
            MEDIA STREAMS
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {VIDEOS.map((video, index) => {
            const videoId = getYouTubeId(video.videoUrl);
            const isActive = activeVideo === video.id;
            const thumbnailUrl = `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;

            return (
              <motion.div
                key={video.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="relative group"
              >
                {/* Video container */}
                <div className="relative border border-[#00FF41]/15 overflow-hidden bg-[#050505]">
                  {/* Corner brackets */}
                  <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-[#00FF41]/40 z-20" />
                  <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-[#00FF41]/40 z-20" />
                  <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-[#00FF41]/40 z-20" />
                  <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-[#00FF41]/40 z-20" />

                  <div className="aspect-video relative">
                    {isActive ? (
                      <iframe
                        src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`}
                        className="absolute inset-0 w-full h-full"
                        style={{ border: 'none' }}
                        allow="autoplay; encrypted-media; fullscreen"
                        allowFullScreen
                        title={video.title}
                      />
                    ) : (
                      <button
                        onClick={() => setActiveVideo(video.id)}
                        className="absolute inset-0 w-full h-full group/play"
                      >
                        {/* Thumbnail */}
                        <img
                          src={thumbnailUrl}
                          alt={video.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          loading="lazy"
                        />
                        {/* Dark overlay */}
                        <div className="absolute inset-0 bg-black/50 group-hover/play:bg-black/40 transition-colors" />
                        {/* Scan-line */}
                        <div className="absolute inset-0 pointer-events-none"
                          style={{
                            background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,255,65,0.02) 2px, rgba(0,255,65,0.02) 4px)',
                          }}
                        />
                        {/* Play button */}
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-16 h-16 border-2 border-[#00FF41]/60 flex items-center justify-center transition-all duration-300 group-hover/play:border-[#00FF41] group-hover/play:bg-[#00FF41]/10">
                            <svg className="w-6 h-6 text-[#00FF41] ml-1" viewBox="0 0 24 24" fill="currentColor">
                              <path d="M8 5v14l11-7z" />
                            </svg>
                          </div>
                        </div>
                      </button>
                    )}
                  </div>
                </div>

                {/* Video info */}
                <div className="mt-3 flex items-start justify-between">
                  <div>
                    <h4 className="font-mono text-sm text-[#E0E0E0] tracking-wider">
                      {video.title}
                    </h4>
                    <p className="font-mono text-[11px] text-[#8A8A8A] mt-1">
                      {video.description}
                    </p>
                  </div>
                  <span className="font-mono text-[10px] text-[#00FF41]/40 tracking-widest">
                    {isActive ? "▶ PLAYING" : "▷ READY"}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

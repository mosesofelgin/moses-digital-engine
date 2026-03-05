/* HUD Status Bar — persistent bottom bar showing system status
 * Design: Obsidian Data-Stream | Accent: #00FF41 | Font: Space Mono
 * P2: 0.5px glow border on top edge
 */
import { useEffect, useState } from "react";

export default function HudStatusBar({ activeSection }: { activeSection: string }) {
  const [time, setTime] = useState(new Date());
  const [scrollDepth, setScrollDepth] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollDepth(docHeight > 0 ? Math.round((scrollTop / docHeight) * 100) : 0);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const timestamp = time.toISOString().slice(0, 19).replace("T", " ");

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-50 h-7 bg-[#0A0A0A]/95 backdrop-blur-sm font-mono text-[11px] text-[#8A8A8A] flex items-center px-4 gap-6"
      style={{
        borderTop: "1px solid rgba(0, 255, 65, 0.2)",
        boxShadow: "0 -2px 8px rgba(0, 255, 65, 0.03)",
      }}
      role="status"
      aria-label="System status bar"
    >
      <img
        src="https://d2xsxph8kpxj0f.cloudfront.net/310519663298995484/U6HsdytG8m7XV6mdwJ3Apu/moses-logo_eb58265e.png"
        alt=""
        className="w-4 h-4 invert opacity-60"
        width={16}
        height={16}
        aria-hidden="true"
      />
      <span className="flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-[#00FF41] status-live" aria-hidden="true" />
        <span className="text-[#00FF41]">SYS.ONLINE</span>
      </span>
      <span className="hidden sm:inline">
        SEC: <span className="text-[#E0E0E0]">{activeSection.toUpperCase()}</span>
      </span>
      <span className="hidden sm:inline">
        DEPTH: <span className="text-[#E0E0E0]">{scrollDepth}%</span>
      </span>
      <span className="ml-auto">
        {timestamp}
      </span>
      <span className="hidden md:inline text-[#00FF41]/60">
        v1.0.0
      </span>
    </div>
  );
}

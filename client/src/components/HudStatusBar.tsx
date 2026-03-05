/* HUD Status Bar — persistent bottom bar showing system status
 * Design: Obsidian Data-Stream | Accent: #00FF41 | Font: Space Mono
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
    <div className="fixed bottom-0 left-0 right-0 z-50 h-7 bg-[#0A0A0A]/95 backdrop-blur-sm border-t border-[#00FF41]/20 font-mono text-[11px] text-[#8A8A8A] flex items-center px-4 gap-6">
      <span className="flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-[#00FF41] status-live" />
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

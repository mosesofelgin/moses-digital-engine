/* Terminal CLI — Functional command-line interface
 * Design: Obsidian Data-Stream | Accent: #00FF41 | Font: Space Mono
 * P0: Terminal commands map to same logic as button navigation
 * P1: Mobile touch targets 44px minimum
 * Commands: ls, open, play, git, contact, about, whois, status, catalogue, services, clear, help
 */
import { useState, useRef, useEffect, useCallback } from "react";
import { MANIFEST } from "@/lib/manifest";

interface TerminalLine {
  type: "input" | "output" | "error" | "system";
  text: string;
}

const BOOT_LINES: TerminalLine[] = [
  { type: "system", text: "MOSES DIGITAL ENGINE v1.0.0" },
  { type: "system", text: "Initializing command interface..." },
  { type: "system", text: "5 nodes connected. System ready." },
  { type: "output", text: 'Type "help" for available commands.' },
];

interface TerminalCliProps {
  onNavigate?: (section: string) => void;
  isExpanded: boolean;
  onToggle: () => void;
}

export default function TerminalCli({ onNavigate, isExpanded, onToggle }: TerminalCliProps) {
  const [lines, setLines] = useState<TerminalLine[]>(BOOT_LINES);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines]);

  useEffect(() => {
    if (isExpanded && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isExpanded]);

  const addLines = useCallback((newLines: TerminalLine[]) => {
    setLines((prev) => [...prev, ...newLines]);
  }, []);

  const processCommand = useCallback(
    (cmd: string) => {
      const trimmed = cmd.trim().toLowerCase();
      const parts = trimmed.split(/\s+/);
      const command = parts[0];

      addLines([{ type: "input", text: `> ${cmd}` }]);
      setHistory((prev) => [...prev, cmd]);
      setHistoryIndex(-1);

      switch (command) {
        case "help":
          addLines([
            { type: "system", text: "╔══════════════════════════════════════════╗" },
            { type: "system", text: "║  MOSES DIGITAL ENGINE — COMMANDS         ║" },
            { type: "system", text: "╠══════════════════════════════════════════╣" },
            { type: "output", text: "  ls            List all system nodes" },
            { type: "output", text: "  open <id>     Open a node externally" },
            { type: "output", text: "  play          Launch primary music video" },
            { type: "output", text: "  git           Open GitHub profile" },
            { type: "output", text: "  contact       Scroll to contact form" },
            { type: "output", text: "  about         Display full profile info" },
            { type: "output", text: "  whois         High-impact identity brief" },
            { type: "output", text: "  status        Live system readout" },
            { type: "output", text: "  catalogue     Show discography" },
            { type: "output", text: "  services      List available services" },
            { type: "output", text: "  music         Jump to music section" },
            { type: "output", text: "  work          Open work/resume pillar" },
            { type: "output", text: "  bio           Open identity pillar" },
            { type: "output", text: "  gallery       Jump to brand gallery" },
            { type: "output", text: "  clear         Clear terminal" },
            { type: "output", text: "  help          Show this menu" },
            { type: "system", text: "╚══════════════════════════════════════════╝" },
          ]);
          break;

        case "ls":
          addLines([
            { type: "system", text: "SYSTEM NODES:" },
            ...MANIFEST.nodes.map((node) => ({
              type: "output" as const,
              text: `  [${node.status.toUpperCase().padEnd(10)}] ${node.id.padEnd(12)} → ${node.title}`,
            })),
            { type: "system", text: `\n  ${MANIFEST.nodes.length} nodes active.` },
          ]);
          break;

        case "open":
          if (parts[1]) {
            const node = MANIFEST.nodes.find((n) => n.id === parts[1]);
            if (node) {
              addLines([
                { type: "system", text: `Opening ${node.title}...` },
                { type: "output", text: `→ ${node.url}` },
              ]);
              window.open(node.url, "_blank", "noopener,noreferrer");
            } else {
              addLines([{ type: "error", text: `Node "${parts[1]}" not found. Use "ls" to see available nodes.` }]);
            }
          } else {
            addLines([{ type: "error", text: 'Usage: open <node_id>  (e.g., "open culture")' }]);
          }
          break;

        // P0: play maps to same logic as Music node button
        case "play":
          addLines([
            { type: "system", text: "Launching primary video feed..." },
            { type: "output", text: `→ ${MANIFEST.nodes[0].primary_video}` },
          ]);
          // Scroll to video section (same as clicking Music node)
          const videoSection = document.getElementById("videos");
          if (videoSection) {
            videoSection.scrollIntoView({ behavior: "smooth" });
          }
          if (MANIFEST.nodes[0].primary_video) {
            window.open(MANIFEST.nodes[0].primary_video, "_blank", "noopener,noreferrer");
          }
          break;

        // P0: music command scrolls to video section
        case "music":
          addLines([{ type: "system", text: "Navigating to Music section..." }]);
          onNavigate?.("videos");
          break;

        // P0: work command opens Work pillar externally
        case "work": {
          const workNode = MANIFEST.nodes.find((n) => n.id === "strategy");
          if (workNode) {
            addLines([
              { type: "system", text: "Opening Work pillar..." },
              { type: "output", text: `→ ${workNode.url}` },
            ]);
            window.open(workNode.url, "_blank", "noopener,noreferrer");
          }
          break;
        }

        // P0: bio command opens Identity pillar externally
        case "bio": {
          const bioNode = MANIFEST.nodes.find((n) => n.id === "identity");
          if (bioNode) {
            addLines([
              { type: "system", text: "Opening Identity pillar..." },
              { type: "output", text: `→ ${bioNode.url}` },
            ]);
            window.open(bioNode.url, "_blank", "noopener,noreferrer");
          }
          break;
        }

        // P0: gallery command scrolls to gallery section
        case "gallery":
          addLines([{ type: "system", text: "Navigating to Brand Gallery..." }]);
          onNavigate?.("gallery");
          break;

        case "git":
        case "github":
          addLines([
            { type: "system", text: "Opening GitHub Central Command..." },
            { type: "output", text: `→ ${MANIFEST.github.url}` },
            { type: "output", text: `  Repos: ${MANIFEST.github.repos.join(", ")}` },
          ]);
          window.open(MANIFEST.github.url, "_blank", "noopener,noreferrer");
          break;

        case "contact":
        case "connect":
          addLines([{ type: "system", text: "Opening contact interface..." }]);
          onNavigate?.("contact");
          break;

        case "about":
          addLines([
            { type: "system", text: "═══ PROFILE ═══" },
            { type: "output", text: `  Name:     ${MANIFEST.profile.name}` },
            { type: "output", text: `  Alias:    ${MANIFEST.profile.alias}` },
            { type: "output", text: `  Tagline:  ${MANIFEST.profile.tagline}` },
            { type: "output", text: `  Location: ${MANIFEST.profile.location}` },
            { type: "output", text: `  Mission:  ${MANIFEST.profile.mission}` },
            { type: "system", text: "═══ CREDENTIALS ═══" },
            { type: "output", text: `  ${MANIFEST.credentials.certification}` },
            { type: "output", text: `  ${MANIFEST.credentials.school}` },
            { type: "output", text: `  Company: ${MANIFEST.credentials.company}` },
          ]);
          break;

        // NEW: whois — high-impact identity brief
        case "whois":
        case "whoami":
          addLines([
            { type: "system", text: "╔══════════════════════════════════════════╗" },
            { type: "system", text: "║            IDENTITY BRIEF                ║" },
            { type: "system", text: "╠══════════════════════════════════════════╣" },
            { type: "output", text: "" },
            { type: "output", text: "  MOSES — aka William Thomas Gibson II" },
            { type: "output", text: "" },
            { type: "output", text: "  Recording Artist. AI Strategist." },
            { type: "output", text: "  MIT-certified. Elgin, IL / Chicago." },
            { type: "output", text: "" },
            { type: "output", text: "  10-year journey from Mount Pisgah to" },
            { type: "output", text: "  AI leadership. The music and the machine" },
            { type: "output", text: "  are one ecosystem — Sonic Architecture" },
            { type: "output", text: "  meets Artificial Intelligence." },
            { type: "output", text: "" },
            { type: "output", text: "  Founder: New Covenant Enterprises" },
            { type: "output", text: "  Taught: 100+ students in AI literacy" },
            { type: "output", text: "  Discography: 5 projects (2020-2026)" },
            { type: "output", text: "" },
            { type: "output", text: '  "Architect of the New Covenant."' },
            { type: "output", text: "" },
            { type: "system", text: "╚══════════════════════════════════════════╝" },
          ]);
          break;

        // NEW: status — live system readout
        case "status": {
          const now = new Date();
          const uptime = Math.floor((now.getTime() - new Date("2026-03-05T00:00:00Z").getTime()) / 1000);
          const hours = Math.floor(uptime / 3600);
          const mins = Math.floor((uptime % 3600) / 60);
          addLines([
            { type: "system", text: "╔══════════════════════════════════════════╗" },
            { type: "system", text: "║          SYSTEM STATUS READOUT           ║" },
            { type: "system", text: "╠══════════════════════════════════════════╣" },
            { type: "output", text: `  Engine:     Moses Digital Engine v${MANIFEST.meta.version}` },
            { type: "output", text: `  Status:     ONLINE` },
            { type: "output", text: `  Uptime:     ${hours}h ${mins}m` },
            { type: "output", text: `  Nodes:      ${MANIFEST.nodes.length} connected` },
            { type: "output", text: `  Last Build: ${MANIFEST.meta.lastBuild}` },
            { type: "output", text: "" },
            { type: "system", text: "  GITHUB — @mosesofelgin" },
            { type: "output", text: `  Repos:      ${MANIFEST.github.repos.length} public` },
            { type: "output", text: `  Featured:   ${MANIFEST.github.repos[0]}` },
            { type: "output", text: `  Latest:     moses-digital-engine` },
            { type: "output", text: "" },
            { type: "system", text: "  CURRENT FOCUS" },
            { type: "output", text: "  → AI-First Business Strategy" },
            { type: "output", text: "  → Digital Engine Architecture" },
            { type: "output", text: "  → Bathseba EP Production" },
            { type: "output", text: "" },
            { type: "system", text: "╚══════════════════════════════════════════╝" },
          ]);
          break;
        }

        case "catalogue":
        case "catalog":
          addLines([
            { type: "system", text: "═══ DISCOGRAPHY ═══" },
            ...MANIFEST.catalogue.map((item) => ({
              type: "output" as const,
              text: `  [${item.year}] ${item.title.padEnd(24)} ${item.type}`,
            })),
          ]);
          break;

        case "services":
          addLines([
            { type: "system", text: "═══ AVAILABLE SERVICES ═══" },
            ...MANIFEST.services.map((s) => ({
              type: "output" as const,
              text: `  → ${s}`,
            })),
          ]);
          break;

        case "clear":
          setLines(BOOT_LINES);
          return;

        case "":
          break;

        default:
          addLines([
            { type: "error", text: `Command not found: "${command}"` },
            { type: "output", text: 'Type "help" for available commands.' },
          ]);
      }
    },
    [addLines, onNavigate]
  );

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      processCommand(input);
      setInput("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length > 0) {
        const newIndex = historyIndex === -1 ? history.length - 1 : Math.max(0, historyIndex - 1);
        setHistoryIndex(newIndex);
        setInput(history[newIndex]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex >= 0) {
        const newIndex = historyIndex + 1;
        if (newIndex >= history.length) {
          setHistoryIndex(-1);
          setInput("");
        } else {
          setHistoryIndex(newIndex);
          setInput(history[newIndex]);
        }
      }
    }
  };

  return (
    <>
      {/* Mobile toggle button — P1: 48px touch target */}
      <button
        onClick={onToggle}
        className="fixed bottom-10 right-4 z-[60] sm:hidden w-12 h-12 bg-[#0A0A0A] flex items-center justify-center font-mono text-[#00FF41] text-lg transition-colors duration-200 hover:bg-[#00FF41]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00FF41]"
        style={{
          border: "1px solid rgba(0, 255, 65, 0.4)",
          boxShadow: "0 0 8px rgba(0, 255, 65, 0.1)",
        }}
        aria-label={isExpanded ? "Close terminal" : "Open terminal"}
        aria-expanded={isExpanded}
      >
        {isExpanded ? "×" : ">_"}
      </button>

      {/* Terminal panel */}
      <section
        id="terminal"
        className={`
          fixed sm:relative z-[55] transition-all duration-200
          ${isExpanded ? "inset-0 sm:inset-auto" : "bottom-0 left-0 right-0 h-0 sm:h-auto overflow-hidden sm:overflow-visible"}
        `}
        role="region"
        aria-label="Command Line Terminal"
      >
        <div
          className={`
            bg-[#050505] h-full sm:h-auto
            ${isExpanded ? "" : "hidden sm:block"}
          `}
          style={{
            border: "1px solid rgba(0, 255, 65, 0.2)",
            boxShadow: "0 0 12px rgba(0, 255, 65, 0.04), inset 0 0 4px rgba(0, 255, 65, 0.02)",
          }}
        >
          {/* Terminal header */}
          <div className="flex items-center justify-between px-4 py-2 border-b border-[#00FF41]/15 bg-[#0A0A0A]">
            <div className="flex items-center gap-3">
              <div className="flex gap-1.5" aria-hidden="true">
                <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#28C840]/80" />
              </div>
              <span className="font-mono text-[10px] text-[#8A8A8A] tracking-wider">
                moses@digital-engine:~$
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00FF41] status-live" aria-hidden="true" />
              <span className="font-mono text-[10px] text-[#00FF41]/50 tracking-wider">CONNECTED</span>
            </div>
          </div>

          {/* Terminal body */}
          <div
            ref={scrollRef}
            className="p-4 h-[calc(100%-40px)] sm:h-80 overflow-y-auto font-mono text-xs leading-relaxed"
            onClick={() => inputRef.current?.focus()}
          >
            {lines.map((line, i) => (
              <div
                key={i}
                className={`whitespace-pre-wrap ${
                  line.type === "input"
                    ? "text-[#E0E0E0]"
                    : line.type === "error"
                      ? "text-red-400"
                      : line.type === "system"
                        ? "text-[#00FF41]/70"
                        : "text-[#8A8A8A]"
                }`}
              >
                {line.text}
              </div>
            ))}

            {/* Input line */}
            <div className="flex items-center gap-2 mt-1">
              <span className="text-[#00FF41]" aria-hidden="true">&gt;</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                className="flex-1 bg-transparent text-[#E0E0E0] outline-none caret-[#00FF41] font-mono text-xs min-h-[44px]"
                spellCheck={false}
                autoComplete="off"
                placeholder="type a command..."
                aria-label="Terminal command input"
              />
              <span className="w-[2px] h-3.5 bg-[#00FF41] cursor-blink" aria-hidden="true" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

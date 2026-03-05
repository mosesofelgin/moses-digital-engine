/* Terminal CLI — Functional command-line interface
 * Design: Obsidian Data-Stream | Accent: #00FF41 | Font: Space Mono
 * Commands: ls, play, git, contact, help, clear, about, catalogue, services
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
    setLines(prev => [...prev, ...newLines]);
  }, []);

  const processCommand = useCallback((cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    const parts = trimmed.split(/\s+/);
    const command = parts[0];

    addLines([{ type: "input", text: `> ${cmd}` }]);
    setHistory(prev => [...prev, cmd]);
    setHistoryIndex(-1);

    switch (command) {
      case "help":
        addLines([
          { type: "system", text: "╔══════════════════════════════════════╗" },
          { type: "system", text: "║  MOSES DIGITAL ENGINE — COMMANDS    ║" },
          { type: "system", text: "╠══════════════════════════════════════╣" },
          { type: "output", text: "  ls          List all system nodes" },
          { type: "output", text: "  open <id>   Open a node (culture, identity, innovation, engine, strategy)" },
          { type: "output", text: "  play        Launch primary music video" },
          { type: "output", text: "  git         Open GitHub profile" },
          { type: "output", text: "  contact     Open contact form" },
          { type: "output", text: "  about       Display profile info" },
          { type: "output", text: "  catalogue   Show discography" },
          { type: "output", text: "  services    List available services" },
          { type: "output", text: "  clear       Clear terminal" },
          { type: "output", text: "  help        Show this menu" },
          { type: "system", text: "╚══════════════════════════════════════╝" },
        ]);
        break;

      case "ls":
        addLines([
          { type: "system", text: "SYSTEM NODES:" },
          ...MANIFEST.nodes.map(node => ({
            type: "output" as const,
            text: `  [${node.status.toUpperCase().padEnd(10)}] ${node.id.padEnd(12)} → ${node.title}`,
          })),
          { type: "system", text: `\n  ${MANIFEST.nodes.length} nodes active.` },
        ]);
        break;

      case "open":
        if (parts[1]) {
          const node = MANIFEST.nodes.find(n => n.id === parts[1]);
          if (node) {
            addLines([
              { type: "system", text: `Opening ${node.title}...` },
              { type: "output", text: `→ ${node.url}` },
            ]);
            window.open(node.url, "_blank");
          } else {
            addLines([{ type: "error", text: `Node "${parts[1]}" not found. Use "ls" to see available nodes.` }]);
          }
        } else {
          addLines([{ type: "error", text: 'Usage: open <node_id>  (e.g., "open culture")' }]);
        }
        break;

      case "play":
        addLines([
          { type: "system", text: "Launching primary video feed..." },
          { type: "output", text: `→ ${MANIFEST.nodes[0].primary_video}` },
        ]);
        if (MANIFEST.nodes[0].primary_video) {
          window.open(MANIFEST.nodes[0].primary_video, "_blank");
        }
        break;

      case "git":
      case "github":
        addLines([
          { type: "system", text: "Opening GitHub Central Command..." },
          { type: "output", text: `→ ${MANIFEST.github.url}` },
          { type: "output", text: `  Repos: ${MANIFEST.github.repos.join(", ")}` },
        ]);
        window.open(MANIFEST.github.url, "_blank");
        break;

      case "contact":
        addLines([
          { type: "system", text: "Opening contact interface..." },
        ]);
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

      case "catalogue":
      case "catalog":
        addLines([
          { type: "system", text: "═══ DISCOGRAPHY ═══" },
          ...MANIFEST.catalogue.map(item => ({
            type: "output" as const,
            text: `  [${item.year}] ${item.title.padEnd(24)} ${item.type}`,
          })),
        ]);
        break;

      case "services":
        addLines([
          { type: "system", text: "═══ AVAILABLE SERVICES ═══" },
          ...MANIFEST.services.map(s => ({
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
  }, [addLines, onNavigate]);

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
      {/* Mobile toggle button */}
      <button
        onClick={onToggle}
        className="fixed bottom-8 right-4 z-[60] sm:hidden w-12 h-12 bg-[#0A0A0A] border border-[#00FF41]/40 flex items-center justify-center font-mono text-[#00FF41] text-lg hover:bg-[#00FF41]/10 transition-colors"
        aria-label="Toggle terminal"
      >
        {isExpanded ? "×" : ">_"}
      </button>

      {/* Terminal panel */}
      <section
        id="terminal"
        className={`
          fixed sm:relative z-[55] transition-all duration-300
          ${isExpanded
            ? 'inset-0 sm:inset-auto'
            : 'bottom-0 left-0 right-0 h-0 sm:h-auto overflow-hidden sm:overflow-visible'
          }
        `}
      >
        <div className={`
          bg-[#050505] border-t sm:border border-[#00FF41]/20 h-full sm:h-auto
          ${isExpanded ? '' : 'hidden sm:block'}
        `}>
          {/* Terminal header */}
          <div className="flex items-center justify-between px-4 py-2 border-b border-[#00FF41]/15 bg-[#0A0A0A]">
            <div className="flex items-center gap-3">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#28C840]/80" />
              </div>
              <span className="font-mono text-[10px] text-[#8A8A8A] tracking-wider">
                moses@digital-engine:~$
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00FF41] status-live" />
              <span className="font-mono text-[10px] text-[#00FF41]/50 tracking-wider">
                CONNECTED
              </span>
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
                  line.type === "input" ? "text-[#E0E0E0]" :
                  line.type === "error" ? "text-red-400" :
                  line.type === "system" ? "text-[#00FF41]/70" :
                  "text-[#8A8A8A]"
                }`}
              >
                {line.text}
              </div>
            ))}

            {/* Input line */}
            <div className="flex items-center gap-2 mt-1">
              <span className="text-[#00FF41]">&gt;</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                className="flex-1 bg-transparent text-[#E0E0E0] outline-none caret-[#00FF41] font-mono text-xs"
                spellCheck={false}
                autoComplete="off"
                placeholder="type a command..."
              />
              <span className="w-[2px] h-3.5 bg-[#00FF41] cursor-blink" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

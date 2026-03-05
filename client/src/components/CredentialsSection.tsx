/* Credentials Section — Identity bridge between Moses and William
 * Design: Obsidian Data-Stream | Accent: #00FF41 | Font: Space Mono
 * P2: 0.5px glow borders, 200ms transitions
 * P1: GitHub proof mirror — direct link to active repo
 */
import { motion } from "framer-motion";
import { MANIFEST } from "@/lib/manifest";

export default function CredentialsSection() {
  return (
    <section id="credentials" className="relative py-24 sm:py-32 overflow-hidden" role="region" aria-label="System Profile and Credentials">
      <div className="absolute inset-0 bg-[#0A0A0A]" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section header */}
        <div className="mb-16">
          <span className="font-mono text-[11px] text-[#00FF41]/50 tracking-[0.3em] uppercase block mb-3">
            004 — System Profile
          </span>
          <h2 className="font-sans text-3xl sm:text-4xl font-bold text-[#E0E0E0] tracking-tight mb-4">
            DUAL IDENTITY
          </h2>
          <p className="font-mono text-sm text-[#8A8A8A] max-w-2xl leading-relaxed">
            The music and the machine are one ecosystem. Moses builds the sound;
            William Thomas Gibson II architects the systems. Both are the same signal.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left: Identity + Credentials */}
          <div className="space-y-6">
            {/* Identity card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glow-border bg-[#050505] p-6 relative"
            >
              <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-[#00FF41]/40" aria-hidden="true" />
              <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-[#00FF41]/40" aria-hidden="true" />

              <div className="flex items-start gap-6">
                <div className="w-20 h-20 border border-[#00FF41]/20 overflow-hidden flex-shrink-0">
                  <img
                    src="https://d2xsxph8kpxj0f.cloudfront.net/310519663298995484/U6HsdytG8m7XV6mdwJ3Apu/moses-identity-hero_7d06be0d.png"
                    alt="Moses — William Thomas Gibson II"
                    className="w-full h-full object-cover object-top"
                    width={80}
                    height={80}
                    loading="lazy"
                  />
                </div>
                <div>
                  <h3 className="font-sans text-lg font-semibold text-[#E0E0E0] mb-1">
                    {MANIFEST.profile.name}
                  </h3>
                  <span className="font-mono text-xs text-[#00FF41] tracking-wider block mb-2">
                    AKA "{MANIFEST.profile.alias}"
                  </span>
                  <span className="font-mono text-[11px] text-[#8A8A8A]">
                    {MANIFEST.profile.location}
                  </span>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#00FF41]/10 font-mono text-xs text-[#8A8A8A] space-y-2">
                <div className="flex justify-between">
                  <span>ROLE</span>
                  <span className="text-[#E0E0E0]">Recording Artist / AI Strategist</span>
                </div>
                <div className="flex justify-between">
                  <span>COMPANY</span>
                  <span className="text-[#E0E0E0]">{MANIFEST.credentials.company}</span>
                </div>
                <div className="flex justify-between">
                  <span>STUDENTS</span>
                  <span className="text-[#E0E0E0]">{MANIFEST.credentials.students_taught}</span>
                </div>
              </div>
            </motion.div>

            {/* MIT Credential */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="glow-border bg-[#050505] p-6 relative"
            >
              <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-[#00FF41]/40" aria-hidden="true" />
              <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-[#00FF41]/40" aria-hidden="true" />

              <span className="font-mono text-[10px] text-[#00FF41]/50 tracking-widest uppercase block mb-3">
                CERTIFICATION
              </span>
              <h4 className="font-sans text-base font-semibold text-[#E0E0E0] mb-1">
                {MANIFEST.credentials.certification}
              </h4>
              <p className="font-mono text-xs text-[#8A8A8A]">
                {MANIFEST.credentials.institution} — {MANIFEST.credentials.school}
              </p>
            </motion.div>

            {/* Services */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="glow-border bg-[#050505] p-6 relative"
            >
              <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-[#00FF41]/40" aria-hidden="true" />
              <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-[#00FF41]/40" aria-hidden="true" />

              <span className="font-mono text-[10px] text-[#00FF41]/50 tracking-widest uppercase block mb-4">
                SERVICES
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {MANIFEST.services.map((service, i) => (
                  <div key={i} className="flex items-center gap-2 font-mono text-xs text-[#8A8A8A]">
                    <span className="text-[#00FF41]/40" aria-hidden="true">→</span>
                    <span>{service}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right: Discography + GitHub */}
          <div className="space-y-6">
            {/* Discography */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="glow-border bg-[#050505] p-6 relative"
            >
              <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-[#00FF41]/40" aria-hidden="true" />
              <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-[#00FF41]/40" aria-hidden="true" />

              <span className="font-mono text-[10px] text-[#00FF41]/50 tracking-widest uppercase block mb-4">
                CATALOGUE
              </span>
              <div className="space-y-3">
                {MANIFEST.catalogue.map((item, i) => (
                  <div key={i} className="flex items-center justify-between font-mono text-xs border-b border-[#00FF41]/5 pb-2 last:border-0">
                    <div className="flex items-center gap-3">
                      <span className="text-[#00FF41]/30 w-4" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                      <span className="text-[#E0E0E0]">{item.title}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-[#8A8A8A]/50">{item.year}</span>
                      <span className="text-[#00FF41]/50 text-[10px] tracking-wider border border-[#00FF41]/15 px-1.5 py-0.5">
                        {item.type}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* GitHub repos — P1: Direct proof mirror */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25 }}
              className="glow-border bg-[#050505] p-6 relative"
            >
              <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-[#00FF41]/40" aria-hidden="true" />
              <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-[#00FF41]/40" aria-hidden="true" />

              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-[10px] text-[#00FF41]/50 tracking-widest uppercase">
                  GITHUB REPOSITORIES
                </span>
                <a
                  href={MANIFEST.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[10px] text-[#00FF41]/60 hover:text-[#00FF41] transition-colors duration-200 min-h-[44px] sm:min-h-0 flex items-center"
                >
                  @{MANIFEST.github.username} →
                </a>
              </div>
              <div className="space-y-2">
                {MANIFEST.github.repos.map((repo, i) => (
                  <a
                    key={i}
                    href={`${MANIFEST.github.url}/${repo}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 font-mono text-xs text-[#8A8A8A] hover:text-[#00FF41] transition-colors duration-200 group min-h-[44px] sm:min-h-0"
                  >
                    <span className="text-[#00FF41]/30 group-hover:text-[#00FF41]/60" aria-hidden="true">&lt;/&gt;</span>
                    <span>{repo}</span>
                    {repo === "moses-digital-engine" && (
                      <span className="ml-auto text-[10px] text-[#00FF41]/40 tracking-wider border border-[#00FF41]/20 px-1.5 py-0.5">
                        THIS SITE
                      </span>
                    )}
                  </a>
                ))}
              </div>
            </motion.div>

            {/* Featured image */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="glow-border overflow-hidden relative"
            >
              <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-[#00FF41]/40 z-10" aria-hidden="true" />
              <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-[#00FF41]/40 z-10" aria-hidden="true" />
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663298995484/U6HsdytG8m7XV6mdwJ3Apu/william-innovation-01_01eb7d11.png"
                alt="William Thomas Gibson II — The Strategist"
                className="w-full h-64 object-cover object-top"
                loading="lazy"
                width={600}
                height={256}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-black/40 backdrop-blur-sm">
                <span className="font-mono text-[10px] text-[#00FF41]/50 tracking-widest">
                  THE STRATEGIST — GOLDEN HOUR
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

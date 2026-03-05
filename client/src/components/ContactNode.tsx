/* Contact Node — Multi-step lead capture form
 * Design: Obsidian Data-Stream | Accent: #00FF41 | Font: Space Mono
 * Features: Filters for Music Booking, AI Strategy, Education Lab
 */
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MANIFEST } from "@/lib/manifest";

type InquiryType = "music" | "ai-strategy" | "education" | null;

interface FormData {
  name: string;
  email: string;
  type: InquiryType;
  message: string;
}

export default function ContactNode() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    type: null,
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const inquiryTypes = [
    { id: "music" as const, label: "MUSIC BOOKING", icon: "♫", desc: "Live performance, features, production" },
    { id: "ai-strategy" as const, label: "AI STRATEGY", icon: "⬡", desc: "Enterprise AI consulting, implementation" },
    { id: "education" as const, label: "EDUCATION LAB", icon: "◈", desc: "AI curriculum, workshops, training" },
  ];

  const handleSubmit = () => {
    // In production, this would POST to an API
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[#050505]" />

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6">
        {/* Section header */}
        <div className="mb-12">
          <span className="font-mono text-[11px] text-[#00FF41]/50 tracking-[0.3em] uppercase block mb-3">
            005 — Contact Node
          </span>
          <h2 className="font-sans text-3xl sm:text-4xl font-bold text-[#E0E0E0] tracking-tight mb-4">
            ESTABLISH CONNECTION
          </h2>
          <p className="font-mono text-sm text-[#8A8A8A] max-w-lg">
            Select your inquiry type to route your request to the correct channel.
          </p>
        </div>

        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="border border-[#00FF41]/30 bg-[#00FF41]/5 p-8 text-center"
            >
              <span className="font-mono text-4xl text-[#00FF41] block mb-4">✓</span>
              <h3 className="font-sans text-xl font-semibold text-[#E0E0E0] mb-2">
                TRANSMISSION SENT
              </h3>
              <p className="font-mono text-sm text-[#8A8A8A]">
                Your request has been routed. Expect a response within 48 hours.
              </p>
            </motion.div>
          ) : (
            <motion.div
              key={`step-${step}`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {/* Progress indicator */}
              <div className="flex items-center gap-2 mb-8 font-mono text-[10px] text-[#8A8A8A]">
                {[1, 2, 3].map(s => (
                  <div key={s} className="flex items-center gap-2">
                    <span className={`w-6 h-6 flex items-center justify-center border ${
                      s === step ? 'border-[#00FF41] text-[#00FF41]' :
                      s < step ? 'border-[#00FF41]/40 text-[#00FF41]/40 bg-[#00FF41]/5' :
                      'border-[#00FF41]/15 text-[#8A8A8A]/40'
                    }`}>
                      {s < step ? "✓" : s}
                    </span>
                    {s < 3 && (
                      <div className={`w-8 sm:w-16 h-px ${s < step ? 'bg-[#00FF41]/40' : 'bg-[#00FF41]/10'}`} />
                    )}
                  </div>
                ))}
              </div>

              {/* Step 1: Select inquiry type */}
              {step === 1 && (
                <div>
                  <h3 className="font-mono text-sm text-[#00FF41] mb-6 tracking-wider">
                    SELECT INQUIRY TYPE:
                  </h3>
                  <div className="grid gap-3">
                    {inquiryTypes.map(type => (
                      <button
                        key={type.id}
                        onClick={() => {
                          setFormData(prev => ({ ...prev, type: type.id }));
                          setStep(2);
                        }}
                        className={`text-left p-5 border transition-all duration-200 group hover:border-[#00FF41]/50 hover:bg-[#00FF41]/5 ${
                          formData.type === type.id
                            ? 'border-[#00FF41]/60 bg-[#00FF41]/5'
                            : 'border-[#00FF41]/15 bg-[#0A0A0A]'
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <span className="font-mono text-xl text-[#00FF41]/60 group-hover:text-[#00FF41]">
                            {type.icon}
                          </span>
                          <div>
                            <span className="font-mono text-sm text-[#E0E0E0] tracking-wider block">
                              {type.label}
                            </span>
                            <span className="font-mono text-[11px] text-[#8A8A8A]">
                              {type.desc}
                            </span>
                          </div>
                          <span className="ml-auto font-mono text-[#00FF41]/30 group-hover:text-[#00FF41]/60 transition-colors">
                            →
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 2: Identity */}
              {step === 2 && (
                <div>
                  <h3 className="font-mono text-sm text-[#00FF41] mb-6 tracking-wider">
                    IDENTIFY YOURSELF:
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <label className="font-mono text-[10px] text-[#8A8A8A] tracking-widest uppercase block mb-2">
                        NAME
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
                        className="w-full bg-[#0A0A0A] border border-[#00FF41]/20 px-4 py-3 font-mono text-sm text-[#E0E0E0] focus:border-[#00FF41]/60 focus:outline-none transition-colors placeholder:text-[#8A8A8A]/30"
                        placeholder="Enter your name"
                      />
                    </div>
                    <div>
                      <label className="font-mono text-[10px] text-[#8A8A8A] tracking-widest uppercase block mb-2">
                        EMAIL
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={e => setFormData(prev => ({ ...prev, email: e.target.value }))}
                        className="w-full bg-[#0A0A0A] border border-[#00FF41]/20 px-4 py-3 font-mono text-sm text-[#E0E0E0] focus:border-[#00FF41]/60 focus:outline-none transition-colors placeholder:text-[#8A8A8A]/30"
                        placeholder="Enter your email"
                      />
                    </div>
                    <div className="flex gap-3 pt-4">
                      <button
                        onClick={() => setStep(1)}
                        className="px-4 py-2.5 border border-[#00FF41]/20 font-mono text-xs text-[#8A8A8A] hover:text-[#E0E0E0] hover:border-[#00FF41]/40 transition-colors"
                      >
                        ← BACK
                      </button>
                      <button
                        onClick={() => formData.name && formData.email && setStep(3)}
                        disabled={!formData.name || !formData.email}
                        className="flex-1 px-4 py-2.5 border border-[#00FF41]/40 bg-[#00FF41]/10 font-mono text-xs text-[#00FF41] hover:bg-[#00FF41]/20 transition-colors disabled:opacity-30 disabled:cursor-not-allowed tracking-wider"
                      >
                        CONTINUE →
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Message */}
              {step === 3 && (
                <div>
                  <h3 className="font-mono text-sm text-[#00FF41] mb-6 tracking-wider">
                    COMPOSE MESSAGE:
                  </h3>
                  <div className="space-y-4">
                    <div className="font-mono text-[10px] text-[#8A8A8A] space-y-1 bg-[#0A0A0A] border border-[#00FF41]/10 p-3">
                      <div>TYPE: <span className="text-[#00FF41]">{formData.type?.toUpperCase()}</span></div>
                      <div>FROM: <span className="text-[#E0E0E0]">{formData.name}</span></div>
                      <div>EMAIL: <span className="text-[#E0E0E0]">{formData.email}</span></div>
                    </div>
                    <div>
                      <label className="font-mono text-[10px] text-[#8A8A8A] tracking-widest uppercase block mb-2">
                        MESSAGE
                      </label>
                      <textarea
                        value={formData.message}
                        onChange={e => setFormData(prev => ({ ...prev, message: e.target.value }))}
                        rows={5}
                        className="w-full bg-[#0A0A0A] border border-[#00FF41]/20 px-4 py-3 font-mono text-sm text-[#E0E0E0] focus:border-[#00FF41]/60 focus:outline-none transition-colors resize-none placeholder:text-[#8A8A8A]/30"
                        placeholder="Describe your project or inquiry..."
                      />
                    </div>
                    <div className="flex gap-3 pt-4">
                      <button
                        onClick={() => setStep(2)}
                        className="px-4 py-2.5 border border-[#00FF41]/20 font-mono text-xs text-[#8A8A8A] hover:text-[#E0E0E0] hover:border-[#00FF41]/40 transition-colors"
                      >
                        ← BACK
                      </button>
                      <button
                        onClick={handleSubmit}
                        disabled={!formData.message}
                        className="flex-1 px-4 py-2.5 border border-[#00FF41]/40 bg-[#00FF41]/10 font-mono text-xs text-[#00FF41] hover:bg-[#00FF41]/20 transition-colors disabled:opacity-30 disabled:cursor-not-allowed tracking-wider"
                      >
                        TRANSMIT →
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

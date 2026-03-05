/* Contact Node — Multi-step lead capture form
 * Design: Obsidian Data-Stream | Accent: #00FF41 | Font: Space Mono
 * P1: Form validation with error states, 44px touch targets
 * P2: 0.5px glow borders, 200ms transitions
 * v1.2: Submits to backend via tRPC → stores in DB + emails wtgexodus@gmail.com
 */
import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";

type InquiryType = "music" | "ai-strategy" | "education" | null;

interface FormData {
  name: string;
  email: string;
  type: InquiryType;
  message: string;
  organization: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export default function ContactNode() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    type: null,
    message: "",
    organization: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const submitMutation = trpc.contact.submit.useMutation({
    onSuccess: () => {
      setSubmitted(true);
      toast.success("Transmission sent successfully.");
    },
    onError: (err) => {
      toast.error(err.message || "Transmission failed. Please try again.");
    },
  });

  const inquiryTypes = [
    { id: "music" as const, label: "MUSIC BOOKING", icon: "♫", desc: "Live performance, features, production" },
    { id: "ai-strategy" as const, label: "AI STRATEGY", icon: "⬡", desc: "Enterprise AI consulting, implementation" },
    { id: "education" as const, label: "EDUCATION LAB", icon: "◈", desc: "AI curriculum, workshops, training" },
  ];

  const validateStep2 = useCallback((): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!validateEmail(formData.email)) {
      newErrors.email = "Invalid email format";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData.name, formData.email]);

  const validateStep3 = useCallback((): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData.message]);

  const handleSubmit = useCallback(() => {
    if (!validateStep3()) return;
    if (!formData.type) return;

    submitMutation.mutate({
      name: formData.name.trim(),
      email: formData.email.trim(),
      category: formData.type,
      message: formData.message.trim(),
      organization: formData.organization.trim() || undefined,
    });
  }, [formData, validateStep3, submitMutation]);

  return (
    <section id="contact" className="relative py-24 sm:py-32 overflow-hidden" role="region" aria-label="Contact Form">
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
              className="p-8 text-center"
              style={{
                border: "1px solid rgba(0, 255, 65, 0.3)",
                boxShadow: "0 0 16px rgba(0, 255, 65, 0.08)",
                background: "rgba(0, 255, 65, 0.03)",
              }}
            >
              <span className="font-mono text-4xl text-[#00FF41] block mb-4" aria-hidden="true">✓</span>
              <h3 className="font-sans text-xl font-semibold text-[#E0E0E0] mb-2">
                TRANSMISSION SENT
              </h3>
              <p className="font-mono text-sm text-[#8A8A8A] mb-4">
                Your request has been stored and routed. Expect a response within 48 hours.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setStep(1);
                  setFormData({ name: "", email: "", type: null, message: "", organization: "" });
                  setErrors({});
                }}
                className="font-mono text-xs text-[#00FF41]/60 hover:text-[#00FF41] transition-colors min-h-[44px] px-4"
              >
                [ SEND ANOTHER ]
              </button>
            </motion.div>
          ) : (
            <motion.div
              key={`step-${step}`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              {/* Progress indicator */}
              <div className="flex items-center gap-2 mb-8 font-mono text-[10px] text-[#8A8A8A]" role="progressbar" aria-valuenow={step} aria-valuemin={1} aria-valuemax={3}>
                {[1, 2, 3].map((s) => (
                  <div key={s} className="flex items-center gap-2">
                    <span
                      className={`w-8 h-8 sm:w-6 sm:h-6 flex items-center justify-center ${
                        s === step
                          ? "text-[#00FF41]"
                          : s < step
                            ? "text-[#00FF41]/40 bg-[#00FF41]/5"
                            : "text-[#8A8A8A]/40"
                      }`}
                      style={{
                        border: `1px solid ${
                          s === step
                            ? "rgba(0, 255, 65, 0.6)"
                            : s < step
                              ? "rgba(0, 255, 65, 0.3)"
                              : "rgba(0, 255, 65, 0.1)"
                        }`,
                        boxShadow: s === step ? "0 0 8px rgba(0, 255, 65, 0.1)" : "none",
                      }}
                    >
                      {s < step ? "✓" : s}
                    </span>
                    {s < 3 && (
                      <div className={`w-8 sm:w-16 h-px ${s < step ? "bg-[#00FF41]/40" : "bg-[#00FF41]/10"}`} />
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
                    {inquiryTypes.map((type) => (
                      <button
                        key={type.id}
                        onClick={() => {
                          setFormData((prev) => ({ ...prev, type: type.id }));
                          setStep(2);
                        }}
                        className={`text-left p-5 transition-all duration-200 group hover:bg-[#00FF41]/5 min-h-[60px]`}
                        style={{
                          border: `1px solid ${
                            formData.type === type.id
                              ? "rgba(0, 255, 65, 0.6)"
                              : "rgba(0, 255, 65, 0.15)"
                          }`,
                          boxShadow:
                            formData.type === type.id
                              ? "0 0 8px rgba(0, 255, 65, 0.08)"
                              : "0 0 4px rgba(0, 255, 65, 0.02)",
                          background:
                            formData.type === type.id
                              ? "rgba(0, 255, 65, 0.03)"
                              : "#0A0A0A",
                        }}
                        aria-label={`${type.label}: ${type.desc}`}
                      >
                        <div className="flex items-center gap-4">
                          <span className="font-mono text-xl text-[#00FF41]/60 group-hover:text-[#00FF41]" aria-hidden="true">
                            {type.icon}
                          </span>
                          <div>
                            <span className="font-mono text-sm text-[#E0E0E0] tracking-wider block">
                              {type.label}
                            </span>
                            <span className="font-mono text-[11px] text-[#8A8A8A]">{type.desc}</span>
                          </div>
                          <span className="ml-auto font-mono text-[#00FF41]/30 group-hover:text-[#00FF41]/60 transition-colors" aria-hidden="true">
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
                      <label htmlFor="contact-name" className="font-mono text-[10px] text-[#8A8A8A] tracking-widest uppercase block mb-2">
                        NAME
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={formData.name}
                        onChange={(e) => {
                          setFormData((prev) => ({ ...prev, name: e.target.value }));
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        className={`w-full bg-[#0A0A0A] px-4 py-3 font-mono text-sm text-[#E0E0E0] focus:outline-none transition-colors duration-200 placeholder:text-[#8A8A8A]/30 min-h-[44px] ${
                          errors.name ? "border-red-400/60" : ""
                        }`}
                        style={{
                          border: `1px solid ${errors.name ? "rgba(248, 113, 113, 0.6)" : "rgba(0, 255, 65, 0.2)"}`,
                          boxShadow: errors.name
                            ? "0 0 8px rgba(248, 113, 113, 0.1)"
                            : "0 0 4px rgba(0, 255, 65, 0.02)",
                        }}
                        placeholder="Enter your name"
                        required
                        aria-invalid={!!errors.name}
                        aria-describedby={errors.name ? "name-error" : undefined}
                      />
                      {errors.name && (
                        <span id="name-error" className="font-mono text-[10px] text-red-400 mt-1 block" role="alert">
                          {errors.name}
                        </span>
                      )}
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="font-mono text-[10px] text-[#8A8A8A] tracking-widest uppercase block mb-2">
                        EMAIL
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => {
                          setFormData((prev) => ({ ...prev, email: e.target.value }));
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        className="w-full bg-[#0A0A0A] px-4 py-3 font-mono text-sm text-[#E0E0E0] focus:outline-none transition-colors duration-200 placeholder:text-[#8A8A8A]/30 min-h-[44px]"
                        style={{
                          border: `1px solid ${errors.email ? "rgba(248, 113, 113, 0.6)" : "rgba(0, 255, 65, 0.2)"}`,
                          boxShadow: errors.email
                            ? "0 0 8px rgba(248, 113, 113, 0.1)"
                            : "0 0 4px rgba(0, 255, 65, 0.02)",
                        }}
                        placeholder="Enter your email"
                        required
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? "email-error" : undefined}
                      />
                      {errors.email && (
                        <span id="email-error" className="font-mono text-[10px] text-red-400 mt-1 block" role="alert">
                          {errors.email}
                        </span>
                      )}
                    </div>
                    <div>
                      <label htmlFor="contact-org" className="font-mono text-[10px] text-[#8A8A8A] tracking-widest uppercase block mb-2">
                        ORGANIZATION <span className="text-[#8A8A8A]/40">(OPTIONAL)</span>
                      </label>
                      <input
                        id="contact-org"
                        type="text"
                        value={formData.organization}
                        onChange={(e) => setFormData((prev) => ({ ...prev, organization: e.target.value }))}
                        className="w-full bg-[#0A0A0A] px-4 py-3 font-mono text-sm text-[#E0E0E0] focus:outline-none transition-colors duration-200 placeholder:text-[#8A8A8A]/30 min-h-[44px]"
                        style={{
                          border: "1px solid rgba(0, 255, 65, 0.2)",
                          boxShadow: "0 0 4px rgba(0, 255, 65, 0.02)",
                        }}
                        placeholder="Company or organization name"
                      />
                    </div>
                    <div className="flex gap-3 pt-4">
                      <button
                        onClick={() => setStep(1)}
                        className="px-4 py-2.5 font-mono text-xs text-[#8A8A8A] hover:text-[#E0E0E0] transition-colors duration-200 min-h-[44px]"
                        style={{
                          border: "1px solid rgba(0, 255, 65, 0.2)",
                          boxShadow: "0 0 4px rgba(0, 255, 65, 0.02)",
                        }}
                      >
                        ← BACK
                      </button>
                      <button
                        onClick={() => {
                          if (validateStep2()) setStep(3);
                        }}
                        className="flex-1 px-4 py-2.5 font-mono text-xs text-[#00FF41] hover:bg-[#00FF41]/20 transition-colors duration-200 tracking-wider min-h-[44px]"
                        style={{
                          border: "1px solid rgba(0, 255, 65, 0.4)",
                          boxShadow: "0 0 8px rgba(0, 255, 65, 0.06)",
                          background: "rgba(0, 255, 65, 0.08)",
                        }}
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
                    <div
                      className="font-mono text-[10px] text-[#8A8A8A] space-y-1 p-3"
                      style={{
                        border: "1px solid rgba(0, 255, 65, 0.1)",
                        background: "#0A0A0A",
                      }}
                    >
                      <div>
                        TYPE: <span className="text-[#00FF41]">{formData.type?.toUpperCase()}</span>
                      </div>
                      <div>
                        FROM: <span className="text-[#E0E0E0]">{formData.name}</span>
                      </div>
                      <div>
                        EMAIL: <span className="text-[#E0E0E0]">{formData.email}</span>
                      </div>
                      {formData.organization && (
                        <div>
                          ORG: <span className="text-[#E0E0E0]">{formData.organization}</span>
                        </div>
                      )}
                    </div>
                    <div>
                      <label htmlFor="contact-message" className="font-mono text-[10px] text-[#8A8A8A] tracking-widest uppercase block mb-2">
                        MESSAGE
                      </label>
                      <textarea
                        id="contact-message"
                        value={formData.message}
                        onChange={(e) => {
                          setFormData((prev) => ({ ...prev, message: e.target.value }));
                          if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                        }}
                        rows={5}
                        className="w-full bg-[#0A0A0A] px-4 py-3 font-mono text-sm text-[#E0E0E0] focus:outline-none transition-colors duration-200 resize-none placeholder:text-[#8A8A8A]/30 min-h-[120px]"
                        style={{
                          border: `1px solid ${errors.message ? "rgba(248, 113, 113, 0.6)" : "rgba(0, 255, 65, 0.2)"}`,
                          boxShadow: errors.message
                            ? "0 0 8px rgba(248, 113, 113, 0.1)"
                            : "0 0 4px rgba(0, 255, 65, 0.02)",
                        }}
                        placeholder="Describe your project or inquiry..."
                        required
                        aria-invalid={!!errors.message}
                        aria-describedby={errors.message ? "message-error" : undefined}
                      />
                      {errors.message && (
                        <span id="message-error" className="font-mono text-[10px] text-red-400 mt-1 block" role="alert">
                          {errors.message}
                        </span>
                      )}
                    </div>
                    <div className="flex gap-3 pt-4">
                      <button
                        onClick={() => setStep(2)}
                        className="px-4 py-2.5 font-mono text-xs text-[#8A8A8A] hover:text-[#E0E0E0] transition-colors duration-200 min-h-[44px]"
                        style={{
                          border: "1px solid rgba(0, 255, 65, 0.2)",
                          boxShadow: "0 0 4px rgba(0, 255, 65, 0.02)",
                        }}
                      >
                        ← BACK
                      </button>
                      <button
                        onClick={handleSubmit}
                        disabled={submitMutation.isPending}
                        className="flex-1 px-4 py-2.5 font-mono text-xs text-[#00FF41] hover:bg-[#00FF41]/20 transition-colors duration-200 tracking-wider min-h-[44px] disabled:opacity-50 disabled:cursor-not-allowed"
                        style={{
                          border: "1px solid rgba(0, 255, 65, 0.4)",
                          boxShadow: "0 0 8px rgba(0, 255, 65, 0.06)",
                          background: "rgba(0, 255, 65, 0.08)",
                        }}
                      >
                        {submitMutation.isPending ? "TRANSMITTING..." : "TRANSMIT →"}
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

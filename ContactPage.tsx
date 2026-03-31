import { motion } from "motion/react";
import { useState } from "react";
import { ArrowRight, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { PhulkariCorner, PhulkariDivider } from "./PhulkariMotif";

const sans = "'Plus Jakarta Sans', sans-serif";
const serif = "'Playfair Display', serif";

export function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", project: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      <section className="px-6 md:px-16 lg:px-20 pt-36 pb-16 relative">
        <PhulkariCorner className="absolute top-28 right-16 hidden lg:block" color="var(--maroon)" size={60} />
        <div className="max-w-[1400px] mx-auto">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-px" style={{ background: "var(--maroon)" }} />
              <span style={{ fontFamily: sans, fontSize: "0.6875rem", letterSpacing: "0.14em", textTransform: "uppercase", fontWeight: 600, color: "var(--maroon)" }}>Contact</span>
            </div>
            <h1 style={{ fontFamily: serif, fontSize: "clamp(2.5rem, 7vw, 5rem)", lineHeight: 1.05, letterSpacing: "-0.03em", fontWeight: 700 }}>
              Let's <span className="italic" style={{ fontWeight: 500, color: "var(--maroon)" }}>talk</span>.
            </h1>
          </motion.div>
        </div>
      </section>

      <div style={{ borderTop: "1px solid rgba(28,25,23,0.06)" }} />

      <section className="px-6 md:px-16 lg:px-20 py-20 md:py-28">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-24">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="md:col-span-4">
            <p style={{ fontFamily: sans, fontSize: "1rem", fontWeight: 300, lineHeight: 1.8, color: "var(--muted-foreground)" }}>
              I'm always open to discussing new projects, creative ideas, or opportunities to collaborate. Let's create something exceptional together.
            </p>

            <div className="mt-10 space-y-6">
              {[
                { icon: Mail, label: "Email", value: "rizakraj@gmail.com" },
                { icon: Phone, label: "Phone", value: "+91 9023525252" },
                { icon: MapPin, label: "Location", value: "India" },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: "var(--secondary)" }}>
                    <Icon className="w-4 h-4" style={{ color: "var(--maroon)" }} />
                  </div>
                  <div>
                    <p style={{ fontFamily: sans, fontSize: "0.6875rem", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 600, color: "var(--muted-foreground)" }}>{label}</p>
                    <p style={{ fontFamily: sans, fontSize: "0.9375rem", color: "var(--foreground)" }}>{value}</p>
                  </div>
                </div>
              ))}
            </div>

            <PhulkariDivider className="my-10" color="var(--mustard)" />

            <div>
              <span style={{ fontFamily: sans, fontSize: "0.6875rem", letterSpacing: "0.14em", textTransform: "uppercase", fontWeight: 600, color: "var(--mustard)" }}>Find Me</span>
              <div className="mt-4 space-y-2">
                {[
                  { label: "LinkedIn", href: "https://www.linkedin.com/in/rizak-raj-singh-nanda-615203189/" },
                  { label: "Behance", href: "https://www.behance.net/rizak" },
                ].map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between py-3 text-muted-foreground hover:text-foreground transition-colors group">
                    <span style={{ fontFamily: sans, fontSize: "0.875rem", fontWeight: 500 }}>{s.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.15 }} className="md:col-span-8">
            <div className="rounded-2xl p-8 md:p-12" style={{ background: "var(--card)", border: "1px solid rgba(28,25,23,0.05)", boxShadow: "0 8px 40px rgba(28,25,23,0.04)" }}>
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                  <div className="w-20 h-20 rounded-full flex items-center justify-center mb-8" style={{ background: "var(--maroon)" }}>
                    <Mail className="w-7 h-7 text-white" />
                  </div>
                  <h3 style={{ fontFamily: serif, fontSize: "2rem", fontWeight: 600 }}>
                    Message <span className="italic" style={{ fontWeight: 500, color: "var(--maroon)" }}>sent</span>!
                  </h3>
                  <p className="mt-3 max-w-sm" style={{ fontFamily: sans, fontSize: "0.9375rem", fontWeight: 300, lineHeight: 1.7, color: "var(--muted-foreground)" }}>
                    Thank you for reaching out. I'll get back to you soon.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-10">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    {[
                      { label: "Your Name", key: "name" as const, type: "text", placeholder: "Full name" },
                      { label: "Your Email", key: "email" as const, type: "email", placeholder: "you@example.com" },
                    ].map((field) => (
                      <div key={field.key}>
                        <label className="block mb-3" style={{ fontFamily: sans, fontSize: "0.6875rem", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 600, color: "var(--muted-foreground)" }}>
                          {field.label}
                        </label>
                        <input
                          type={field.type}
                          value={form[field.key]}
                          onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                          placeholder={field.placeholder}
                          required
                          className="w-full bg-transparent border-b pb-3 text-foreground placeholder:text-muted-foreground/40 focus:outline-none transition-colors"
                          style={{ fontFamily: sans, fontSize: "1rem", fontWeight: 300, borderColor: "rgba(28,25,23,0.1)" }}
                          onFocus={(e) => (e.target.style.borderColor = "var(--maroon)")}
                          onBlur={(e) => (e.target.style.borderColor = "rgba(28,25,23,0.1)")}
                        />
                      </div>
                    ))}
                  </div>

                  <div>
                    <label className="block mb-3" style={{ fontFamily: sans, fontSize: "0.6875rem", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 600, color: "var(--muted-foreground)" }}>
                      Project Type
                    </label>
                    <div className="flex flex-wrap gap-2.5">
                      {["UX Design", "Design System", "UX Audit", "Research", "Photography", "Other"].map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setForm({ ...form, project: type })}
                          className="px-5 py-2.5 rounded-full border transition-all duration-300"
                          style={{
                            fontFamily: sans,
                            fontSize: "0.8125rem",
                            fontWeight: 500,
                            ...(form.project === type
                              ? { background: "var(--maroon)", borderColor: "var(--maroon)", color: "white" }
                              : { borderColor: "rgba(28,25,23,0.1)", color: "var(--muted-foreground)" }),
                          }}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block mb-3" style={{ fontFamily: sans, fontSize: "0.6875rem", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 600, color: "var(--muted-foreground)" }}>
                      Tell me about your project
                    </label>
                    <textarea
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="What are you building? What problem are you solving?"
                      required
                      rows={5}
                      className="w-full bg-transparent border-b pb-3 text-foreground placeholder:text-muted-foreground/40 focus:outline-none transition-colors resize-none"
                      style={{ fontFamily: sans, fontSize: "1rem", fontWeight: 300, borderColor: "rgba(28,25,23,0.1)" }}
                      onFocus={(e) => (e.target.style.borderColor = "var(--maroon)")}
                      onBlur={(e) => (e.target.style.borderColor = "rgba(28,25,23,0.1)")}
                    />
                  </div>

                  <button
                    type="submit"
                    className="group inline-flex items-center gap-3 px-8 py-4 rounded-full text-white transition-all duration-300 hover:shadow-lg hover:shadow-maroon/20"
                    style={{ fontFamily: sans, fontSize: "0.8125rem", fontWeight: 600, letterSpacing: "0.04em", background: "var(--maroon)" }}
                  >
                    Send Message <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

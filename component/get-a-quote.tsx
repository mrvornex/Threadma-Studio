"use client";

// app/get-a-quote/page.tsx  (Next.js 13+ App Router)
// Requires Tailwind CSS v3+ configured in your project

import { useState, useRef, ChangeEvent, FormEvent, DragEvent } from "react";
import Link from "next/link";

// ── Types ─────────────────────────────────────────────────────────────────────

interface FormState {
  name: string;
  email: string;
  whatsapp: string;
  service: string;
  fabricType: string;
  size: string;
  colors: string;
  urgency: string;
  notes: string;
}

interface WhyItem {
  icon: React.ReactNode;
  title: string;
  description: string;
}

// ── Data ─────────────────────────────────────────────────────────────────────

const services = [
  "Embroidery Digitizing",
  "Logo Digitizing",
  "Patches Digitizing",
  "Vector Art",
];

const fabricTypes = [
  "Cotton",
  "Polyester",
  "Cap / Hat",
  "Denim",
  "Fleece",
  "Towel",
  "Other",
];

const urgencyOptions = [
  { label: "Standard (24–48 hrs)", value: "standard" },
  { label: "Rush (12–24 hrs)",     value: "rush"     },
  { label: "Super Rush (< 12 hrs)",value: "super"    },
];

const steps = [
  { number: "01", title: "Send Details",  description: "Fill the form with your project requirements."           },
  { number: "02", title: "We Analyze",    description: "Our team reviews your design and complexity."            },
  { number: "03", title: "Get Quote",     description: "You receive pricing and delivery time quickly."          },
];

const serviceHighlights = [
  { icon: "◈", label: "Embroidery Digitizing" },
  { icon: "◉", label: "Logo Digitizing"       },
  { icon: "✦", label: "Patches Design"        },
  { icon: "⊞", label: "Vector Art"            },
];

const whyItems: WhyItem[] = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
      </svg>
    ),
    title: "Fast Turnaround",
    description: "Quick delivery with professional quality output on every project.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
      </svg>
    ),
    title: "Affordable Pricing",
    description: "Fair quotes based on real design complexity — no hidden fees.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
      </svg>
    ),
    title: "Unlimited Support",
    description: "We work with you until you are completely satisfied with the result.",
  },
];

// ── Sub-components ────────────────────────────────────────────────────────────

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-[11px] font-bold tracking-[2px] uppercase text-[#888888]">
        {label}
        {required && <span className="text-[#e8651a] ml-1">*</span>}
      </label>
      {children}
    </div>
  );
}

const inputClass =
  "bg-[#0a0a0a] border border-[#2a2a2a] text-[#f0f0f0] text-sm px-4 py-3.5 outline-none focus:border-[#e8651a] transition-colors duration-200 placeholder:text-[#3a3a3a] w-full";

// ── Page ─────────────────────────────────────────────────────────────────────

export default function GetAQuotePage() {
  const [form, setForm] = useState<FormState>({
    name:       "",
    email:      "",
    whatsapp:   "",
    service:    "",
    fabricType: "",
    size:       "",
    colors:     "",
    urgency:    "standard",
    notes:      "",
  });

  const [file, setFile] = useState<File | null>(null);
  const [dragging, setDragging] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  function handleChange(
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleFile(f: File) {
    const allowed = ["image/jpeg", "image/png", "image/gif", "image/webp", "application/pdf", "image/svg+xml"];
    if (!allowed.includes(f.type)) return;
    setFile(f);
  }

  function onDrop(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setDragging(false);
    const f = e.dataTransfer.files?.[0];
    if (f) handleFile(f);
  }

  function onFileInput(e: ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (f) handleFile(f);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1400);
  }

  function reset() {
    setSubmitted(false);
    setFile(null);
    setForm({ name: "", email: "", whatsapp: "", service: "", fabricType: "", size: "", colors: "", urgency: "standard", notes: "" });
  }

  return (
    <div className="bg-[#0a0a0a] text-[#f0f0f0] min-h-screen font-sans">

      {/* ── HERO ──────────────────────────────────────────────────── */}
      <section className="relative bg-[#111111] border-b border-[#222222] px-6 md:px-20 py-28 overflow-hidden">

        <div
          aria-hidden
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "linear-gradient(#222 1px,transparent 1px),linear-gradient(90deg,#222 1px,transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        <div
          aria-hidden
          className="absolute -top-32 -right-32 w-[500px] h-[500px] pointer-events-none"
          style={{ background: "radial-gradient(circle,rgba(232,101,26,0.18) 0%,transparent 70%)" }}
        />

        <div className="relative max-w-3xl">
          <p className="flex items-center gap-3 text-[11px] font-bold tracking-[3px] uppercase text-[#e8651a] mb-6">
            <span className="block w-8 h-[2px] bg-[#e8651a]" />
            Request a Quote
          </p>
          <h1 className="text-5xl md:text-7xl font-bold leading-tight text-white mb-7 font-serif">
            Get a <em className="italic text-[#e8651a]">Quote</em>
          </h1>
          <p className="text-base leading-relaxed text-[#888888] max-w-xl">
            Share your design details, upload your artwork, and get a fast
            professional quote for your embroidery or vector project.
          </p>
        </div>
      </section>

      {/* ── HOW IT WORKS ──────────────────────────────────────────── */}
      <section className="px-6 md:px-20 py-16 border-b border-[#222222] bg-[#111111]">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-px bg-[#222222] border border-[#222222]">
          {steps.map((step) => (
            <div key={step.number} className="bg-[#0f0f0f] px-8 py-8 flex items-start gap-5">
              <span className="text-3xl font-black text-[#222222] shrink-0 leading-none select-none">
                {step.number}
              </span>
              <div>
                <p className="text-sm font-bold text-white mb-1">{step.title}</p>
                <p className="text-[13px] leading-[1.7] text-[#666666]">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── MAIN: FORM + SIDEBAR ──────────────────────────────────── */}
      <section className="px-6 md:px-20 py-24 border-b border-[#222222]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-12">

          {/* ── SIDEBAR ── */}
          <div className="lg:col-span-2 flex flex-col gap-6 order-2 lg:order-1">

            {/* what you can request */}
            <div className="bg-[#111111] border border-[#222222] p-7">
              <p className="text-[11px] font-bold tracking-[2px] uppercase text-[#e8651a] mb-5">
                What You Can Request
              </p>
              <div className="grid grid-cols-2 gap-3">
                {serviceHighlights.map((s) => (
                  <div key={s.label} className="bg-[#0a0a0a] border border-[#1e1e1e] px-4 py-4 flex items-center gap-3">
                    <span className="text-[#e8651a] text-lg shrink-0">{s.icon}</span>
                    <span className="text-[12px] font-semibold text-[#cccccc]">{s.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* why choose us */}
            <div className="bg-[#111111] border border-[#222222] p-7 flex flex-col gap-6">
              <p className="text-[11px] font-bold tracking-[2px] uppercase text-[#e8651a]">
                Why Choose Us
              </p>
              {whyItems.map((w) => (
                <div key={w.title} className="flex items-start gap-4">
                  <span className="flex items-center justify-center w-9 h-9 rounded-full border border-[#e8651a]/30 bg-[#e8651a]/8 text-[#e8651a] shrink-0">
                    {w.icon}
                  </span>
                  <div>
                    <p className="text-sm font-bold text-white mb-1">{w.title}</p>
                    <p className="text-[13px] leading-[1.7] text-[#666666]">{w.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* contact quick links */}
            <div className="relative bg-[#0f0f0f] border border-[#222222] p-7 overflow-hidden">
              <span className="absolute top-0 left-0 w-1 h-full bg-[#e8651a]" />
              <p className="text-[11px] font-bold tracking-[2px] uppercase text-[#e8651a] mb-3">
                Prefer to Chat?
              </p>
              <p className="text-sm text-[#666666] mb-5">
                Reach us directly on WhatsApp for quick responses.
              </p>
              <a
                href="https://wa.me/+923182543107"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[12px] font-bold tracking-widest uppercase text-[#e8651a] border border-[#e8651a]/40 px-5 py-3 hover:bg-[#e8651a] hover:text-white transition-all duration-200"
              >
                WhatsApp Us →
              </a>
            </div>
          </div>

          {/* ── FORM ── */}
          <div className="lg:col-span-3 order-1 lg:order-2">
            <div className="bg-[#111111] border border-[#222222] p-8 md:p-10 relative overflow-hidden">
              <span className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-[#e8651a] via-[#e8651a]/40 to-transparent" />

              <p className="text-[11px] font-bold tracking-[3px] uppercase text-[#e8651a] mb-2">
                Project Details
              </p>
              <h2 className="text-2xl font-bold text-white mb-8 font-serif">
                Fill in your requirements
              </h2>

              {submitted ? (
                /* ── SUCCESS ── */
                <div className="flex flex-col items-center justify-center py-16 text-center gap-5">
                  <div className="w-20 h-20 rounded-full bg-[#e8651a]/15 border-2 border-[#e8651a]/40 flex items-center justify-center text-[#e8651a] text-3xl">
                    ✓
                  </div>
                  <h3 className="text-2xl font-bold text-white font-serif">Quote Requested!</h3>
                  <p className="text-sm text-[#888888] max-w-xs leading-relaxed">
                    We have received your request. Our team will review your design
                    and get back to you with pricing shortly.
                  </p>
                  <button
                    onClick={reset}
                    className="text-[12px] font-bold tracking-widest uppercase text-[#e8651a] border border-[#e8651a]/40 px-6 py-3 hover:bg-[#e8651a] hover:text-white transition-all duration-200 mt-2"
                  >
                    Submit Another
                  </button>
                </div>
              ) : (
                /* ── FORM FIELDS ── */
                <form onSubmit={handleSubmit} className="flex flex-col gap-6">

                  {/* Name + Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <Field label="Your Name" required>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Bilal Ahmed"
                        required
                        className={inputClass}
                      />
                    </Field>
                    <Field label="Email Address" required>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="bilal@example.com"
                        required
                        className={inputClass}
                      />
                    </Field>
                  </div>

                  {/* WhatsApp + Service */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <Field label="WhatsApp Number">
                      <input
                        type="tel"
                        name="whatsapp"
                        value={form.whatsapp}
                        onChange={handleChange}
                        placeholder="+92 300 0000000"
                        className={inputClass}
                      />
                    </Field>
                    <Field label="Select Service" required>
                      <select
                        name="service"
                        value={form.service}
                        onChange={handleChange}
                        required
                        className={`${inputClass} cursor-pointer`}
                      >
                        <option value="" disabled>Choose service…</option>
                        {services.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </Field>
                  </div>

                  {/* Fabric + Size + Colors */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <Field label="Fabric Type">
                      <select
                        name="fabricType"
                        value={form.fabricType}
                        onChange={handleChange}
                        className={`${inputClass} cursor-pointer`}
                      >
                        <option value="" disabled>Select…</option>
                        {fabricTypes.map((f) => (
                          <option key={f} value={f}>{f}</option>
                        ))}
                      </select>
                    </Field>
                    <Field label="Design Size">
                      <input
                        type="text"
                        name="size"
                        value={form.size}
                        onChange={handleChange}
                        placeholder='e.g. 4" x 4"'
                        className={inputClass}
                      />
                    </Field>
                    <Field label="No. of Colors">
                      <input
                        type="number"
                        name="colors"
                        value={form.colors}
                        onChange={handleChange}
                        placeholder="e.g. 5"
                        min={1}
                        max={15}
                        className={inputClass}
                      />
                    </Field>
                  </div>

                  {/* Urgency */}
                  <Field label="Delivery Urgency">
                    <div className="flex flex-wrap gap-3">
                      {urgencyOptions.map((o) => (
                        <button
                          type="button"
                          key={o.value}
                          onClick={() => setForm((p) => ({ ...p, urgency: o.value }))}
                          className={`text-[11px] font-bold tracking-[1.5px] uppercase px-4 py-2.5 border transition-all duration-200 ${
                            form.urgency === o.value
                              ? "bg-[#e8651a] border-[#e8651a] text-white"
                              : "border-[#333] text-[#888] hover:border-[#e8651a]/50 hover:text-[#e8651a]"
                          }`}
                        >
                          {o.label}
                        </button>
                      ))}
                    </div>
                  </Field>

                  {/* File Upload */}
                  <Field label="Upload Design File">
                    <div
                      onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
                      onDragLeave={() => setDragging(false)}
                      onDrop={onDrop}
                      onClick={() => fileRef.current?.click()}
                      className={`border-2 border-dashed rounded-none px-6 py-10 text-center cursor-pointer transition-all duration-200 ${
                        dragging
                          ? "border-[#e8651a] bg-[#e8651a]/5"
                          : file
                          ? "border-[#e8651a]/50 bg-[#e8651a]/5"
                          : "border-[#2a2a2a] hover:border-[#e8651a]/40"
                      }`}
                    >
                      <input
                        ref={fileRef}
                        type="file"
                        accept="image/*,.pdf,.svg"
                        className="hidden"
                        onChange={onFileInput}
                      />
                      {file ? (
                        <div className="flex flex-col items-center gap-2">
                          <span className="text-2xl text-[#e8651a]">✓</span>
                          <p className="text-sm font-semibold text-[#e8651a]">{file.name}</p>
                          <p className="text-[12px] text-[#666]">
                            {(file.size / 1024).toFixed(1)} KB — click to change
                          </p>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center gap-3">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-8 h-8 text-[#444]">
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                            <polyline points="17 8 12 3 7 8"/>
                            <line x1="12" y1="3" x2="12" y2="15"/>
                          </svg>
                          <p className="text-sm text-[#666]">
                            Drag & drop your design file here
                          </p>
                          <span className="text-[11px] font-bold tracking-widest uppercase text-[#e8651a] border border-[#e8651a]/40 px-4 py-2">
                            Browse Files
                          </span>
                          <p className="text-[11px] text-[#444]">
                            JPG, PNG, PDF, SVG accepted
                          </p>
                        </div>
                      )}
                    </div>
                  </Field>

                  {/* Notes */}
                  <Field label="Additional Notes">
                    <textarea
                      name="notes"
                      value={form.notes}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Any special instructions, fabric details, color preferences…"
                      className={`${inputClass} resize-none`}
                    />
                  </Field>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="inline-flex items-center justify-center gap-3 bg-[#e8651a] hover:bg-[#cf5915] disabled:opacity-60 disabled:cursor-not-allowed hover:-translate-y-0.5 text-white text-[13px] font-bold tracking-widest uppercase px-10 py-4 transition-all duration-200 self-start"
                  >
                    {loading ? (
                      <>
                        <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                          <circle cx="12" cy="12" r="10" strokeOpacity={0.25}/>
                          <path d="M12 2a10 10 0 0 1 10 10" strokeLinecap="round"/>
                        </svg>
                        Submitting…
                      </>
                    ) : (
                      <>Request Quote <span className="text-base">→</span></>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── BOTTOM CTA ────────────────────────────────────────────── */}
      <section className="relative bg-[#111111] px-6 md:px-20 py-20 text-center overflow-hidden">
        <div
          aria-hidden
          className="absolute -bottom-40 left-1/2 -translate-x-1/2 w-[600px] h-[600px] pointer-events-none"
          style={{ background: "radial-gradient(circle,rgba(232,101,26,0.10) 0%,transparent 65%)" }}
        />
        <p className="relative text-[11px] font-bold tracking-[3px] uppercase text-[#e8651a] mb-4">
          Ready to Get Started?
        </p>
        <h2 className="relative text-3xl md:text-4xl font-bold text-white mb-4 font-serif">
          Send your design and we&apos;ll handle the rest.
        </h2>
        <p className="relative text-[15px] text-[#888888] mb-10">
          Questions? Reach us on WhatsApp anytime.
        </p>
        <div className="relative flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="https://wa.me/+923182543107"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-[#e8651a] hover:bg-[#cf5915] hover:-translate-y-0.5 text-white text-[13px] font-bold tracking-widest uppercase px-10 py-4 transition-all duration-200"
          >
            WhatsApp Us →
          </a>
          <Link
            href="/pricing"
            className="inline-flex items-center gap-3 border border-[#444444] hover:border-[#e8651a] text-[#aaaaaa] hover:text-[#e8651a] text-[13px] font-bold tracking-widest uppercase px-10 py-4 transition-all duration-200"
          >
            View Pricing
          </Link>
        </div>
      </section>

    </div>
  );
}
"use client";

// app/contact/page.tsx  (Next.js 13+ App Router)
// Requires Tailwind CSS v3+ configured in your project

import { useState, ChangeEvent, FormEvent } from "react";
import Link from "next/link";

// ── Types ─────────────────────────────────────────────────────────────────────

import React from "react";

interface ContactInfo {
  icon: React.ReactNode;
  label: string;
  value: string;
  href: string;
}

interface FormState {
  name: string;
  email: string;
  service: string;
  message: string;
}

// ── Contact info data ─────────────────────────────────────────────────────────

const contactInfoItems: ContactInfo[] = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
        <polyline points="22,6 12,13 2,6"/>
      </svg>
    ),
    label: "Email Us",
    value: "support@threadma.com",
    href: "mailto:support@threadma.com",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
      </svg>
    ),
    label: "Call / WhatsApp",
    value: "+92 318 2543107",
    href: "https://wa.me/+923182543107",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
        <circle cx="12" cy="10" r="3"/>
      </svg>
    ),
    label: "Location",
    value: "Karachi, Pakistan",
    href: "https://maps.google.com/?q=Karachi,Pakistan",
  },
];

const services = [
  "Embroidery Digitizing",
  "Logo Digitizing",
  "Patches Digitizing",
  "Vector Art",
  "Other",
];

// ── Input component ───────────────────────────────────────────────────────────

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-[11px] font-bold tracking-[2px] uppercase text-[#888888]">
        {label}
      </label>
      {children}
    </div>
  );
}

const inputClass =
  "bg-[#0a0a0a] border border-[#2a2a2a] text-[#f0f0f0] text-sm px-4 py-3.5 outline-none focus:border-[#e8651a] transition-colors duration-200 placeholder:text-[#444444] w-full";

// ── Page ─────────────────────────────────────────────────────────────────────

export default function ContactPage() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  function handleChange(
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    // Simulate async submit — wire up your API/email service here
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  }

  return (
    <div className="bg-[#0a0a0a] text-[#f0f0f0] min-h-screen font-sans">

      {/* ── HERO ──────────────────────────────────────────────────── */}
      <section className="relative bg-[#111111] border-b border-[#222222] px-6 md:px-20 py-28 overflow-hidden">

        {/* grid bg */}
        <div
          aria-hidden
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "linear-gradient(#222 1px,transparent 1px),linear-gradient(90deg,#222 1px,transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        {/* glow */}
        <div
          aria-hidden
          className="absolute -top-32 -right-32 w-[500px] h-[500px] pointer-events-none"
          style={{
            background:
              "radial-gradient(circle,rgba(232,101,26,0.18) 0%,transparent 70%)",
          }}
        />

        <div className="relative max-w-3xl">
          <p className="flex items-center gap-3 text-[11px] font-bold tracking-[3px] uppercase text-[#e8651a] mb-6">
            <span className="block w-8 h-[2px] bg-[#e8651a]" />
            Contact
          </p>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight text-white mb-7 font-serif">
            Get in{" "}
            <em className="italic text-[#e8651a]">Touch</em>
          </h1>

          <p className="text-base leading-relaxed text-[#888888] max-w-xl">
            We&apos;re always open to discuss your project or answer your
            questions. Drop us a message and we&apos;ll get back to you quickly.
          </p>
        </div>
      </section>

      {/* ── MAIN CONTENT ──────────────────────────────────────────── */}
      <section className="px-6 md:px-20 py-24 border-b border-[#222222]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-12">

          {/* ── LEFT: Contact info ── */}
          <div className="lg:col-span-2 flex flex-col gap-6">

            {/* info cards */}
            {contactInfoItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative bg-[#111111] border border-[#222222] p-7 flex items-start gap-5 hover:border-[#e8651a]/40 transition-colors duration-200 overflow-hidden"
              >
                <span className="absolute top-0 left-0 w-0 group-hover:w-full h-[2px] bg-[#e8651a] transition-all duration-500" />
                <span className="flex items-center justify-center w-11 h-11 rounded-full border border-[#e8651a]/30 bg-[#e8651a]/8 text-[#e8651a] shrink-0">
                  {item.icon}
                </span>
                <div>
                  <p className="text-[11px] font-bold tracking-[2px] uppercase text-[#666666] mb-1">
                    {item.label}
                  </p>
                  <p className="text-sm font-semibold text-[#f0f0f0] group-hover:text-[#e8651a] transition-colors duration-200">
                    {item.value}
                  </p>
                </div>
              </a>
            ))}

            {/* social links */}
            <div className="bg-[#111111] border border-[#222222] p-7">
              <p className="text-[11px] font-bold tracking-[2px] uppercase text-[#666666] mb-5">
                Follow Us
              </p>
              <div className="flex gap-3">
                {[
                  {
                    label: "Facebook",
                    href: "https://www.facebook.com/profile.php?id=61589571045084",
                    icon: (
                      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                      </svg>
                    ),
                  },
                  {
                    label: "Instagram",
                    href: "https://www.instagram.com/digitizing_pro_hub/",
                    icon: (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                        <circle cx="12" cy="12" r="4"/>
                        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
                      </svg>
                    ),
                  },
                  {
                    label: "WhatsApp",
                    href: "https://wa.me/+923182543107",
                    icon: (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
                      </svg>
                    ),
                  },
                  {
                    label: "Email",
                    href: "mailto:romioj38@gmail.com",
                    icon: (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                        <polyline points="22,6 12,13 2,6"/>
                      </svg>
                    ),
                  },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 flex items-center justify-center border border-[#333333] text-[#888888] hover:border-[#e8651a] hover:text-[#e8651a] hover:bg-[#e8651a]/8 transition-all duration-200 rounded-full"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* response time badge */}
            <div className="relative bg-[#0f0f0f] border border-[#222222] px-7 py-5 overflow-hidden">
              <span className="absolute top-0 left-0 w-1 h-full bg-[#e8651a]" />
              <p className="text-[11px] font-bold tracking-[2px] uppercase text-[#e8651a] mb-1">
                Response Time
              </p>
              <p className="text-sm text-[#888888]">
                We usually respond within a few hours.
              </p>
            </div>
          </div>

          {/* ── RIGHT: Form ── */}
          <div className="lg:col-span-3">
            <div className="bg-[#111111] border border-[#222222] p-8 md:p-10 relative overflow-hidden">
              <span className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-[#e8651a] via-[#e8651a]/40 to-transparent" />

              <p className="text-[11px] font-bold tracking-[3px] uppercase text-[#e8651a] mb-2">
                Send a Message
              </p>
              <h2 className="text-2xl font-bold text-white mb-8 font-serif">
                Fill the form below
              </h2>

              {submitted ? (
                /* ── Success state ── */
                <div className="flex flex-col items-center justify-center py-16 text-center gap-5">
                  <div className="w-16 h-16 rounded-full bg-[#e8651a]/15 border border-[#e8651a]/40 flex items-center justify-center text-[#e8651a] text-2xl">
                    ✓
                  </div>
                  <h3 className="text-xl font-bold text-white font-serif">
                    Message Sent!
                  </h3>
                  <p className="text-sm text-[#888888] max-w-xs">
                    Thank you for reaching out. We&apos;ll get back to you
                    within a few hours.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setForm({ name: "", email: "", service: "", message: "" });
                    }}
                    className="text-[12px] font-bold tracking-widest uppercase text-[#e8651a] border border-[#e8651a]/40 px-6 py-3 hover:bg-[#e8651a] hover:text-white transition-all duration-200 mt-2"
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                /* ── Form ── */
                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <Field label="Your Name">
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

                    <Field label="Email Address">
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

                  <Field label="Service Required">
                    <select
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      required
                      className={`${inputClass} cursor-pointer`}
                    >
                      <option value="" disabled>
                        Select a service…
                      </option>
                      {services.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </Field>

                  <Field label="Your Message">
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us about your project, design details, size, fabric type…"
                      required
                      rows={6}
                      className={`${inputClass} resize-none`}
                    />
                  </Field>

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
                        Sending…
                      </>
                    ) : (
                      <>Send Message <span className="text-base">→</span></>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA STRIP ─────────────────────────────────────────────── */}
      <section className="relative bg-[#111111] px-6 md:px-20 py-20 text-center overflow-hidden">
        <div
          aria-hidden
          className="absolute -bottom-40 left-1/2 -translate-x-1/2 w-[600px] h-[600px] pointer-events-none"
          style={{
            background:
              "radial-gradient(circle,rgba(232,101,26,0.10) 0%,transparent 65%)",
          }}
        />

        <p className="relative text-[11px] font-bold tracking-[3px] uppercase text-[#e8651a] mb-4">
          Ready to Begin?
        </p>
        <h2 className="relative text-3xl md:text-4xl font-bold text-white mb-4 font-serif">
          Need a Direct Quote?
        </h2>
        <p className="relative text-[15px] text-[#888888] mb-10">
          Upload your design and get a price within hours.
        </p>

        <Link
          href="/get-a-quote"
          className="relative inline-flex items-center gap-3 bg-[#e8651a] hover:bg-[#cf5915] hover:-translate-y-0.5 text-white text-[13px] font-bold tracking-widest uppercase px-10 py-4 transition-all duration-200"
        >
          Get a Quote <span className="text-base">→</span>
        </Link>
      </section>

    </div>
  );
}
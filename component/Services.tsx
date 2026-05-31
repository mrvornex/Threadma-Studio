// app/services/page.tsx  (Next.js 13+ App Router)
// Requires Tailwind CSS v3+ configured in your project

import Link from "next/link";

// ── Types ────────────────────────────────────────────────────────────────────

interface Service {
  number: string;
  title: string;
  description: string;
  features: string[];
  href: string;
  tag: string;
}

interface Step {
  number: string;
  title: string;
  description: string;
}

interface WhyItem {
  icon: string;
  text: string;
}

// ── Data ─────────────────────────────────────────────────────────────────────

const services: Service[] = [
  {
    number: "01",
    title: "Embroidery Digitizing",
    description:
      "High-quality stitch-ready embroidery files for all fabrics and machine types. We convert any artwork into production-ready DST, PES, JEF and more.",
    features: [
      "All machine formats supported",
      "Fabric-specific stitch settings",
      "Flat, 3D puff & appliqué",
      "Fast 12–24 hr turnaround",
    ],
    href: "/embroidery-digitizing",
    tag: "Most Popular",
  },
  {
    number: "02",
    title: "Logo Digitizing",
    description:
      "Convert your brand logos into clean, professional stitch files that look sharp on any garment — caps, polos, jackets and beyond.",
    features: [
      "Brand color matching",
      "Multiple size variations",
      "Satin & fill stitch optimization",
      "Unlimited revisions",
    ],
    href: "/logo-digitizing",
    tag: "Branding",
  },
  {
    number: "03",
    title: "Patches Digitizing",
    description:
      "Perfect digitizing for badges, patches, and emblems. Crisp edge definition and tight stitch density to ensure every patch looks flawless.",
    features: [
      "Merrow & laser-cut edges",
      "Iron-on & sew-on ready",
      "Military & biker patches",
      "High stitch density",
    ],
    href: "/patches-digitizing",
    tag: "Specialty",
  },
  {
    number: "04",
    title: "Vector Art",
    description:
      "Clean vector conversion for printing and embroidery use. We redraw your raster artwork into scalable, production-ready vector files.",
    features: [
      "AI, EPS, SVG, PDF output",
      "Color separation included",
      "Screen print ready",
      "Spot & CMYK color modes",
    ],
    href: "/vector-art",
    tag: "Design",
  },
];

const steps: Step[] = [
  {
    number: "01",
    title: "Send Your Design",
    description: "Share your logo, sketch or idea with us via email or upload form.",
  },
  {
    number: "02",
    title: "Analysis",
    description: "We analyze fabric type, size and stitch requirements carefully.",
  },
  {
    number: "03",
    title: "Digitizing",
    description: "We convert your design into a precise embroidery-ready file.",
  },
  {
    number: "04",
    title: "Delivery",
    description: "Final file delivered in all required formats, ready to stitch.",
  },
];

const whyItems: WhyItem[] = [
  { icon: "◈", text: "High-quality stitch accuracy"     },
  { icon: "⚡", text: "Fast delivery within deadlines"  },
  { icon: "◎", text: "Affordable pricing packages"      },
  { icon: "↺", text: "Unlimited revisions support"      },
  { icon: "◉", text: "24/7 client support"              },
];

// ── Page ─────────────────────────────────────────────────────────────────────

export default function ServicesPage() {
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
            What We Do
          </p>
          <h1 className="text-5xl md:text-7xl font-bold leading-tight text-white mb-7 font-serif">
            Our <em className="italic text-[#e8651a]">Services</em>
          </h1>
          <p className="text-base leading-relaxed text-[#888888] max-w-xl">
            Professional embroidery digitizing and vector solutions designed for
            precision, quality, and production-ready output — every single time.
          </p>
        </div>
      </section>

      {/* ── SERVICES GRID ─────────────────────────────────────────── */}
      <section className="px-6 md:px-20 py-24 border-b border-[#222222]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#222222] border border-[#222222]">
          {services.map((s) => (
            <div
              key={s.title}
              className="group relative bg-[#111111] hover:bg-[#161616] transition-colors duration-300 p-10 flex flex-col gap-6 overflow-hidden"
            >
              {/* top accent line on hover */}
              <span className="absolute top-0 left-0 w-0 group-hover:w-full h-[2px] bg-[#e8651a] transition-all duration-500" />

              {/* number + tag */}
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-extrabold tracking-[3px] text-[#333333]">
                  {s.number}
                </span>
                <span className="text-[10px] font-bold tracking-widest uppercase text-[#e8651a] border border-[#e8651a]/30 bg-[#e8651a]/10 px-3 py-1">
                  {s.tag}
                </span>
              </div>

              {/* title */}
              <h2 className="text-2xl font-bold text-white font-serif leading-snug">
                {s.title}
              </h2>

              {/* description */}
              <p className="text-sm leading-[1.8] text-[#888888]">{s.description}</p>

              {/* features */}
              <ul className="flex flex-col gap-2 mt-auto">
                {s.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-[13px] text-[#aaaaaa]">
                    <span className="text-[#e8651a] text-xs font-bold shrink-0">✓</span>
                    {f}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Link
                href={s.href}
                className="mt-4 inline-flex items-center gap-2 text-[12px] font-bold tracking-widest uppercase text-[#e8651a] hover:gap-4 transition-all duration-200"
              >
                View Details <span>→</span>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* ── WHY CHOOSE US ─────────────────────────────────────────── */}
      <section className="bg-[#111111] border-b border-[#222222] px-6 md:px-20 py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

          {/* left — text */}
          <div>
            <p className="text-[11px] font-bold tracking-[3px] uppercase text-[#e8651a] mb-4">
              Why Choose Us
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-white font-serif leading-snug mb-8">
              Quality, Precision &amp; <br /> Long-Term Satisfaction
            </h2>
            <ul className="flex flex-col gap-4">
              {whyItems.map((item) => (
                <li key={item.text} className="flex items-center gap-4">
                  <span className="flex items-center justify-center w-10 h-10 shrink-0 bg-[#e8651a]/10 border border-[#e8651a]/30 text-[#e8651a] text-base">
                    {item.icon}
                  </span>
                  <span className="text-sm text-[#cccccc]">{item.text}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* right — trust card */}
          <div className="relative bg-[#0a0a0a] border border-[#222222] p-10 overflow-hidden">
            <span className="absolute top-0 left-0 w-1 h-full bg-[#e8651a]" />

            <p className="text-[11px] font-bold tracking-[2px] uppercase text-[#e8651a] mb-10">
              Trusted by Clients Worldwide
            </p>

            <p className="text-sm leading-[1.9] text-[#888888] mb-10">
              We have worked with brands, small businesses, and designers across
              the globe, delivering consistent embroidery digitizing quality every
              time.
            </p>

            <div className="grid grid-cols-2 gap-px bg-[#222222] border border-[#222222]">
              {[
                { value: "1500+", label: "Projects" },
                { value: "800+",  label: "Clients"  },
              ].map((stat) => (
                <div key={stat.label} className="bg-[#111111] py-8 text-center">
                  <p className="text-4xl font-black text-[#e8651a] tracking-tight leading-none">
                    {stat.value}
                  </p>
                  <p className="text-[11px] font-semibold text-[#888888] uppercase tracking-widest mt-2">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW WE WORK ───────────────────────────────────────────── */}
      <section className="px-6 md:px-20 py-24 border-b border-[#222222]">
        <div className="text-center mb-14">
          <p className="text-[11px] font-bold tracking-[3px] uppercase text-[#e8651a] mb-3">
            How We Work
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white font-serif">
            Simple. Fast. Reliable.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 relative">
          {/* connecting line — desktop */}
          <div className="hidden md:block absolute top-9 left-[12%] right-[12%] h-px bg-gradient-to-r from-transparent via-[#e8651a] to-transparent" />

          {steps.map((step) => (
            <div key={step.number} className="text-center relative">
              <div className="flex justify-center mb-7">
                <div className="relative z-10 w-[72px] h-[72px] rounded-full border-2 border-[#e8651a] bg-[#0a0a0a] flex items-center justify-center text-[#e8651a] text-sm font-extrabold tracking-wide">
                  {step.number}
                </div>
              </div>
              <p className="text-[15px] font-bold text-white mb-3">{step.title}</p>
              <p className="text-[13px] leading-[1.7] text-[#888888]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────────── */}
      <section className="relative bg-[#111111] px-6 md:px-20 py-24 text-center overflow-hidden">
        <div
          aria-hidden
          className="absolute -bottom-48 left-1/2 -translate-x-1/2 w-[600px] h-[600px] pointer-events-none"
          style={{
            background:
              "radial-gradient(circle,rgba(232,101,26,0.12) 0%,transparent 65%)",
          }}
        />

        <p className="relative text-[11px] font-bold tracking-[3px] uppercase text-[#e8651a] mb-4">
          Ready to Start?
        </p>
        <h2 className="relative text-3xl md:text-5xl font-bold text-white mb-4 font-serif">
          Start Your Project Today
        </h2>
        <p className="relative text-[15px] text-[#888888] mb-10">
          Let&apos;s create high-quality embroidery files for your brand.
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
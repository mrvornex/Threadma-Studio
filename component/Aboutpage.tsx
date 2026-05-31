// app/about/page.tsx  (Next.js 13+ App Router)
// Requires Tailwind CSS v3+ configured in your project

import Link from "next/link";

// ── Types ────────────────────────────────────────────────────────────────────

interface Stat   { value: string; label: string }
interface Step   { number: string; title: string; description: string }
interface Offer  { icon: string; title: string; subtitle: string }
interface Reason { text: string }

// ── Data ─────────────────────────────────────────────────────────────────────

const stats: Stat[] = [
  { value: "1500+", label: "Projects Completed" },
  { value: "800+",  label: "Happy Clients"       },
  { value: "7+",    label: "Years Experience"    },
  { value: "99%",   label: "Design Accuracy"     },
];

const steps: Step[] = [
  { number: "01", title: "Understanding Design", description: "We carefully analyze your artwork, logo, or idea before starting."    },
  { number: "02", title: "Digitizing",           description: "Our experts convert your design into embroidery-ready format."         },
  { number: "03", title: "Quality Check",        description: "We test stitch quality, density, and compatibility."                  },
  { number: "04", title: "Final Delivery",       description: "You receive optimized files ready for production."                    },
];

const offers: Offer[] = [
  { icon: "◈", title: "Vector Art",        subtitle: "To Stitch"  },
  { icon: "⊞", title: "All Formats",       subtitle: "Available"  },
  { icon: "✦", title: "Clean & Optimized", subtitle: "Digitizing" },
  { icon: "◉", title: "Expert",            subtitle: "Digitizers" },
];

const reasons: Reason[] = [
  { text: "High-quality stitch accuracy"     },
  { text: "Fast turnaround time"             },
  { text: "All embroidery formats supported" },
  { text: "Affordable pricing"               },
];

// ── Page ─────────────────────────────────────────────────────────────────────

export default function AboutPage() {
  return (
    <div className="bg-[#0a0a0a] text-[#f0f0f0] min-h-screen font-sans">

      {/* ── HERO ──────────────────────────────────────────────────── */}
      <section className="relative bg-[#111111] border-b border-[#222222] px-6 md:px-20 py-20 overflow-hidden">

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
            background: "radial-gradient(circle,rgba(232,101,26,0.18) 0%,transparent 70%)",
          }}
        />

        <div className="relative max-w-3xl">
          <p className="flex items-center gap-3 text-[11px] font-bold tracking-[3px] uppercase text-[#e8651a] mb-6">
            <span className="block w-8 h-[2px] bg-[#e8651a]" />
            About Us
          </p>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight text-white mb-7 font-serif">
            Crafting Stitches <br />
            <em className="italic text-[#e8651a]">With Precision.</em>
          </h1>

          <p className="text-base leading-relaxed text-[#888888] max-w-xl">
            We are a professional embroidery digitizing studio focused on turning
            creative ideas into production-ready stitch files. Precision, quality,
            and consistency define our work.
          </p>
        </div>
      </section>

      {/* ── STATS BAR ─────────────────────────────────────────────── */}
      <div className="bg-[#e8651a] grid grid-cols-2 md:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`py-8 text-center ${i < stats.length - 1 ? "border-r border-black/15" : ""}`}
          >
            <p className="text-4xl font-black text-white tracking-tight leading-none">
              {s.value}
            </p>
            <p className="text-[11px] font-semibold text-white/75 uppercase tracking-widest mt-2">
              {s.label}
            </p>
          </div>
        ))}
      </div>

      {/* ── OUR STORY ─────────────────────────────────────────────── */}
      <section className="px-6 md:px-20 py-24 border-b border-[#222222] grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

        {/* text */}
        <div>
          <p className="text-[11px] font-bold tracking-[3px] uppercase text-[#e8651a] mb-4">
            Our Story
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white leading-snug mb-6 font-serif">
            Built on Craft, <br /> Driven by Quality
          </h2>
          <p className="text-sm leading-[1.9] text-[#888888] mb-4">
            Threadma Studio started with a simple goal: make embroidery digitizing
            more reliable and accessible. Over the years, we have worked with
            brands, small businesses, and designers worldwide, helping them bring
            their artwork to life with precision stitching files.
          </p>
          <p className="text-sm leading-[1.9] text-[#888888]">
            We believe good digitizing is not just software work — it is craft,
            patience, and understanding fabric behavior.
          </p>
        </div>

        {/* card */}
        <div className="relative bg-[#111111] border border-[#222222] p-10 overflow-hidden">
          <span className="absolute top-0 left-0 w-1 h-full bg-[#e8651a]" />
          <p className="text-[11px] font-bold tracking-[2px] uppercase text-[#e8651a] mb-7">
            Why Choose Us?
          </p>
          <ul className="flex flex-col gap-4">
            {reasons.map((r) => (
              <li key={r.text} className="flex items-center gap-4 text-sm text-[#f0f0f0]">
                <span className="flex items-center justify-center w-7 h-7 rounded-full border border-[#e8651a] bg-[#e8651a]/10 text-[#e8651a] text-xs font-bold shrink-0">
                  ✓
                </span>
                {r.text}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── WHAT WE OFFER ─────────────────────────────────────────── */}
      <section className="bg-[#111111] px-6 md:px-20 py-24 border-b border-[#222222]">
        <div className="text-center mb-14">
          <p className="text-[11px] font-bold tracking-[3px] uppercase text-[#e8651a] mb-3">
            What We Offer
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white font-serif">
            Our Core Capabilities
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 border border-[#222222] divide-x divide-y md:divide-y-0 divide-[#222222]">
          {offers.map((o) => (
            <div
              key={o.title}
              className="bg-[#161616] hover:bg-[#111111] transition-colors duration-200 p-10 text-center"
            >
              <span className="block text-4xl text-[#e8651a] mb-5">{o.icon}</span>
              <p className="text-base font-bold text-white mb-1">{o.title}</p>
              <p className="text-[11px] text-[#888888] uppercase tracking-widest">
                {o.subtitle}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── PROCESS ───────────────────────────────────────────────── */}
      <section className="px-6 md:px-20 py-24 border-b border-[#222222]">
        <div className="text-center mb-14">
          <p className="text-[11px] font-bold tracking-[3px] uppercase text-[#e8651a] mb-3">
            Our Process
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white font-serif">
            How We Work
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 relative">
          {/* connecting line — desktop only */}
          <div className="hidden md:block absolute top-9 left-[12%] right-[12%] h-px bg-gradient-to-r from-transparent via-[#e8651a] to-transparent" />

          {steps.map((step) => (
            <div key={step.number} className="text-center relative">
              <div className="flex justify-center mb-7">
                <div className="relative z-10 w-[72px] h-[72px] rounded-full border-2 border-[#e8651a] bg-[#111111] flex items-center justify-center text-[#e8651a] text-sm font-extrabold tracking-wide">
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
            background: "radial-gradient(circle,rgba(232,101,26,0.12) 0%,transparent 65%)",
          }}
        />

        <p className="relative text-[11px] font-bold tracking-[3px] uppercase text-[#e8651a] mb-4">
          Ready to Work With Us?
        </p>
        <h2 className="relative text-3xl md:text-5xl font-bold text-white mb-4 font-serif">
          Let&apos;s Bring Your Ideas to Life
        </h2>
        <p className="relative text-[15px] text-[#888888] mb-10">
          Turn your artwork into professional embroidery designs with us.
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
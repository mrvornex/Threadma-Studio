// app/pricing/page.tsx  (Next.js 13+ App Router)
// Requires Tailwind CSS v3+ configured in your project

import Link from "next/link";

// ── Types ────────────────────────────────────────────────────────────────────

interface Plan {
  name: string;
  price: string;
  subtitle: string;
  features: string[];
  highlighted: boolean;
  badge?: string;
}

interface FaqItem {
  question: string;
  answer: string;
}

interface PricingFactor {
  icon: string;
  label: string;
}

// ── Data ─────────────────────────────────────────────────────────────────────

const plans: Plan[] = [
  {
    name: "Basic",
    price: "$5 – $10",
    subtitle: "Simple designs and small logos",
    highlighted: false,
    features: [
      "Basic embroidery digitizing",
      "Standard stitch quality",
      "1 revision included",
      "24–48 hour delivery",
    ],
  },
  {
    name: "Standard",
    price: "$10 – $25",
    subtitle: "Most popular for business use",
    highlighted: true,
    badge: "Most Popular",
    features: [
      "High-quality digitizing",
      "Better stitch optimization",
      "2 revisions included",
      "Fast delivery (12–24 hours)",
    ],
  },
  {
    name: "Premium",
    price: "$25+",
    subtitle: "Complex and detailed designs",
    highlighted: false,
    features: [
      "Advanced embroidery digitizing",
      "Complex stitch handling",
      "Unlimited revisions",
      "Priority delivery",
    ],
  },
];

const factors: PricingFactor[] = [
  { icon: "◈", label: "Design complexity"  },
  { icon: "◉", label: "Stitch density"     },
  { icon: "⊞", label: "Size of artwork"    },
  { icon: "✦", label: "Urgency of delivery"},
];

const faqs: FaqItem[] = [
  {
    question: "How is pricing calculated?",
    answer:
      "Pricing depends on design complexity, stitch density, and size of artwork. Simple logos cost less while detailed or large designs cost more.",
  },
  {
    question: "Do you offer bulk discounts?",
    answer:
      "Yes, we offer discounts for bulk orders and long-term clients. Contact us to discuss a custom deal tailored to your volume.",
  },
  {
    question: "What file formats do you deliver?",
    answer:
      "We provide DST, PES, EXP, EMB and all other major embroidery formats. Just let us know what your machine requires.",
  },
  {
    question: "Can I request a revision?",
    answer:
      "Absolutely. Every plan includes at least one revision. Premium clients get unlimited revisions until they are fully satisfied.",
  },
];

// ── Shared UI ────────────────────────────────────────────────────────────────

function SectionEyebrow({ text }: { text: string }) {
  return (
    <p className="flex items-center justify-center gap-3 text-[11px] font-bold tracking-[3px] uppercase text-[#e8651a] mb-3">
      <span className="block w-6 h-[2px] bg-[#e8651a]" />
      {text}
      <span className="block w-6 h-[2px] bg-[#e8651a]" />
    </p>
  );
}

// ── Page ─────────────────────────────────────────────────────────────────────

export default function PricingPage() {
  return (
    <div className="bg-[#0a0a0a] text-[#f0f0f0] min-h-screen font-sans">

      {/* ── HERO ──────────────────────────────────────────────────── */}
      <section className="relative bg-[#111111] border-b border-[#222222] px-6 md:px-20 py-28 overflow-hidden ">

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

        {/* centre glow */}
        <div
          aria-hidden
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse,rgba(232,101,26,0.15) 0%,transparent 70%)",
          }}
        />

        <div className="relative">
          <p className="flex gap-3 text-[11px] font-bold tracking-[3px] uppercase text-[#e8651a] mb-6">
            <span className="block w-8 h-[2px] bg-[#e8651a]" />
            Pricing
            <span className="block w-8 h-[2px] bg-[#e8651a]" />
          </p>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight text-white mb-7 font-serif">
            Simple{" "}
            <em className="italic text-[#e8651a]">Pricing</em>
          </h1>

          <p className="text-base leading-relaxed text-[#888888] max-w-lg">
            Transparent pricing based on design complexity. No hidden charges —
            only pay for what you need.
          </p>
        </div>
      </section>

      {/* ── PRICING CARDS ─────────────────────────────────────────── */}
      <section className="px-6 md:px-20 py-24 border-b border-[#222222]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#222222] border border-[#222222] max-w-5xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col p-10 transition-colors duration-300 ${
                plan.highlighted
                  ? "bg-[#161010]"
                  : "bg-[#0f0f0f] hover:bg-[#131313]"
              }`}
            >
              {/* top orange bar for highlighted */}
              {plan.highlighted && (
                <span className="absolute top-0 left-0 w-full h-[3px] bg-[#e8651a]" />
              )}

              {/* badge */}
              {plan.badge && (
                <span className="inline-block self-start text-[10px] font-bold tracking-[2px] uppercase text-[#e8651a] border border-[#e8651a]/40 px-3 py-1 mb-6">
                  {plan.badge}
                </span>
              )}

              {!plan.badge && <div className="mb-[42px]" />}

              {/* plan name */}
              <p className="text-[11px] font-bold tracking-[3px] uppercase text-[#888888] mb-3">
                {plan.name}
              </p>

              {/* price */}
              <p
                className={`text-4xl md:text-5xl font-black leading-none mb-3 ${
                  plan.highlighted ? "text-[#e8651a]" : "text-white"
                }`}
              >
                {plan.price}
              </p>

              {/* subtitle */}
              <p className="text-sm text-[#666666] mb-8 border-b border-[#222222] pb-8">
                {plan.subtitle}
              </p>

              {/* features */}
              <ul className="flex flex-col gap-4 mb-10 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-[#cccccc]">
                    <span
                      className={`mt-1 w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 ${
                        plan.highlighted
                          ? "bg-[#e8651a] text-white"
                          : "border border-[#e8651a]/50 text-[#e8651a]"
                      }`}
                    >
                      ✓
                    </span>
                    {f}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Link
                href="/contact"
                className={`text-center text-[12px] font-bold tracking-widest uppercase px-6 py-4 transition-all duration-200 ${
                  plan.highlighted
                    ? "bg-[#e8651a] text-white hover:bg-[#cf5915]"
                    : "border border-[#e8651a]/40 text-[#e8651a] hover:bg-[#e8651a] hover:text-white"
                }`}
              >
                Choose Plan
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* ── WHAT AFFECTS PRICING ──────────────────────────────────── */}
      <section className="px-6 md:px-20 py-24 bg-[#111111] border-b border-[#222222]">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

          {/* left */}
          <div>
            <p className="text-[11px] font-bold tracking-[3px] uppercase text-[#e8651a] mb-4">
              Pricing Factors
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-white leading-snug mb-6 font-serif">
              What Affects <br /> Pricing?
            </h2>
            <p className="text-sm leading-[1.9] text-[#888888]">
              Every design is different, so pricing depends on several technical
              factors. We always provide honest quotes based on your exact
              requirements — no hidden fees, no surprises.
            </p>
          </div>

          {/* right — factor cards */}
          <div className="grid grid-cols-2 gap-px bg-[#222222] border border-[#222222]">
            {factors.map((f) => (
              <div
                key={f.label}
                className="bg-[#0f0f0f] hover:bg-[#141414] transition-colors duration-200 p-8 text-center"
              >
                <span className="block text-3xl text-[#e8651a] mb-4">{f.icon}</span>
                <p className="text-sm font-semibold text-[#cccccc]">{f.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* transparent pricing banner */}
        <div className="max-w-5xl mx-auto mt-10 relative bg-[#0f0f0f] border border-[#222222] p-8 overflow-hidden">
          <span className="absolute top-0 left-0 w-1 h-full bg-[#e8651a]" />
          <p className="text-[11px] font-bold tracking-[2px] uppercase text-[#e8651a] mb-2">
            Fair & Transparent
          </p>
          <p className="text-sm leading-[1.8] text-[#888888]">
            We always provide honest quotes based on your exact requirements.
            No hidden fees, no surprises — just straightforward pricing you can
            trust.
          </p>
        </div>
      </section>

      {/* ── FAQ ───────────────────────────────────────────────────── */}
      <section className="px-6 md:px-20 py-24 border-b border-[#222222]">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-14">
            <SectionEyebrow text="FAQ" />
            <h2 className="text-3xl md:text-4xl font-bold text-white font-serif">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="flex flex-col gap-px bg-[#222222] border border-[#222222]">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-[#0f0f0f] p-8 group hover:bg-[#131313] transition-colors duration-200">
                <div className="flex items-start gap-5">
                  <span className="text-[#e8651a] font-black text-lg shrink-0 mt-0.5">Q</span>
                  <div>
                    <p className="text-[15px] font-bold text-white mb-3">
                      {faq.question}
                    </p>
                    <p className="text-sm leading-[1.8] text-[#888888]">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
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
          Not Sure Which Plan?
        </p>
        <h2 className="relative text-3xl md:text-5xl font-bold text-white mb-4 font-serif">
          Need a Custom Quote?
        </h2>
        <p className="relative text-[15px] text-[#888888] mb-10">
          Send us your design and get a personalized price within hours.
        </p>

        <div className="relative flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/get-a-quote"
            className="inline-flex items-center gap-3 bg-[#e8651a] hover:bg-[#cf5915] hover:-translate-y-0.5 text-white text-[13px] font-bold tracking-widest uppercase px-10 py-4 transition-all duration-200"
          >
            Get a Quote <span className="text-base">→</span>
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 border border-[#444444] hover:border-[#e8651a] text-[#aaaaaa] hover:text-[#e8651a] text-[13px] font-bold tracking-widest uppercase px-10 py-4 transition-all duration-200"
          >
            Contact Us
          </Link>
        </div>
      </section>

    </div>
  );
}
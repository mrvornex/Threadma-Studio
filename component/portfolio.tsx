"use client";

// app/portfolio/page.tsx  (Next.js 13+ App Router)
// Requires Tailwind CSS v3+ configured in your project

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

// ── Types ─────────────────────────────────────────────────────────────────────

type Category = "All" | "Logo" | "Embroidery" | "Vector" | "Branding";

interface PortfolioItem {
  id: number;
  title: string;
  category: Exclude<Category, "All">;
  image: string;
  description: string;
}

// ── Data ─────────────────────────────────────────────────────────────────────
// Replace image paths with your actual portfolio images

const portfolioItems: PortfolioItem[] = [
  {
    id: 1,
    title: "Logo Digitizing",
    category: "Logo",
    image: "/portfolio/logo1.jpg",
    description: "Corporate logo converted to precise stitch file",
  },
  {
    id: 2,
    title: "Cap Embroidery",
    category: "Embroidery",
    image: "/portfolio/logo1.jpg",
    description: "Structured cap with 3D puff embroidery design",
  },
  {
    id: 3,
    title: "Vector Conversion",
    category: "Vector",
    image: "/portfolio/logo1.jpg",
    description: "Raster to clean scalable vector artwork",
  },
  {
    id: 4,
    title: "Jacket Back Design",
    category: "Embroidery",
    image: "/portfolio/logo1.jpg",
    description: "Large back design with multi-color thread work",
  },
  {
    id: 5,
    title: "Brand Identity",
    category: "Branding",
    image: "/portfolio/logo1.jpg",
    description: "Full brand identity with embroidery-ready assets",
  },
  {
    id: 6,
    title: "T-Shirt Logo",
    category: "Logo",
    image: "/portfolio/logo1.jpg",
    description: "Left-chest logo optimized for jersey fabric",
  },
  {
    id: 7,
    title: "Custom Patch",
    category: "Embroidery",
    image: "/portfolio/logo1.jpg",
    description: "Iron-on patch with merrowed border finish",
  },
  {
    id: 8,
    title: "Vector Artwork",
    category: "Vector",
    image: "/portfolio/logo1.jpg",
    description: "Detailed illustration redrawn in vector format",
  },
];

const categories: Category[] = ["All", "Logo", "Embroidery", "Vector", "Branding"];

const categoryColors: Record<Exclude<Category, "All">, string> = {
  Logo:       "bg-blue-500/10 text-blue-400 border-blue-500/30",
  Embroidery: "bg-[#e8651a]/10 text-[#e8651a] border-[#e8651a]/30",
  Vector:     "bg-purple-500/10 text-purple-400 border-purple-500/30",
  Branding:   "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
};

// ── Placeholder image component (used when real images aren't available) ──────

function PlaceholderImage({ title, category }: { title: string; category: string }) {
  const icons: Record<string, string> = {
    Logo:       "◈",
    Embroidery: "✦",
    Vector:     "⊞",
    Branding:   "◉",
  };
  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-[#161616] gap-3">
      <span className="text-5xl text-[#e8651a]/40">{icons[category] ?? "◈"}</span>
      <span className="text-xs text-[#444] text-center px-4">{title}</span>
    </div>
  );
}

// ── Page ─────────────────────────────────────────────────────────────────────

export default function PortfolioPage() {
  const [active, setActive] = useState<Category>("All");
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const filtered =
    active === "All"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === active);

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
            Our Work
          </p>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight text-white mb-7 font-serif">
            Our{" "}
            <em className="italic text-[#e8651a]">Portfolio</em>
          </h1>

          <p className="text-base leading-relaxed text-[#888888] max-w-xl">
            A showcase of our embroidery digitizing, vector conversion, and
            branding work delivered for clients worldwide.
          </p>
        </div>

        {/* stats row */}
        <div className="relative mt-12 flex flex-wrap gap-10">
          {[
            { value: "1500+", label: "Projects Done"  },
            { value: "800+",  label: "Happy Clients"  },
            { value: "4",     label: "Service Types"  },
          ].map((s) => (
            <div key={s.label}>
              <p className="text-3xl font-black text-[#e8651a] leading-none">{s.value}</p>
              <p className="text-[11px] font-semibold text-[#666] uppercase tracking-widest mt-1">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── FILTER TABS + GRID ────────────────────────────────────── */}
      <section className="px-6 md:px-20 py-20 border-b border-[#222222]">

        {/* Filter tabs */}
        <div className="flex flex-wrap gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`text-[11px] font-bold tracking-[2px] uppercase px-5 py-2.5 border transition-all duration-200 ${
                active === cat
                  ? "bg-[#e8651a] border-[#e8651a] text-white"
                  : "border-[#333333] text-[#888888] hover:border-[#e8651a]/50 hover:text-[#e8651a]"
              }`}
            >
              {cat}
              {cat === "All" && (
                <span className="ml-2 text-[10px] opacity-60">
                  ({portfolioItems.length})
                </span>
              )}
              {cat !== "All" && (
                <span className="ml-2 text-[10px] opacity-60">
                  ({portfolioItems.filter((i) => i.category === cat).length})
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#222222] border border-[#222222]">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="relative bg-[#0f0f0f] overflow-hidden group cursor-pointer"
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* image area */}
              <div className="relative w-full aspect-square overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => {
                    // hide broken img so placeholder shows
                    (e.target as HTMLImageElement).style.display = "none";
                  }}
                />
                {/* Placeholder behind image */}
                <PlaceholderImage title={item.title} category={item.category} />

                {/* Overlay on hover */}
                <div
                  className={`absolute inset-0 bg-[#0a0a0a]/80 flex flex-col items-center justify-center gap-3 transition-opacity duration-300 ${
                    hoveredId === item.id ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <span className="text-4xl text-[#e8651a]">
                    {{
                      Logo:       "◈",
                      Embroidery: "✦",
                      Vector:     "⊞",
                      Branding:   "◉",
                    }[item.category]}
                  </span>
                  <p className="text-sm font-bold text-white text-center px-4">
                    {item.title}
                  </p>
                  <p className="text-[12px] text-[#888] text-center px-6 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* card footer */}
              <div className="p-5 flex items-center justify-between border-t border-[#1e1e1e]">
                <p className="text-sm font-semibold text-[#e0e0e0]">{item.title}</p>
                <span
                  className={`text-[10px] font-bold tracking-[1.5px] uppercase border px-2.5 py-1 ${
                    categoryColors[item.category]
                  }`}
                >
                  {item.category}
                </span>
              </div>

              {/* top accent on hover */}
              <span className="absolute top-0 left-0 w-0 group-hover:w-full h-[2px] bg-[#e8651a] transition-all duration-500" />
            </div>
          ))}
        </div>

        {/* empty state */}
        {filtered.length === 0 && (
          <div className="text-center py-20 text-[#444]">
            <p className="text-4xl mb-4">◈</p>
            <p className="text-sm">No items in this category yet.</p>
          </div>
        )}
      </section>

      {/* ── PROCESS STRIP ─────────────────────────────────────────── */}
      <section className="bg-[#111111] border-b border-[#222222] px-6 md:px-20 py-16">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-px bg-[#222222] border border-[#222222]">
          {[
            { icon: "◈", label: "Embroidery Digitizing" },
            { icon: "⊞", label: "Logo Digitizing"       },
            { icon: "✦", label: "Patches Digitizing"    },
            { icon: "◉", label: "Vector Art"            },
          ].map((s) => (
            <div
              key={s.label}
              className="bg-[#0f0f0f] hover:bg-[#141414] transition-colors duration-200 px-8 py-7 text-center"
            >
              <span className="block text-2xl text-[#e8651a] mb-3">{s.icon}</span>
              <p className="text-[12px] font-semibold text-[#aaa] tracking-wide">{s.label}</p>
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
          Like What You See?
        </p>
        <h2 className="relative text-3xl md:text-5xl font-bold text-white mb-4 font-serif">
          Want Something Like This?
        </h2>
        <p className="relative text-[15px] text-[#888888] mb-10">
          Let&apos;s create professional embroidery designs for your brand.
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
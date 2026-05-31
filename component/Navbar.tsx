"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full bg-black border-b border-gray-800">
      <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">

        {/* LEFT SIDE */}
        <div className="flex items-center gap-6">

          {/* LOGO */}
          <div className="flex items-center gap-3 cursor-pointer">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-orange-500 flex items-center justify-center text-white font-bold text-xl sm:text-2xl">
              TH
            </div>

            <div>
              <h1 className="text-white text-lg sm:text-2xl font-bold leading-none">
                Threadma
              </h1>
              <p className="text-white text-xs sm:text-sm mt-1">
                STUDIO
              </p>
            </div>
          </div>

          {/* DESKTOP LINKS */}
          <div className="hidden md:flex items-center gap-8 text-white font-semibold text-sm">
            <Link href="/" className="text-orange-500">HOME</Link>
            <Link href="/services">SERVICES</Link>
            <Link href="/portfolio">PORTFOLIO</Link>
            <Link href="/pricing">PRICING</Link>
            <Link href="/about">ABOUT US</Link>
            <Link href="/contact">CONTACT</Link>
          </div>

        </div>

        {/* RIGHT BUTTON + HAMBURGER */}
        <div className="flex items-center gap-3">

          <Link
            href="/quote"
            className="hidden sm:flex bg-orange-500 hover:bg-orange-600 transition-all text-white px-4 py-2 rounded-lg font-semibold items-center gap-2 text-sm"
          >
            GET A QUOTE <span>→</span>
          </Link>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-white text-2xl"
          >
            ☰
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="md:hidden bg-black border-t border-gray-800 px-4 py-4 flex flex-col gap-4 text-white font-medium">
          <Link href="/">HOME</Link>
          <Link href="/">SERVICES</Link>
          <Link href="/">PORTFOLIO</Link>
          <Link href="/">PRICING</Link>
          <Link href="/about">ABOUT US</Link>
          <Link href="/">CONTACT</Link>

          <button className="bg-orange-500 hover:bg-orange-600 transition-all text-white px-4 py-2 rounded-lg font-semibold mt-2">
            GET A QUOTE →
          </button>
        </div>
      )}
    </nav>
  );
}
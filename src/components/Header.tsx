"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="border-b border-[#D8C79A] bg-[#F8F6F1]">
      <div className="mx-auto max-w-6xl px-6 py-4">
        <div className="flex items-center justify-between">
          {/* לוגו ושם העסק */}
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/logo.png"
              alt="משה לוי חשמל"
              width={55}
              height={55}
              priority
            />

            <div className="text-right">
              <p className="font-bold text-[#B58A1B]">
                משה לוי חשמל
              </p>

              <p className="text-sm text-gray-600">
                חשמלאי ראשי והנדסאי חשמל
              </p>
            </div>
          </Link>

          {/* תפריט מחשב */}
          <nav className="hidden md:block">
            <ul className="flex items-center gap-6 font-medium">
              <li>
                <Link
                  href="/"
                  className="transition hover:text-[#B58A1B]"
                >
                  בית
                </Link>
              </li>

              <li>
                <Link
                  href="/services"
                  className="transition hover:text-[#B58A1B]"
                >
                  שירותים
                </Link>
              </li>

              <li>
                <Link
                  href="/areas"
                  className="transition hover:text-[#B58A1B]"
                >
                  אזורי שירות
                </Link>
              </li>

              <li>
                <Link
                  href="/about"
                  className="transition hover:text-[#B58A1B]"
                >
                  אודות
                </Link>
              </li>

              <li>
                <Link
                  href="/contact"
                  className="transition hover:text-[#B58A1B]"
                >
                  צור קשר
                </Link>
              </li>
            </ul>
          </nav>

          {/* כפתור מובייל */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg border border-[#D8C79A] bg-white px-4 py-2 text-2xl md:hidden"
            aria-label={menuOpen ? "סגירת תפריט" : "פתיחת תפריט"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>

        {/* תפריט מובייל */}
        {menuOpen && (
          <nav className="mt-3 border-t border-[#E5D7AE] pt-2 md:hidden">
            <ul className="flex flex-col text-right font-medium">
              <li>
                <Link
                  href="/"
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-lg px-3 py-2.5 transition hover:bg-white hover:text-[#B58A1B]"
                >
                  בית
                </Link>
              </li>

              <li>
                <Link
                  href="/services"
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-lg px-3 py-2.5 transition hover:bg-white hover:text-[#B58A1B]"
                >
                  שירותים
                </Link>
              </li>

              <li>
                <Link
                  href="/areas"
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-lg px-3 py-2.5 transition hover:bg-white hover:text-[#B58A1B]"
                >
                  אזורי שירות
                </Link>
              </li>

              <li>
                <Link
                  href="/about"
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-lg px-3 py-2.5 transition hover:bg-white hover:text-[#B58A1B]"
                >
                  אודות
                </Link>
              </li>

              <li>
                <Link
                  href="/contact"
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-lg px-3 py-2.5 transition hover:bg-white hover:text-[#B58A1B]"
                >
                  צור קשר
                </Link>
              </li>
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}
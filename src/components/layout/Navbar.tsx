"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { navLinks, siteConfig } from "@/data/site";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b-2 border-brand-plum/20 bg-brand-teal-dark/95 text-white backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-white"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border-2 border-brand-plum bg-brand-gold text-sm font-extrabold text-brand-plum shadow-[0_2px_0_var(--brand-plum)]">
            IK
          </span>
          <span>{siteConfig.name}</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-white/85 transition-colors hover:text-brand-gold"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/coming-soon"
            className="rounded-xl border-2 border-brand-plum bg-brand-pink px-4 py-1.5 text-sm font-bold text-white shadow-[0_3px_0_var(--brand-plum)] transition-transform hover:-translate-y-0.5"
          >
            Info ILITS 2027
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg p-2 text-white hover:bg-white/10 md:hidden"
          aria-label={isOpen ? "Tutup menu" : "Buka menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {isOpen && (
        <div className="border-t border-white/15 bg-brand-teal-dark px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="rounded-md px-2 py-1.5 text-sm font-medium text-white/90 hover:bg-white/10"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/coming-soon"
              onClick={() => setIsOpen(false)}
              className="mt-1 inline-flex justify-center rounded-xl border-2 border-brand-plum bg-brand-pink px-4 py-2 text-sm font-bold text-white shadow-[0_3px_0_var(--brand-plum)]"
            >
              Info ILITS 2027
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

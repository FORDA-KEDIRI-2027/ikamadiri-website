import type { ReactNode } from "react";
import Link from "next/link";
import { siteConfig } from "@/data/site";

interface PosterFrameProps {
  badge?: string;
  children: ReactNode;
}

export function PosterFrame({
  badge = `${siteConfig.collaboration} × IKAMADIRI`,
  children,
}: PosterFrameProps) {
  return (
    <div className="fixed inset-0 z-50 flex min-h-dvh flex-col justify-between overflow-x-hidden overflow-y-auto bg-[radial-gradient(circle_at_50%_35%,#1498a6_0%,#0f7e8a_48%,#095059_100%)] text-white">
      {/* Subtle dot-grid pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.55) 1.5px, transparent 1.5px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* Floating 4-point sparkles */}
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="pointer-events-none absolute top-[22%] left-[12%] h-6 w-6 text-brand-pink drop-shadow-[0_2px_0_var(--brand-plum)]"
        fill="currentColor"
      >
        <path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4L12 2z" />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="pointer-events-none absolute top-[26%] right-[14%] h-7 w-7 text-brand-gold drop-shadow-[0_2px_0_var(--brand-plum)]"
        fill="currentColor"
      >
        <path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4L12 2z" />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="pointer-events-none absolute bottom-[26%] left-[18%] h-5 w-5 text-brand-sky opacity-85"
        fill="currentColor"
      >
        <path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4L12 2z" />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="pointer-events-none absolute right-[18%] bottom-[22%] h-6 w-6 text-brand-pink-soft opacity-80"
        fill="currentColor"
      >
        <path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4L12 2z" />
      </svg>

      {/* Top centered floating pill */}
      <header className="relative z-10 flex justify-center px-4 pt-6 sm:pt-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 rounded-full border-2 border-brand-plum bg-brand-cream px-5 py-2 shadow-[0_4px_0_var(--brand-plum)] transition-transform hover:-translate-y-0.5"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 36 26"
            className="h-5 w-7 text-brand-gold drop-shadow-[0_1px_0_var(--brand-plum)]"
            fill="currentColor"
          >
            <rect x="4" y="20" width="28" height="4" rx="1.5" />
            <rect x="8" y="8" width="20" height="12" rx="1.5" />
            <rect x="12" y="4" width="12" height="4" rx="1" />
          </svg>
          <span className="font-display text-xs font-bold tracking-wide text-brand-plum uppercase sm:text-sm">
            {badge}
          </span>
        </Link>
      </header>

      {/* Center hero stage */}
      <main className="relative z-10 mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center px-4 py-10 text-center sm:px-6">
        {children}
      </main>

      {/* Bottom layered waves + subtle footer note */}
      <div className="relative z-10">
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="pointer-events-none block h-14 w-full sm:h-20"
        >
          <path
            d="M0,48 C320,105 620,0 960,56 C1180,92 1340,42 1440,28 L1440,120 L0,120 Z"
            fill="rgba(9, 80, 89, 0.55)"
          />
          <path
            d="M0,74 C280,24 640,115 1020,60 C1240,28 1360,64 1440,56 L1440,120 L0,120 Z"
            fill="#073d44"
          />
        </svg>
        <div className="bg-[#073d44] px-4 pb-4 text-center text-xs text-white/65">
          © {siteConfig.year} {siteConfig.name} × {siteConfig.collaboration}
        </div>
      </div>
    </div>
  );
}

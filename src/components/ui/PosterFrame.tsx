import type { ReactNode } from "react";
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
    <section className="relative flex flex-1 items-center justify-center overflow-hidden bg-brand-teal px-4 py-12 sm:px-6 sm:py-16">
      {/* Subtle decorative background blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-white/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-brand-pink/20 blur-3xl"
      />

      <div className="relative w-full max-w-3xl">
        {/* Outer Pink Poster Card */}
        <div className="ikamadiri-sunburst relative overflow-hidden rounded-[2rem] border-[5px] border-brand-pink p-6 shadow-[0_12px_0_var(--brand-plum)] sm:p-10">
          {/* Decorative Corner Motifs (ITS Gear & Kawung-inspired circles) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 80 80"
            className="pointer-events-none absolute -top-3 -right-3 h-24 w-24 text-brand-pink/25"
            fill="currentColor"
          >
            <circle cx="40" cy="40" r="24" />
            <circle cx="40" cy="8" r="8" />
            <circle cx="40" cy="72" r="8" />
            <circle cx="8" cy="40" r="8" />
            <circle cx="72" cy="40" r="8" />
          </svg>
          <svg
            aria-hidden="true"
            viewBox="0 0 80 80"
            className="pointer-events-none absolute -bottom-4 -left-4 h-24 w-24 text-brand-teal/15"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
          >
            <circle cx="28" cy="40" r="14" />
            <circle cx="52" cy="40" r="14" />
            <circle cx="40" cy="28" r="14" />
            <circle cx="40" cy="52" r="14" />
          </svg>

          {/* Top Header: Simpang Lima Gumul emblem + Sky-Blue Pill */}
          <div className="relative z-10 flex flex-col items-center text-center">
            <svg
              aria-hidden="true"
              viewBox="0 0 64 44"
              className="mb-2 h-10 w-14 text-brand-gold drop-shadow-[0_2px_0_var(--brand-plum)]"
              fill="currentColor"
            >
              {/* Stylized Simpang Lima Gumul silhouette */}
              <rect x="8" y="34" width="48" height="6" rx="2" />
              <rect x="14" y="14" width="36" height="20" rx="2" />
              <rect x="20" y="8" width="24" height="6" rx="1.5" />
              <path
                d="M27 34V22a5 5 0 0 1 10 0v12H27Z"
                fill="var(--brand-plum)"
                opacity="0.35"
              />
            </svg>

            <span className="inline-flex items-center rounded-full border-2 border-sky-500 bg-brand-sky px-5 py-1 font-display text-xs font-bold tracking-wider text-brand-plum uppercase shadow-[0_3px_0_#0284c7] sm:text-sm">
              {badge}
            </span>
          </div>

          <div className="relative z-10 mt-5">{children}</div>
        </div>
      </div>
    </section>
  );
}

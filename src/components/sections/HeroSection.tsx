import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import { siteConfig } from "@/data/site";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-slate-950 px-4 py-20 text-white sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-semibold tracking-wide text-brand-accent">
            <Calendar className="h-3.5 w-3.5" />
            {siteConfig.name} × {siteConfig.collaboration}
          </span>

          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            {siteConfig.tagline}
          </h1>

          <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
            {siteConfig.description}
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="#acara"
              className="inline-flex items-center gap-2 rounded-full bg-brand-accent px-6 py-3 text-sm font-bold text-slate-950 transition-opacity hover:opacity-90"
            >
              Lihat Rangkaian Acara
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="#its"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Kenali Kampus ITS
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

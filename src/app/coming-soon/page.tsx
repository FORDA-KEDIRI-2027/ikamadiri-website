import type { Metadata } from "next";
import { AtSign, Mail, Sparkles } from "lucide-react";
import { PosterFrame } from "@/components/ui/PosterFrame";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Coming Soon",
  description: `Website resmi ${siteConfig.name} × ${siteConfig.collaboration} sedang disiapkan.`,
};

export default function ComingSoonPage() {
  return (
    <PosterFrame badge={`${siteConfig.collaboration} × ${siteConfig.name}`}>
      <div className="flex flex-col items-center space-y-5">
        <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-brand-plum bg-brand-pink px-4 py-1 text-xs font-bold tracking-wide text-white shadow-[0_3px_0_var(--brand-plum)]">
          <Sparkles className="h-3.5 w-3.5" />
          {siteConfig.fullName}
        </span>

        <h1 className="font-display text-5xl font-bold tracking-tight text-brand-gold drop-shadow-[0_6px_0_var(--brand-plum)] sm:text-7xl">
          COMING SOON!
        </h1>

        <div className="space-y-2">
          <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
            Portal Resmi {siteConfig.name} Sedang Disiapkan!
          </h2>
          <p className="mx-auto max-w-lg text-sm leading-relaxed text-white/85 sm:text-base">
            Kami sedang merangkai informasi lengkap seputar{" "}
            <strong className="text-brand-gold">
              {siteConfig.collaboration}
            </strong>
            , jadwal School Visits, dan informasi kampus ITS untuk pelajar{" "}
            {siteConfig.region}.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <a
            href={siteConfig.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border-2 border-brand-plum bg-brand-gold px-6 py-2.5 text-sm font-bold text-brand-plum shadow-[0_4px_0_var(--brand-plum)] transition-transform hover:-translate-y-0.5 active:translate-y-0"
          >
            <AtSign className="h-4 w-4" />
            {siteConfig.instagramHandle}
          </a>

          <a
            href={`mailto:${siteConfig.email}`}
            className="inline-flex items-center gap-2 rounded-full border-2 border-brand-plum bg-brand-cream px-6 py-2.5 text-sm font-bold text-brand-plum shadow-[0_4px_0_var(--brand-plum)] transition-transform hover:-translate-y-0.5 active:translate-y-0"
          >
            <Mail className="h-4 w-4" />
            Hubungi Kami
          </a>
        </div>
      </div>
    </PosterFrame>
  );
}

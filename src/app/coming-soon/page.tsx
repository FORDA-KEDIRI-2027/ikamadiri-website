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
    <PosterFrame badge={`${siteConfig.collaboration} × IKAMADIRI`}>
      <div className="space-y-6 text-center">
        <div className="space-y-2">
          <h1 className="font-display text-4xl font-bold tracking-tight text-brand-gold drop-shadow-[0_3px_0_var(--brand-plum)] sm:text-5xl">
            COMING SOON!
          </h1>
          <div className="mx-auto h-1.5 w-44 rounded-full bg-brand-gold shadow-[0_2px_0_var(--brand-plum)]" />
        </div>

        {/* Inner Cream Card */}
        <div className="rounded-2xl border-[3px] border-brand-pink bg-brand-cream p-6 shadow-[0_6px_0_var(--brand-plum)] sm:p-8">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full bg-brand-pink-soft px-3.5 py-1 text-xs font-bold text-brand-plum">
            <Sparkles className="h-3.5 w-3.5 text-brand-pink" />
            <span>{siteConfig.fullName}</span>
          </div>

          <p className="mt-4 text-base font-medium leading-relaxed text-brand-plum sm:text-lg">
            Kami sedang menyiapkan portal informasi resmi{" "}
            <strong className="font-bold">{siteConfig.name}</strong> bersama{" "}
            <strong className="font-bold">{siteConfig.collaboration}</strong>{" "}
            untuk pelajar {siteConfig.region}.
          </p>

          <p className="mt-2 text-sm text-brand-plum/75">
            Pantau terus informasi rangkaian acara, School Visits, dan TOSN 2027
            lewat kanal resmi kami.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border-2 border-brand-plum bg-brand-pink px-5 py-2.5 text-sm font-bold text-white shadow-[0_4px_0_var(--brand-plum)] transition-transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <AtSign className="h-4 w-4" />
              {siteConfig.instagramHandle}
            </a>

            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-2 rounded-xl border-2 border-brand-plum bg-brand-pink-soft px-5 py-2.5 text-sm font-bold text-brand-plum shadow-[0_4px_0_var(--brand-plum)] transition-transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <Mail className="h-4 w-4" />
              Hubungi Kami
            </a>
          </div>
        </div>
      </div>
    </PosterFrame>
  );
}

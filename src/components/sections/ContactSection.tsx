import { Instagram, Mail } from "lucide-react";
import { siteConfig } from "@/data/site";

export function ContactSection() {
  return (
    <section id="kontak" className="px-4 pb-20 sm:px-6">
      <div className="mx-auto max-w-6xl rounded-3xl bg-brand-primary px-6 py-12 text-white sm:px-12 sm:py-16">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-xl space-y-2">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Punya Pertanyaan Seputar ITS atau ILITS 2027?
            </h2>
            <p className="text-sm text-blue-100 sm:text-base">
              Hubungi tim {siteConfig.name} melalui Instagram atau email resmi
              kami.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-brand-accent px-5 py-2.5 text-sm font-bold text-slate-950 transition-opacity hover:opacity-90"
            >
              <Instagram className="h-4 w-4" />
              {siteConfig.instagramHandle}
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              <Mail className="h-4 w-4" />
              Email Kami
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

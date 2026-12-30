import Link from "next/link";
import { AtSign, Mail, MapPin } from "lucide-react";
import { navLinks, siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t-2 border-brand-plum/25 bg-brand-teal-dark text-white/85">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3">
        <div className="space-y-2.5">
          <p className="font-display text-lg font-bold text-brand-gold">
            {siteConfig.name}
          </p>
          <p className="text-sm leading-relaxed text-white/75">
            {siteConfig.fullName} — Mendukung {siteConfig.collaboration} untuk
            pelajar {siteConfig.region} menuju ITS Surabaya.
          </p>
        </div>

        <div className="space-y-2.5">
          <p className="text-xs font-bold uppercase tracking-wider text-brand-gold">
            Navigasi
          </p>
          <ul className="space-y-1.5 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-white/75 transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-2.5">
          <p className="text-xs font-bold uppercase tracking-wider text-brand-gold">
            Kontak
          </p>
          <ul className="space-y-2 text-sm text-white/75">
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0 text-brand-gold" />
              <span>Kediri &amp; Kampus ITS Sukolilo, Surabaya</span>
            </li>
            <li className="flex items-center gap-2">
              <AtSign className="h-4 w-4 shrink-0 text-brand-gold" />
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
              >
                {siteConfig.instagramHandle}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 shrink-0 text-brand-gold" />
              <a href={`mailto:${siteConfig.email}`} className="hover:text-white">
                {siteConfig.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/15 px-4 py-4 text-center text-xs text-white/65">
        © {siteConfig.year} {siteConfig.name} × {siteConfig.collaboration}.
      </div>
    </footer>
  );
}

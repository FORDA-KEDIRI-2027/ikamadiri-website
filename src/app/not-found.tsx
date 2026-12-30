import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PosterFrame } from "@/components/ui/PosterFrame";
import { siteConfig } from "@/data/site";

export default function NotFound() {
  return (
    <PosterFrame badge={`${siteConfig.collaboration} × ${siteConfig.name}`}>
      <div className="flex flex-col items-center space-y-5">
        <h1 className="font-display text-8xl leading-none font-bold tracking-tight text-brand-gold drop-shadow-[0_8px_0_var(--brand-plum)] sm:text-9xl">
          404
        </h1>

        <div className="space-y-2">
          <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
            Wah, sepertinya kita salah arah!
          </h2>
          <p className="mx-auto max-w-md text-sm leading-relaxed text-white/85 sm:text-base">
            Halaman yang kamu cari tidak tersedia. Yuk, kembali ke halaman utama{" "}
            {siteConfig.name}!
          </p>
        </div>

        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border-2 border-brand-plum bg-brand-gold px-7 py-3 text-sm font-bold text-brand-plum shadow-[0_4px_0_var(--brand-plum)] transition-transform hover:-translate-y-0.5 active:translate-y-0"
          >
            <ArrowLeft className="h-4 w-4" />
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    </PosterFrame>
  );
}

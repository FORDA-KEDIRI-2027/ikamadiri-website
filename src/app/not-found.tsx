import Link from "next/link";
import { ArrowLeft, SearchX } from "lucide-react";
import { PosterFrame } from "@/components/ui/PosterFrame";
import { siteConfig } from "@/data/site";

export default function NotFound() {
  return (
    <PosterFrame badge="404 × NYASAR!">
      <div className="space-y-6 text-center">
        <div className="space-y-2">
          <h1 className="font-display text-5xl font-bold tracking-tight text-brand-gold drop-shadow-[0_3px_0_var(--brand-plum)] sm:text-6xl">
            404
          </h1>
          <div className="mx-auto h-1.5 w-28 rounded-full bg-brand-gold shadow-[0_2px_0_var(--brand-plum)]" />
        </div>

        <div className="rounded-2xl border-[3px] border-brand-pink bg-brand-cream p-6 shadow-[0_6px_0_var(--brand-plum)] sm:p-8">
          <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-brand-plum bg-brand-pink-soft text-brand-pink">
            <SearchX className="h-6 w-6" />
          </div>

          <h2 className="mt-4 font-display text-2xl font-bold text-brand-plum sm:text-3xl">
            Waduh, Halamannya Nggak Ketemu!
          </h2>

          <p className="mt-2 text-sm leading-relaxed text-brand-plum/80 sm:text-base">
            Halaman yang kamu cari belum tersedia atau sudah dipindahkan. Yuk
            balik ke beranda resmi <strong>{siteConfig.name}</strong>.
          </p>

          <div className="mt-6 flex justify-center">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-xl border-2 border-brand-plum bg-brand-pink px-6 py-2.5 text-sm font-bold text-white shadow-[0_4px_0_var(--brand-plum)] transition-transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <ArrowLeft className="h-4 w-4" />
              Kembali ke Beranda
            </Link>
          </div>
        </div>
      </div>
    </PosterFrame>
  );
}

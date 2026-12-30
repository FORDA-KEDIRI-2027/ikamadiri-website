import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { siteConfig } from "@/data/site";

export default function NotFound() {
  return (
    <section className="flex flex-1 items-center justify-center px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-md space-y-6 text-center">
        <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-primary/10 text-brand-primary">
          <Compass className="h-7 w-7" />
        </div>

        <div className="space-y-2">
          <p className="text-sm font-bold uppercase tracking-widest text-brand-primary">
            404 — Halaman Tidak Ditemukan
          </p>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
            Sepertinya kamu nyasar!
          </h1>
          <p className="text-sm leading-relaxed text-slate-600">
            Halaman yang kamu cari tidak tersedia atau sudah dipindahkan. Yuk
            kembali ke beranda {siteConfig.name}.
          </p>
        </div>

        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-brand-primary px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
        >
          <ArrowLeft className="h-4 w-4" />
          Kembali ke Beranda
        </Link>
      </div>
    </section>
  );
}

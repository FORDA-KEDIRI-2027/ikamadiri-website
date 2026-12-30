import { Compass, Users } from "lucide-react";
import { siteConfig } from "@/data/site";

export function AboutSection() {
  return (
    <section id="tentang" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <div className="grid gap-10 md:grid-cols-2 md:items-center">
        <div className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-primary">
            Tentang Kami
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Apa itu {siteConfig.name}?
          </h2>
          <p className="leading-relaxed text-slate-600">
            <strong>{siteConfig.fullName}</strong> adalah Forum Daerah (FORDA)
            mahasiswa Institut Teknologi Sepuluh Nopember (ITS) yang berasal
            dari {siteConfig.region}. Pada kepengurusan {siteConfig.year}, kami
            bersinergi dengan <strong>{siteConfig.collaboration}</strong> untuk
            membawa informasi kampus, jurusan, dan jalur masuk ITS lebih dekat
            kepada pelajar di Kediri.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <Users className="mb-3 h-6 w-6 text-brand-primary" />
            <h3 className="font-semibold text-slate-900">Wadah FORDA Kediri</h3>
            <p className="mt-1 text-sm text-slate-600">
              Menjembatani komunikasi antara mahasiswa ITS asal Kediri dengan
              calon mahasiswa baru.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <Compass className="mb-3 h-6 w-6 text-brand-primary" />
            <h3 className="font-semibold text-slate-900">Kolaborasi ILITS</h3>
            <p className="mt-1 text-sm text-slate-600">
              Menghadirkan rangkaian sosialisasi, try out, dan expo jurusan
              secara terstruktur.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

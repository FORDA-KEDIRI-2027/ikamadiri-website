import { GraduationCap } from "lucide-react";
import { itsHighlights } from "@/data/site";

export function CampusInfoSection() {
  return (
    <section id="its" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <div className="space-y-10">
        <div className="max-w-2xl space-y-2">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-primary">
            Tentang ITS
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Sekilas Institut Teknologi Sepuluh Nopember
          </h2>
          <p className="text-slate-600">
            Informasi dasar seputar fakultas, jalur penerimaan, dan kehidupan
            mahasiswa di Surabaya.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {itsHighlights.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200 p-6 transition-colors hover:border-brand-primary/40"
            >
              <GraduationCap className="mb-3 h-6 w-6 text-brand-primary" />
              <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

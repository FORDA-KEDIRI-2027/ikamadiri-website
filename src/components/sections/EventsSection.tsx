import { Calendar, MapPin } from "lucide-react";
import { eventsData } from "@/data/site";

export function EventsSection() {
  return (
    <section id="acara" className="bg-slate-50 px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl space-y-10">
        <div className="max-w-2xl space-y-2">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-primary">
            Rangkaian Acara
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Agenda IKAMADIRI × ILITS 2027
          </h2>
          <p className="text-slate-600">
            Ikuti setiap tahapan acara untuk mengenal ITS lebih dekat dan
            mempersiapkan diri menuju perguruan tinggi.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {eventsData.map((event) => (
            <article
              key={event.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
            >
              <div className="space-y-3">
                <span className="inline-block rounded-full bg-brand-primary/10 px-3 py-1 text-xs font-semibold text-brand-primary">
                  {event.status === "upcoming" ? "Segera Hadir" : "Dibuka"}
                </span>
                <h3 className="text-xl font-bold text-slate-900">
                  {event.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600">
                  {event.summary}
                </p>
              </div>

              <div className="mt-6 space-y-1.5 border-t border-slate-100 pt-4 text-xs font-medium text-slate-500">
                <div className="flex items-center gap-2">
                  <Calendar className="h-3.5 w-3.5 text-brand-primary" />
                  <span>{event.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 text-brand-primary" />
                  <span>{event.location}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

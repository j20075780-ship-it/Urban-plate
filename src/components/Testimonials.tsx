import { Star, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/data/restaurant";
import { useReveal } from "@/hooks/useReveal";

export default function Testimonials() {
  const headerRef = useReveal();
  const gridRef = useReveal<HTMLDivElement>(100);

  return (
    <section className="bg-charcoal-950 py-24 sm:py-32" aria-label="Customer testimonials">
      <div className="container-site">
        <div ref={headerRef} className="mx-auto max-w-2xl text-center">
          <p className="section-label justify-center after:content-[''] after:inline-block after:h-px after:w-8 after:bg-burnt-500">
            Testimonials
          </p>
          <h2 className="mt-4 font-heading text-4xl font-bold text-cream-50 sm:text-5xl">
            Loved by
            <br />
            <span className="italic text-burnt-400">Kampala</span>
          </h2>
        </div>

        <div ref={gridRef} className="mt-14 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <figure
              key={t.name}
              className="relative flex flex-col rounded-2xl bg-charcoal-900 p-8 ring-1 ring-white/5 transition-all duration-300 hover:-translate-y-1.5 hover:ring-burnt-500/40"
            >
              <Quote
                className="absolute right-7 top-7 h-8 w-8 text-burnt-500/20"
                aria-hidden="true"
              />
              <div
                className="flex gap-1"
                aria-label={`Rated ${t.rating} out of 5 stars`}
              >
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-burnt-500 text-burnt-500"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <blockquote className="mt-5 flex-1 leading-relaxed text-cream-200/85">
                "{t.quote}"
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-4 border-t border-white/10 pt-6">
                <span
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-burnt-500 font-heading text-lg font-bold text-white"
                  aria-hidden="true"
                >
                  {t.name.charAt(0)}
                </span>
                <div>
                  <p className="font-semibold text-cream-50">{t.name}</p>
                  <p className="text-sm text-cream-200/60">{t.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

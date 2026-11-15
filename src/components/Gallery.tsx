import { useState } from "react";
import { GALLERY } from "@/data/restaurant";
import { useReveal } from "@/hooks/useReveal";

const FILTERS = ["All", "Meals", "Interior", "Drinks", "Moments"] as const;

export default function Gallery() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const headerRef = useReveal();
  const photos = GALLERY.filter((p) => filter === "All" || p.category === filter);

  return (
    <section id="gallery" className="py-24 sm:py-32">
      <div className="container-site">
        <div ref={headerRef} className="mx-auto max-w-2xl text-center">
          <p className="section-label justify-center after:content-[''] after:inline-block after:h-px after:w-8 after:bg-burnt-500">
            Gallery
          </p>
          <h2 className="mt-4 font-heading text-4xl font-bold text-charcoal-900 sm:text-5xl">
            Moments From
            <br />
            <span className="italic text-burnt-600">Our Tables</span>
          </h2>
          <p className="mt-5 text-charcoal-700">
            A glimpse of the food, the space and the people that make The Urban
            Plate feel like home.
          </p>
        </div>

        <div
          className="mt-10 flex flex-wrap justify-center gap-2.5"
          role="group"
          aria-label="Filter gallery photos"
        >
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={`rounded-full px-5 py-2 text-sm font-semibold uppercase tracking-wider transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-burnt-500 ${
                filter === f
                  ? "bg-charcoal-900 text-cream-50"
                  : "bg-charcoal-900/5 text-charcoal-700 hover:bg-burnt-500/10 hover:text-burnt-600"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
          {photos.map((photo) => (
            <figure
              key={photo.src}
              className="group relative break-inside-avoid overflow-hidden rounded-2xl shadow-md shadow-charcoal-900/10"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="w-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <figcaption className="absolute inset-0 flex items-end bg-gradient-to-t from-charcoal-950/80 via-charcoal-950/10 to-transparent p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="translate-y-3 text-sm font-semibold text-cream-50 transition-transform duration-300 group-hover:translate-y-0">
                  {photo.alt}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

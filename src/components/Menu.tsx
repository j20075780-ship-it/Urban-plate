import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { MENU, whatsappLink, formatUGX } from "@/data/restaurant";
import { useReveal } from "@/hooks/useReveal";

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState(MENU[0].id);
  const category = MENU.find((c) => c.id === activeCategory) ?? MENU[0];
  const headerRef = useReveal();
  const tabsRef = useReveal<HTMLDivElement>(80);

  return (
    <section id="menu" className="relative bg-charcoal-950 py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="hero-blob absolute left-1/2 top-0 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-burnt-700/10 blur-3xl"
      />
      <div className="container-site relative">
        <div ref={headerRef} className="mx-auto max-w-2xl text-center">
          <p className="section-label justify-center after:content-[''] after:inline-block after:h-px after:w-8 after:bg-burnt-500">
            Our Menu
          </p>
          <h2 className="mt-4 font-heading text-4xl font-bold text-cream-50 sm:text-5xl">
            Crafted With Passion,
            <br />
            <span className="italic text-burnt-400">Served With Pride</span>
          </h2>
          <p className="mt-5 text-cream-200/80">
            From Kampala classics to international favourites, every dish is
            made to order with market-fresh ingredients.
          </p>
        </div>

        <div
          ref={tabsRef}
          role="tablist"
          aria-label="Menu categories"
          className="mt-12 flex flex-wrap justify-center gap-2.5"
        >
          {MENU.map((cat) => (
            <button
              key={cat.id}
              role="tab"
              aria-selected={activeCategory === cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold uppercase tracking-wider transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-burnt-400 ${
                activeCategory === cat.id
                  ? "bg-burnt-500 text-white shadow-lg shadow-burnt-500/30"
                  : "bg-white/5 text-cream-200 hover:bg-white/10 hover:text-burnt-400"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div
          key={category.id}
          className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
        >
          {category.items.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-2xl bg-charcoal-900 shadow-lg shadow-black/30 ring-1 ring-white/5 transition-all duration-300 hover:-translate-y-1.5 hover:ring-burnt-500/50 hover:shadow-2xl hover:shadow-burnt-900/20"
            >
              <div className="relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                {item.tag && (
                  <span className="absolute left-3 top-3 rounded-full bg-burnt-500 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-md">
                    {item.tag}
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-heading text-lg font-bold leading-snug text-cream-50">
                    {item.name}
                  </h3>
                  <span className="shrink-0 rounded-full bg-burnt-500/15 px-2.5 py-1 text-sm font-bold text-burnt-400">
                    {formatUGX(item.price)}
                  </span>
                </div>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-cream-200/70">
                  {item.description}
                </p>
                <a
                  href={whatsappLink(
                    `Hello The Urban Plate! I'd like to order the ${item.name} (${formatUGX(item.price)}).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center justify-center gap-2 rounded-full border border-burnt-500/50 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-burnt-400 transition-all duration-300 hover:border-burnt-500 hover:bg-burnt-500 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-burnt-400"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  Order Now
                </a>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-12 text-center text-sm text-cream-200/60">
          Prices in Ugandan Shillings (UGX). Looking for something else?
          Just ask on WhatsApp — our kitchen loves a challenge.
        </p>
      </div>
    </section>
  );
}

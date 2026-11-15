import { Leaf, HandHeart, Wallet, Armchair, MapPin } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";

const REASONS = [
  {
    icon: Leaf,
    title: "Fresh Ingredients",
    text: "Produce from Kampala's markets every single morning — nothing frozen, nothing stale.",
  },
  {
    icon: HandHeart,
    title: "Excellent Service",
    text: "Warm, attentive staff who remember your name and your favourite table.",
  },
  {
    icon: Wallet,
    title: "Fair Prices",
    text: "Premium food at honest Ugandan prices — great meals shouldn't break the bank.",
  },
  {
    icon: Armchair,
    title: "Comfortable Space",
    text: "Airy indoor dining and a leafy terrace, perfect for work, family or date night.",
  },
  {
    icon: MapPin,
    title: "Convenient Location",
    text: "Right on Kira Road in the heart of Kampala — easy to reach, easy to park.",
  },
];

export default function WhyChooseUs() {
  const headerRef = useReveal();
  const gridRef = useReveal<HTMLDivElement>(100);

  return (
    <section className="relative overflow-hidden bg-cream-100 py-24 sm:py-32">
      <div className="container-site">
        <div ref={headerRef} className="mx-auto max-w-2xl text-center">
          <p className="section-label justify-center after:content-[''] after:inline-block after:h-px after:w-8 after:bg-burnt-500">
            Why Choose Us
          </p>
          <h2 className="mt-4 font-heading text-4xl font-bold text-charcoal-900 sm:text-5xl">
            Five Reasons to
            <br />
            <span className="italic text-burnt-600">Pull Up a Chair</span>
          </h2>
        </div>

        <div ref={gridRef} className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
          {REASONS.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="group rounded-2xl bg-cream-50 p-7 shadow-sm ring-1 ring-charcoal-900/5 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-burnt-500/10 hover:ring-burnt-500/30"
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-burnt-500/10 text-burnt-600 transition-all duration-300 group-hover:bg-burnt-500 group-hover:text-white">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-heading text-lg font-bold text-charcoal-900">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal-700">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

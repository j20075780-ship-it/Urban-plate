import { Leaf, HeartHandshake, ChefHat } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";

const ABOUT_IMG =
  "https://images.pexels.com/photos/10135116/pexels-photo-10135116.jpeg?auto=compress&cs=tinysrgb&w=1200";
const CHEF_IMG =
  "https://images.pexels.com/photos/11921666/pexels-photo-11921666.jpeg?auto=compress&cs=tinysrgb&h=650&w=940";

const VALUES = [
  { icon: Leaf, label: "Fresh, local ingredients" },
  { icon: ChefHat, label: "Passionate chefs" },
  { icon: HeartHandshake, label: "Service with love" },
];

export default function About() {
  const textRef = useReveal();
  const imgRef = useReveal<HTMLDivElement>(120);

  return (
    <section id="about" className="relative overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="hero-blob absolute -right-40 -top-40 h-96 w-96 rounded-full bg-burnt-100/60 blur-3xl"
      />
      <div className="container-site grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div ref={textRef}>
          <p className="section-label">Our Story</p>
          <h2 className="mt-4 font-heading text-4xl font-bold leading-tight text-charcoal-900 sm:text-5xl">
            Where Kampala Comes
            <br />
            to <span className="italic text-burnt-600">Eat Well</span>
          </h2>
          <p className="mt-6 leading-relaxed text-charcoal-700">
            The Urban Plate was born from one simple belief: great food brings
            people together. What started as a tiny kitchen serving neighbours
            on Kira Road has grown into one of Kampala's most loved dining
            rooms — without ever losing that home-grown warmth.
          </p>
          <p className="mt-4 leading-relaxed text-charcoal-700">
            Every morning we visit local markets for the freshest produce, our
            chefs grind and blend spices by hand, and every plate leaves the
            kitchen the way we would serve it to our own family. Whether it's a
            quick business lunch, a slow Sunday brunch, or a celebration with
            friends — you're always family here.
          </p>

          <ul className="mt-8 flex flex-col gap-4 sm:flex-row sm:gap-8">
            {VALUES.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-burnt-500/10 text-burnt-600">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="text-sm font-semibold text-charcoal-900">{label}</span>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex items-center gap-8 border-t border-charcoal-900/10 pt-8">
            <div>
              <p className="font-heading text-3xl font-bold text-burnt-600">12+</p>
              <p className="mt-1 text-sm text-charcoal-700">Years in Kampala</p>
            </div>
            <div className="h-12 w-px bg-charcoal-900/10" aria-hidden="true" />
            <div>
              <p className="font-heading text-3xl font-bold text-burnt-600">40k+</p>
              <p className="mt-1 text-sm text-charcoal-700">Happy guests served</p>
            </div>
            <div className="h-12 w-px bg-charcoal-900/10" aria-hidden="true" />
            <div>
              <p className="font-heading text-3xl font-bold text-burnt-600">60+</p>
              <p className="mt-1 text-sm text-charcoal-700">Dishes on the menu</p>
            </div>
          </div>
        </div>

        <div ref={imgRef} className="relative">
          <div className="overflow-hidden rounded-3xl shadow-2xl shadow-charcoal-900/20">
            <img
              src={ABOUT_IMG}
              alt="The warm, elegant dining room of The Urban Plate"
              className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105"
              loading="lazy"
            />
          </div>
          <div className="absolute -bottom-8 -left-4 hidden w-44 overflow-hidden rounded-2xl border-4 border-cream-50 shadow-xl shadow-charcoal-900/25 sm:block lg:-left-10">
            <img
              src={CHEF_IMG}
              alt="Our chef carefully preparing a dish"
              className="aspect-square w-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="absolute -right-3 -top-3 -z-10 h-full w-full rounded-3xl border-2 border-burnt-500/40" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}

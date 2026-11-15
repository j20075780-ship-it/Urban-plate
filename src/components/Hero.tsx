import { MapPin, Clock, MessageCircle, ChevronDown } from "lucide-react";
import { RESTAURANT, whatsappLink } from "@/data/restaurant";

const HERO_IMG =
  "https://images.pexels.com/photos/1327393/pexels-photo-1327393.jpeg?auto=compress&cs=tinysrgb&w=1920";

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden bg-charcoal-950">
      <div className="absolute inset-0">
        <img
          src={HERO_IMG}
          alt="Signature dish plated at The Urban Plate"
          className="h-full w-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal-950/95 via-charcoal-950/75 to-charcoal-950/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/85 via-transparent to-charcoal-950/40" />
      </div>

      <div className="container-site relative z-10 pb-24 pt-36 sm:pt-40">
        <div className="max-w-3xl">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-burnt-400/40 bg-burnt-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-burnt-400 backdrop-blur-sm">
            Kampala, Uganda
          </p>
          <h1 className="font-heading text-5xl font-extrabold leading-[1.05] text-cream-50 sm:text-6xl lg:text-7xl">
            GOOD FOOD.
            <br />
            <span className="text-burnt-500">GREAT MOMENTS.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream-200 sm:text-xl">
            Experience unforgettable flavours, freshly prepared and served with
            love in the heart of Kampala.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a href="#menu" className="btn-primary">
              Explore Our Menu
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Order on WhatsApp
            </a>
          </div>

          <div className="mt-12 flex flex-col gap-5 text-sm text-cream-200 sm:flex-row sm:gap-10">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm">
                <MapPin className="h-4 w-4 text-burnt-400" aria-hidden="true" />
              </span>
              <div>
                <p className="font-semibold uppercase tracking-wider text-cream-50">Find us</p>
                <p className="mt-1">{RESTAURANT.address}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm">
                <Clock className="h-4 w-4 text-burnt-400" aria-hidden="true" />
              </span>
              <div>
                <p className="font-semibold uppercase tracking-wider text-cream-50">Open today</p>
                <p className="mt-1">{RESTAURANT.hours[0].time}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll down to about section"
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-cream-200/70 transition-colors hover:text-burnt-400"
      >
        <ChevronDown className="h-8 w-8 animate-bounce" aria-hidden="true" />
      </a>
    </section>
  );
}

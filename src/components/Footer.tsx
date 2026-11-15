import { UtensilsCrossed, Facebook, Instagram, Twitter, MessageCircle } from "lucide-react";
import { RESTAURANT, whatsappLink } from "@/data/restaurant";

const QUICK_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#menu", label: "Menu" },
  { href: "#gallery", label: "Gallery" },
  { href: "#contact", label: "Contact" },
];

const SOCIALS = [
  { icon: Facebook, label: "The Urban Plate on Facebook", href: "https://facebook.com" },
  { icon: Instagram, label: "The Urban Plate on Instagram", href: "https://instagram.com" },
  { icon: Twitter, label: "The Urban Plate on X (Twitter)", href: "https://x.com" },
  {
    icon: MessageCircle,
    label: "The Urban Plate on WhatsApp",
    href: whatsappLink(),
  },
];

export default function Footer() {
  return (
    <footer className="bg-charcoal-950 text-cream-200">
      <div className="container-site grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:py-20">
        <div>
          <a href="#home" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-burnt-500 text-white">
              <UtensilsCrossed className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="font-heading text-lg font-bold tracking-[0.18em] text-cream-50">
              THE URBAN PLATE
            </span>
          </a>
          <p className="mt-5 text-sm leading-relaxed text-cream-200/70">
            Fresh flavours from the heart of Kampala. Good food, warm service
            and great moments — served daily on Kira Road.
          </p>
          <div className="mt-6 flex gap-3">
            {SOCIALS.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-cream-200 transition-all duration-300 hover:-translate-y-0.5 hover:bg-burnt-500 hover:text-white"
              >
                <Icon className="h-4.5 w-4.5" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="Footer navigation">
          <h3 className="font-heading text-base font-bold uppercase tracking-wider text-cream-50">
            Quick Links
          </h3>
          <ul className="mt-5 space-y-3">
            {QUICK_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-cream-200/70 transition-colors hover:text-burnt-400"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="font-heading text-base font-bold uppercase tracking-wider text-cream-50">
            Contact
          </h3>
          <ul className="mt-5 space-y-3 text-sm text-cream-200/70">
            <li>{RESTAURANT.address}</li>
            <li>
              <a
                href={`tel:${RESTAURANT.phone.replace(/\s/g, "")}`}
                className="transition-colors hover:text-burnt-400"
              >
                {RESTAURANT.phone}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${RESTAURANT.email}`}
                className="transition-colors hover:text-burnt-400"
              >
                {RESTAURANT.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-heading text-base font-bold uppercase tracking-wider text-cream-50">
            Opening Hours
          </h3>
          <ul className="mt-5 space-y-3 text-sm text-cream-200/70">
            {RESTAURANT.hours.map((h) => (
              <li key={h.days} className="flex flex-col">
                <span className="font-medium text-cream-200">{h.days}</span>
                <span>{h.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-col items-center justify-between gap-3 py-6 text-xs text-cream-200/50 sm:flex-row">
          <p>© {new Date().getFullYear()} The Urban Plate. All rights reserved.</p>
          <p>Kampala, Uganda — Made with love and good food.</p>
        </div>
      </div>
    </footer>
  );
}

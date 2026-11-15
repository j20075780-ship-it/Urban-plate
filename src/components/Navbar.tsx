import { useEffect, useState } from "react";
import { Menu, X, UtensilsCrossed } from "lucide-react";

const LINKS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#menu", label: "Menu" },
  { href: "#gallery", label: "Gallery" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const sections = LINKS.map((l) => document.querySelector(l.href));
      const pos = window.scrollY + 120;
      let current = "home";
      sections.forEach((sec, i) => {
        if (sec && sec.getBoundingClientRect().top + window.scrollY <= pos) {
          current = LINKS[i].href.slice(1);
        }
      });
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "bg-charcoal-950/95 shadow-lg shadow-black/20 backdrop-blur-md"
          : "bg-gradient-to-b from-charcoal-950/70 to-transparent"
      }`}
    >
      <nav
        aria-label="Main navigation"
        className="container-site flex h-18 items-center justify-between py-4"
      >
        <a
          href="#home"
          className="flex items-center gap-2.5 text-white"
          aria-label="The Urban Plate — home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-burnt-500 text-white transition-transform duration-300 hover:rotate-12">
            <UtensilsCrossed className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="font-heading text-lg font-bold tracking-[0.18em]">
            THE URBAN PLATE
          </span>
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`relative text-sm font-medium uppercase tracking-wider transition-colors duration-200 after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:bg-burnt-500 after:transition-all after:duration-300 hover:text-burnt-400 ${
                  active === link.href.slice(1)
                    ? "text-burnt-400 after:w-full"
                    : "text-cream-100 after:w-0"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="#menu"
            className="hidden rounded-full bg-burnt-500 px-6 py-2.5 text-sm font-semibold uppercase tracking-wider text-white shadow-lg shadow-burnt-500/30 transition-all duration-300 hover:-translate-y-0.5 hover:bg-burnt-600 sm:inline-flex"
          >
            Order Now
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/10 lg:hidden"
          >
            {open ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      <div
        className={`overflow-hidden transition-[max-height] duration-500 ease-in-out lg:hidden ${
          open ? "max-h-96" : "max-h-0"
        }`}
      >
        <ul className="container-site flex flex-col gap-1 pb-6 pt-2">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className={`block rounded-lg px-4 py-3 text-base font-medium uppercase tracking-wider transition-colors ${
                  active === link.href.slice(1)
                    ? "bg-burnt-500/15 text-burnt-400"
                    : "text-cream-100 hover:bg-white/10"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#menu"
              onClick={() => setOpen(false)}
              className="mt-2 block rounded-full bg-burnt-500 px-4 py-3 text-center text-base font-semibold uppercase tracking-wider text-white"
            >
              Order Now
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}

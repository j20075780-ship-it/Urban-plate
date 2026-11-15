import { useState, type FormEvent } from "react";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { RESTAURANT } from "@/data/restaurant";
import { useReveal } from "@/hooks/useReveal";

type FormState = "idle" | "sending" | "success" | "error";

export default function Contact() {
  const headerRef = useReveal();
  const [formState, setFormState] = useState<FormState>("idle");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setFormState("sending");
    const { error } = await supabase
      .from("contact_messages")
      .insert({ name: name.trim(), phone: phone.trim(), message: message.trim() });
    if (error) {
      setFormState("error");
    } else {
      setFormState("success");
      setName("");
      setPhone("");
      setMessage("");
    }
  }

  const inputClass =
    "w-full rounded-xl border border-charcoal-900/15 bg-cream-50 px-4 py-3 text-charcoal-900 placeholder:text-charcoal-700/50 transition-colors focus:border-burnt-500 focus:outline-none focus:ring-2 focus:ring-burnt-500/25";

  return (
    <section id="contact" className="py-24 sm:py-32">
      <div className="container-site">
        <div ref={headerRef} className="mx-auto max-w-2xl text-center">
          <p className="section-label justify-center after:content-[''] after:inline-block after:h-px after:w-8 after:bg-burnt-500">
            Contact
          </p>
          <h2 className="mt-4 font-heading text-4xl font-bold text-charcoal-900 sm:text-5xl">
            Come Say Hello
          </h2>
          <p className="mt-5 text-charcoal-700">
            Reserve a table, ask a question or just tell us what you'd love to
            see on the menu — we read every message.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-5">
          <div className="flex flex-col gap-6 lg:col-span-2">
            <address className="grid gap-6 not-italic">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-burnt-500/10 text-burnt-600">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-semibold text-charcoal-900">Location</h3>
                  <p className="mt-1 text-sm text-charcoal-700">{RESTAURANT.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-burnt-500/10 text-burnt-600">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-semibold text-charcoal-900">Phone</h3>
                  <a
                    href={`tel:${RESTAURANT.phone.replace(/\s/g, "")}`}
                    className="mt-1 block text-sm text-charcoal-700 transition-colors hover:text-burnt-600"
                  >
                    {RESTAURANT.phone}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-burnt-500/10 text-burnt-600">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-semibold text-charcoal-900">Email</h3>
                  <a
                    href={`mailto:${RESTAURANT.email}`}
                    className="mt-1 block text-sm text-charcoal-700 transition-colors hover:text-burnt-600"
                  >
                    {RESTAURANT.email}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-burnt-500/10 text-burnt-600">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-semibold text-charcoal-900">Opening Hours</h3>
                  <dl className="mt-1 text-sm text-charcoal-700">
                    {RESTAURANT.hours.map((h) => (
                      <div key={h.days} className="mt-1 flex flex-col xs:flex-row xs:gap-2">
                        <dt className="font-medium">{h.days}:</dt>
                        <dd>{h.time}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </address>

            <div className="overflow-hidden rounded-2xl shadow-lg shadow-charcoal-900/10 ring-1 ring-charcoal-900/10">
              <iframe
                title="Map showing The Urban Plate location in Kampala, Uganda"
                src="https://www.google.com/maps?q=Kira%20Road%2C%20Kampala%2C%20Uganda&output=embed"
                className="h-56 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-3xl bg-cream-100 p-7 shadow-xl shadow-charcoal-900/5 ring-1 ring-charcoal-900/5 sm:p-9 lg:col-span-3"
            aria-label="Contact form"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="mb-2 block text-sm font-semibold text-charcoal-900">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Sarah Nakato"
                  autoComplete="name"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="contact-phone" className="mb-2 block text-sm font-semibold text-charcoal-900">
                  Phone Number
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. +256 7XX XXX XXX"
                  autoComplete="tel"
                  className={inputClass}
                />
              </div>
            </div>
            <div className="mt-5">
              <label htmlFor="contact-message" className="mb-2 block text-sm font-semibold text-charcoal-900">
                Message
              </label>
              <textarea
                id="contact-message"
                required
                rows={6}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us how we can help — reservations, events, feedback..."
                className={`${inputClass} resize-none`}
              />
            </div>

            <button
              type="submit"
              disabled={formState === "sending"}
              className="btn-primary mt-7 w-full disabled:cursor-not-allowed disabled:opacity-60"
            >
              {formState === "sending" ? "Sending..." : "Send Message"}
              <Send className="h-4 w-4" aria-hidden="true" />
            </button>

            {formState === "success" && (
              <p
                role="status"
                className="mt-5 flex items-center gap-2 rounded-xl bg-green-50 px-4 py-3 text-sm font-medium text-green-800 ring-1 ring-green-200"
              >
                <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                Thank you! Your message is on its way — we'll get back to you shortly.
              </p>
            )}
            {formState === "error" && (
              <p
                role="alert"
                className="mt-5 flex items-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-800 ring-1 ring-red-200"
              >
                <AlertCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                Something went wrong sending your message. Please try again, or reach us on WhatsApp.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

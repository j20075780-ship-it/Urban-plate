import { useEffect, useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { whatsappLink } from "@/data/restaurant";

export default function WhatsAppButton() {
  const [showTip, setShowTip] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (dismissed) return;
    const timer = setTimeout(() => setShowTip(true), 2500);
    return () => clearTimeout(timer);
  }, [dismissed]);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex items-end gap-3 sm:bottom-6 sm:right-6">
      {showTip && !dismissed && (
        <div
          role="status"
          className="relative mb-1 max-w-56 rounded-2xl rounded-br-sm bg-charcoal-900 px-4 py-3 text-sm text-cream-100 shadow-xl"
        >
          <button
            type="button"
            onClick={() => {
              setDismissed(true);
              setShowTip(false);
            }}
            aria-label="Dismiss message"
            className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-burnt-500 text-white transition-colors hover:bg-burnt-600"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          Need a table or want to order? Chat with us!
        </div>
      )}
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with The Urban Plate on WhatsApp"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl shadow-[#25D366]/40 transition-all duration-300 hover:-translate-y-1 hover:bg-[#1fb959] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
      >
        <MessageCircle className="h-7 w-7" aria-hidden="true" />
      </a>
    </div>
  );
}

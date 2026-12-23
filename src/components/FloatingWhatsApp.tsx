"use client";

import { BRAND_INFO, buildWhatsAppUrl } from "@/data/studio";

export function FloatingWhatsApp() {
  const whatsappHref = buildWhatsAppUrl();

  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${BRAND_INFO.company} on WhatsApp`}
      className="group fixed right-4 bottom-4 z-40 inline-flex items-center gap-2.5 rounded-full border border-[#D4AF6A]/65 bg-[#111114]/95 px-4 py-2.5 text-xs font-semibold tracking-wide text-[#F7F7F8] shadow-2xl backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E5C582] hover:bg-[#191920] sm:right-5 sm:bottom-5 sm:px-5 sm:py-3"
    >
      {/* Recognizable WhatsApp Glyph in MGG Champagne Gold */}
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#D4AF6A] text-[#080808] transition-transform duration-200 group-hover:scale-105">
        <svg
          viewBox="0 0 24 24"
          className="h-3.5 w-3.5 fill-current"
          aria-hidden="true"
        >
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.77 14.07c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.37-.14-.19-1.18-1.57-1.18-2.99s.75-2.12 1.01-2.41c.27-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2.01.89 2.15.07.15.12.32.02.51-.1.19-.14.31-.29.48-.14.17-.31.38-.44.51-.14.14-.29.3-.13.59.17.29.74 1.22 1.59 1.98 1.1.98 2.02 1.28 2.31 1.43.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.27.1 1.69.8 1.98.94.29.15.48.22.55.34.07.12.07.69-.17 1.37z" />
        </svg>
      </span>
      <span className="text-[#E5C582] transition-colors group-hover:text-white">
        Chat with MGG
      </span>
    </a>
  );
}

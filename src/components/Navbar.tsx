"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, MessageCircle, X } from "lucide-react";
import { BRAND_INFO, NAV_LINKS, buildWhatsAppUrl } from "@/data/studio";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const whatsappHref = buildWhatsAppUrl();

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#080808]/92 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo Lockup — unmodified official logo on matching #080808 obsidian */}
        <a
          href="#home"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="MGG Web Studio Home"
        >
          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-[#080808] ring-1 ring-white/10 transition-colors group-hover:ring-[#D4AF6A]/50">
            <Image
              src="/images/mgg-logo.png"
              alt="MGG Web Studio official logo"
              fill
              sizes="48px"
              className="object-contain p-0.5"
              priority
            />
          </div>
          <div className="flex flex-col">
            <span className="font-display text-base font-semibold tracking-[0.14em] text-white uppercase sm:text-lg">
              MGG Web Studio
            </span>
            <span className="hidden text-[11px] tracking-[0.12em] text-[#D4AF6A] uppercase sm:block">
              Where Ideas Become Digital Experiences
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative text-sm font-medium text-[#D6D8DC] transition-colors hover:text-white after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-[#D4AF6A] after:transition-all after:duration-200 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop WhatsApp CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full border border-[#D4AF6A]/45 bg-[#121216] px-4 py-2 text-xs font-semibold tracking-wide text-[#E5C582] transition-all hover:border-[#D4AF6A] hover:bg-[#D4AF6A] hover:text-[#080808] sm:inline-flex"
            aria-label={`Contact ${BRAND_INFO.company} on WhatsApp`}
          >
            <MessageCircle className="h-4 w-4" />
            <span>WhatsApp Us</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#111114] text-[#F7F7F8] transition-colors hover:border-[#D4AF6A]/50 md:hidden"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Animated Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
            aria-label="Mobile Navigation"
            className="overflow-hidden border-t border-white/[0.08] bg-[#0B0B0E] md:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleNavClick}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#D6D8DC] transition-colors hover:bg-white/[0.05] hover:text-white"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleNavClick}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg border border-[#D4AF6A]/50 bg-[#D4AF6A]/10 px-4 py-2.5 text-sm font-semibold text-[#E5C582] transition-colors hover:bg-[#D4AF6A] hover:text-[#080808]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp ({BRAND_INFO.phoneDisplay})</span>
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

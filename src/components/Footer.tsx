"use client";

import Image from "next/image";
import { Mail, MessageCircle } from "lucide-react";
import { BRAND_INFO, NAV_LINKS, buildWhatsAppUrl } from "@/data/studio";
import { InstagramIcon } from "./InstagramIcon";

export function Footer() {
  const whatsappHref = buildWhatsAppUrl();

  const handleRestoreMascot = () => {
    window.dispatchEvent(new CustomEvent("mgg:restore-mascot"));
  };

  return (
    <footer className="border-t border-white/10 bg-[#060608] pb-20 pt-14 sm:pt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3.5">
              <div className="relative h-12 w-12 overflow-hidden rounded-lg bg-[#080808] ring-1 ring-white/10">
                <Image
                  src="/images/mgg-logo.png"
                  alt="MGG Web Studio logo"
                  fill
                  sizes="48px"
                  className="object-contain p-0.5"
                />
              </div>
              <div>
                <p className="font-display text-lg font-bold tracking-[0.12em] text-white uppercase">
                  {BRAND_INFO.company}
                </p>
                <p className="text-xs text-[#D4AF6A]">
                  {BRAND_INFO.founderRole}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#9EA4AE]">
              &ldquo;{BRAND_INFO.tagline}&rdquo;
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-xs tracking-[0.2em] text-[#D4AF6A] uppercase">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-[#D6D8DC] transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact Column */}
          <div className="md:col-span-4">
            <h3 className="font-mono text-xs tracking-[0.2em] text-[#D4AF6A] uppercase">
              Direct Contact
            </h3>
            <div className="mt-4 space-y-3">
              <a
                href={`mailto:${BRAND_INFO.email}`}
                className="flex items-center gap-3 text-sm text-[#D6D8DC] transition-colors hover:text-white"
              >
                <Mail className="h-4 w-4 text-[#D4AF6A]" />
                <span>{BRAND_INFO.email}</span>
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-[#D6D8DC] transition-colors hover:text-white"
              >
                <MessageCircle className="h-4 w-4 text-[#D4AF6A]" />
                <span>WhatsApp: {BRAND_INFO.phoneDisplay}</span>
              </a>

              <div className="pt-2">
                <p className="font-mono text-[11px] tracking-[0.18em] text-[#9EA4AE] uppercase">
                  Instagram
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2.5">
                  {BRAND_INFO.instagramProfiles.map((profile) => (
                    <a
                      key={profile.url}
                      href={profile.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#111114] px-3.5 py-1.5 text-xs font-medium text-[#D6D8DC] transition-colors hover:border-[#D4AF6A] hover:text-[#E5C582]"
                    >
                      <InstagramIcon className="h-3.5 w-3.5 text-[#D4AF6A]" />
                      <span>{profile.name}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-8 sm:flex-row sm:items-center">
          <p className="text-xs text-[#9EA4AE]">{BRAND_INFO.copyright}</p>

          <button
            type="button"
            onClick={handleRestoreMascot}
            className="text-xs text-[#9EA4AE] transition-colors hover:text-[#E5C582] cursor-pointer"
          >
            Show Studio Companion
          </button>
        </div>
      </div>
    </footer>
  );
}

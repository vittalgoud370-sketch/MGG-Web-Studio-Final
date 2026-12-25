"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Mail, MessageCircle, User } from "lucide-react";
import { ABOUT_CONTENT, BRAND_INFO, buildWhatsAppUrl } from "@/data/studio";
import { InstagramIcon } from "./InstagramIcon";

export function AboutSection() {
  const whatsappHref = buildWhatsAppUrl();

  return (
    <section id="about" className="relative bg-[#0B0B0E] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Agency Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <p className="font-mono text-xs tracking-[0.22em] text-[#D4AF6A] uppercase">
              About Us
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              {ABOUT_CONTENT.heading}
            </h2>
            <p className="mt-6 text-base leading-relaxed text-[#D6D8DC] sm:text-lg">
              {ABOUT_CONTENT.body}
            </p>

            <div className="mt-8 border-l-2 border-[#D4AF6A] pl-5">
              <p className="font-display text-lg font-medium text-white sm:text-xl">
                &ldquo;{BRAND_INFO.tagline}&rdquo;
              </p>
              <p className="mt-1 text-sm text-[#9EA4AE]">
                {BRAND_INFO.company} — Creative Digital Agency
              </p>
            </div>
          </motion.div>

          {/* Founder Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#121216] p-6 sm:p-8">
              <div className="flex items-center gap-5 border-b border-white/10 pb-6">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-[#080808] ring-1 ring-[#D4AF6A]/45 shadow-lg">
                  <Image
                    src="/images/p-charan-tej-goud-mgg-web-studio-founder.jpg"
                    alt="P. Charan Tej Goud, Founder of MGG Web Studio"
                    fill
                    sizes="80px"
                    className="object-cover object-top"
                  />
                </div>
                <div>
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF6A]/35 bg-[#D4AF6A]/10 px-3 py-1 text-[11px] font-medium tracking-wider text-[#E5C582] uppercase">
                    <User className="h-3 w-3" />
                    <span>Studio Leadership</span>
                  </div>
                  <h3 className="mt-2.5 font-display text-2xl font-bold text-white">
                    {BRAND_INFO.founder}
                  </h3>
                  <p className="text-sm font-medium text-[#D6D8DC]">
                    {BRAND_INFO.founderRole}
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-3.5">
                <a
                  href={`mailto:${BRAND_INFO.email}`}
                  className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#0B0B0E] px-4 py-3 text-sm text-[#D6D8DC] transition-colors hover:border-[#D4AF6A]/45 hover:text-white"
                >
                  <span className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-[#D4AF6A]" />
                    <span>{BRAND_INFO.email}</span>
                  </span>
                  <span className="font-mono text-[11px] text-[#9EA4AE] uppercase">
                    Email
                  </span>
                </a>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#0B0B0E] px-4 py-3 text-sm text-[#D6D8DC] transition-colors hover:border-[#D4AF6A]/45 hover:text-white"
                >
                  <span className="flex items-center gap-3">
                    <MessageCircle className="h-4 w-4 text-[#D4AF6A]" />
                    <span>{BRAND_INFO.phoneDisplay}</span>
                  </span>
                  <span className="font-mono text-[11px] text-[#9EA4AE] uppercase">
                    WhatsApp
                  </span>
                </a>

                <div className="grid grid-cols-1 gap-2.5 pt-1 sm:grid-cols-2">
                  {BRAND_INFO.instagramProfiles.map((profile) => (
                    <a
                      key={profile.url}
                      href={profile.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2.5 rounded-xl border border-white/[0.08] bg-[#0B0B0E] px-3.5 py-2.5 text-xs font-medium text-[#D6D8DC] transition-colors hover:border-[#D4AF6A]/45 hover:text-white"
                    >
                      <InstagramIcon className="h-4 w-4 shrink-0 text-[#D4AF6A]" />
                      <span className="truncate">{profile.name}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

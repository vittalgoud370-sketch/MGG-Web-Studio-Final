"use client";

import { motion } from "framer-motion";
import { Building2, Check, Cpu } from "lucide-react";
import { EXPERTISE_AREAS, INDUSTRIES_SERVED } from "@/data/studio";

export function ExpertiseAndIndustriesSection() {
  return (
    <>
      {/* Our Expertise */}
      <section
        id="expertise"
        className="relative border-t border-white/[0.08] bg-[#0B0B0E] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-mono text-xs tracking-[0.22em] text-[#D4AF6A] uppercase">
              Our Expertise
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Modern Technologies &amp; Digital Capabilities.
            </h2>
            <p className="mt-4 text-base text-[#9EA4AE] sm:text-lg">
              We combine clean software engineering, responsive interface craft,
              and creative media production to deliver dependable digital
              products.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {EXPERTISE_AREAS.map((area, idx) => (
              <motion.div
                key={area.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="rounded-2xl border border-white/10 bg-[#121216] p-6 sm:p-8"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D4AF6A]/35 bg-[#080808] text-[#D4AF6A]">
                    <Cpu className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-white">
                    {area.title}
                  </h3>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#D6D8DC]">
                  {area.description}
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-white/[0.08] pt-5">
                  {area.capabilities.map((cap) => (
                    <li
                      key={cap}
                      className="flex items-center gap-2.5 text-sm text-[#D6D8DC]"
                    >
                      <Check className="h-4 w-4 shrink-0 text-[#D4AF6A]" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section
        id="industries"
        className="relative border-t border-white/[0.08] bg-[#080808] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-mono text-xs tracking-[0.22em] text-[#D4AF6A] uppercase">
              Industries We Serve
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Tailored Digital Experiences Across Diverse Businesses.
            </h2>
            <p className="mt-4 text-base text-[#9EA4AE] sm:text-lg">
              From local storefronts and fitness clubs to industrial suppliers
              and emerging startups, we adapt every build to your audience.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES_SERVED.map((industry, idx) => (
              <motion.div
                key={industry.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="rounded-2xl border border-white/10 bg-[#111114] p-6 transition-colors hover:border-[#D4AF6A]/45"
              >
                <div className="flex items-center gap-3">
                  <Building2 className="h-5 w-5 shrink-0 text-[#D4AF6A]" />
                  <h3 className="font-display text-lg font-semibold text-white">
                    {industry.title}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#9EA4AE]">
                  {industry.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

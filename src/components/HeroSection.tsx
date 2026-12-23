"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { BRAND_INFO, HERO_CONTENT } from "@/data/studio";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-4.5rem)] items-center overflow-hidden bg-[#080808]"
    >
      {/* Background Studio Photography */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-studio.jpg"
          alt="Modern creative web development and digital design studio workspace"
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-cover object-right opacity-85"
        />
        {/* Readability scrim keeping left side dark & crisp while preserving studio imagery on right */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#080808] via-[#080808]/88 to-[#080808]/25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-[#080808]/60"
        />
      </div>

      {/* Hero Foreground Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/15 bg-[#111114]/85 px-4 py-1.5 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF6A]" />
            <span className="font-mono text-xs tracking-[0.2em] text-[#D6D8DC] uppercase">
              {BRAND_INFO.company}
            </span>
          </div>

          <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
            {HERO_CONTENT.headline}
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#D6D8DC] sm:text-lg">
            {HERO_CONTENT.description}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#portfolio"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#D4AF6A] px-7 py-3.5 text-sm font-semibold text-[#080808] transition-all hover:bg-[#E5C582]"
            >
              <span>{HERO_CONTENT.primaryCta}</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <a
              href="#contact"
              className="group inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-[#111114]/80 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:border-[#D4AF6A] hover:text-[#E5C582]"
            >
              <span>{HERO_CONTENT.secondaryCta}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>

          <div className="mt-12 flex items-center gap-4 border-t border-white/10 pt-6">
            <span className="h-px w-8 bg-[#D4AF6A]/70" />
            <p className="text-xs font-medium tracking-[0.18em] text-[#9EA4AE] uppercase">
              {BRAND_INFO.tagline}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

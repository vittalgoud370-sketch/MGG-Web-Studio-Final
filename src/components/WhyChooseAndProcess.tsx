"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { PROCESS_STEPS, WHY_CHOOSE_ITEMS } from "@/data/studio";

export function WhyChooseAndProcess() {
  return (
    <>
      {/* Why Choose MGG Web Studio */}
      <section className="relative bg-[#080808] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-[0.22em] text-[#D4AF6A] uppercase">
              Why Choose MGG Web Studio
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Crafted with Purpose, Clarity &amp; Technical Discipline.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_ITEMS.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="rounded-2xl border border-white/10 bg-[#111114] p-6 transition-colors hover:border-[#D4AF6A]/40"
              >
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#D4AF6A]" />
                  <h3 className="font-display text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#9EA4AE]">
                  {item.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Working Process — 6-Step Timeline */}
      <section
        aria-label="Our Working Process"
        className="relative border-y border-white/[0.08] bg-[#0B0B0E] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-[0.22em] text-[#D4AF6A] uppercase">
              Our Working Process
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              From Discovery to Launch in Six Structured Stages.
            </h2>
          </div>

          <div className="relative mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PROCESS_STEPS.map((step, idx) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="relative rounded-2xl border border-white/10 bg-[#121216] p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm font-semibold text-[#D4AF6A]">
                    {step.step}
                  </span>
                  <span className="h-px flex-1 bg-white/10 ml-3" />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#9EA4AE]">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

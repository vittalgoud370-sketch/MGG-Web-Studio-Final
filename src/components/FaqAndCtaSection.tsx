"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, MessageCircle } from "lucide-react";
import { BRAND_INFO, FAQ_ITEMS, buildWhatsAppUrl } from "@/data/studio";

export function FaqAndCtaSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const whatsappHref = buildWhatsAppUrl();

  return (
    <>
      {/* Frequently Asked Questions */}
      <section
        id="faq"
        className="relative border-t border-white/[0.08] bg-[#0B0B0E] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="font-mono text-xs tracking-[0.22em] text-[#D4AF6A] uppercase">
              Frequently Asked Questions
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Clear Answers Before We Begin.
            </h2>
          </div>

          <div className="mt-12 space-y-3.5">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.question}
                  className="overflow-hidden rounded-2xl border border-white/10 bg-[#121216] transition-colors hover:border-[#D4AF6A]/35"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                  >
                    <span className="font-display text-base font-semibold text-white sm:text-lg">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#D4AF6A] transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: "easeOut" }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-white/[0.06] px-6 py-5 text-sm leading-relaxed text-[#D6D8DC]">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final Call To Action */}
      <section className="relative border-t border-white/[0.08] bg-[#080808] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-3xl border border-[#D4AF6A]/35 bg-[radial-gradient(circle_at_top_right,rgba(212,175,106,0.16),transparent_55%),#111114] p-8 sm:p-12 lg:p-14">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="font-mono text-xs tracking-[0.22em] text-[#D4AF6A] uppercase">
                  {BRAND_INFO.company}
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Ready to Build Your Next Website or Digital Experience?
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#D6D8DC]">
                  Share your project goals with our studio or start a direct
                  conversation on WhatsApp to plan the right solution for your
                  business.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#D4AF6A] px-7 py-3.5 text-sm font-semibold text-[#080808] transition-colors hover:bg-[#E5C582]"
                >
                  <span>Start Your Project</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-[#080808] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:border-[#D4AF6A] hover:text-[#E5C582]"
                >
                  <MessageCircle className="h-4 w-4 text-[#D4AF6A]" />
                  <span>Chat with MGG</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

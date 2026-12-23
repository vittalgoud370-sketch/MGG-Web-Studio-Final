"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AppWindow,
  ArrowRight,
  Box,
  Check,
  Film,
  Gamepad2,
  Globe,
  Layers,
  MessageCircle,
  PenTool,
  Search,
  ShoppingBag,
  Smartphone,
  Sparkles,
  X,
} from "lucide-react";
import {
  SERVICES,
  type ServiceItem,
  buildWhatsAppUrl,
} from "@/data/studio";

const ICON_MAP = {
  Globe,
  Box,
  ShoppingBag,
  AppWindow,
  Smartphone,
  Gamepad2,
  Search,
  Sparkles,
  Film,
  PenTool,
  Layers,
} as const;

interface ServicesSectionProps {
  onSelectServiceForContact: (serviceTitle: string) => void;
}

export function ServicesSection({
  onSelectServiceForContact,
}: ServicesSectionProps) {
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);

  const handleEnquireService = (serviceTitle: string) => {
    setActiveService(null);
    onSelectServiceForContact(serviceTitle);
  };

  return (
    <section id="services" className="relative bg-[#080808] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs tracking-[0.22em] text-[#D4AF6A] uppercase">
            Services We Provide
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            End-to-End Digital Craft, Engineering &amp; Brand Growth.
          </h2>
          <p className="mt-4 text-base text-[#9EA4AE] sm:text-lg">
            Every capability required to take a business from initial concept to
            polished digital execution.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, idx) => {
            const Icon = ICON_MAP[service.iconName];
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.25) }}
                className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#111114] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#D4AF6A]/45 hover:bg-[#15151A]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4AF6A]/30 bg-[#080808] text-[#D4AF6A] transition-colors group-hover:border-[#D4AF6A] group-hover:bg-[#D4AF6A]/10">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs text-[#9EA4AE]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-semibold text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#D6D8DC]">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-white/[0.06] pt-4">
                  <button
                    type="button"
                    onClick={() => setActiveService(service)}
                    className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#E5C582] uppercase transition-colors hover:text-white cursor-pointer"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Service Detail Modal */}
      <AnimatePresence>
        {activeService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
            onClick={() => setActiveService(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              className="w-full max-w-lg rounded-2xl border border-white/15 bg-[#111114] p-6 sm:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-xs tracking-widest text-[#D4AF6A] uppercase">
                    Service Overview
                  </span>
                  <h3
                    id="service-modal-title"
                    className="mt-2 font-display text-2xl font-bold text-white"
                  >
                    {activeService.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveService(null)}
                  className="rounded-lg border border-white/10 bg-[#080808] p-2 text-[#9EA4AE] transition-colors hover:border-[#D4AF6A]/45 hover:text-white cursor-pointer"
                  aria-label="Close service details"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#D6D8DC]">
                {activeService.description}
              </p>

              <ul className="mt-6 space-y-3 border-t border-white/10 pt-5">
                {activeService.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm text-[#D6D8DC]"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF6A]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleEnquireService(activeService.title)}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#D4AF6A] px-5 py-3 text-sm font-semibold text-[#080808] transition-colors hover:bg-[#E5C582] cursor-pointer"
                >
                  <span>Start a Project</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                <a
                  href={buildWhatsAppUrl(
                    `Hello MGG Web Studio! I'm interested in ${activeService.title} and would like to discuss a project.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-[#080808] px-5 py-3 text-sm font-medium text-[#D6D8DC] transition-colors hover:border-[#D4AF6A] hover:text-white"
                >
                  <MessageCircle className="h-4 w-4 text-[#D4AF6A]" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Globe } from "lucide-react";
import { PORTFOLIO_PROJECTS, type PortfolioProject } from "@/data/studio";

interface PortfolioSectionProps {
  onOpenPreview: (project: PortfolioProject) => void;
}

export function PortfolioSection({ onOpenPreview }: PortfolioSectionProps) {
  return (
    <section id="portfolio" className="relative bg-[#0B0B0E] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-[0.22em] text-[#D4AF6A] uppercase">
              Selected Portfolio Work
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Live Client Websites Built by MGG Web Studio.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#9EA4AE]">
            Select any project below to inspect the live website right inside MGG
            Web Studio.
          </p>
        </div>

        {/* Unified Portfolio Grid — consistent dimensions, spacing, and typography for all projects */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PORTFOLIO_PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: Math.min(idx * 0.05, 0.25) }}
              onClick={() => onOpenPreview(project)}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#121216] transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF6A]/45"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-[#080808]">
                {project.screenshot ? (
                  <Image
                    src={project.screenshot}
                    alt={`${project.title} website preview`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_top_right,rgba(212,175,106,0.14),transparent_62%),linear-gradient(180deg,#121217_0%,#080808_100%)] p-6 text-center">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4AF6A]/40 bg-[#0B0B0E] text-[#D4AF6A]">
                      <Globe className="h-5 w-5" />
                    </div>
                    <p className="mt-3 font-display text-lg font-bold tracking-tight text-white">
                      {project.title}
                    </p>
                    <p className="mt-1 font-mono text-[10px] tracking-widest text-[#9EA4AE] uppercase">
                      Website Preview
                    </p>
                  </div>
                )}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/75 via-transparent to-transparent" />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="font-mono text-[11px] tracking-wider text-[#9EA4AE] uppercase">
                    {project.category}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-bold text-white transition-colors group-hover:text-[#E5C582]">
                    {project.title}
                  </h3>
                </div>

                <div className="mt-5 border-t border-white/[0.08] pt-4">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenPreview(project);
                    }}
                    className="inline-flex w-full items-center justify-between rounded-full border border-white/15 bg-[#0B0B0E] px-4 py-2.5 text-xs font-semibold tracking-wide text-[#E5C582] uppercase transition-colors group-hover:border-[#D4AF6A] group-hover:bg-[#D4AF6A] group-hover:text-[#080808] cursor-pointer"
                  >
                    <span>View Live Website</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

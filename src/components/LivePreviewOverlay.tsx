"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowLeft,
  ExternalLink,
  Maximize2,
  Minimize2,
  Monitor,
  RefreshCw,
  ShieldAlert,
  Smartphone,
  Tablet,
} from "lucide-react";
import type { PortfolioProject } from "@/data/studio";

type ViewportMode = "desktop" | "tablet" | "mobile";
type PreviewPhase = "checking" | "loading-iframe" | "ready" | "fallback";

interface PreviewCheckResponse {
  projectId: string;
  embeddable: boolean;
  reason: "ok" | "frame-blocked" | "unreachable" | "http-error";
  statusCode: number | null;
  detail: string;
}

interface LivePreviewOverlayProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

const VIEWPORT_WIDTHS: Record<ViewportMode, string> = {
  desktop: "w-full",
  tablet: "w-full max-w-[768px]",
  mobile: "w-full max-w-[390px]",
};

function LivePreviewDialog({
  project,
  onClose,
}: {
  project: PortfolioProject;
  onClose: () => void;
}) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<PreviewPhase>("checking");
  const [viewport, setViewport] = useState<ViewportMode>("desktop");
  const [reloadKey, setReloadKey] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [fallbackReason, setFallbackReason] = useState<
    PreviewCheckResponse["reason"]
  >("frame-blocked");
  const [fallbackDetail, setFallbackDetail] = useState<string>("");

  useEffect(() => {
    const controller = new AbortController();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    fetch(`/api/preview-check?id=${encodeURIComponent(project.id)}`, {
      cache: "no-store",
      signal: controller.signal,
    })
      .then(async (response) => {
        if (controller.signal.aborted) return;
        if (!response.ok) {
          setFallbackReason("unreachable");
          setFallbackDetail(
            "Unable to verify embedded preview availability right now."
          );
          setPhase("fallback");
          return;
        }
        const data = (await response.json()) as PreviewCheckResponse;
        if (controller.signal.aborted) return;
        if (data.embeddable) {
          setPhase("loading-iframe");
        } else {
          setFallbackReason(data.reason);
          setFallbackDetail(data.detail);
          setPhase("fallback");
        }
      })
      .catch(() => {
        if (controller.signal.aborted) return;
        setFallbackReason("unreachable");
        setFallbackDetail(
          "Could not complete the preview verification check. You can still visit the original website directly."
        );
        setPhase("fallback");
      });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !document.fullscreenElement) {
        onClose();
      }
    };
    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("fullscreenchange", handleFullscreenChange);

    return () => {
      controller.abort();
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
      if (document.fullscreenElement) {
        void document.exitFullscreen().catch(() => {});
      }
    };
  }, [onClose, project.id, reloadKey]);

  useEffect(() => {
    if (phase !== "loading-iframe") return;
    const timer = window.setTimeout(() => {
      setPhase("ready");
    }, 4500);
    return () => window.clearTimeout(timer);
  }, [phase, reloadKey]);

  const handleRefresh = () => {
    setPhase("checking");
    setFallbackDetail("");
    setReloadKey((k) => k + 1);
  };

  const handleToggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement && overlayRef.current?.requestFullscreen) {
        await overlayRef.current.requestFullscreen();
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        setIsFullscreen((prev) => !prev);
      }
    } catch {
      setIsFullscreen((prev) => !prev);
    }
  };

  return (
    <motion.div
      ref={overlayRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
      className="fixed inset-0 z-50 flex flex-col bg-[#080808]"
      role="dialog"
      aria-modal="true"
      aria-label={`Live preview of ${project.title}`}
    >
      {/* Preview Studio Header Toolbar */}
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#0D0D11] px-4 py-3 sm:px-6">
        <div className="flex min-w-0 items-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/15 bg-[#16161C] px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-[#D4AF6A] hover:text-[#E5C582] cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Portfolio</span>
          </button>

          <div className="min-w-0">
            <h2 className="truncate font-display text-sm font-semibold text-white sm:text-base">
              {project.title}
            </h2>
            <p className="truncate text-xs text-[#9EA4AE]">{project.category}</p>
          </div>
        </div>

        {/* Viewport Switcher & Action Controls */}
        <div className="flex items-center gap-2">
          <div
            className="hidden items-center gap-1 rounded-full border border-white/10 bg-[#080808] p-1 md:flex"
            role="group"
            aria-label="Preview viewport size"
          >
            {(
              [
                { id: "desktop", icon: Monitor, label: "Desktop" },
                { id: "tablet", icon: Tablet, label: "Tablet" },
                { id: "mobile", icon: Smartphone, label: "Mobile" },
              ] as const
            ).map((item) => {
              const Icon = item.icon;
              const active = viewport === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setViewport(item.id)}
                  aria-label={`${item.label} preview`}
                  aria-pressed={active}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? "bg-[#D4AF6A] text-[#080808]"
                      : "text-[#9EA4AE] hover:text-white"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span className="hidden lg:inline">{item.label}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleRefresh}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#16161C] px-3.5 py-2 text-xs font-medium text-[#D6D8DC] transition-colors hover:border-[#D4AF6A] hover:text-white cursor-pointer"
            aria-label="Refresh live preview"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${
                phase === "checking" || phase === "loading-iframe"
                  ? "animate-spin text-[#D4AF6A]"
                  : ""
              }`}
            />
            <span className="hidden sm:inline">Refresh</span>
          </button>

          <button
            type="button"
            onClick={handleToggleFullscreen}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#16161C] px-3.5 py-2 text-xs font-medium text-[#D6D8DC] transition-colors hover:border-[#D4AF6A] hover:text-white cursor-pointer"
            aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
          >
            {isFullscreen ? (
              <Minimize2 className="h-3.5 w-3.5" />
            ) : (
              <Maximize2 className="h-3.5 w-3.5" />
            )}
            <span className="hidden sm:inline">
              {isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
            </span>
          </button>
        </div>
      </header>

      {/* Main Preview Stage */}
      <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-[#050507] p-2 sm:p-4">
        {/* Loading Indicator */}
        {(phase === "checking" || phase === "loading-iframe") && (
          <div className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#080808]/90 backdrop-blur-sm">
            <div className="relative flex h-14 w-14 items-center justify-center">
              <span className="absolute inset-0 animate-spin rounded-full border-2 border-[#D4AF6A]/20 border-t-[#D4AF6A]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#D4AF6A]" />
            </div>
            <p className="mt-5 font-display text-base font-medium text-white">
              Loading {project.title}
            </p>
            <p className="mt-1 text-xs text-[#9EA4AE]">
              {phase === "checking"
                ? "Verifying live embed compatibility..."
                : "Rendering live website inside MGG Web Studio..."}
            </p>
          </div>
        )}

        {/* Embedded Iframe (mounted only after embeddability check passes) */}
        {(phase === "loading-iframe" || phase === "ready") && (
          <div
            className={`relative mx-auto h-full overflow-hidden rounded-xl border border-white/15 bg-white shadow-2xl transition-all duration-300 ${VIEWPORT_WIDTHS[viewport]}`}
          >
            <iframe
              key={`${project.id}-${reloadKey}`}
              src={project.url}
              title={`${project.title} — Live Website Preview`}
              onLoad={() => setPhase("ready")}
              className="h-full w-full border-0 bg-white"
              loading="eager"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        )}

        {/* Honest Fallback for Blocked or Unreachable Websites */}
        {phase === "fallback" && (
          <div className="flex h-full w-full max-w-4xl flex-col items-center justify-center overflow-y-auto p-4 sm:p-6">
            <div className="w-full overflow-hidden rounded-2xl border border-white/15 bg-[#111114] shadow-2xl">
              {project.screenshot ? (
                <div className="relative aspect-[16/10] w-full border-b border-white/10 bg-[#080808]">
                  <Image
                    src={project.screenshot}
                    alt={`${project.title} captured preview`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 896px"
                    className="object-cover object-top"
                  />
                </div>
              ) : null}

              <div className="p-6 sm:p-8">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D4AF6A]/40 bg-[#D4AF6A]/10 text-[#E5C582]">
                    {fallbackReason === "frame-blocked" ? (
                      <ShieldAlert className="h-5 w-5" />
                    ) : (
                      <AlertCircle className="h-5 w-5" />
                    )}
                  </div>
                  <div>
                    <span className="font-mono text-[11px] tracking-widest text-[#D4AF6A] uppercase">
                      {fallbackReason === "frame-blocked"
                        ? "Embedded Preview Restricted"
                        : "Live Website Unavailable"}
                    </span>
                    <h3 className="mt-1 font-display text-xl font-bold text-white sm:text-2xl">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#D6D8DC]">
                      {fallbackDetail}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                  <button
                    type="button"
                    onClick={onClose}
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#080808] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-[#D4AF6A] hover:text-[#E5C582] cursor-pointer"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    <span>Back to Portfolio</span>
                  </button>

                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#D4AF6A] px-5 py-2.5 text-sm font-semibold text-[#080808] transition-colors hover:bg-[#E5C582]"
                  >
                    <span>Open Original Website</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}

export function LivePreviewOverlay({
  project,
  onClose,
}: LivePreviewOverlayProps) {
  return (
    <AnimatePresence>
      {project && (
        <LivePreviewDialog key={project.id} project={project} onClose={onClose} />
      )}
    </AnimatePresence>
  );
}

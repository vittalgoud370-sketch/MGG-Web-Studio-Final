"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, X } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/studio";

const STORAGE_KEY = "mgg-right-mascot-dismissed";
const MASCOT_EVENT = "mgg:right-mascot-change";

function subscribeRightMascot(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(MASCOT_EVENT, callback);
  window.addEventListener("mgg:restore-mascot", restoreAndNotify);

  function restoreAndNotify() {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {}
    callback();
  }

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(MASCOT_EVENT, callback);
    window.removeEventListener("mgg:restore-mascot", restoreAndNotify);
  };
}

function getDismissedSnapshot(): boolean {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

function getDismissedServerSnapshot(): boolean {
  return false;
}

/**
 * Fixed right-side MGG companion pet.
 * Stays in one fixed viewport position across every scroll position with subtle idle blinking & float.
 */
export function RightScrollMascot() {
  const [blinking, setBlinking] = useState(false);
  const [openMessage, setOpenMessage] = useState(false);

  const dismissed = useSyncExternalStore(
    subscribeRightMascot,
    getDismissedSnapshot,
    getDismissedServerSnapshot
  );

  useEffect(() => {
    const blinkInterval = window.setInterval(() => {
      setBlinking(true);
      window.setTimeout(() => setBlinking(false), 160);
    }, 3400);
    return () => window.clearInterval(blinkInterval);
  }, []);

  const handleDismiss = () => {
    setOpenMessage(false);
    try {
      window.localStorage.setItem(STORAGE_KEY, "1");
    } catch {}
    window.dispatchEvent(new CustomEvent(MASCOT_EVENT));
  };

  if (dismissed) {
    return null;
  }

  return (
    <div className="pointer-events-none fixed right-3 top-1/2 z-30 -translate-y-1/2 select-none sm:right-5">
      <div className="pointer-events-auto relative flex items-center">
        {/* Greeting Popover opening to the left of the pet */}
        <AnimatePresence>
          {openMessage && (
            <motion.div
              initial={{ opacity: 0, x: 8, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 8, scale: 0.96 }}
              transition={{ duration: 0.18 }}
              className="absolute right-14 w-64 max-w-[74vw] rounded-2xl border border-[#D4AF6A]/45 bg-[#111114]/95 p-4 shadow-2xl backdrop-blur-md sm:right-16"
            >
              <div className="flex items-start justify-between gap-2">
                <p className="text-xs font-medium leading-relaxed text-[#F7F7F8]">
                  Hey, exploring MGG Web Studio? Need help bringing your next
                  digital idea to life?
                </p>
                <button
                  type="button"
                  onClick={() => setOpenMessage(false)}
                  className="rounded p-0.5 text-[#9EA4AE] hover:text-white cursor-pointer"
                  aria-label="Close companion message"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="mt-3 flex items-center justify-between gap-2">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#D4AF6A] px-3.5 py-1.5 text-[11px] font-semibold text-[#080808] transition-colors hover:bg-[#E5C582]"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>Chat with MGG</span>
                </a>

                <button
                  type="button"
                  onClick={handleDismiss}
                  className="text-[11px] text-[#9EA4AE] underline-offset-2 hover:text-white hover:underline cursor-pointer"
                >
                  Hide
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
          className="group relative flex flex-col items-center"
        >
          <button
            type="button"
            onClick={() => setOpenMessage((prev) => !prev)}
            aria-label="Open MGG Studio Companion message"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF6A]/55 bg-[#111114]/95 shadow-xl backdrop-blur-sm transition-transform hover:scale-105 hover:border-[#E5C582] sm:h-12 sm:w-12 cursor-pointer"
          >
            {/* Circular MGG companion with idle blinking */}
            <svg
              viewBox="0 0 40 40"
              className="h-7 w-7 sm:h-8 sm:w-8"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="20"
                cy="20"
                r="14"
                fill="#14141A"
                stroke="#D6D8DC"
                strokeWidth="1.4"
              />
              <path
                d="M12 14 L15 8 L18.5 12.5"
                fill="#18181F"
                stroke="#D4AF6A"
                strokeWidth="1.3"
                strokeLinejoin="round"
              />
              <path
                d="M28 14 L25 8 L21.5 12.5"
                fill="#18181F"
                stroke="#D4AF6A"
                strokeWidth="1.3"
                strokeLinejoin="round"
              />
              <rect
                x="13"
                y="16"
                width="14"
                height="7"
                rx="3.5"
                fill="#080808"
              />
              <ellipse
                cx="17"
                cy="19.5"
                rx="1.4"
                ry={blinking ? "0.35" : "1.4"}
                fill="#E5C582"
              />
              <ellipse
                cx="23"
                cy="19.5"
                rx="1.4"
                ry={blinking ? "0.35" : "1.4"}
                fill="#E5C582"
              />
              <path
                d="M17 26.5 Q20 28.5 23 26.5"
                stroke="#D4AF6A"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>
          </button>

          <button
            type="button"
            onClick={handleDismiss}
            aria-label="Dismiss MGG mascot"
            className="mt-1 flex h-4.5 w-4.5 items-center justify-center rounded-full border border-white/15 bg-[#080808]/90 text-[#9EA4AE] opacity-80 transition-opacity hover:border-[#D4AF6A]/60 hover:text-white sm:opacity-0 sm:group-hover:opacity-100 cursor-pointer"
          >
            <X className="h-2.5 w-2.5" />
          </button>
        </motion.div>
      </div>
    </div>
  );
}

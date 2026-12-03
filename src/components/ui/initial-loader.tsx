"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Spinner } from "@/components/ui/spinner";

const LOADER_STORAGE_KEY = "atelier_initial_loaded";

export function InitialLoader() {
  const shouldReduceMotion = useReducedMotion();
  const [dismissed, setDismissed] = React.useState(false);

  React.useEffect(() => {
    let alreadyLoaded = false;
    try {
      alreadyLoaded = Boolean(sessionStorage.getItem(LOADER_STORAGE_KEY));
      if (!alreadyLoaded) {
        sessionStorage.setItem(LOADER_STORAGE_KEY, "1");
      }
    } catch {
      alreadyLoaded = true;
    }

    const delay = shouldReduceMotion || alreadyLoaded ? 0 : 600;
    const timer = setTimeout(() => {
      setDismissed(true);
    }, delay);

    return () => clearTimeout(timer);
  }, [shouldReduceMotion]);

  const show = !dismissed && !shouldReduceMotion;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          aria-label="Loading Shotsby_anikkk"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background px-6 text-foreground"
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center gap-5 text-center"
          >
            <div className="flex flex-col items-center gap-1.5">
              <span className="font-serif text-3xl font-medium tracking-[0.22em] uppercase sm:text-4xl">
                Shotsby_anikkk
              </span>
              <span className="font-mono text-[0.625rem] tracking-[0.28em] text-foreground-subtle uppercase">
                Photographic Archive
              </span>
            </div>

            <Spinner size="md" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

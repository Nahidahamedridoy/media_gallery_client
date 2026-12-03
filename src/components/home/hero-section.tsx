"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

/**
 * Hero Background Configuration
 * Set `src` to your chosen high-resolution photograph path or URL when ready.
 * Leave `null` to render the architectural obsidian & champagne-bronze exhibition backdrop.
 */
const HERO_MEDIA: {
  backgroundSrc: string | null;
  backgroundAlt: string;
  plateSrc: string | null;
  plateAlt: string;
  plateCaption: string;
} = {
  backgroundSrc: null,
  backgroundAlt: "Shotsby_anikkk exhibition hero photograph",
  plateSrc: null,
  plateAlt: "Featured exhibition plate",
  plateCaption: "Plate 00 · Exhibition IV",
};

export function HeroSection() {
  const sectionRef = React.useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.08]);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[88vh] items-center overflow-hidden border-b border-border bg-[#171614] pt-[var(--nav-height)] md:min-h-[94vh]"
    >
      {/* Customizable Hero Background Layer */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: bgY, scale: bgScale }}
        className="pointer-events-none absolute inset-0"
      >
        {HERO_MEDIA.backgroundSrc ? (
          <Image
            src={HERO_MEDIA.backgroundSrc}
            alt={HERO_MEDIA.backgroundAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        ) : (
          /* Architectural Obsidian & Warm Bronze Exhibition Backdrop */
          <div className="relative h-full w-full bg-[#171614]">
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-35"
              style={{
                backgroundImage:
                  "radial-gradient(ellipse 80% 60% at 70% 35%, rgba(182, 154, 114, 0.22), transparent 70%), radial-gradient(ellipse 60% 50% at 20% 80%, rgba(232, 224, 210, 0.08), transparent 70%)",
              }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-1/4 h-px bg-[#f3efe6]/[0.06]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-y-0 left-1/3 hidden w-px bg-[#f3efe6]/[0.05] lg:block"
            />
          </div>
        )}
      </motion.div>

      {/* Directional Editorial Scrim for Text Readability */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#171614]/92 via-[#171614]/60 to-[#171614]/35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171614]/85 via-transparent to-[#171614]/40"
      />

      {/* Exhibition Composition */}
      <div className="container-editorial relative z-10 py-14 sm:py-20 md:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Editorial Typography */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mb-5 flex items-center gap-3.5 sm:mb-6"
            >
              <span aria-hidden="true" className="h-px w-8 bg-[#b69a72]" />
              <p className="font-mono text-[0.6875rem] tracking-[0.28em] text-[#b69a72] uppercase">
                The Art of Seeing
              </p>
            </motion.div>

            <h1 className="font-serif text-[2.75rem] font-normal leading-[0.98] tracking-[-0.025em] text-[#f3efe6] sm:text-6xl md:text-7xl lg:text-[5.25rem]">
              <motion.span
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                className="block"
              >
                A World
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
                className="mt-1 block"
              >
                Through{" "}
                <span className="italic text-[#b69a72]">My Lens.</span>
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-md text-sm leading-relaxed text-[#e8e0d2]/85 sm:mt-7 sm:text-base"
            >
              An intimate archive of quiet light, architectural stillness, and
              fleeting atmospheres—curated as an enduring visual exhibition.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-4 sm:mt-9 sm:gap-6"
            >
              <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.98 }}>
                <Link
                  href="/gallery"
                  className="group inline-flex min-h-[48px] items-center justify-center gap-3 border border-[#b69a72] bg-[#b69a72] px-7 text-xs font-medium tracking-[0.16em] text-[#171614] uppercase transition-colors duration-300 hover:border-[#f3efe6] hover:bg-[#f3efe6]"
                >
                  <span>Explore Collection</span>
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </Link>
              </motion.div>

              <Link
                href="/about"
                className="inline-flex min-h-[44px] items-center border-b border-[#f3efe6]/30 px-1 text-xs font-medium tracking-[0.16em] text-[#f3efe6]/85 uppercase transition-colors duration-300 hover:border-[#b69a72] hover:text-[#b69a72]"
              >
                About Shotsby_anikkk
              </Link>
            </motion.div>
          </div>

          {/* Right Customizable Exhibition Frame */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="hidden md:block lg:col-span-5"
          >
            <figure className="group mx-auto max-w-sm border border-[#f3efe6]/20 bg-[#1c1b18]/80 p-3 backdrop-blur-sm shadow-lg lg:ml-auto lg:mr-0">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#171614]">
                {HERO_MEDIA.plateSrc ? (
                  <Image
                    src={HERO_MEDIA.plateSrc}
                    alt={HERO_MEDIA.plateAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 45vw, 380px"
                    className="object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center border border-[#f3efe6]/10 p-8 text-center">
                    <span className="mb-3 h-px w-8 bg-[#b69a72]/70" />
                    <p className="font-serif text-2xl italic text-[#f3efe6]/85">
                      Exhibition Plate
                    </p>
                    <p className="mt-2 font-mono text-[0.625rem] tracking-[0.2em] text-[#b69a72]/80 uppercase">
                      Shotsby_anikkk &middot; Curated Frame
                    </p>
                    <span className="mt-3 h-px w-8 bg-[#b69a72]/70" />
                  </div>
                )}
              </div>
              <figcaption className="flex items-center justify-between gap-3 px-1 pt-3 pb-1 font-mono text-[0.625rem] tracking-[0.16em] text-[#f3efe6]/70 uppercase">
                <span>{HERO_MEDIA.plateCaption}</span>
                <span className="text-[#b69a72]">Shotsby_anikkk</span>
              </figcaption>
            </figure>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#featured-works"
        aria-label="Scroll to featured works"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.6 }}
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2.5 font-mono text-[0.6rem] tracking-[0.26em] text-[#f3efe6]/70 uppercase transition-colors hover:text-[#b69a72] sm:inline-flex"
      >
        <span>Scroll</span>
        <span
          aria-hidden="true"
          className="animate-scroll-line block h-7 w-px bg-[#b69a72]"
        />
      </motion.a>
    </section>
  );
}

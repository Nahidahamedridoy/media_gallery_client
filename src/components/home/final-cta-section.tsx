"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { buttonClasses } from "@/lib/button-classes";
import {
  fadeUpVariants,
  staggerContainerVariants,
  VIEWPORT_ONCE,
} from "@/lib/motion";

export function FinalCtaSection() {
  return (
    <section className="py-20 md:py-28 lg:py-32">
      <motion.div
        variants={staggerContainerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        className="container-narrow text-center"
      >
        <motion.p variants={fadeUpVariants} className="editorial-eyebrow mb-4">
          The Exhibition
        </motion.p>
        <motion.h2
          variants={fadeUpVariants}
          className="editorial-title text-4xl sm:text-5xl md:text-6xl"
        >
          Every Frame Holds{" "}
          <span className="italic text-accent">a Story.</span>
        </motion.h2>
        <motion.p
          variants={fadeUpVariants}
          className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-foreground-muted sm:text-base"
        >
          Step into the complete collection of published photographs and quiet
          motion studies, curated across light, space, and atmosphere.
        </motion.p>

        <motion.div
          variants={fadeUpVariants}
          className="mt-9 flex justify-center"
        >
          <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.985 }}>
            <Link
              href="/gallery"
              className={buttonClasses({ variant: "primary", size: "lg" })}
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
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </Link>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}

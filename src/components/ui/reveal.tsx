"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  fadeUpVariants,
  slideInLeftVariants,
  slideInRightVariants,
  VIEWPORT_ONCE,
} from "@/lib/motion";

type RevealDirection = "up" | "left" | "right";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: RevealDirection;
}

const DIRECTION_VARIANTS = {
  up: fadeUpVariants,
  left: slideInLeftVariants,
  right: slideInRightVariants,
} as const;

export function Reveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
}: RevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={DIRECTION_VARIANTS[direction]}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      transition={delay ? { delay } : undefined}
      className={className}
    >
      {children}
    </motion.div>
  );
}

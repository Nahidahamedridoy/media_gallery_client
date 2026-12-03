"use client";

import { motion, useReducedMotion } from "framer-motion";

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className = "" }: SkeletonProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <div
        aria-hidden="true"
        className={`bg-surface-elevated ${className}`}
      />
    );
  }

  return (
    <motion.div
      aria-hidden="true"
      animate={{ opacity: [0.55, 0.9, 0.55] }}
      transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
      className={`bg-surface-elevated ${className}`}
    />
  );
}

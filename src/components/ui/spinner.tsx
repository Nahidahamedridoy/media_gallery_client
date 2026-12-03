"use client";

import { motion, useReducedMotion } from "framer-motion";

interface SpinnerProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE_CLASSES = {
  sm: "h-3.5 w-3.5 border-[1.5px]",
  md: "h-5 w-5 border-[1.5px]",
  lg: "h-8 w-8 border-2",
} as const;

export function Spinner({ size = "md", className = "" }: SpinnerProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <span
        role="status"
        aria-label="Loading"
        className={`inline-block rounded-full border-border-strong border-t-accent ${SIZE_CLASSES[size]} ${className}`}
      />
    );
  }

  return (
    <motion.span
      role="status"
      aria-label="Loading"
      animate={{ rotate: 360 }}
      transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }}
      className={`inline-block rounded-full border-border-strong border-t-accent ${SIZE_CLASSES[size]} ${className}`}
    />
  );
}

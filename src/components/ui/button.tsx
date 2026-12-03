"use client";

import * as React from "react";
import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";
import { Spinner } from "@/components/ui/spinner";
import {
  buttonClasses,
  type ButtonSize,
  type ButtonVariant,
} from "@/lib/button-classes";
import { LUXURY_EASE } from "@/lib/motion";

export { buttonClasses, type ButtonSize, type ButtonVariant };

export interface ButtonProps
  extends Omit<HTMLMotionProps<"button">, "children"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  children?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      isLoading = false,
      disabled,
      className = "",
      type = "button",
      children,
      ...props
    },
    ref
  ) => {
    const shouldReduceMotion = useReducedMotion();
    const isDisabled = Boolean(disabled || isLoading);

    return (
      <motion.button
        ref={ref}
        type={type}
        disabled={isDisabled}
        aria-busy={isLoading || undefined}
        whileHover={
          shouldReduceMotion || isDisabled ? undefined : { y: -1 }
        }
        whileTap={
          shouldReduceMotion || isDisabled ? undefined : { scale: 0.985 }
        }
        transition={{ duration: 0.18, ease: LUXURY_EASE }}
        className={buttonClasses({ variant, size, className })}
        {...props}
      >
        {isLoading && <Spinner size="sm" />}
        {children}
      </motion.button>
    );
  }
);

Button.displayName = "Button";

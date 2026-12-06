"use client";

import { motion, useReducedMotion } from "motion/react";

type TextRevealProps = {
  children: React.ReactNode;
  delay?: number;
};

export function TextReveal({ children, delay = 0 }: TextRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <span className="text-reveal">
      <motion.span
        initial={prefersReducedMotion ? false : { opacity: 0, y: "110%" }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: prefersReducedMotion ? 0 : 0.9,
          delay: prefersReducedMotion ? 0 : delay,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {children}
      </motion.span>
    </span>
  );
}

"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

export function Reveal({
  children,
  className,
  onLoad = false,
}: {
  children: ReactNode;
  className?: string;
  onLoad?: boolean;
}) {
  const reducedMotion = useReducedMotion();
  const entrance = reducedMotion ? undefined : { opacity: [0.65, 1], y: [14, 0] };

  return (
    <motion.div
      className={className}
      initial={false}
      animate={onLoad ? entrance : undefined}
      whileInView={onLoad ? undefined : entrance}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

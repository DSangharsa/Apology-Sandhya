"use client";

import { motion, useReducedMotion } from "framer-motion";
import { heartPulse } from "@/components/animations/variants";
import { cn } from "@/lib/utils";

type HeartProps = {
  size?: number;
  className?: string;
  glow?: boolean;
};

export function Heart({ size = 140, className, glow = true }: HeartProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      variants={prefersReducedMotion ? undefined : heartPulse}
      initial={prefersReducedMotion ? false : "hidden"}
      animate={prefersReducedMotion ? undefined : "show"}
      className={cn("relative grid place-items-center", className)}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      {glow ? (
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,var(--color-pink-1),transparent_70%)] opacity-35 blur-xl" />
      ) : null}
      <div
        className="heart-shape relative"
        style={{ width: Math.round(size * 0.7), height: Math.round(size * 0.64) }}
      />
    </motion.div>
  );
}

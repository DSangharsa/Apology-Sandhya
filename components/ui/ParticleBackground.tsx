"use client";

import { motion, useReducedMotion } from "framer-motion";
import { floatingParticle } from "@/components/animations/variants";

type Particle = {
  id: number;
  left: string;
  top: string;
  size: number;
  delay: number;
  duration: number;
  symbol: "dot" | "heart";
};

const particles: Particle[] = Array.from({ length: 26 }).map((_, index) => {
  const size = 2 + (index % 4);
  return {
    id: index,
    left: `${(index * 17) % 100}%`,
    top: `${(index * 29) % 100}%`,
    size,
    delay: (index % 7) * 0.7,
    duration: 7 + (index % 6) * 1.1,
    symbol: index % 9 === 0 ? "heart" : "dot",
  };
});

export function ParticleBackground() {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {particles.map((particle) => (
        <motion.span
          key={particle.id}
          className="absolute text-[var(--color-pink-soft)]"
          style={{
            left: particle.left,
            top: particle.top,
            width: particle.size,
            height: particle.size,
            fontSize: particle.size + 5,
            opacity: 0.25,
          }}
          variants={floatingParticle}
          initial="hidden"
          animate="show"
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Number.POSITIVE_INFINITY,
            repeatType: "mirror",
            ease: "easeInOut",
          }}
        >
          {particle.symbol === "heart" ? "♡" : "•"}
        </motion.span>
      ))}
    </div>
  );
}

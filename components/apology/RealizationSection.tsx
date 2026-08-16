"use client";

import { motion } from "framer-motion";
import { Heart } from "@/components/ui/Heart";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { fadeUp, staggerChildren } from "@/components/animations/variants";
import { realizationContent } from "@/data/apology";

export function RealizationSection() {
  const glowDots = [
    { left: "41%", top: "40%" },
    { left: "58%", top: "38%" },
    { left: "35%", top: "52%" },
    { left: "63%", top: "52%" },
  ];

  return (
    <section id="realization" className="section-shell relative px-4 py-24 sm:px-5 md:px-6 md:py-32">
      <div className="mx-auto max-w-4xl">
        <SectionHeading title={realizationContent.heading} subtitle={realizationContent.subheading} />

        <motion.div
          className="relative mt-10 flex items-center justify-center"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.45 }}
        >
          {glowDots.map((dot) => (
            <motion.span
              key={`${dot.left}-${dot.top}`}
              className="absolute h-2 w-2 rounded-full bg-[var(--color-pink-soft)] blur-[1px]"
              style={{ left: dot.left, top: dot.top }}
              animate={{ opacity: [0.2, 0.7, 0.3], y: [0, -8, 0] }}
              transition={{ duration: 3.5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
              aria-hidden="true"
            />
          ))}
          <Heart size={150} />
        </motion.div>

        <motion.div
          variants={staggerChildren}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.32 }}
          className="mx-auto mt-10 max-w-2xl space-y-4 text-center"
        >
          {realizationContent.lines.map((line) => (
            <motion.p key={line} variants={fadeUp} className="text-base text-[var(--color-text-1)] md:text-lg">
              {line}
            </motion.p>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

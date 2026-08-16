"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/components/animations/variants";

type SectionHeadingProps = {
  title: string;
  subtitle?: string;
  centered?: boolean;
};

export function SectionHeading({ title, subtitle, centered = true }: SectionHeadingProps) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.35 }}
      className={centered ? "text-center" : "text-left"}
    >
      <h2 className="font-display text-4xl leading-tight text-[var(--color-text-0)] md:text-5xl">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-4 text-base text-[var(--color-text-1)] md:text-lg">{subtitle}</p>
      ) : null}
    </motion.div>
  );
}

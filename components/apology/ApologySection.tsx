"use client";

import { motion } from "framer-motion";
import { Heart } from "@/components/ui/Heart";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { apologyCenterpiece } from "@/data/apology";
import { fadeUp, staggerChildren } from "@/components/animations/variants";

export function ApologySection() {
  return (
    <section id="apology" className="section-shell relative px-4 py-24 sm:px-5 md:px-6 md:py-32">
      <div className="mx-auto max-w-4xl text-center">
        <Heart size={170} className="mx-auto mb-8" />
        <SectionHeading title={apologyCenterpiece.heading} subtitle={apologyCenterpiece.subheading} />

        <motion.div
          variants={staggerChildren}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.32 }}
          className="mx-auto mt-12 max-w-2xl space-y-4"
        >
          {apologyCenterpiece.lines.map((line) => (
            <motion.p key={line} variants={fadeUp} className="text-base text-[var(--color-text-1)] md:text-lg">
              {line}
            </motion.p>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

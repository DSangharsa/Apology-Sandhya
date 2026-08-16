"use client";

import { motion } from "framer-motion";
import { Heart } from "@/components/ui/Heart";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { fadeUp } from "@/components/animations/variants";
import { meaningContent } from "@/data/apology";

export function MeaningSection() {
  return (
    <section id="meaning" className="section-shell relative px-4 py-24 sm:px-5 md:px-6 md:py-32">
      <div className="mx-auto max-w-5xl text-center">
        <SectionHeading title={meaningContent.heading} />

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.32 }}
          className="mx-auto mt-10 max-w-lg rounded-[36px] border border-white/10 bg-[radial-gradient(circle_at_50%_35%,rgba(255,143,199,0.25),rgba(109,74,255,0.12),transparent_80%)] px-10 py-14 shadow-[0_20px_80px_rgba(7,4,25,0.7)]"
        >
          <Heart size={165} className="mx-auto mb-6" />
          <p className="font-display text-2xl text-[var(--color-text-0)] md:text-3xl">{meaningContent.centerText}</p>
        </motion.div>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mx-auto mt-8 max-w-3xl text-base text-[var(--color-text-1)] md:text-lg"
        >
          {meaningContent.lineOne}
        </motion.p>
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mx-auto mt-4 max-w-3xl text-base text-[var(--color-text-1)] md:text-lg"
        >
          {meaningContent.lineTwo}
        </motion.p>
      </div>
    </section>
  );
}

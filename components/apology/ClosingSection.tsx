"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/components/animations/variants";
import { closingContent } from "@/data/apology";

export function ClosingSection() {
  return (
    <section id="closing" className="section-shell relative px-4 pb-16 pt-20 sm:px-5 md:px-6 md:pb-24">
      <motion.footer
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.35 }}
        className="mx-auto max-w-3xl border-t border-[var(--color-border)] pt-10 text-center"
      >
        <p className="text-base text-[var(--color-text-1)] md:text-lg">{closingContent.lineOne}</p>
        <p className="mt-3 text-base text-[var(--color-text-1)] md:text-lg">{closingContent.lineTwo}</p>
        <p className="mt-8 font-script text-4xl text-[var(--color-pink-soft)]">{closingContent.signature}</p>
      </motion.footer>
    </section>
  );
}

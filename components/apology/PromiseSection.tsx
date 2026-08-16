"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { promiseItems } from "@/data/apology";
import { fadeUp, staggerChildren } from "@/components/animations/variants";

export function PromiseSection() {
  return (
    <section id="promise" className="section-shell relative px-4 py-24 sm:px-5 md:px-6 md:py-32">
      <div className="mx-auto max-w-5xl">
        <SectionHeading title="I Promise..." subtitle="Not perfect words. Real effort." />

        <GlassCard className="mx-auto mt-12 max-w-3xl bg-[linear-gradient(180deg,rgba(139,92,246,0.15),rgba(255,111,174,0.08))]">
          <motion.ul
            variants={staggerChildren}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="space-y-4"
          >
            {promiseItems.map((promise) => (
              <motion.li
                key={promise.text}
                variants={fadeUp}
                className="rounded-2xl border border-white/10 bg-[rgba(255,255,255,0.03)] px-4 py-4 text-sm leading-7 text-[var(--color-text-1)] md:px-5 md:text-base"
              >
                <span className="mr-2 text-[var(--color-pink-soft)]">♡</span>
                {promise.text}
              </motion.li>
            ))}
          </motion.ul>
        </GlassCard>
      </div>
    </section>
  );
}

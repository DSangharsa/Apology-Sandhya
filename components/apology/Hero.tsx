"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Heart } from "@/components/ui/Heart";
import { Button } from "@/components/ui/Button";
import { fadeUp, staggerChildren } from "@/components/animations/variants";
import { introContent } from "@/data/apology";

const burstHearts = Array.from({ length: 8 }).map((_, index) => ({
  id: index,
  left: `${20 + ((index * 9) % 62)}%`,
  delay: index * 0.06,
}));

export function Hero() {
  const [burst, setBurst] = useState(false);

  const scrollToRealization = () => {
    setBurst(true);
    window.setTimeout(() => setBurst(false), 900);
    const nextSection = document.getElementById("realization");
    nextSection?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="intro" className="section-shell relative flex min-h-screen items-center justify-center overflow-hidden px-4 sm:px-5 md:px-6">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_60%_35%,rgba(139,92,246,0.26),transparent_52%),radial-gradient(circle_at_45%_70%,rgba(255,111,174,0.16),transparent_60%)]" />

      <motion.div
        variants={staggerChildren}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto max-w-3xl text-center"
      >
        {burst
          ? burstHearts.map((item) => (
              <motion.span
                key={item.id}
                initial={{ opacity: 0, y: 8, scale: 0.8 }}
                animate={{ opacity: [0, 0.7, 0], y: -46, scale: [0.8, 1, 0.8] }}
                transition={{ duration: 0.85, delay: item.delay, ease: "easeOut" }}
                className="pointer-events-none absolute text-[var(--color-pink-soft)]"
                style={{ left: item.left, top: "72%" }}
                aria-hidden="true"
              >
                ♡
              </motion.span>
            ))
          : null}

        <motion.p variants={fadeUp} className="mb-5 text-sm tracking-[0.18em] text-[var(--color-text-2)]">
          {introContent.to}
        </motion.p>
        <motion.h1
          variants={fadeUp}
          className="font-script text-6xl text-[var(--color-text-0)] sm:text-7xl md:text-8xl"
        >
          {introContent.title}
        </motion.h1>
        <motion.p variants={fadeUp} className="mt-6 text-base text-[var(--color-text-1)] sm:text-lg">
          {introContent.subtitle}
        </motion.p>
        <motion.p variants={fadeUp} className="mt-4 text-sm text-[var(--color-text-2)]">
          {introContent.instruction}
        </motion.p>

        <motion.div variants={fadeUp} className="mt-10 flex flex-col items-center gap-6">
          <Heart size={118} className="opacity-95" />
          <Button type="button" onClick={scrollToRealization} className="px-8">
            Begin
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
}

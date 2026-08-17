"use client";

import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Heart } from "@/components/ui/Heart";
import { fadeUp, staggerChildren } from "@/components/animations/variants";
import { finalMessages } from "@/data/apology";

type AnswerState = "idle" | "yes" | "no";

const celebrationHearts = Array.from({ length: 14 }).map((_, index) => ({
  id: index,
  left: `${6 + (index * 7) % 90}%`,
  delay: (index % 5) * 0.18,
}));

export function ForgivenessSection() {
  const [answer, setAnswer] = useState<AnswerState>("idle");
  const hasResponded = useRef(false);
  const prefersReducedMotion = useReducedMotion();

  const revealLines = useMemo(() => finalMessages.preQuestionLines, []);

  const handleAnswer = (response: "yes" | "no") => {
    if (hasResponded.current) return;
    hasResponded.current = true;
    setAnswer(response);

    fetch("/api/forgiveness", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ response }),
    }).catch(() => {
      // Silent failure. Errors are logged server-side.
    });
  };

  return (
    <section id="forgiveness" className="section-shell relative overflow-hidden px-4 py-24 sm:px-5 md:px-6 md:py-32">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_50%,rgba(109,74,255,0.18),transparent_58%)]" />

      <div className="mx-auto max-w-4xl text-center">
        <Heart size={132} className="mx-auto mb-9" />

        <motion.div
          variants={staggerChildren}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="space-y-3"
        >
          {revealLines.map((line) => (
            <motion.p key={line} variants={fadeUp} className="text-base text-[var(--color-text-1)] md:text-lg">
              {line}
            </motion.p>
          ))}
        </motion.div>

        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.5 }}
          className="mt-10 font-display text-4xl text-[var(--color-text-0)] md:text-5xl"
        >
          {finalMessages.question}
        </motion.h2>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button
            type="button"
            disabled={answer !== "idle"}
            className="disabled:cursor-not-allowed disabled:opacity-60"
            onClick={() => handleAnswer("yes")}
          >
            Yes, I forgive you ♡
          </Button>
          <Button
            type="button"
            variant="secondary"
            disabled={answer !== "idle"}
            className="disabled:cursor-not-allowed disabled:opacity-60"
            onClick={() => handleAnswer("no")}
          >
            Not yet
          </Button>
        </div>

        <AnimatePresence mode="wait">
          {answer === "yes" ? (
            <motion.div
              key="yes"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="relative mx-auto mt-10 max-w-2xl rounded-3xl border border-[var(--color-border)] bg-[radial-gradient(circle_at_50%_30%,rgba(255,193,220,0.28),rgba(255,111,174,0.13),transparent_72%)] px-6 py-8"
            >
              {!prefersReducedMotion
                ? celebrationHearts.map((item) => (
                    <motion.span
                      key={item.id}
                      className="pointer-events-none absolute -bottom-2 text-[var(--color-pink-soft)]"
                      style={{ left: item.left }}
                      initial={{ opacity: 0, y: 18, scale: 0.7 }}
                      animate={{ opacity: [0, 0.9, 0], y: -88, scale: [0.7, 1, 0.8] }}
                      transition={{ duration: 2.2, repeat: Number.POSITIVE_INFINITY, delay: item.delay }}
                      aria-hidden="true"
                    >
                      ♡
                    </motion.span>
                  ))
                : null}

              {finalMessages.yesText.map((line) => (
                <p key={line} className="relative z-10 text-base text-[var(--color-text-0)] md:text-lg">
                  {line}
                </p>
              ))}
            </motion.div>
          ) : null}

          {answer === "no" ? (
            <motion.div
              key="no"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              className="mx-auto mt-10 max-w-2xl rounded-3xl border border-[var(--color-border)] bg-[rgba(255,255,255,0.03)] px-6 py-8"
            >
              {finalMessages.noText.map((line) => (
                <p key={line} className="text-base text-[var(--color-text-1)] md:text-lg">
                  {line}
                </p>
              ))}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </section>
  );
}

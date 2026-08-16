"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { letterContent } from "@/data/apology";
import { cn } from "@/lib/utils";

export function LetterSection() {
  const [isLetterOpen, setIsLetterOpen] = useState(false);
  const [isOpening, setIsOpening] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const openLetter = () => {
    if (isLetterOpen || isOpening) {
      return;
    }

    setIsOpening(true);
    setIsLetterOpen(true);
    window.setTimeout(() => {
      setIsOpening(false);
    }, prefersReducedMotion ? 300 : 900);
  };

  return (
    <section id="letter" className="section-shell relative px-4 py-24 sm:px-5 md:px-6 md:py-32">
      <div className="mx-auto max-w-4xl text-center">
        <SectionHeading title={letterContent.intro} />

        <div className="mx-auto mt-12 w-[min(90%,600px)]">
          <motion.div
            animate={isLetterOpen ? "opened" : "closed"}
            className={cn(
              "relative mx-auto w-full",
              isLetterOpen
                ? "min-h-[840px] sm:min-h-[780px] md:min-h-[720px]"
                : "min-h-[240px]",
            )}
          >
            <motion.div
              variants={{
                closed: { rotateX: 0, opacity: 1 },
                opened: prefersReducedMotion
                  ? { rotateX: 0, opacity: 0.25 }
                  : { rotateX: -165, opacity: 0.85 },
              }}
              transition={{ duration: prefersReducedMotion ? 0.35 : 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-1/2 top-0 z-20 h-[106px] w-[94%] -translate-x-1/2 origin-top rounded-t-[24px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.16),rgba(255,255,255,0.06))]"
              style={{ transformStyle: "preserve-3d" }}
            />
            <div className="absolute bottom-0 left-1/2 z-10 h-[160px] w-[94%] -translate-x-1/2 rounded-[22px] border border-white/10 bg-[linear-gradient(180deg,rgba(139,92,246,0.2),rgba(10,8,26,0.85))] shadow-[0_20px_70px_rgba(0,0,0,0.5)]" />

            <AnimatePresence>
              {isLetterOpen ? (
                <motion.article
                  id="letter-content"
                  key="letter-content"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: prefersReducedMotion ? 0 : -12 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: prefersReducedMotion ? 0.35 : 0.8, ease: "easeOut" }}
                  className="absolute left-1/2 top-16 z-30 w-[90%] -translate-x-1/2 rounded-2xl border border-white/12 bg-[rgba(8,8,23,0.82)] p-5 text-left shadow-[0_16px_55px_rgba(0,0,0,0.45)] sm:p-6 md:p-8"
                >
                  <div className="space-y-4">
                    {letterContent.paragraphs.map((paragraph, index) => (
                      <p
                        key={paragraph}
                        className={
                          index === 0
                            ? "font-script text-4xl leading-[1.7] text-[var(--color-pink-soft)] md:text-5xl"
                            : "font-display text-lg leading-[1.7] text-[var(--color-text-1)] md:text-2xl"
                        }
                      >
                        {paragraph}
                      </p>
                    ))}
                    <p className="pt-2 text-right font-script text-3xl leading-[1.7] text-[var(--color-pink-soft)]">
                      {letterContent.signoff}
                    </p>
                  </div>
                </motion.article>
              ) : null}
            </AnimatePresence>
          </motion.div>

          <div className="mt-10">
            <Button
              type="button"
              onClick={openLetter}
              disabled={isOpening || isLetterOpen}
              aria-expanded={isLetterOpen}
              aria-controls="letter-content"
            >
              {isLetterOpen ? letterContent.buttonOpen : letterContent.buttonClosed}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

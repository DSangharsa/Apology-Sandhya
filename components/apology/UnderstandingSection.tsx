"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { apologyReasons } from "@/data/apology";
import { cn } from "@/lib/utils";

export function UnderstandingSection() {
  const [activeCard, setActiveCard] = useState(0);
  const cardRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const ratioMapRef = useRef<Record<number, number>>({});

  const activeTitle = useMemo(() => apologyReasons[activeCard]?.title, [activeCard]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const indexAttr = entry.target.getAttribute("data-card-index");
          if (indexAttr === null) {
            return;
          }

          const index = Number(indexAttr);
          ratioMapRef.current[index] = entry.isIntersecting ? entry.intersectionRatio : 0;
        });

        const ranked = Object.entries(ratioMapRef.current)
          .map(([index, ratio]) => ({ index: Number(index), ratio }))
          .sort((a, b) => b.ratio - a.ratio);

        const next = ranked.find((item) => item.ratio >= 0.5);
        if (next && next.index !== activeCard) {
          setActiveCard(next.index);
        }
      },
      {
        threshold: [0.3, 0.45, 0.6, 0.75],
        rootMargin: "-8% 0px -18% 0px",
      },
    );

    cardRefs.current.forEach((card) => {
      if (card) {
        observer.observe(card);
      }
    });

    return () => observer.disconnect();
  }, [activeCard]);

  return (
    <section id="understanding" className="section-shell relative px-4 py-24 sm:px-5 md:px-6 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          title="I understand why you're hurt."
          subtitle="I have been reflecting on where I failed you."
        />

        <motion.div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-5 lg:grid-cols-3 lg:gap-6">
          {apologyReasons.map((reason, index) => {
            const isActive = activeCard === index;
            return (
              <motion.button
                key={reason.title}
                type="button"
                data-card-index={index}
                ref={(node) => {
                  cardRefs.current[index] = node;
                }}
                onClick={() => setActiveCard(index)}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.45 }}
                transition={{ duration: 0.7, delay: index * 0.16, ease: [0.22, 1, 0.36, 1] }}
                className={cn(
                  "text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-pink-soft)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg-0)]",
                )}
                aria-pressed={isActive}
                aria-controls={`reason-panel-${index}`}
              >
                <GlassCard
                  className={cn(
                    "h-full min-h-[190px] border-white/10 transition duration-400",
                    isActive
                      ? "border-[var(--color-pink-1)] shadow-[0_0_40px_rgba(255,111,174,0.25)]"
                      : "shadow-[0_0_22px_rgba(109,74,255,0.14)]",
                  )}
                >
                  <motion.p
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.45 }}
                    transition={{ duration: 0.55, delay: index * 0.12, ease: "easeOut" }}
                    className="font-display text-2xl text-[var(--color-text-0)]"
                  >
                    {reason.title}
                  </motion.p>
                  <motion.div
                    id={`reason-panel-${index}`}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.62, delay: 0.25 + index * 0.15, ease: "easeOut" }}
                    className="mt-3 text-sm leading-7 text-[var(--color-text-1)]"
                  >
                    {reason.description}
                  </motion.div>
                </GlassCard>
              </motion.button>
            );
          })}
        </motion.div>

        <p className="mt-8 text-center text-sm uppercase tracking-[0.2em] text-[var(--color-text-2)]">
          Reflecting now on: {activeTitle?.toUpperCase()}
        </p>
      </div>
    </section>
  );
}

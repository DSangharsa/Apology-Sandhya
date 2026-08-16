"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Intro", href: "#intro" },
  { label: "Realization", href: "#realization" },
  { label: "Understanding", href: "#understanding" },
  { label: "Apology", href: "#apology" },
  { label: "Why You Matter", href: "#meaning" },
  { label: "Promise", href: "#promise" },
  { label: "Letter", href: "#letter" },
  { label: "Forgiveness", href: "#forgiveness" },
  { label: "Closing", href: "#closing" },
];

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <nav className="fixed left-1/2 top-5 z-30 hidden -translate-x-1/2 md:block" aria-label="Page sections">
        <ul className="mx-auto flex max-w-full items-center gap-2 rounded-full border border-[var(--color-border)] bg-[rgba(8,8,23,0.62)] p-1 px-2 backdrop-blur-xl">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="block whitespace-nowrap rounded-full px-3 py-2 text-[10px] uppercase tracking-[0.14em] text-[var(--color-text-2)] transition hover:bg-[rgba(255,255,255,0.07)] hover:text-[var(--color-text-1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-pink-soft)]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="fixed left-4 top-4 z-40 md:hidden">
        <button
          type="button"
          onClick={() => setIsOpen((value) => !value)}
          className="grid h-11 w-11 place-items-center rounded-full border border-[var(--color-border)] bg-[rgba(8,8,23,0.84)] text-[var(--color-text-1)] shadow-[0_10px_35px_rgba(0,0,0,0.4)] backdrop-blur-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-pink-soft)]"
          aria-expanded={isOpen}
          aria-controls="mobile-nav"
          aria-label="Toggle section navigation"
        >
          {isOpen ? <X size={16} aria-hidden="true" /> : <Menu size={16} aria-hidden="true" />}
        </button>

        <AnimatePresence>
          {isOpen ? (
            <motion.nav
              id="mobile-nav"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: "easeOut" }}
              className="mt-2 w-48 rounded-2xl border border-[var(--color-border)] bg-[rgba(8,8,23,0.92)] p-2 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl"
              aria-label="Mobile section navigation"
            >
              <ul className="space-y-1">
                {links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="block rounded-xl px-3 py-2 text-xs uppercase tracking-[0.14em] text-[var(--color-text-2)] transition hover:bg-[rgba(255,255,255,0.07)] hover:text-[var(--color-text-1)]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.nav>
          ) : null}
        </AnimatePresence>
      </div>
    </>
  );
}

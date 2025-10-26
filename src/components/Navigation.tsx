"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";

const navItems = [
  { label: "Experience", href: "#experience" },
  { label: "Quests", href: "#quests" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

type NavigationProps = {
  progress: number;
};

export default function Navigation({ progress }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);
  const progressPercentage = Math.floor(progress * 100);

  return (
    <header className="sticky top-0 z-40 backdrop-blur-xl bg-surface/70 border-b border-white/10">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4" aria-label="Primary">
        <a href="#experience" className="flex items-center gap-3 text-lg font-semibold font-heading focus-ring" aria-label="Navigate to experience section">
          <span className="relative inline-flex h-10 w-10 items-center justify-center rounded-full bg-indigoAccent/20 text-indigo-200 shadow-glow">
            <span className="absolute inset-0 rounded-full bg-indigoAccent/20 blur-xl" aria-hidden />
            <span className="text-xl">🎮</span>
          </span>
          <span className="hidden sm:block">Umer&apos;s Playground</span>
        </a>

        <button
          type="button"
          className="focus-ring flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm font-medium text-slate-200 transition hover:bg-white/10 sm:hidden"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
        >
          <span>{isOpen ? "Close" : "Menu"}</span>
          <span aria-hidden>{isOpen ? "✕" : "☰"}</span>
        </button>

        <ul className="hidden items-center gap-6 text-sm font-medium sm:flex" id="desktop-menu">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="focus-ring rounded-full border border-transparent px-4 py-2 text-slate-200 transition hover:border-white/10 hover:bg-white/10"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="border-t border-white/10 bg-surfaceAlt/80">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-6 py-3">
          <div className="flex flex-1 items-center gap-3" aria-live="polite" aria-atomic="true">
            <span className="text-xs uppercase tracking-[0.3em] text-indigoAccent/80">Portfolio Completion</span>
            <div className="relative h-2 flex-1 overflow-hidden rounded-full bg-slate-800/80" role="progressbar" aria-valuenow={progressPercentage} aria-valuemin={0} aria-valuemax={100}>
              <motion.span
                className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-indigoAccent via-indigoAccent to-secondaryAccent"
                initial={{ width: 0 }}
                animate={{ width: `${Math.max(progressPercentage, 4)}%` }}
                transition={{ type: "spring", stiffness: 120, damping: 20 }}
              />
            </div>
            <span className="w-14 text-right text-sm font-semibold text-slate-100">{progressPercentage}%</span>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="border-t border-white/10 bg-surfaceAlt/90 sm:hidden"
          >
            <ul className="flex flex-col gap-2 px-6 py-4 text-base font-medium">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={clsx(
                      "block rounded-xl border border-transparent px-4 py-3 transition",
                      "hover:border-indigoAccent/40 hover:bg-indigoAccent/10",
                    )}
                    onClick={() => setIsOpen(false)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

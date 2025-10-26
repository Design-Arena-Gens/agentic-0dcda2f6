"use client";

import { motion } from "framer-motion";
import clsx from "clsx";

type Milestone = {
  label: string;
  description: string;
  achieved: boolean;
};

type GamificationPanelProps = {
  points: number;
  maxPoints: number;
  completedActions: number;
  totalActions: number;
  milestones: Milestone[];
};

export default function GamificationPanel({
  points,
  maxPoints,
  completedActions,
  totalActions,
  milestones,
}: GamificationPanelProps) {
  const completion = Math.min(points / maxPoints, 1);

  return (
    <section id="quests" className="glass-panel border border-white/10 p-6 shadow-xl">
      <header className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-heading font-semibold text-slate-50">Quest Log</h2>
        <div className="rounded-full border border-white/10 bg-white/10 px-4 py-1 text-xs font-medium uppercase tracking-widest text-indigoAccent">
          {completedActions} / {totalActions} quests completed
        </div>
      </header>

      <div className="space-y-6">
        <div>
          <p className="text-sm text-slate-300">Total Experience</p>
          <div className="mt-2 flex items-center gap-3">
            <div className="relative h-2 flex-1 overflow-hidden rounded-full bg-slate-800" aria-hidden>
              <motion.span
                initial={{ width: 0 }}
                animate={{ width: `${completion * 100}%` }}
                transition={{ delay: 0.1, duration: 0.7, ease: "easeOut" }}
                className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-indigoAccent to-secondaryAccent"
              />
            </div>
            <span className="text-sm font-semibold text-slate-100">{points} XP</span>
          </div>
        </div>

        <ul className="grid gap-3 text-sm">
          {milestones.map((milestone) => (
            <li
              key={milestone.label}
              className={clsx(
                "flex items-start gap-3 rounded-2xl border border-white/10 p-3 transition",
                milestone.achieved ? "bg-indigoAccent/15 text-slate-100" : "bg-white/5 text-slate-300",
              )}
            >
              <span aria-hidden className="mt-0.5 text-lg">
                {milestone.achieved ? "✨" : "🗺️"}
              </span>
              <div>
                <p className="font-semibold text-slate-100">{milestone.label}</p>
                <p className="text-xs text-slate-300">{milestone.description}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="rounded-2xl border border-indigoAccent/30 bg-indigoAccent/15 p-4 text-sm text-indigo-100">
          <p className="font-semibold">Daily Challenge</p>
          <p className="mt-1 text-indigo-100/80">
            Unlock bonus XP by discovering hidden interactions across the showcase. Track your completion via the
            progress panel above.
          </p>
        </div>
      </div>
    </section>
  );
}

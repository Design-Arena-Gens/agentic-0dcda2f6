"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import Navigation from "@/components/Navigation";
import ParallaxScene from "@/components/ParallaxScene";
import ProjectCard from "@/components/ProjectCard";
import GamificationPanel from "@/components/GamificationPanel";
import ContactSection from "@/components/ContactSection";
import type { Project } from "@/lib/projects";

const STORAGE_KEY = "umer-gamified-portfolio";
const VIEW_REWARD = 35;
const DOWNLOAD_REWARD = 45;
const CONTACT_REWARD = 60;

type StoredProgress = {
  points: number;
  interactions: string[];
};

type InteractivePortfolioProps = {
  projects: Project[];
};

function isStoredProgress(value: unknown): value is StoredProgress {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const maybe = value as Partial<StoredProgress>;
  return (
    typeof maybe.points === "number" &&
    Number.isFinite(maybe.points) &&
    Array.isArray(maybe.interactions) &&
    maybe.interactions.every((item) => typeof item === "string")
  );
}

export default function InteractivePortfolio({ projects }: InteractivePortfolioProps) {
  const totalActions = projects.length * 2 + 1;
  const maxPoints = projects.length * (VIEW_REWARD + DOWNLOAD_REWARD) + CONTACT_REWARD;

  const [points, setPoints] = useState(0);
  const [interactions, setInteractions] = useState<Set<string>>(() => new Set());
  const [isHydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored) as unknown;
        if (isStoredProgress(parsed)) {
          setPoints(parsed.points ?? 0);
          setInteractions(new Set(parsed.interactions ?? []));
        }
      } catch (error) {
        console.warn("Failed to parse stored progress", error);
      }
    }
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    const payload: StoredProgress = {
      points,
      interactions: Array.from(interactions),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  }, [interactions, isHydrated, points]);

  const awardInteraction = useCallback(
    (key: string, reward: number) => {
      setInteractions((prev) => {
        if (prev.has(key)) {
          return prev;
        }
        const next = new Set(prev);
        next.add(key);
        setPoints((current) => Math.min(current + reward, maxPoints));
        return next;
      });
    },
    [maxPoints],
  );

  const handleProjectView = useCallback(
    (projectId: string) => {
      awardInteraction(`${projectId}:view`, VIEW_REWARD);
    },
    [awardInteraction],
  );

  const handleProjectDownload = useCallback(
    (projectId: string) => {
      awardInteraction(`${projectId}:download`, DOWNLOAD_REWARD);
    },
    [awardInteraction],
  );

  const handleContactSuccess = useCallback(() => {
    awardInteraction("contact:submit", CONTACT_REWARD);
  }, [awardInteraction]);

  const completion = Math.min(points / maxPoints, 1);
  const viewedCount = useMemo(
    () => Array.from(interactions).filter((key) => key.endsWith(":view")).length,
    [interactions],
  );
  const downloadedCount = useMemo(
    () => Array.from(interactions).filter((key) => key.endsWith(":download")).length,
    [interactions],
  );
  const contactCompleted = interactions.has("contact:submit");
  const completedActions = interactions.size;

  const milestones = useMemo(
    () => [
      {
        label: "Explorer Badge",
        description: "View 5 projects to uncover their backstory.",
        achieved: viewedCount >= 5,
      },
      {
        label: "Archivist Emblem",
        description: "Download the resources for at least 4 quests.",
        achieved: downloadedCount >= 4,
      },
      {
        label: "Alliance Formed",
        description: "Reach out through the contact terminal to unlock collaboration.",
        achieved: contactCompleted,
      },
    ],
    [contactCompleted, downloadedCount, viewedCount],
  );

  const level = Math.min(10, Math.floor(points / 120) + 1);
  const questsRemaining = Math.max(totalActions - completedActions, 0);

  const heroStats = [
    { label: "Current Level", value: `Lv. ${level}`, description: "Scale with every interaction." },
    { label: "XP Earned", value: `${points} XP`, description: "Unlock achievements by exploring." },
    { label: "Quests Remaining", value: `${questsRemaining}`, description: "Complete tasks to finish the journey." },
  ];

  return (
    <div className="relative pb-24">
      <ParallaxScene />
      <Navigation progress={completion} />

      <div className="mx-auto flex max-w-6xl flex-col gap-16 px-6 pt-16">
        <section id="experience" className="relative overflow-hidden rounded-3xl border border-white/10 bg-surface/80 p-10">
          <div className="absolute right-8 top-8 hidden h-32 w-32 animate-float items-center justify-center rounded-full border border-indigoAccent/40 bg-indigoAccent/10 text-4xl lg:flex">
            🕹️
          </div>
          <div className="space-y-6">
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="inline-flex items-center gap-3 rounded-full border border-indigoAccent/30 bg-indigoAccent/20 px-4 py-1 text-xs font-semibold uppercase tracking-[0.4em] text-indigo-200"
            >
              Playable Portfolio
            </motion.p>
            <motion.h1
              className="text-4xl font-heading font-bold leading-tight text-slate-50 md:text-5xl"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7 }}
            >
              Step inside Umer&apos;s development realm — collect XP as you explore immersive coding quests and living
              repositories.
            </motion.h1>
            <motion.p
              className="max-w-2xl text-base text-slate-300"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
            >
              Every interaction reveals a new chapter in this gamified showcase. Traverse repositories, unlock achievements,
              and initiate collaborations — all while experiencing a vibrant UI with parallax motion, delightful hover
              effects, and a responsive grid layout.
            </motion.p>

            <div className="grid gap-6 md:grid-cols-3">
              {heroStats.map((stat) => (
                <motion.div
                  key={stat.label}
                  className="glass-panel flex flex-col gap-2 rounded-2xl border border-indigoAccent/30 bg-indigoAccent/10 p-6"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                >
                  <span className="text-xs uppercase tracking-[0.2em] text-indigoAccent/80">{stat.label}</span>
                  <span className="text-2xl font-heading font-semibold text-slate-50">{stat.value}</span>
                  <span className="text-xs text-slate-300">{stat.description}</span>
                </motion.div>
              ))}
            </div>

            <motion.div
              className="flex flex-wrap items-center gap-4"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.7 }}
            >
              <a
                href="#projects"
                className="focus-ring inline-flex items-center gap-3 rounded-full border border-indigoAccent/50 bg-indigoAccent/20 px-6 py-3 text-sm font-semibold text-indigo-100 shadow-glow transition hover:-translate-y-1 hover:bg-indigoAccent/30"
              >
                Start Exploring
                <span aria-hidden>🚀</span>
              </a>
              <a
                href="#contact"
                className="focus-ring inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:-translate-y-1 hover:bg-white/20"
              >
                Unlock Final Quest
                <span aria-hidden>✨</span>
              </a>
            </motion.div>
          </div>
        </section>

        <section id="projects" className="grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <div className="space-y-6">
            <header className="flex flex-col gap-3">
              <h2 className="text-3xl font-heading font-semibold text-slate-50">Interactive Quest Board</h2>
              <p className="max-w-3xl text-sm text-slate-300">
                Hover over each repository card to reveal tech stacks, achievements, and immersive micro-interactions.
                Collect XP by launching the GitHub adventures and downloading their quest briefs.
              </p>
            </header>

            <div className="grid gap-6 md:grid-cols-2">
              {projects.map((project, index) => {
                const viewed = interactions.has(`${project.id}:view`);
                const downloaded = interactions.has(`${project.id}:download`);
                const resourceHref = `/resources/${project.id}.txt`;

                return (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    index={index}
                    onView={() => handleProjectView(project.id)}
                    onDownload={() => handleProjectDownload(project.id)}
                    viewed={viewed}
                    downloaded={downloaded}
                    resourceHref={resourceHref}
                  />
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <GamificationPanel
              points={points}
              maxPoints={maxPoints}
              completedActions={completedActions}
              totalActions={totalActions}
              milestones={milestones}
            />

            <section className="glass-panel border border-white/10 p-6 text-sm text-slate-300">
              <h3 className="text-xl font-heading font-semibold text-slate-50">Accessibility & Experience Highlights</h3>
              <ul className="mt-4 space-y-3">
                <li className="flex items-start gap-3">
                  <span aria-hidden>🧭</span>
                  <p className="text-sm">Keyboard-first navigation with focus outlines and ARIA labels on all interactive elements.</p>
                </li>
                <li className="flex items-start gap-3">
                  <span aria-hidden>🪄</span>
                  <p className="text-sm">Smooth transitions powered by Framer Motion with reduced-motion support where requested.</p>
                </li>
                <li className="flex items-start gap-3">
                  <span aria-hidden>📱</span>
                  <p className="text-sm">Responsive modular grid adapting from desktop panoramas to handheld quests seamlessly.</p>
                </li>
                <li className="flex items-start gap-3">
                  <span aria-hidden>🎨</span>
                  <p className="text-sm">High-contrast indigo accent system meeting WCAG AA color contrast requirements.</p>
                </li>
              </ul>
            </section>
          </div>
        </section>

        <ContactSection onSuccess={handleContactSuccess} alreadyCompleted={contactCompleted} />

        <footer className="border-t border-white/10 pt-6 text-center text-xs text-slate-500">
          Crafted with curiosity and powered by Next.js • Continue exploring at
          <a href="https://github.com/Umer1444" target="_blank" rel="noopener noreferrer" className="ml-2 text-indigoAccent">
            github.com/Umer1444
          </a>
        </footer>
      </div>
    </div>
  );
}

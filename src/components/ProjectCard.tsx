"use client";

import type { MouseEvent } from "react";
import { memo, useCallback } from "react";
import { motion } from "framer-motion";
import clsx from "clsx";
import type { Project } from "@/lib/projects";

type ProjectCardProps = {
  project: Project;
  index: number;
  onView: () => void;
  onDownload: () => void;
  viewed: boolean;
  downloaded: boolean;
  resourceHref: string;
};

const ProjectCard = memo(function ProjectCard({
  project,
  index,
  onView,
  onDownload,
  viewed,
  downloaded,
  resourceHref,
}: ProjectCardProps) {
  const handleView = useCallback(
    (event: MouseEvent<HTMLAnchorElement>) => {
      onView();
      event.currentTarget.blur();
    },
    [onView],
  );

  const handleDownload = useCallback(
    (event: MouseEvent<HTMLAnchorElement>) => {
      onDownload();
      event.currentTarget.blur();
    },
    [onDownload],
  );

  return (
    <motion.article
      className={clsx(
        "glass-panel group flex h-full flex-col overflow-hidden border border-cardBorder",
        "transition duration-500 hover:-translate-y-1 hover:border-indigoAccent/60 hover:shadow-glow",
      )}
      initial={{ opacity: 0, y: 42 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ delay: index * 0.05, type: "spring", stiffness: 120, damping: 18 }}
    >
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigoAccent/20 via-transparent to-secondaryAccent/10 opacity-0 transition group-hover:opacity-100" aria-hidden />
        <div className="relative flex flex-col gap-4 p-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold text-slate-50">
              {project.title}
            </h3>
            <span className="rounded-full border border-indigoAccent/40 bg-indigoAccent/10 px-3 py-1 text-xs font-medium uppercase tracking-wide text-indigo-100">
              {project.language ?? "Multi"}
            </span>
          </div>

          <p className="text-sm leading-relaxed text-slate-300">{project.description}</p>

          <div className="flex flex-wrap gap-2 text-xs font-medium text-slate-300">
            {project.techStack.map((tech) => (
              <span key={tech} className="rounded-full border border-white/10 bg-white/5 px-3 py-1">
                {tech}
              </span>
            ))}
          </div>

          {project.topics.length > 0 ? (
            <div className="flex flex-wrap gap-2 text-[0.7rem] text-indigo-200">
              {project.topics.slice(0, 6).map((topic) => (
                <span key={topic} className="rounded-full border border-indigoAccent/30 px-2 py-1 uppercase tracking-widest">
                  #{topic}
                </span>
              ))}
            </div>
          ) : null}

          <dl className="mt-2 grid grid-cols-2 gap-4 border-t border-white/5 pt-4 text-xs">
            <div>
              <dt className="text-slate-400">Stars</dt>
              <dd className="text-slate-100">⭐ {project.stars}</dd>
            </div>
            <div>
              <dt className="text-slate-400">Forks</dt>
              <dd className="text-slate-100">🍴 {project.forks}</dd>
            </div>
            <div>
              <dt className="text-slate-400">Updated</dt>
              <dd className="text-slate-100">{new Date(project.updatedAt).toLocaleDateString()}</dd>
            </div>
            {project.homepage ? (
              <div>
                <dt className="text-slate-400">Live Demo</dt>
                <dd className="text-slate-100">Available</dd>
              </div>
            ) : (
              <div>
                <dt className="text-slate-400">Live Demo</dt>
                <dd className="text-slate-100">Repository</dd>
              </div>
            )}
          </dl>
        </div>
      </div>

      <div className="mt-auto border-t border-white/5 bg-surfaceAlt/80 px-6 py-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3 text-xs text-indigo-200">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-indigoAccent/40 bg-indigoAccent/10">
              🎯
            </span>
            <div>
              <p className="font-semibold text-slate-100">Achievement Track</p>
              <p>{viewed ? "Project discovered" : "View project to earn points"}</p>
            </div>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={project.htmlUrl}
              onClick={handleView}
              target="_blank"
              rel="noopener noreferrer"
              className={clsx(
                "focus-ring inline-flex items-center justify-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition",
                "border border-indigoAccent/50 bg-indigoAccent/20 text-indigo-100 shadow-glow hover:bg-indigoAccent/30",
              )}
            >
              View on GitHub
              <span aria-hidden>↗</span>
            </a>
            <a
              href={resourceHref}
              onClick={handleDownload}
              download
              className={clsx(
                "focus-ring inline-flex items-center justify-center gap-2 rounded-full border border-white/10 px-5 py-2 text-sm font-semibold text-slate-100 transition",
                downloaded ? "bg-secondaryAccent/60" : "bg-white/10 hover:bg-white/20",
              )}
            >
              {downloaded ? "Brief Collected" : "Download Quest Brief"}
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
});

export default ProjectCard;

"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { categories, projects, type Project } from "@/data/projects";
import { Heading } from "./motion";

const looks = [
  { card: "bg-page text-body border-line", title: "text-ink", button: "bg-cobalt text-page", ghost: "border-ink text-ink" },
  { card: "bg-cobalt text-page border-cobalt", title: "text-page", button: "bg-page text-cobalt", ghost: "border-page text-page" },
  { card: "bg-ink text-page border-ink", title: "text-page", button: "bg-page text-ink", ghost: "border-page text-page" },
];

function linkLabel(project: Project) {
  if (project.linkLabel) return project.linkLabel;
  return project.link?.includes("github.com") ? "View source" : "Visit live site";
}

function Card({ project, index, total, progress }: { project: Project; index: number; total: number; progress: MotionValue<number> }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const reduce = useReducedMotion();
  const scale = useTransform(progress, [index / total, 1], [1, reduce ? 1 : 1 - (total - 1 - index) * 0.015]);
  const look = looks[index % looks.length];

  return (
    <li id={`project-${project.id}`} className="mb-12 scroll-mt-24 stack:sticky stack:mb-24" style={{ top: 96 + index * 8 }}>
      <motion.article
        data-m
        style={{ scale }}
        className={`grid origin-top overflow-hidden rounded-sm border lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] stack:h-[560px] ${look.card}`}
      >
        <div className="flex flex-col p-6 lg:p-12">
          <p className="text-sm font-bold">
            {String(index + 1).padStart(2, "0")} of {String(total).padStart(2, "0")}
          </p>
          <h3 className={`mt-3 text-2xl font-extrabold ${look.title}`}>{project.title}</h3>
          <p className="mt-4">{project.summary}</p>
          <p className="mt-4 text-sm">{project.tags.join(", ")}</p>
          <div className="mt-8 flex flex-wrap gap-3 stack:mt-auto">
            {project.link && (
              <a href={project.link} target="_blank" rel="noopener noreferrer" className={`rounded-sm px-6 py-3 text-sm font-bold ${look.button}`}>
                {linkLabel(project)}
              </a>
            )}
            <button type="button" onClick={() => dialog.current?.showModal()} className={`rounded-sm border px-6 py-3 text-sm font-bold ${look.ghost}`}>
              How it works
            </button>
          </div>
        </div>
        <div className="group relative order-first min-h-[240px] overflow-hidden lg:order-none lg:min-h-[480px]">
          <Image
            src={project.image}
            alt={`${project.title} screenshot`}
            fill
            sizes="(min-width: 1024px) 60vw, 100vw"
            className={`object-cover transition-transform duration-700 group-hover:scale-105 ${project.imageLeft ? "origin-left object-left-top" : "object-top"}`}
          />
        </div>
      </motion.article>

      <dialog
        ref={dialog}
        aria-label={project.title}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        className="m-auto max-h-[85vh] w-[min(720px,calc(100vw-32px))] rounded-sm bg-page p-0 text-body backdrop:bg-ink/70"
      >
        <div className="p-6 lg:p-12">
          <h3 className="text-2xl font-extrabold text-ink">{project.title}</h3>
          <p className="mt-4 text-lg">{project.summary}</p>
          <ul className="mt-6">
            {project.bullets.map((bullet) => (
              <li key={bullet} className="border-t border-line py-3">
                {bullet}
              </li>
            ))}
          </ul>
          <form method="dialog" className="mt-6">
            <button className="rounded-sm bg-ink px-6 py-3 text-sm font-bold text-page">Close</button>
          </form>
        </div>
      </dialog>
    </li>
  );
}

const filters = ["All", ...categories] as const;

function Stack({ shown }: { shown: Project[] }) {
  const stack = useRef<HTMLUListElement>(null);
  const { scrollYProgress } = useScroll({ target: stack, offset: ["start start", "end end"] });
  return (
    <ul ref={stack} className="mt-24">
      {shown.map((project, i) => (
        <Card key={project.id} project={project} index={i} total={shown.length} progress={scrollYProgress} />
      ))}
    </ul>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const shown = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="scroll-mt-16 bg-wash px-6 py-16 lg:px-24 lg:py-32">
      <Heading className="text-ink">Projects</Heading>
      <p className="mt-4 text-lg">Filter by area, pick one to jump to it, or scroll through the stack.</p>

      <div role="group" aria-label="Filter projects" className="mt-8 flex flex-wrap gap-2">
        {filters.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={filter === name}
            onClick={() => setFilter(name)}
            className={`rounded-sm border px-4 py-2 text-sm font-bold transition-colors ${
              filter === name ? "border-cobalt bg-cobalt text-page" : "border-line bg-page text-ink hover:border-cobalt"
            }`}
          >
            {name} ({name === "All" ? projects.length : projects.filter((p) => p.category === name).length})
          </button>
        ))}
      </div>

      <ol className="mt-8 grid gap-x-16 md:grid-cols-2">
        {shown.map((project, i) => (
          <motion.li
            data-m
            layout
            key={project.id}
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.04 }}
            className="border-t border-line"
          >
            <a href={`#project-${project.id}`} className="group flex items-baseline gap-4 py-4 text-ink hover:text-cobalt">
              <span className="w-8 text-sm text-muted">{String(i + 1).padStart(2, "0")}</span>
              <span className="text-xl font-bold transition-transform duration-300 group-hover:translate-x-3">{project.title}</span>
            </a>
          </motion.li>
        ))}
      </ol>
      <Stack key={filter} shown={shown} />
    </section>
  );
}

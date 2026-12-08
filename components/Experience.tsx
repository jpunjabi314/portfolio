"use client";
import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { experiences, type ExperienceEntry } from "@/data/experience";
import { Heading, Rise } from "./motion";

function Timeline({ title, entries }: { title: string; entries: ExperienceEntry[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.7"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <div className="mt-16">
      <h3 className="text-xl font-bold text-muted">{title}</h3>
      <div ref={ref} className="relative mt-8">
        <div aria-hidden="true" className="absolute inset-y-0 left-0 w-1 bg-line" />
        <motion.div data-m aria-hidden="true" className="absolute inset-y-0 left-0 w-1 origin-top bg-cobalt" style={{ scaleY }} />
        <ol>
          {entries.map((entry) => (
            <li key={`${entry.company}-${entry.role}`} className="relative pb-12 pl-8 last:pb-0 lg:pl-16">
              <motion.span
                data-m
                aria-hidden="true"
                className="absolute -left-[6px] top-2 h-4 w-4 border-4 border-cobalt bg-page"
                initial={{ scale: 0, rotate: -90 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true, margin: "0px 0px -25% 0px" }}
              />
              <Rise className="grid gap-x-16 gap-y-3 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
                <div>
                  <p className="text-sm font-bold text-cobalt">{entry.period}</p>
                  <h4 className="text-2xl font-extrabold text-ink">{entry.company}</h4>
                  {entry.roles ? (
                    <ul>
                      {entry.roles.map((role) => (
                        <li key={role.title} className="font-medium text-ink">
                          {role.title} <span className="block text-sm font-normal text-muted">{role.period}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="font-medium text-ink">{entry.role}</p>
                  )}
                </div>
                <div className="lg:pt-6">
                  <p>{entry.bullets[0]}</p>
                  {entry.bullets.length > 1 && (
                    <details className="group mt-3">
                      <summary className="inline-block cursor-pointer list-none rounded-sm border border-line px-4 py-2 text-sm font-bold text-cobalt hover:border-cobalt [&::-webkit-details-marker]:hidden">
                        <span className="group-open:hidden">Show {entry.bullets.length - 1} more</span>
                        <span className="hidden group-open:inline">Show less</span>
                      </summary>
                      <ul className="mt-3">
                        {entry.bullets.slice(1).map((bullet) => (
                          <li key={bullet} className="border-t border-line py-3">
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    </details>
                  )}
                </div>
              </Rise>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export default function Experience() {
  const incoming = experiences.filter((e) => e.group === "incoming").reverse();

  return (
    <section id="experience" className="scroll-mt-16 px-6 py-16 lg:px-24 lg:py-32">
      <Heading className="text-ink">Experience</Heading>

      <h3 className="mt-12 text-xl font-bold text-muted">Coming up</h3>
      <ul className="mt-6 grid gap-4 md:grid-cols-2">
        {incoming.map((entry, i) => (
          <li key={entry.company}>
            <Rise delay={i * 0.12} className="h-full rounded-sm bg-cobalt p-8 text-page">
              <p className="text-sm font-bold">{entry.period}</p>
              <p className="mt-8 text-3xl font-extrabold">{entry.company}</p>
              <p className="mt-2 text-lg">{entry.role}</p>
            </Rise>
          </li>
        ))}
      </ul>

      <Timeline title="Engineering and research" entries={experiences.filter((e) => e.group === "engineering")} />
      <Timeline title="Leadership and teaching" entries={experiences.filter((e) => e.group === "leadership")} />
    </section>
  );
}

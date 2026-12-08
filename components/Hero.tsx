"use client";
import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { site } from "@/data/site";
import { Magnetic } from "./motion";

const ease = [0.16, 1, 0.3, 1] as const;

function Letters({ word, delay }: { word: string; delay: number }) {
  return (
    <span aria-hidden="true" className="-mb-[0.1em] block overflow-hidden pb-[0.16em]">
      {word.split("").map((letter, i) => (
        <motion.span
          data-m
          key={i}
          className="inline-block"
          initial={{ y: "110%", rotate: 8 }}
          animate={{ y: 0, rotate: 0 }}
          transition={{ duration: 0.9, delay: delay + i * 0.05, ease }}
        >
          {letter}
        </motion.span>
      ))}
    </span>
  );
}

const ticker = [
  "Cut monthly software cost from $1,800 to $150",
  "Platforms used by 50+ partner locations",
  "94% deepfake recall with DeepVerify",
  "Best Design at PennApps XXVI",
];

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const nameX = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -160]);
  const photoY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 128]);

  return (
    <div ref={ref} data-section="about" className="pt-16">
      <div className="grid min-h-[calc(100svh-128px)] items-center gap-12 px-6 py-12 lg:grid-cols-[minmax(0,1fr)_400px] lg:px-24">
        <motion.div data-m style={{ x: nameX }}>
          <h1 aria-label={site.name} className="text-display font-extrabold text-ink">
            <Letters word="Jatin" delay={0.1} />
            <Letters word="Punjabi" delay={0.35} />
          </h1>
          <motion.div data-m initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.7, ease }}>
            <p className="mt-8 text-xl text-body">
              <span className="block">Incoming at John Hancock and IBM.</span>
              <span className="block">Computer engineering at Boston University.</span>
            </p>
            <div className="mt-8 grid max-w-[360px] grid-cols-2 gap-3 text-center text-sm sm:flex sm:max-w-none sm:flex-wrap sm:text-base">
              <Magnetic>
                <a href="#projects" className="block rounded-sm bg-cobalt px-5 py-3 font-bold text-page hover:bg-ink">See my projects</a>
              </Magnetic>
              <Magnetic>
                <a href={site.resume} target="_blank" rel="noopener noreferrer" className="block rounded-sm border border-ink px-5 py-3 font-bold text-ink hover:bg-ink hover:text-page">Open resume</a>
              </Magnetic>
              <Magnetic>
                <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="block rounded-sm border border-ink px-5 py-3 font-bold text-ink hover:bg-ink hover:text-page">LinkedIn</a>
              </Magnetic>
              <Magnetic>
                <a href={site.github} target="_blank" rel="noopener noreferrer" className="block rounded-sm border border-ink px-5 py-3 font-bold text-ink hover:bg-ink hover:text-page">GitHub</a>
              </Magnetic>
            </div>
          </motion.div>
        </motion.div>

        <motion.div data-m style={{ y: photoY }} className="relative order-first mr-6 w-[200px] lg:order-none lg:mr-0 lg:w-full">
          <motion.div
            data-m
            aria-hidden="true"
            className="absolute inset-0 translate-x-6 translate-y-6 rounded-sm bg-cobalt"
            initial={{ clipPath: "inset(100% 0 0 0)" }}
            animate={{ clipPath: "inset(0% 0 0 0)" }}
            transition={{ duration: 1, delay: 0.3, ease }}
          />
          <motion.div
            data-m
            className="relative aspect-[4/5] overflow-hidden rounded-sm"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            transition={{ duration: 1.1, delay: 0.55, ease }}
          >
            <Image src="/images/profile-icon.jpg" alt={site.name} fill sizes="400px" className="object-cover" unoptimized priority />
          </motion.div>
        </motion.div>
      </div>

      <div className="marquee-row overflow-hidden bg-cobalt py-4 text-page">
        <ul className="marquee flex w-max text-lg font-bold">
          {[...ticker, ...ticker, ...ticker, ...ticker].map((item, i) => (
            <li key={i} aria-hidden={i >= ticker.length} className="flex items-center gap-8 pr-8">
              {item}
              <span aria-hidden="true" className="h-2 w-2 bg-page" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

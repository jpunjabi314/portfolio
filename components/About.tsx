"use client";
import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { lifePhotos } from "@/data/site";
import { Heading, Rise } from "./motion";

const bio = [
  "I am majoring in Computer Engineering at Boston University, with a concentration in Machine Learning and a minor in Business Administration & Management. I am passionate about building innovative projects that bridge the gap between technical complexity and real-world impact.",
  "My experience spans software development, hardware engineering, and advanced research. Currently, I work as a Platform Engineer at Livelo, where I am working on software to improve the customer experience.",
];

function Word({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  return (
    <motion.span data-m style={{ opacity }}>
      {word}{" "}
    </motion.span>
  );
}

function Row({ photos, from, to }: { photos: typeof lifePhotos; from: string; to: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : [from, to]);
  return (
    <div ref={ref} className="overflow-hidden motion-reduce:overflow-x-auto">
      <motion.ul data-m style={{ x }} className="flex w-max gap-4">
        {photos.map((photo) => (
          <li key={photo.src} className="relative aspect-[19/10] w-[288px] overflow-hidden rounded-sm lg:w-[480px]">
            <Image src={photo.src} alt={photo.alt} fill sizes="480px" className="object-cover transition-transform duration-700 hover:scale-110" />
          </li>
        ))}
      </motion.ul>
    </div>
  );
}

const life = [
  { title: "Cooking", text: "Enjoy trying new flavor combinations" },
  { title: "Travelling", text: "Spent a semester in Sydney, travelled to Uluru, the Great Barrier Reef, Melbourne and New Zealand, with plenty of hiking" },
  { title: "Stargazing / Astronomy", text: "Looking up and learning more about the stars" },
  { title: "Languages", text: "English & Hindi" },
];

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const paragraphs = bio.map((text) => text.split(" "));
  const total = paragraphs.flat().length;

  return (
    <section id="about" className="scroll-mt-16 py-16 lg:py-32">
      <div className="px-6 lg:px-24">
        <Heading className="text-ink">About</Heading>
        <div ref={ref} className="mt-8 max-w-[44ch] space-y-6 text-xl font-bold text-ink lg:text-2xl">
          {paragraphs.map((words, p) => {
            const before = paragraphs.slice(0, p).flat().length;
            return (
              <p key={p}>
                {words.map((word, i) => (
                  <Word key={i} word={word} progress={scrollYProgress} range={[(before + i) / total, (before + i + 1) / total]} />
                ))}
              </p>
            );
          })}
        </div>

        <div className="mt-24 grid gap-16 lg:grid-cols-2">
          <div>
            <h3 className="text-xl font-bold text-ink">Outside of code</h3>
            <dl className="mt-6">
              {life.map((item, i) => (
                <Rise key={item.title} delay={i * 0.08} className="grid grid-cols-[128px_minmax(0,1fr)] sm:grid-cols-[200px_minmax(0,1fr)] gap-4 border-t border-line py-4">
                  <dt className="font-bold text-cobalt">{item.title}</dt>
                  <dd>{item.text}</dd>
                </Rise>
              ))}
            </dl>
          </div>
          <Rise>
            <h3 className="text-xl font-bold text-ink">Education</h3>
            <div className="mt-6 border-t border-line py-4">
              <p className="font-bold text-ink">Boston University</p>
              <p className="text-sm font-medium text-cobalt">Expected graduation May 2028</p>
              <p className="mt-2">B.S. Computer Engineering, concentration in Machine Learning, minor in Business Administration and Management.</p>
            </div>
            <div className="border-t border-line py-4">
              <p className="font-bold text-ink">University of Sydney, January to June 2026</p>
              <p>Semester abroad in computer engineering.</p>
            </div>
          </Rise>
        </div>
      </div>

      <div className="mt-24 space-y-4">
        <Row photos={lifePhotos.slice(0, 6)} from="0%" to="-30%" />
        <Row photos={lifePhotos.slice(6)} from="-30%" to="0%" />
        <p className="px-6 text-sm text-muted lg:px-24">Photos I took while travelling.</p>
      </div>
    </section>
  );
}

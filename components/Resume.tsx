"use client";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { site } from "@/data/site";
import preview from "@/public/images/resume-preview.png";
import { Heading, Magnetic, Rise } from "./motion";

export default function Resume() {
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-12, 12]), { stiffness: 150, damping: 18 });
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [8, -8]), { stiffness: 150, damping: 18 });

  return (
    <section id="resume" className="scroll-mt-16 bg-ink text-page">
      <div
        className="grid items-center gap-16 px-6 py-16 [perspective:1200px] lg:grid-cols-[minmax(0,1fr)_440px] lg:px-24 lg:py-32"
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          px.set((e.clientX - r.left) / r.width - 0.5);
          py.set((e.clientY - r.top) / r.height - 0.5);
        }}
        onPointerLeave={() => {
          px.set(0);
          py.set(0);
        }}
      >
        <div>
          <Heading>Resume</Heading>
          <Rise>
            <div className="mt-8 flex flex-wrap gap-4">
              <Magnetic>
                <a href={site.resume} target="_blank" rel="noopener noreferrer" className="block rounded-sm bg-cobalt px-8 py-4 font-bold">Open resume (PDF)</a>
              </Magnetic>
              <Magnetic>
                <a href={`mailto:${site.email}`} className="block rounded-sm border border-page px-8 py-4 font-bold">Email me</a>
              </Magnetic>
              <Magnetic>
                <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="block rounded-sm border border-page px-8 py-4 font-bold">LinkedIn</a>
              </Magnetic>
              <Magnetic>
                <a href={site.github} target="_blank" rel="noopener noreferrer" className="block rounded-sm border border-page px-8 py-4 font-bold">GitHub</a>
              </Magnetic>
            </div>
          </Rise>
        </div>
        <motion.a data-m href={site.resume} target="_blank" rel="noopener noreferrer" style={{ rotateX, rotateY }} className="block">
          <Image src={preview} alt="First page of Jatin Punjabi's resume" sizes="440px" className="h-auto w-full rounded-sm" />
        </motion.a>
      </div>
      <footer className="flex flex-wrap gap-8 border-t border-muted px-6 py-8 text-sm lg:px-24">
        <a href={`mailto:${site.email}`} className="underline underline-offset-4">{site.email}</a>
        <a href={site.github} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">GitHub</a>
        <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">LinkedIn</a>
      </footer>
    </section>
  );
}

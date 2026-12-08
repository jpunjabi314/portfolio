"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, useScroll } from "framer-motion";
import { sections, site } from "@/data/site";

export default function Nav() {
  const [active, setActive] = useState("about");
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.getAttribute("data-section") ?? entry.target.id);
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    for (const { id } of sections) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    const hero = document.querySelector("[data-section]");
    if (hero) observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-page">
      <div className="flex h-16 items-center justify-between px-6 lg:px-24">
        <Link href="/#about" className="font-extrabold text-ink">
          {site.name}
        </Link>
        <nav aria-label="Sections" className="hidden gap-8 md:flex">
          {sections.map(({ id, label }) => (
            <a key={id} href={`/#${id}`} aria-current={active === id ? "location" : undefined} className="relative py-2 text-sm font-medium text-ink hover:text-cobalt">
              {label}
              {active === id && <motion.span layoutId="underline" className="absolute inset-x-0 bottom-0 h-1 bg-cobalt" />}
            </a>
          ))}
        </nav>
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} className="rounded-sm border border-line px-3 py-1 text-sm md:hidden">
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open && (
        <nav aria-label="Sections" className="flex flex-col gap-3 border-t border-line px-6 py-4 md:hidden">
          {sections.map(({ id, label }) => (
            <a key={id} href={`/#${id}`} onClick={() => setOpen(false)} className="text-lg font-medium text-ink">
              {label}
            </a>
          ))}
        </nav>
      )}
      <motion.div aria-hidden="true" className="absolute inset-x-0 -bottom-px h-px origin-left bg-cobalt" style={{ scaleX: scrollYProgress }} />
    </header>
  );
}

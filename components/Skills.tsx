import { skillGroups } from "@/data/skills";
import { Heading, Rise } from "./motion";

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-16 bg-cobalt px-6 py-16 text-page lg:px-24">
      <Heading>Skills</Heading>
      <div className="mt-8">
        {skillGroups.map((group, i) => (
          <Rise key={group.title} delay={i * 0.08} className="grid gap-x-12 gap-y-3 border-t border-page py-6 lg:grid-cols-[240px_minmax(0,1fr)]">
            <h3 className="text-lg font-medium lg:pt-1">{group.title}</h3>
            <ul className="flex flex-wrap gap-x-8 gap-y-2 text-xl font-extrabold lg:text-2xl">
              {group.skills.map((skill) => (
                <li key={skill} className="border-b-4 border-transparent hover:border-page">
                  {skill}
                </li>
              ))}
            </ul>
          </Rise>
        ))}
      </div>
    </section>
  );
}

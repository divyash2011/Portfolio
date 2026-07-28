"use client";

import { Code2, Database, Wrench, Sparkles } from "lucide-react";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/Atoms";
import { skillGroups } from "@/lib/data";

const icons = [Code2, Database, Wrench, Sparkles];

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="bg-bg-secondary py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal>
          <h2 id="skills-heading" className="sr-only">
            Skills
          </h2>
          <SectionHeading eyebrow="Capabilities" title="Skills & Tools" />
        </Reveal>

        <StaggerGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" stagger={0.1}>
          {skillGroups.map((group, i) => {
            const Icon = icons[i % icons.length];
            return (
              <StaggerItem key={group.title}>
                <div className="group h-full rounded-2xl border border-white/10 bg-bg-tertiary p-7 transition-colors hover:border-accent/40">
                  <Icon
                    className="h-6 w-6 text-accent transition-transform group-hover:-translate-y-0.5"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <h3 className="mt-5 font-display text-2xl text-text-primary">{group.title}</h3>
                  <ul className="mt-5 space-y-3">
                    {group.skills.map((skill) => (
                      <li
                        key={skill.name}
                        className="flex items-center justify-between gap-3 text-sm text-text-soft"
                      >
                        <span>{skill.name}</span>
                        {skill.note && (
                          <span className="shrink-0 rounded-full border border-accent/40 px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-accent">
                            {skill.note}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}

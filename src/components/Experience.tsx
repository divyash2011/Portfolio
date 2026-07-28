"use client";

import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/Atoms";
import { experience } from "@/lib/data";

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="bg-bg-secondary py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal>
          <h2 id="experience-heading" className="sr-only">
            Experience
          </h2>
          <SectionHeading eyebrow="Track Record" title="Experience" />
        </Reveal>

        <ol className="mt-16 border-l border-border-hairline">
          {experience.map((role, i) => (
            <Reveal key={role.company} delay={i * 0.1} as="li" className="relative pb-4 pl-10">
              <span
                className="absolute -left-[7px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-accent bg-bg-secondary"
                aria-hidden="true"
              />
              <span className="text-xs uppercase tracking-[0.18em] text-accent">{role.date}</span>
              <h3 className="mt-2 font-display text-2xl text-text-primary sm:text-3xl">{role.role}</h3>
              <p className="mt-1 text-text-muted">{role.company}</p>
              <ul className="mt-5 max-w-2xl space-y-3">
                {role.achievements.map((a) => (
                  <li key={a} className="flex gap-3 text-sm leading-relaxed text-text-soft">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    {a}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

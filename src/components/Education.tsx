"use client";

import { GraduationCap } from "lucide-react";
import { StaggerGroup, StaggerItem, Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/Atoms";
import { education } from "@/lib/data";

export function Education() {
  return (
    <section id="education" aria-labelledby="education-heading" className="bg-bg-primary py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal>
          <h2 id="education-heading" className="sr-only">
            Education
          </h2>
          <SectionHeading eyebrow="Academic Background" title="Education" />
        </Reveal>

        <StaggerGroup className="mt-14 grid gap-6 md:grid-cols-2" stagger={0.12}>
          {education.map((ed) => (
            <StaggerItem key={ed.degree}>
              <div className="h-full rounded-2xl border border-white/10 bg-bg-tertiary p-8 transition-colors hover:border-accent/40">
                <GraduationCap className="h-6 w-6 text-accent" strokeWidth={1.5} aria-hidden="true" />
                <h3 className="mt-5 font-display text-2xl leading-snug text-text-primary sm:text-3xl">
                  {ed.degree}
                </h3>
                <p className="mt-2 text-text-soft">{ed.institution}</p>
                <div className="mt-6 flex items-center justify-between border-t border-border-hairline pt-4 text-sm">
                  <span className="text-text-muted">{ed.date}</span>
                  <span className="text-accent">{ed.detail}</span>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}

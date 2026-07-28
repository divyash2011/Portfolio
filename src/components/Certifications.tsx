"use client";

import { Award } from "lucide-react";
import { StaggerGroup, StaggerItem, Reveal } from "@/components/ui/Reveal";
import { SectionHeading, StatusBadge } from "@/components/ui/Atoms";
import { certifications } from "@/lib/data";

export function Certifications() {
  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="bg-bg-secondary py-28 md:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal>
          <h2 id="certifications-heading" className="sr-only">
            Certifications
          </h2>
          <SectionHeading eyebrow="Continued Learning" title="Certifications" />
        </Reveal>

        <StaggerGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.1}>
          {certifications.map((cert) => (
            <StaggerItem key={cert.title}>
              <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-bg-tertiary p-7 transition-colors hover:border-accent/40">
                <div className="flex items-start justify-between gap-3">
                  <Award className="h-6 w-6 text-accent" strokeWidth={1.5} aria-hidden="true" />
                  <StatusBadge status={cert.status} />
                </div>
                <h3 className="mt-5 font-display text-xl leading-snug text-text-primary">{cert.title}</h3>
                <div className="mt-4 space-y-1 text-sm text-text-muted">
        
                
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}

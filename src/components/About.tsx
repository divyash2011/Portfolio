"use client";

import Image from "next/image";
import { GraduationCap } from "lucide-react";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/Atoms";
import { skillGroups } from "@/lib/data";

const badgeSkills = skillGroups.flatMap((g) => g.skills).slice(0, 8);

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="bg-bg-primary py-28 md:py-36">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 md:grid-cols-12 md:gap-10 md:px-10">
        <div className="md:col-span-5">
          <Reveal>
            <div className="relative aspect-[4/5] w-full max-w-md overflow-hidden rounded-2xl border border-white/10 bg-bg-tertiary">
              <Image
                src="/divyash-profile-headshot.jpeg"
                alt="Divyash"
                fill
                priority
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover object-center"
              />
            </div>
          </Reveal>
        </div>

        <div className="md:col-span-7">
          <Reveal>
            <h2 id="about-heading" className="sr-only">
              About Me
            </h2>
            <SectionHeading eyebrow="Who I Am" title="About Me" />
          </Reveal>

          <Reveal delay={0.12}>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-text-soft">
              I&rsquo;m a Computer Science Engineering student who enjoys building software that solves practical
              problems and improves everyday workflows. Over the past few years, I&rsquo;ve worked on Java-based
              applications that automate manual processes, strengthen my understanding of object-oriented
              programming, and deepen my experience with databases and backend development. My internship gave me
              valuable exposure to collaborative software development and real-world project implementation. Right
              now, I&rsquo;m focused on improving my skills in data structures, backend development, MongoDB, and
              Python for data analytics while preparing myself for opportunities as a software engineer.
            </p>
          </Reveal>

          <StaggerGroup className="mt-8 flex flex-wrap gap-2.5" stagger={0.05}>
            {badgeSkills.map((s) => (
              <StaggerItem key={s.name}>
                <span className="inline-flex items-center rounded-full border border-white/15 px-3.5 py-1.5 text-xs text-text-soft transition-colors hover:border-accent/60 hover:text-accent">
                  {s.name}
                </span>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <Reveal delay={0.18} className="mt-10 flex items-start gap-4 border-t border-border-hairline pt-8">
            <GraduationCap className="mt-1 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
            <div>
              <p className="text-sm uppercase tracking-[0.12em] text-text-muted">Education</p>
              <p className="mt-1 text-text-primary">
                Bachelor of Engineering in Computer Science — Rajalakshmi Engineering College
              </p>
              <p className="text-sm text-text-muted">2025–2028 (Expected) · CGPA 7.77</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import { ExternalLink, LayoutGrid } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/Atoms";
import { ImagePlaceholder } from "@/components/ui/Placeholder";
import { GithubIcon } from "@/components/icons";
import { projects } from "@/lib/data";

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="bg-bg-primary py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal>
          <h2 id="projects-heading" className="sr-only">
            Projects
          </h2>
          <SectionHeading eyebrow="Selected Work" title="Projects" />
        </Reveal>

        <div className="mt-16 flex flex-col gap-24">
          {projects.map((project, i) => {
            const reversed = i % 2 === 1;
            return (
              <div
                key={project.title}
                className={`grid items-center gap-10 md:grid-cols-12 md:gap-12 ${
                  reversed ? "md:[&>*:first-child]:order-2" : ""
                }`}
              >
                <Reveal className="md:col-span-6">
                  {project.imageSrc ? (
                    <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl border border-white/10 bg-bg-tertiary">
                      <Image
                        src={project.imageSrc}
                        alt={`${project.title} dashboard`}
                        fill
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <ImagePlaceholder
                      icon={LayoutGrid}
                      label={`${project.title} screenshot placeholder`}
                      className="aspect-[16/11] w-full"
                    />
                  )}
                </Reveal>

                <Reveal delay={0.1} className="md:col-span-6">
                  <span className="text-xs uppercase tracking-[0.2em] text-text-muted">
                    Project {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 font-display text-3xl text-text-primary sm:text-4xl">{project.title}</h3>
                  <p className="mt-4 text-text-soft">{project.description}</p>

                  <ul className="mt-6 space-y-3">
                    {project.highlights.map((h) => (
                      <li key={h} className="flex gap-3 text-sm leading-relaxed text-text-soft">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                        {h}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-white/15 px-3 py-1 text-xs text-text-muted"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="mt-7 flex flex-wrap gap-4">
                    <ProjectLink href={project.liveHref} label="Live Demo" icon={ExternalLink} />
                    <ProjectLink href={project.githubHref} label="GitHub Repository" icon={GithubIcon} />
                  </div>
                </Reveal>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ProjectLink({
  href,
  label,
  icon: Icon,
}: {
  href: string | null;
  label: string;
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" | "false" }>;
}) {
  if (!href) {
    return (
      <span
        className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-white/10 px-5 py-2.5 text-xs uppercase tracking-[0.12em] text-text-muted/60"
        aria-disabled="true"
        title="Placeholder — link coming soon"
      >
        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
        {label} (Coming Soon)
      </span>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-xs uppercase tracking-[0.12em] text-text-primary transition-colors hover:border-accent hover:text-accent"
    >
      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
      {label}
    </a>
  );
}

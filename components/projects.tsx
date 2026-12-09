"use client";

import { AnimatePresence } from "framer-motion";
import { Check, ExternalLink } from "lucide-react";
import { useCallback, useState } from "react";
import { Github } from "@/components/icons";
import { projects, type Project } from "@/data/projects";
import { ProjectModal } from "./project-modal";
import { ProjectPreview } from "./project-preview";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";
import { buttonClasses } from "./ui/button";

export function Projects() {
  const [active, setActive] = useState<Project | null>(null);
  const close = useCallback(() => setActive(null), []);

  return (
    <section
      id="projects"
      className="scroll-mt-20 border-t border-border/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Projects"
            title="Things I've built"
            description="Full-stack apps, an open-source math library, and developer tools. Select any card to read the full project breakdown."
          />
        </Reveal>

        <div
          className={`mt-12 grid gap-6 md:grid-cols-2 ${
            projects.length === 5 ? "lg:grid-cols-6" : "lg:grid-cols-3"
          }`}
        >
          {projects.map((project, index) => {
            const isLast = index === projects.length - 1;
            const spanClasses =
              projects.length === 5
                ? [
                    index < 3 ? "lg:col-span-2" : "lg:col-span-3",
                    isLast ? "md:col-span-2" : "",
                  ]
                    .filter(Boolean)
                    .join(" ")
                : "";

            return (
              <Reveal
                key={project.slug}
                delay={(index % 2) * 0.06}
                className={`h-full ${spanClasses}`}
              >
                <ProjectCard
                  project={project}
                  onOpen={() => setActive(project)}
                />
              </Reveal>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {active ? (
          <ProjectModal key={active.slug} project={active} onClose={close} />
        ) : null}
      </AnimatePresence>
    </section>
  );
}

function ProjectCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: () => void;
}) {
  return (
    <article
      onClick={onOpen}
      className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-3xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_24px_60px_-32px_rgba(99,102,241,0.55)]"
    >
      <ProjectPreview
        project={project}
        className="h-40"
        sizes="(min-width: 768px) 50vw, 100vw"
      />

      <div className="flex flex-1 flex-col p-6">
        <div>
          <h3 className="text-lg font-semibold tracking-tight">
            {project.title}
          </h3>
          <p className="text-sm text-accent">{project.subtitle}</p>
        </div>

        <p className="mt-3 text-sm font-medium text-foreground">
          {project.summary}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          {project.description}
        </p>

        <h4 className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-foreground">
          Key features
        </h4>
        <ul className="mt-2 space-y-1.5">
          {project.features.map((feature) => (
            <li
              key={feature}
              className="flex items-start gap-2 text-sm leading-relaxed text-muted"
            >
              <Check
                className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                aria-hidden="true"
              />
              <span className="line-clamp-2">{feature}</span>
            </li>
          ))}
        </ul>

        <ul className="mt-4 flex flex-wrap gap-1.5">
          {project.tech.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-border bg-background px-2.5 py-0.5 text-xs text-muted"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div
          className="mt-auto flex flex-wrap items-center gap-2 pt-5"
          onClick={(event) => event.stopPropagation()}
        >
          {project.links.map((link) => {
            const external = link.href.startsWith("http");
            return (
              <a
                key={link.href}
                href={link.href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className={buttonClasses({
                  variant: "outline",
                  size: "sm",
                })}
              >
                {link.label === "GitHub" ? (
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                {link.label}
              </a>
            );
          })}
          <button
            type="button"
            onClick={onOpen}
            aria-label={`View details for ${project.title}`}
            className={buttonClasses({
              variant: "primary",
              size: "sm",
              className: "ml-auto",
            })}
          >
            View details
          </button>
        </div>
      </div>
    </article>
  );
}

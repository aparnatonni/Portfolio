import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { projects, type Project } from "@/data/projects";
import { hasProjectImage } from "@/lib/project-image";
import { ProjectCover } from "./project-cover";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";
import { buttonClasses } from "./ui/button";

export function Projects() {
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
            description="Full-stack apps, backend APIs, an open-source math library, and developer tools. Open any project for the full breakdown."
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
                  hasImage={hasProjectImage(project.image)}
                />
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  hasImage,
}: {
  project: Project;
  hasImage: boolean;
}) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_24px_60px_-32px_rgba(99,102,241,0.55)]">
      <ProjectCover
        image={project.image}
        title={project.title}
        gradient={project.gradient}
        hasImage={hasImage}
        className="h-40"
        sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
      />

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-semibold tracking-tight">
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          {project.summary}
        </p>

        <ul className="mt-4 flex flex-wrap gap-1.5">
          {project.techStack.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-border bg-background px-2.5 py-0.5 text-xs text-muted"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-5">
          <Link
            href={`/projects/${project.slug}`}
            aria-label={`View more about ${project.title}`}
            className={buttonClasses({ variant: "primary", size: "sm" })}
          >
            View more
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}

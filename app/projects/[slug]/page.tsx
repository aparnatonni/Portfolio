import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { Github } from "@/components/icons";
import { ProjectCover } from "@/components/project-cover";
import { ProjectGallery } from "@/components/project-gallery";
import { buttonClasses } from "@/components/ui/button";
import { getProjectBySlug, projects } from "@/data/projects";
import { site } from "@/data/site";
import { hasProjectImage } from "@/lib/project-image";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) return {};

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      type: "website",
      title: project.title,
      description: project.summary,
      url: `/projects/${project.slug}`,
      siteName: `${site.name} — Portfolio`,
      images: [{ url: project.image, alt: `${project.title} cover` }],
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.summary,
      images: [project.image],
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  const index = projects.findIndex((item) => item.slug === project.slug);
  const previous = index > 0 ? projects[index - 1] : undefined;
  const next = index < projects.length - 1 ? projects[index + 1] : undefined;
  const hasImage = hasProjectImage(project.image);
  const secondaryLinks = project.links.filter(
    (link) => link.href !== project.githubUrl && link.href !== project.liveUrl,
  );

  return (
    <main id="main" className="flex-1">
      <article className="mx-auto w-full max-w-4xl px-4 py-16 sm:px-6 sm:py-20">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-accent"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to projects
        </Link>

        <header className="mt-8">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            {project.title}
          </h1>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted">
            {project.summary}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClasses({ variant: "primary" })}
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                {project.liveLabel ?? "Live"}
              </a>
            ) : null}
            {secondaryLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClasses({ variant: "outline" })}
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                {link.label}
              </a>
            ))}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClasses({ variant: "outline" })}
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              GitHub
            </a>
          </div>
        </header>

        <ProjectCover
          image={project.image}
          title={project.title}
          gradient={project.gradient}
          hasImage={hasImage}
          className="mt-10 aspect-[16/9] w-full rounded-3xl border border-border"
          sizes="(min-width: 1024px) 896px, 100vw"
          priority
        />

        <section className="mt-10">
          <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-foreground">
            Overview
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted">
            {project.description}
          </p>
        </section>

        {project.gallery && project.gallery.length > 0 ? (
          <ProjectGallery title={project.title} images={project.gallery} />
        ) : null}

        <section className="mt-10">
          <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-foreground">
            Main technology stack
          </h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-border bg-card px-3 py-1 text-sm text-muted"
              >
                {tech}
              </li>
            ))}
          </ul>
        </section>

        <DetailList title="Challenges faced" items={project.challenges} />
        <DetailList title="Potential improvements" items={project.improvements} />
        <DetailList title="Future plans" items={project.futurePlans} />

        <nav
          aria-label="Project navigation"
          className="mt-14 grid gap-4 border-t border-border pt-8 sm:grid-cols-2"
        >
          {previous ? (
            <Link
              href={`/projects/${previous.slug}`}
              aria-label={`Previous project: ${previous.title}`}
              className="group rounded-2xl border border-border bg-card p-5 transition-colors hover:border-accent/40"
            >
              <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Previous
              </span>
              <span className="mt-2 block font-medium text-foreground group-hover:text-accent">
                {previous.title}
              </span>
            </Link>
          ) : (
            <div aria-hidden="true" />
          )}

          {next ? (
            <Link
              href={`/projects/${next.slug}`}
              aria-label={`Next project: ${next.title}`}
              className="group rounded-2xl border border-border bg-card p-5 transition-colors hover:border-accent/40 sm:text-right"
            >
              <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted sm:justify-end">
                Next
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="mt-2 block font-medium text-foreground group-hover:text-accent">
                {next.title}
              </span>
            </Link>
          ) : null}
        </nav>
      </article>
    </main>
  );
}

function DetailList({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="mt-10">
      <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-foreground">
        {title}
      </h2>
      <ul className="mt-3 space-y-2">
        {items.map((item) => (
          <li
            key={item}
            className="flex items-start gap-2 text-base leading-relaxed text-muted"
          >
            <span
              aria-hidden="true"
              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

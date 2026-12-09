"use client";

import { motion } from "framer-motion";
import { Check, ExternalLink, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { Github } from "@/components/icons";
import type { Project } from "@/data/projects";
import { ProjectPreview } from "./project-preview";
import { buttonClasses } from "./ui/button";

type ProjectModalProps = {
  project: Project;
  onClose: () => void;
};

const focusableSelector =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const hasDemo =
    project.demoVideo.length > 0 &&
    !project.demoVideo.trim().startsWith("TODO");

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;

      const focusable = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(focusableSelector)
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.();
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <button
        type="button"
        aria-label="Close project details"
        tabIndex={-1}
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-black/60 backdrop-blur-sm"
      />
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${project.slug}-title`}
        aria-describedby={`${project.slug}-desc`}
        initial={{ opacity: 0, y: 28, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 28, scale: 0.98 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="relative z-10 flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl border border-border bg-background shadow-2xl sm:rounded-3xl"
      >
        <ProjectPreview
          project={project}
          className="h-36 shrink-0 sm:h-44"
          sizes="(min-width: 640px) 640px, 100vw"
        />
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/30 text-white backdrop-blur transition-colors hover:bg-black/50"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="thin-scrollbar overflow-y-auto p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            {project.subtitle}
          </p>
          <h2
            id={`${project.slug}-title`}
            className="mt-1 text-2xl font-semibold tracking-tight"
          >
            {project.title}
          </h2>
          <p
            id={`${project.slug}-desc`}
            className="mt-4 text-sm leading-relaxed text-muted sm:text-base"
          >
            {project.description}
          </p>

          <h3 className="mt-6 text-sm font-semibold uppercase tracking-[0.14em] text-foreground">
            Key features
          </h3>
          <ul className="mt-3 space-y-2">
            {project.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2 text-sm leading-relaxed text-muted"
              >
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                  aria-hidden="true"
                />
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          <h3 className="mt-6 text-sm font-semibold uppercase tracking-[0.14em] text-foreground">
            Tech
          </h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-border bg-card px-3 py-1 text-xs text-muted"
              >
                {tech}
              </li>
            ))}
          </ul>

          {project.endpoints ? (
            <div className="mt-6">
              <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-foreground">
                API endpoints
              </h3>
              <div className="mt-3 overflow-x-auto rounded-xl border border-border">
                <table className="w-full min-w-[28rem] border-collapse text-left text-sm">
                  <thead className="bg-card text-xs uppercase tracking-[0.14em] text-muted">
                    <tr>
                      <th
                        scope="col"
                        className="whitespace-nowrap px-4 py-2.5 font-semibold"
                      >
                        Method
                      </th>
                      <th
                        scope="col"
                        className="whitespace-nowrap px-4 py-2.5 font-semibold"
                      >
                        Endpoint
                      </th>
                      <th
                        scope="col"
                        className="whitespace-nowrap px-4 py-2.5 font-semibold"
                      >
                        Access
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {project.endpoints.map((endpoint) => (
                      <tr
                        key={`${endpoint.method} ${endpoint.path}`}
                        className="border-t border-border"
                      >
                        <td className="whitespace-nowrap px-4 py-2.5 font-mono text-xs font-semibold text-accent">
                          {endpoint.method}
                        </td>
                        <td className="whitespace-nowrap px-4 py-2.5 font-mono text-xs text-foreground">
                          {endpoint.path}
                        </td>
                        <td className="whitespace-nowrap px-4 py-2.5 text-xs text-muted">
                          {endpoint.access}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : null}

          {project.snippet ? (
            <div className="mt-6">
              <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-foreground">
                Quick start
              </h3>
              <pre className="mt-3 overflow-x-auto rounded-xl border border-border bg-card p-4 text-sm text-foreground">
                <code>
                  {project.snippet.lines.map((line) => (
                    <span key={line} className="block whitespace-pre">
                      {line}
                    </span>
                  ))}
                </code>
              </pre>
            </div>
          ) : null}

          <div className="mt-7 flex flex-wrap items-center gap-2">
            {project.links.map((link) => {
              const external = link.href.startsWith("http");
              return (
                <a
                  key={link.href}
                  href={link.href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className={buttonClasses({
                    variant: link.label === "GitHub" ? "outline" : "primary",
                    size: "sm",
                  })}
                >
                  {link.label === "GitHub" ? (
                    <Github className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  )}
                  {link.label}
                </a>
              );
            })}
            {hasDemo ? (
              <a
                href={project.demoVideo}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClasses({ variant: "outline", size: "sm" })}
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                Watch demo
              </a>
            ) : null}
          </div>

          {!project.screenshot.trim().startsWith("TODO") ||
          !project.demoVideo.trim().startsWith("TODO") ? null : (
            <p className="mt-5 rounded-xl border border-dashed border-border bg-card px-4 py-3 text-xs text-muted">
              Screenshots and a demo video are coming soon.
            </p>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

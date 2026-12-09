import Image from "next/image";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

type ProjectPreviewProps = {
  project: Project;
  className?: string;
  sizes?: string;
};

export function ProjectPreview({
  project,
  className,
  sizes = "(min-width: 768px) 50vw, 100vw",
}: ProjectPreviewProps) {
  const hasImage =
    project.screenshot.length > 0 &&
    !project.screenshot.trim().startsWith("TODO");

  return (
    <div className={cn("relative overflow-hidden", className)}>
      {hasImage ? (
        <Image
          src={project.screenshot}
          alt={`${project.title} preview`}
          fill
          sizes={sizes}
          className="object-cover"
        />
      ) : (
        <div
          role="img"
          aria-label={`Preview placeholder for ${project.title}`}
          className={cn(
            "flex h-full w-full flex-col items-center justify-center gap-1.5 bg-linear-to-br px-6 text-center text-white",
            project.gradient
          )}
        >
          <span aria-hidden="true" className="font-mono text-2xl opacity-80">
            ∑ x²
          </span>
          <span className="text-lg font-semibold tracking-tight">
            {project.title}
          </span>
          <span className="text-[10px] uppercase tracking-[0.28em] text-white/70">
            Preview coming soon
          </span>
        </div>
      )}
    </div>
  );
}

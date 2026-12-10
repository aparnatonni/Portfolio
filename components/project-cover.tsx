import Image from "next/image";
import { cn } from "@/lib/utils";

type ProjectCoverProps = {
  image: string;
  title: string;
  gradient: string;
  hasImage: boolean;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

export function ProjectCover({
  image,
  title,
  gradient,
  hasImage,
  className,
  sizes = "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw",
  priority = false,
}: ProjectCoverProps) {
  return (
    <div className={cn("relative overflow-hidden", className)}>
      {hasImage ? (
        <Image
          src={image}
          alt={`${title} cover`}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      ) : (
        <div
          role="img"
          aria-label={`Placeholder cover for ${title}`}
          className={cn(
            "flex h-full w-full flex-col items-center justify-center gap-1.5 bg-linear-to-br px-6 text-center text-white",
            gradient,
          )}
        >
          <span aria-hidden="true" className="font-mono text-2xl opacity-80">
            ∑ x²
          </span>
          <span className="text-lg font-semibold tracking-tight">{title}</span>
          <span className="text-[10px] uppercase tracking-[0.28em] text-white/70">
            Preview coming soon
          </span>
        </div>
      )}
    </div>
  );
}

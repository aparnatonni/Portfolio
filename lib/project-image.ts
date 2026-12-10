import { existsSync } from "node:fs";
import path from "node:path";

/**
 * Checks whether a cover image exists in /public.
 * Runs on the server (build time for static pages) so missing images
 * can fall back to a gradient placeholder instead of a broken <Image>.
 */
export function hasProjectImage(imagePath: string): boolean {
  if (!imagePath) return false;
  const normalized = imagePath.replace(/^\/+/, "");
  return existsSync(path.join(process.cwd(), "public", normalized));
}

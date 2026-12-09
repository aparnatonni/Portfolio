export type ClassValue = string | false | null | undefined;

/**
 * Tiny className joiner. Keeps the bundle free of extra dependencies.
 */
export function cn(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(" ");
}

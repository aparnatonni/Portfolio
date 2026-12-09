import { Code2, ExternalLink, Trophy } from "lucide-react";
import { CountUp } from "@/components/count-up";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { competitive } from "@/data/competitive";

const platformIcons = {
  Codeforces: Trophy,
  LeetCode: Code2,
} as const;

export function CompetitiveProgramming() {
  return (
    <section
      id="competitive"
      className="scroll-mt-20 border-t border-border/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Competitive Programming"
            title="Training the fundamentals"
            description={competitive.blurb}
          />
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.15fr_1fr]">
          <Reveal>
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-border bg-card p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-accent/20 blur-3xl"
              />
              <div>
                <p className="text-sm font-medium uppercase tracking-[0.18em] text-muted">
                  Problems solved
                </p>
                <p className="mt-2 text-6xl font-semibold tracking-tight sm:text-7xl">
                  <CountUp
                    to={competitive.totalSolved}
                    suffix="+"
                    className="bg-linear-to-r from-accent via-violet-400 to-fuchsia-400 bg-clip-text text-transparent"
                  />
                </p>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
                  Algorithms and data structures, one problem at a time — from
                  arrays and graphs to dynamic programming and number theory.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-2 text-xs text-muted">
                <span className="rounded-full border border-border bg-background px-3 py-1">
                  Algorithms
                </span>
                <span className="rounded-full border border-border bg-background px-3 py-1">
                  Data structures
                </span>
                <span className="rounded-full border border-border bg-background px-3 py-1">
                  Problem solving
                </span>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {competitive.profiles.map((profile, index) => {
              const Icon = platformIcons[profile.platform];
              return (
                <Reveal key={profile.platform} delay={0.05 + index * 0.05}>
                  <a
                    href={profile.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-2 text-sm font-semibold">
                        <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent-soft text-accent">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        {profile.platform}
                      </span>
                      <ExternalLink
                        className="h-4 w-4 text-muted transition-colors group-hover:text-accent"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-4 font-mono text-sm text-foreground">
                      @{profile.handle}
                    </p>
                    {profile.tier && typeof profile.rating === "number" ? (
                      <div className="mt-3 flex items-center gap-2">
                        <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent">
                          {profile.tier}
                        </span>
                        <span className="text-xs text-muted">
                          Rating {profile.rating}
                        </span>
                      </div>
                    ) : (
                      <p className="mt-3 text-xs text-muted">
                        Profile and solved problems
                      </p>
                    )}
                  </a>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

import {
  CalendarDays,
  GraduationCap,
  MapPin,
  Sparkles,
  Target,
} from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { about } from "@/data/about";

export function About() {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-t border-border/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="About"
            title="From proofs to production"
            description="A mathematics background, a builder's mindset, and a habit of finishing hard problems."
          />
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-12">
          <Reveal className="order-2 lg:order-1">
            <div className="space-y-5 text-base leading-relaxed text-muted">
              {about.bio.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          <div className="order-1 space-y-4 lg:order-2">
            <Reveal delay={0.05}>
              <div className="rounded-2xl border border-border bg-card p-6">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent-soft text-accent">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                      Education
                    </p>
                    <h3 className="text-base font-semibold">
                      {about.education.degree}
                    </h3>
                  </div>
                </div>
                <p className="mt-4 font-medium">
                  {about.education.institution}
                </p>
                <div className="mt-3 space-y-2 text-sm text-muted">
                  <p className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {about.education.location}
                  </p>
                  <p className="flex items-center gap-2">
                    <CalendarDays
                      className="h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    {about.education.period}
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="rounded-2xl border border-border bg-card p-6">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent-soft text-accent">
                    <Target className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-base font-semibold">
                    What I&apos;m focused on now
                  </h3>
                </div>
                <ul className="mt-4 space-y-3 text-sm text-muted">
                  {about.focus.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Sparkles
                        className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

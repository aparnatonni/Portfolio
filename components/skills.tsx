import {
  Code2,
  Database,
  Monitor,
  Server,
  Sigma,
  Wrench,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { skillGroups } from "@/data/skills";

const groupIcons: Record<string, LucideIcon> = {
  Frontend: Monitor,
  Backend: Server,
  Databases: Database,
  Languages: Code2,
  Mathematics: Sigma,
  Tools: Wrench,
};

export function Skills() {
  return (
    <section
      id="skills"
      className="scroll-mt-20 border-t border-border/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Skills"
            title="The tools I build with"
            description="A full-stack toolkit grounded in mathematics. Edit data/skills.ts to update this list."
          />
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => {
            const Icon = groupIcons[group.title] ?? Code2;
            return (
              <Reveal key={group.title} delay={index * 0.05}>
                <div className="h-full rounded-2xl border border-border bg-card p-6 transition-colors hover:border-accent/40">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent-soft text-accent">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="text-base font-semibold">{group.title}</h3>
                  </div>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-full border border-border bg-background px-3 py-1 text-sm text-muted transition-colors hover:border-accent/40 hover:text-foreground"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

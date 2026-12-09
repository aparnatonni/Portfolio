import { ArrowRight, Code2, Download, Mail, Trophy } from "lucide-react";
import { CountUp } from "@/components/count-up";
import { Github } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { buttonClasses } from "@/components/ui/button";
import { site } from "@/data/site";

const socials = [
  { label: "GitHub", href: site.links.github, Icon: Github },
  { label: "LeetCode", href: site.links.leetcode, Icon: Code2 },
  { label: "Codeforces", href: site.links.codeforces, Icon: Trophy },
  { label: "Email", href: `mailto:${site.email}`, Icon: Mail },
];

export function Hero() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden scroll-mt-20"
    >
      <div className="hero-grid pointer-events-none absolute inset-0 -z-10" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[420px] w-[820px] max-w-[95vw] -translate-x-1/2 rounded-full bg-accent/20 blur-[120px]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-6 top-24 -z-10 select-none font-mono text-8xl text-accent/10 sm:text-[10rem]"
      >
        ∫
      </span>

      <div className="mx-auto flex max-w-6xl flex-col px-4 pb-20 pt-20 sm:px-6 sm:pt-24 lg:pt-28">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-1 text-xs font-medium text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            B.Sc. Mathematics @ SUST · Class of 2027
          </span>
        </Reveal>

        <Reveal delay={0.05}>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
            <span className="bg-linear-to-r from-accent via-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
              {site.fullName}
            </span>
          </h1>
        </Reveal>

        <Reveal delay={0.15}>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
            {site.intro}
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#projects" className={buttonClasses({ variant: "primary" })}>
              View Projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={site.resume}
              download
              className={buttonClasses({ variant: "outline" })}
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download Resume
            </a>
            <a href="#contact" className={buttonClasses({ variant: "ghost" })}>
              Contact
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.25}>
          <div className="mt-8 flex items-center gap-2">
            {socials.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                aria-label={label}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-muted transition-all hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent"
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.3}>
          <ul className="mt-12 grid max-w-2xl grid-cols-1 gap-4 border-t border-border pt-8 sm:grid-cols-3">
            {site.heroStats.map((stat) => (
              <li key={stat.label} className="flex flex-col gap-1">
                <span className="text-2xl font-semibold tracking-tight">
                  {"countTo" in stat ? (
                    <CountUp to={stat.countTo} suffix={stat.suffix} />
                  ) : (
                    stat.value
                  )}
                </span>
                <span className="text-sm text-muted">{stat.label}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

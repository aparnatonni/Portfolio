export type SkillGroup = {
  title: string;
  skills: string[];
};

/**
 * Edit freely — the Skills section renders whatever is listed here.
 * Add a new group by adding another object to the array.
 */
export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Backend",
    skills: ["Node.js", "Express", "REST APIs"],
  },
  {
    title: "Databases",
    skills: ["PostgreSQL", "Prisma", "MongoDB"],
  },
  {
    title: "Languages",
    skills: ["TypeScript", "JavaScript", "C++", "Python"],
  },
  {
    title: "Mathematics",
    skills: ["NumPy", "SymPy"],
  },
  {
    title: "Tools",
    skills: ["Git", "GitHub", "Vercel", "LaTeX"],
  },
];

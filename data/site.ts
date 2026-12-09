export const site = {
  name: "Tonni Rani Dey",
  fullName: "Tonni Rani Dey",
  role: "Full-Stack Developer & Mathematics Student",
  intro:
    "Hi, I'm Tonni — a final-year B.Sc. Mathematics student at SUST and a full-stack web developer. I build reliable web apps and enjoy solving algorithmic problems.",
  location: "Sylhet, Bangladesh",
  email: "aparnatonni@gmail.com",
  // Update this to your real production domain before deploying.
  url: "https://tonniranidey.vercel.app",
  resume: "/resume.pdf",
  links: {
    github: "https://github.com/aparnatonni",
    leetcode: "https://leetcode.com/u/aparna_tonni/",
    codeforces: "https://codeforces.com/profile/ApTon",
  },
  nav: [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Competitive", href: "#competitive" },
    { label: "Contact", href: "#contact" },
  ],
  heroStats: [
    { label: "problems solved", countTo: 500, suffix: "+" },
    { label: "Codeforces", value: "Pupil" },
    { label: "Mathematics", value: "SUST" },
  ],
} as const;

export type Site = typeof site;

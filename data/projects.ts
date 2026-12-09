export type ProjectLink = {
  label: string;
  href: string;
};

export type ProjectSnippet = {
  language: string;
  lines: string[];
};

export type ProjectEndpoint = {
  method: string;
  path: string;
  access: string;
};

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  /** One-line summary shown on the card. */
  summary: string;
  /** 2-3 sentence description shown on the card and in the modal. */
  description: string;
  /** 3-4 short bullet points. */
  features: string[];
  tech: string[];
  links: ProjectLink[];
  /** Optional code snippet shown in the modal (e.g. mathsteps). */
  snippet?: ProjectSnippet;
  /** Optional API endpoint reference table shown in the modal. */
  endpoints?: ProjectEndpoint[];
  /** TODO: replace with a real image path, e.g. "/projects/gearup.png". */
  screenshot: string;
  /** TODO: replace with a demo video URL (mp4 or hosted link). */
  demoVideo: string;
  /** Tailwind gradient stops used for the placeholder preview. */
  gradient: string;
};

export const projects: Project[] = [
  {
    slug: "gearup",
    title: "GearUp",
    subtitle: "Sports Gear Rental Platform",
    summary:
      "Full-stack platform for renting sports equipment instead of buying it.",
    description:
      "GearUp lets users browse sports gear, rent it for a chosen period, and pay online. It has a REST API backend and a Next.js frontend.",
    features: [
      "Role-based authentication and access control",
      "Gear listing and rental management (CRUD)",
      "Stripe payment integration",
      "Prisma migrations and seed data",
    ],
    tech: [
      "Node.js",
      "Express",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "Stripe",
      "Next.js (App Router)",
      "Render",
      "Vercel",
    ],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/aparnatonni/gearup-backend",
      },
      {
        label: "Live backend",
        href: "https://gearup-backend-a27i.onrender.com",
      },
    ],
    screenshot: "TODO: add a GearUp screenshot",
    demoVideo: "TODO: add a GearUp demo video URL",
    gradient: "from-indigo-500 via-violet-500 to-purple-600",
  },
  {
    slug: "nestmate",
    title: "NestMate",
    subtitle: "Housing & Roommate Platform",
    summary:
      "Web app that connects tenants, landlords and roommates around housing listings.",
    description:
      "NestMate is a Next.js frontend consuming a custom REST API. Tenants search for homes and roommates, landlords manage listings, and admins oversee the platform, each with their own role-based dashboard.",
    features: [
      "Three roles (admin, tenant, landlord) with separate dashboards",
      "Listing search and management",
      "Live REST API integration",
      "Responsive UI",
    ],
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "REST API", "Vercel"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/aparnatonni/housing-frontend",
      },
      {
        label: "Live",
        href: "https://housing-frontend-jet.vercel.app",
      },
      {
        label: "API docs",
        href: "https://documenter.getpostman.com/view/55149190/2sBYAxQ9WU",
      },
    ],
    screenshot: "TODO: add a NestMate screenshot",
    demoVideo: "TODO: add a NestMate demo video URL",
    gradient: "from-sky-500 via-cyan-500 to-blue-600",
  },
  {
    slug: "mathsteps",
    title: "mathsteps",
    subtitle: "Step-by-Step Math Solver",
    summary:
      "Open-source Python library and CLI that shows every step of a math solution.",
    description:
      "NumPy, SciPy and SymPy give correct answers but hide how they got there. mathsteps adds a step-tracking and explanation layer on top, printing each intermediate step like Symbolab or Mathway, but local, scriptable and open source. Every answer is automatically verified against a trusted reference. Published on PyPI.",
    features: [
      "20+ solvers across linear algebra (Gaussian elimination, LU, inverse, determinant, eigenvalues, Cramer's rule), root finding (bisection, Newton, secant), ODE initial and boundary value problems (Euler, RK4, RK45, shooting, finite difference), interpolation, integration and differentiation",
      "Dual interface (CLI and importable Python library)",
      "Built-in verification with PASS / FAIL results",
      "A pretty-print mode with Rich tables and LaTeX-style math",
    ],
    tech: ["Python", "NumPy", "SciPy", "SymPy", "Rich", "pytest", "PyPI"],
    links: [
      { label: "PyPI", href: "https://pypi.org/project/mathsteps/" },
      { label: "GitHub", href: "https://github.com/Stacktern/mathSteps" },
    ],
    snippet: {
      language: "bash",
      lines: ['pip install mathsteps', 'mathsteps solve "x**3 - x - 2"'],
    },
    screenshot: "TODO: add a mathsteps terminal screenshot",
    demoVideo: "TODO: add a mathsteps demo video URL",
    gradient: "from-violet-500 via-purple-500 to-fuchsia-600",
  },
  {
    slug: "mathkey-desktop",
    title: "mathkey-desktop",
    subtitle: "System-Wide Math Symbol Expansion",
    summary:
      "Windows tool that turns short typed snippets into math symbols in any app.",
    description:
      "mathkey-desktop runs in the background and hooks the keyboard system-wide, so typing a short snippet expands into the right math symbol or LaTeX template in any application. It is built for students and researchers who write math in editors that have no built-in LaTeX support.",
    features: [
      "Global Windows keyboard hook that works across apps",
      "Snippet expansion with smart LaTeX templates and cursor positioning",
      "Written in C++ for low latency",
    ],
    tech: ["C++", "Windows API (low-level keyboard hook)"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/aparnatonni/mathkey_desktop",
      },
    ],
    screenshot: "TODO: add a mathkey-desktop screenshot",
    demoVideo: "TODO: add a mathkey-desktop demo video URL",
    gradient: "from-emerald-500 via-teal-500 to-cyan-600",
  },
  {
    slug: "devpulse",
    title: "DevPulse: Bug & Feature Request API",
    subtitle: "Bug & Feature Request REST API",
    summary: "A REST API for managing bug reports and feature requests.",
    description:
      "DevPulse is a backend API where users sign up, log in, and report bugs or request features. Anyone can browse issues, logged-in users can create and update them, and only maintainers can delete them. It uses JWT authentication, role-based access control and a PostgreSQL database.",
    features: [
      "Signup and login with JWT authentication",
      "Role-based access: public read, authenticated create and update, maintainer-only delete",
      "Full issue management: create, view, update and delete bugs and feature requests",
      "PostgreSQL schema with users and issues tables, managed through migrations",
    ],
    tech: [
      "Node.js",
      "TypeScript",
      "Express.js",
      "PostgreSQL",
      "JWT",
      "NeonDB",
      "Vercel",
    ],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/aparnatonni/devpulse",
      },
      {
        label: "Live",
        href: "https://devpulse-mocha.vercel.app",
      },
    ],
    endpoints: [
      { method: "POST", path: "/api/auth/signup", access: "Public" },
      { method: "POST", path: "/api/auth/login", access: "Public" },
      { method: "GET", path: "/api/issues", access: "Public" },
      { method: "GET", path: "/api/issues/:id", access: "Public" },
      { method: "POST", path: "/api/issues", access: "Authenticated" },
      { method: "PATCH", path: "/api/issues/:id", access: "Authenticated" },
      { method: "DELETE", path: "/api/issues/:id", access: "Maintainer only" },
    ],
    screenshot: "TODO: add a DevPulse screenshot",
    demoVideo: "TODO: add a DevPulse demo video URL",
    gradient: "from-amber-500 via-orange-500 to-rose-600",
  },
];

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

export type ProjectGalleryImage = {
  src: string;
  alt: string;
};

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  /** One-line summary shown on cards and detail pages. */
  summary: string;
  /** 2-3 sentence description. */
  description: string;
  /** Cover image path, e.g. "/projects/gearup.png". */
  image: string;
  /** Main technologies shown as chips. */
  techStack: string[];
  /** Optional live/demo URL. */
  liveUrl?: string;
  /** Label for the live URL, e.g. "Live site" or "PyPI". */
  liveLabel?: string;
  githubUrl: string;
  /** Existing key features, kept for reference. */
  features: string[];
  /** Existing links, kept for reference. */
  links: ProjectLink[];
  challenges: string[];
  improvements: string[];
  futurePlans: string[];
  /** Optional code snippet (mathsteps). */
  snippet?: ProjectSnippet;
  /** Optional endpoint table (DevPulse). */
  endpoints?: ProjectEndpoint[];
  /** Optional screenshots shown on the detail page. */
  gallery?: ProjectGalleryImage[];
  /** Gradient used for the placeholder when the cover image is missing. */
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
    image: "/projects/gearup.png",
    gallery: [
      {
        src: "/projects/gearup-2.png",
        alt: "GearUp homepage with the hero and featured gear section",
      },
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express",
      "Prisma",
      "PostgreSQL",
      "Stripe",
    ],
    liveUrl: "https://gearup-frontend-beta.vercel.app",
    liveLabel: "Live site",
    githubUrl: "https://github.com/aparnatonni/gearup-backend",
    features: [
      "Role-based authentication and access control",
      "Gear listing and rental management (CRUD)",
      "Stripe payment integration",
      "Prisma migrations and seed data",
    ],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/aparnatonni/gearup-backend",
      },
      {
        label: "Backend API",
        href: "https://gearup-backend-a27i.onrender.com",
      },
    ],
    challenges: [
      "Free-tier hosting caused cold starts: the Neon database and the Render server went to sleep, so the first requests timed out until they woke up.",
      "The frontend and backend disagreed on API response shapes, which I found and fixed by inspecting requests in the browser's Network tab.",
      "Keeping the public Postman API documentation accurate, because its variables did not render correctly.",
    ],
    improvements: [
      "Add a keep-alive or move to a hosting plan without cold starts.",
      "Add automated tests for the auth, rental and payment flows.",
      "Tighten validation and error handling across all endpoints.",
    ],
    futurePlans: [
      "Rental availability calendar and booking conflicts check.",
      "Reviews and ratings for gear and renters.",
      "Delivery or pickup options with deposits.",
    ],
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
    image: "/projects/nestmate.png",
    gallery: [
      {
        src: "/projects/nestmate-2.png",
        alt: "NestMate featured listings with studio, house and apartment cards",
      },
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "REST API",
      "Prisma",
      "PostgreSQL",
    ],
    liveUrl: "https://housing-frontend-jet.vercel.app",
    liveLabel: "Live site",
    githubUrl: "https://github.com/aparnatonni/housing-frontend",
    features: [
      "Three roles (admin, tenant, landlord) with separate dashboards",
      "Listing search and management",
      "Live REST API integration",
      "Responsive UI",
    ],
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
    challenges: [
      "Connecting a Next.js frontend on Vercel to a separately deployed API, including CORS configuration for the live domain.",
      "Designing three role-based experiences (admin, tenant, landlord) with different dashboards and permissions.",
      "Matching the frontend to the API's data shapes and error responses.",
    ],
    improvements: [
      "Add image uploads and galleries for listings.",
      "Add tests and better loading and error states.",
      "Improve search with filters and pagination.",
    ],
    futurePlans: [
      "Roommate matching based on preferences.",
      "In-app messaging between tenants and landlords.",
      "Online rent payments and lease tracking.",
    ],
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
    image: "/projects/mathsteps.png",
    techStack: ["Python", "NumPy", "SciPy", "SymPy", "Rich", "pytest"],
    liveUrl: "https://pypi.org/project/mathsteps/",
    liveLabel: "PyPI",
    githubUrl: "https://github.com/Stacktern/mathSteps",
    features: [
      "20+ solvers across linear algebra (Gaussian elimination, LU, inverse, determinant, eigenvalues, Cramer's rule), root finding (bisection, Newton, secant), ODE initial and boundary value problems (Euler, RK4, RK45, shooting, finite difference), interpolation, integration and differentiation",
      "Dual interface (CLI and importable Python library)",
      "Built-in verification with PASS / FAIL results",
      "A pretty-print mode with Rich tables and LaTeX-style math",
    ],
    links: [
      { label: "PyPI", href: "https://pypi.org/project/mathsteps/" },
      { label: "GitHub", href: "https://github.com/Stacktern/mathSteps" },
    ],
    snippet: {
      language: "bash",
      lines: ['pip install mathsteps', 'mathsteps solve "x**3 - x - 2"'],
    },
    challenges: [
      "Libraries like NumPy and SciPy only return final answers, so I had to build a layer that records and explains each step.",
      "Very large problems (for example a 40x40 elimination) produce thousands of steps, which led to a detail setting (full, summary, none).",
      "Verifying numerical methods fairly, since they differ from the exact answer by their truncation error.",
    ],
    improvements: [
      "Exact eigenvalues for larger matrices, not only small ones.",
      "Support boundary value problems beyond scalar second-order equations.",
      "Handle integrands that are undefined at the interval endpoints.",
    ],
    futurePlans: [
      "A web interface for entering problems and viewing steps.",
      "Step-by-step symbolic algebra and calculus.",
      "More solvers, plus translated explanations.",
    ],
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
    image: "/projects/mathkey-desktop.png",
    techStack: ["C++", "Windows API (low-level keyboard hook)"],
    githubUrl: "https://github.com/aparnatonni/mathkey_desktop",
    features: [
      "Global Windows keyboard hook that works across apps",
      "Snippet expansion with smart LaTeX templates and cursor positioning",
      "Written in C++ for low latency",
    ],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/aparnatonni/mathkey_desktop",
      },
    ],
    challenges: [
      "Choosing the design: smart LaTeX snippet expansion with cursor positioning instead of a full shorthand parser, after comparing tools like VS Code's LaTeX Workshop and Obsidian's LaTeX Suite.",
      "A system-wide keyboard hook must be fast and must not interfere with normal typing in other applications.",
      "Making expansions work consistently across different apps.",
    ],
    improvements: [
      "A user-editable snippet file and settings window.",
      "Per-application enable and disable.",
      "Better handling of undo after an expansion.",
    ],
    futurePlans: [
      "Cross-platform support (macOS and Linux).",
      "Shareable snippet packs for different areas of math.",
      "Choice between Unicode and LaTeX output.",
    ],
    gradient: "from-emerald-500 via-teal-500 to-cyan-600",
  },
  {
    slug: "devpulse",
    title: "DevPulse: Bug & Feature Request API",
    subtitle: "Bug & Feature Request REST API",
    summary: "A REST API for managing bug reports and feature requests.",
    description:
      "DevPulse is a backend API where users sign up, log in, and report bugs or request features. Anyone can browse issues, logged-in users can create and update them, and only maintainers can delete them. It uses JWT authentication, role-based access control and a PostgreSQL database.",
    image: "/projects/devpulse.png",
    techStack: [
      "Node.js",
      "TypeScript",
      "Express.js",
      "PostgreSQL",
      "JWT",
      "NeonDB",
    ],
    liveUrl: "https://devpulse-mocha.vercel.app",
    liveLabel: "Live site",
    githubUrl: "https://github.com/aparnatonni/devpulse",
    features: [
      "Signup and login with JWT authentication",
      "Role-based access: public read, authenticated create and update, maintainer-only delete",
      "Full issue management: create, view, update and delete bugs and feature requests",
      "PostgreSQL schema with users and issues tables, managed through migrations",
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
    challenges: [
      "Writing all database access as raw SQL, safely, with parameterized queries instead of an ORM.",
      "Implementing role-based access, such as maintainer-only deletion of issues.",
      "Setting up migrations and deployment on NeonDB and Vercel.",
    ],
    improvements: [
      "Pagination, filtering and sorting on the issues list.",
      "Request validation with a schema library and rate limiting.",
      "Automated tests for every endpoint.",
    ],
    futurePlans: [
      "Comments, labels and assignees on issues.",
      "A status workflow with notifications.",
      "A frontend dashboard for browsing and managing issues.",
    ],
    gradient: "from-amber-500 via-orange-500 to-rose-600",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

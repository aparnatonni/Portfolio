# Tonni Rani Dey — Developer Portfolio

A clean, single-page developer portfolio for **Tonni Rani Dey**. Built with the Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, `next-themes`, and `lucide-react`.

All of the copy lives in `data/*.ts`, so you can edit text, links, and projects **without touching a single component**.

- Single page with smooth-scroll sections and a sticky navbar
- Dark mode by default, with a light/dark toggle
- Fade-in on scroll, hover lift on cards, and an animated `500+` counter
- Fully responsive, keyboard accessible, and static (no backend, no database)

---

## Tech stack

| Area      | Choice                                         |
| --------- | ---------------------------------------------- |
| Framework | Next.js (App Router) + React + TypeScript      |
| Styling   | Tailwind CSS v4                                |
| Animation | Framer Motion                                  |
| Theming   | next-themes (dark by default)                  |
| Icons     | lucide-react (+ a local GitHub mark)           |
| Font      | Geist via `next/font`                          |
| Deploy    | Vercel                                         |

---

## Quick start

Requires **Node.js 20.9+** (Next.js 16 minimum).

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

| Script              | What it does                     |
| ------------------- | -------------------------------- |
| `npm run dev`       | Start the dev server (Turbopack) |
| `npm run build`     | Production build                 |
| `npm run start`     | Serve the production build       |
| `npm run lint`      | ESLint                           |
| `npm run typecheck` | TypeScript, no emit              |

---

## Editing content

Everything you normally want to change is in `data/` or `public/`.

| File / folder           | Controls                                                                 |
| ----------------------- | ------------------------------------------------------------------------ |
| `data/site.ts`          | Name, role, intro, email, social links, nav items, hero stats, resume path, production URL |
| `data/about.ts`         | Bio paragraphs, education card, "what I'm focused on" list              |
| `data/skills.ts`        | Skill groups and the chips inside each group                            |
| `data/projects.ts`      | All project cards and modal content                                     |
| `data/competitive.ts`   | Problems-solved count and the Codeforces / LeetCode profile cards       |
| `public/resume.pdf`     | The file downloaded by the "Download Resume" button                     |
| `app/globals.css`       | Color tokens, accent color, hero grid, base styles                      |
| `app/layout.tsx`        | Fonts and SEO / Open Graph metadata                                     |

### 1. Update your links and domain

Open `data/site.ts` and set:

- `url` → your real production URL (used by metadata, Open Graph, `sitemap.xml`, `robots.txt`)
- `links.github`, `links.leetcode`, `links.codeforces`
- `email`, `intro`

> Tip: the current `url` is a placeholder (`https://aparnatonni.vercel.app`). Update it after your first deploy so social previews and the sitemap point to the right place.

### 2. Replace the resume

Drop your real PDF at `public/resume.pdf` (same filename). The button already points to `/resume.pdf`. A valid placeholder PDF is included so the download works today.

### 3. Add a project

Append another object to the `projects` array in `data/projects.ts`:

```ts
{
  slug: "my-project",                 // unique, used for keys / ids
  title: "My Project",
  subtitle: "One-line category",
  summary: "One-line summary shown at the top of the card.",
  description:
    "2-3 sentences: what it is, who it's for, what it does. Shown on the card and in the modal.",
  features: [                         // 3-4 short bullets
    "Feature one",
    "Feature two",
    "Feature three",
  ],
  tech: ["Next.js", "TypeScript"],
  links: [
    { label: "GitHub", href: "https://github.com/you/repo" },
    { label: "Live", href: "https://my-project.vercel.app" },
  ],
  // Optional code block shown in the modal:
  snippet: { language: "bash", lines: ["npm install my-project"] },
  // Replace the TODO strings to show real media:
  screenshot: "TODO: add a screenshot",     // → e.g. "/projects/my-project.png"
  demoVideo: "TODO: add a demo video URL",  // → e.g. "https://.../demo.mp4"
  // Tailwind gradient classes for the placeholder preview:
  gradient: "from-indigo-500 via-violet-500 to-purple-600",
}
```

Notes:

- **Screenshots:** put images in `public/projects/` and set `screenshot` to a path like `/projects/my-project.png`. As soon as `screenshot` no longer starts with `TODO`, the card and modal render it with `next/image`. Until then, a styled gradient placeholder is shown.
- **Demo video:** set `demoVideo` to a URL and a "Watch demo" button appears in the modal.
- **Gradients:** `gradient` is a list of Tailwind color utilities. Keep them as complete class names (e.g. `from-sky-500 via-cyan-500 to-blue-600`) so Tailwind can detect them in the data file.

### 4. Edit skills

Add or remove groups/items in `data/skills.ts`:

```ts
{ title: "Frontend", skills: ["React", "Next.js", "TypeScript"] }
```

Group icons are mapped by name in `components/skills.tsx` (`groupIcons`). A new group without a mapping falls back to the generic code icon. Add an entry there if you want a specific `lucide-react` icon.

### 5. Competitive programming numbers

Update `data/competitive.ts` to change the solved count or profile details. These are static values — no API calls are made. LeetCode intentionally shows no rating.

### 6. Colors and theme

- Accent color and light/dark tokens live in `app/globals.css` (`--accent`, `--background`, `--card`, `--border`, etc.).
- The default theme is **dark**. It is configured in `components/providers.tsx` (`defaultTheme="dark"`, `enableSystem={false}`).
- Fonts are configured in `app/layout.tsx` with `next/font`.

---

## SEO

Already wired up:

- Page metadata + Open Graph + Twitter tags in `app/layout.tsx`
- `app/sitemap.ts` → `/sitemap.xml`
- `app/robots.ts` → `/robots.txt`
- Favicon at `app/icon.svg`
- Semantic headings, landmarks, and a skip-to-content link

Set `site.url` in `data/site.ts` to your production domain before deploying.

---

## Contact form

The contact form has **no backend**. On submit it builds a `mailto:` link (subject + body from your fields) and opens the visitor's email client. This keeps the site fully static; swap in a form service later if you want server-side delivery.

---

## Project structure

```
portfolio/
├─ app/
│  ├─ layout.tsx          # metadata/OG, fonts, providers
│  ├─ page.tsx            # composes all sections
│  ├─ globals.css         # Tailwind + theme tokens, hero grid
│  ├─ icon.svg            # favicon
│  ├─ sitemap.ts          # /sitemap.xml
│  └─ robots.ts           # /robots.txt
├─ components/
│  ├─ providers.tsx       # next-themes + reduced-motion config
│  ├─ navbar.tsx          # sticky nav + mobile menu
│  ├─ theme-toggle.tsx
│  ├─ hero.tsx
│  ├─ about.tsx
│  ├─ skills.tsx
│  ├─ projects.tsx        # grid + cards
│  ├─ project-preview.tsx # image or gradient placeholder
│  ├─ project-modal.tsx   # accessible modal (Esc, focus trap, scroll lock)
│  ├─ competitive-programming.tsx
│  ├─ count-up.tsx        # scroll-triggered 500+ animation
│  ├─ contact.tsx         # mailto form
│  ├─ footer.tsx
│  ├─ reveal.tsx          # fade-in-on-scroll wrapper
│  ├─ section-heading.tsx
│  ├─ icons.tsx           # local GitHub mark
│  └─ ui/button.tsx       # shared button styles
├─ data/
│  ├─ site.ts
│  ├─ about.ts
│  ├─ skills.ts
│  ├─ projects.ts
│  └─ competitive.ts
├─ lib/utils.ts
└─ public/
   ├─ resume.pdf          # placeholder — replace with yours
   └─ projects/           # (optional) add project screenshots here
```

---

## Deploy to Vercel

### Option A — Git + dashboard (recommended)

1. Push this repo to GitHub.
2. Go to <https://vercel.com/new> and import the repo.
3. Vercel auto-detects Next.js. Keep the defaults (`next build`) and add **no** environment variables.
4. Deploy. Then set `site.url` in `data/site.ts` to your new domain and push again so SEO metadata and the sitemap use the real URL.

### Option B — Vercel CLI

```bash
npm i -g vercel
vercel          # preview deployment
vercel --prod   # production deployment
```

---

## Notes

- The site is fully static/prerendered — no backend or database.
- Competitive programming stats are hard-coded in `data/competitive.ts`.
- CGPA is intentionally not shown anywhere.

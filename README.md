# Nipun Sachintha — Portfolio

Personal portfolio of **Nipun Sachintha, Software Engineer** (Full-Stack Development | AI Development).

🔗 **Live:** [nipunsachintha-ns.github.io](https://nipunsachintha-ns.github.io/)

## Tech stack

- **React 19** + **TypeScript**, bundled with **Vite**
- **Tailwind CSS 4**, themed with the original portfolio's colours (`#191f36`, `#262B40`, `#59B2F4`) and fonts (Nunito + Inter, self-hosted)
- **react-icons** (Font Awesome 6 + Simple Icons)
- Deployed to **GitHub Pages** with GitHub Actions

## Features

- Hero, About, Skills, Experience, Projects, Services and Contact sections
- Project filters (AI & Agents, Full-Stack, Frontend, Research) and a case-study dialog per project
- Shareable project links — opening a case study sets `?project=<slug>` in the URL
- Skills grouped by area, with "used in real projects" vs "currently learning" clearly separated
- Experience & education timeline
- Contact form with validation (form backend optional — see below) and one-click copy of the email address
- Active-section navigation, scroll progress bar, back-to-top button, subtle scroll-reveal animations
- Accessibility: skip link, keyboard-friendly dialog and menu, visible focus styles, `prefers-reduced-motion` support
- SEO: page title and description, Open Graph / Twitter preview image, JSON-LD, sitemap and robots.txt

## Getting started

```bash
npm install
npm run dev       # start the dev server at http://localhost:5173
npm run build     # type-check and build to dist/
npm run preview   # serve the production build locally
```

## Editing content

All text lives in [`src/data/`](src/data) — no component changes needed:

| File | What it holds |
| --- | --- |
| `profile.ts` | Name, hero and About copy, email, social links, CV path, contact-form endpoint |
| `skills.ts` | Core stack and skill categories (`status: 'used' \| 'learning'`) |
| `experience.ts` | Work experience and education |
| `projects.ts` | Projects — description, problem, solution, features, role, tech, links, screenshot |
| `services.ts` | Services offered |

- **Draft experience entries** (`draft: true`) appear in `npm run dev` with a "Draft" badge but are left out of the production build.
- **Project screenshots** go in `src/assets/projects/` and are imported in `projects.ts`. Projects without a screenshot get a branded cover automatically.
- **CV:** replace `public/CV.pdf`.

### Contact form

By default the form opens the visitor's email app with the message pre-filled. To receive messages directly, create a free form on a service such as [Formspree](https://formspree.io) and put its endpoint in `contactFormEndpoint` in `src/data/profile.ts`.

## Deployment

Pushing to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which builds the site and publishes `dist/` to GitHub Pages.

> **One-time setup:** in the repository's **Settings → Pages**, set **Source** to **GitHub Actions**.

## Project structure

```
├── .github/workflows/deploy.yml   # build + deploy to GitHub Pages
├── public/                        # CV, favicon, social preview image, robots.txt, sitemap.xml
├── src/
│   ├── assets/                    # optimised images (WebP)
│   ├── components/
│   │   ├── layout/                # Header, Footer
│   │   ├── projects/              # ProjectCard, ProjectCover, ProjectModal
│   │   ├── sections/              # Hero, About, Skills, Experience, Projects, Services, Contact
│   │   └── ui/                    # Reveal, SectionHeading, Toasts, ScrollProgress, BackToTop
│   ├── data/                      # all site content
│   ├── hooks/                     # useActiveSection, useInView, useScrolled
│   ├── lib/                       # helpers (styles, contact form, toasts)
│   ├── App.tsx
│   ├── index.css                  # Tailwind theme (colours, fonts, animations)
│   └── main.tsx
├── index.html                     # meta tags, Open Graph, JSON-LD
└── vite.config.ts
```

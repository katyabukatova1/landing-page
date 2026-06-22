# Meridian AI Engineering — B2B Portal

Corporate B2B portal for an enterprise AI engineering company. Built with Next.js 14, React, TypeScript, and Tailwind CSS.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Site Structure

| Route | Description |
|-------|-------------|
| `/` | Home — hero, capabilities, industries, case studies, interactive tools |
| `/use-cases` | AI use cases by industry (from Excel data) |
| `/agents` | AI Agents Library with filters (industry, function, maturity) |
| `/agents/[slug]` | Individual agent detail page |
| `/cases` | Case studies listing |
| `/cases/[slug]` | Deep-dive case study landing page |
| `/industries/[slug]` | Industry-specific SEO landing pages |
| `/methodology` | End-to-end AI development methodology |
| `/architecture` | Reusable AI agent architecture gallery |
| `/about` | Company, team, security & compliance |
| `/insights` | Knowledge hub — articles, whitepapers, benchmarks |
| `/insights/[slug]` | Individual article page |
| `/contact` | Enterprise contact form + Calendly integration |

## Interactive Features

- **AI Readiness Assessment** — 6-dimension maturity evaluation
- **ROI Calculator** — automation savings estimator
- **Agent Demo Sandbox** — simulated claims support agent flow
- **Manual vs AI Agent** — comparison table from production deployments

## Content Model (CMS-ready)

Content lives in `src/content/` as TypeScript modules, ready for migration to Strapi/Sanity:

```
src/content/
  agents.ts      — 36 AI agents across 6 industries
  cases.ts       — 6 deep-dive case studies
  industries.ts  — 6 industry landing pages
  articles.ts    — 6 insights articles
  architectures.ts — 6 reusable architecture patterns
```

## Design

Belitsoft-inspired enterprise consulting style:
- IBM Plex Sans + Serif typography
- Navy/steel color palette
- Dense information layout, high readability
- Consulting tone — no generic AI marketing language

## SEO

- Semantic H1–H3 headings per page
- Per-industry landing pages with targeted meta descriptions
- Schema.org: Organization, Article, CaseStudy JSON-LD

## Legacy Files

The original static landing page (`index.html`, `styles.css`, `script.js`) is preserved in the project root for reference.

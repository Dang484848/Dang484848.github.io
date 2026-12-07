# AGENTS.md

## Project context

This workspace contains the **WakeTide Website** — a public-facing website built to be beautiful, GEO-proof (findable by AI answer engines), and SEO-proof (findable by search engines). It is a website project, not a mobile app or alarm product.

Do not treat any alarm-app content from other reference documents as binding for this project. This AGENTS.md is the source of truth for how to work on the WakeTide Website.

## What the site is

A marketing / brochure-style website. Its job is to introduce WakeTide, explain what it does, and guide visitors toward one primary conversion action. It must be:

- visually distinctive (not AI-default, not templated)
- fast and mobile-responsive
- accessible (keyboard navigable, visible focus, sufficient contrast)
- discoverable by both search engines and AI crawlers

## Core constraints (baked into every build)

- OKLCH colours only. Never pure `#000000` or `#ffffff`. Tint neutrals toward the brand hue.
- ONE committed saturated accent; everything else stays quiet.
- No `Inter` as the body face unless explicitly requested. No gradient text. No glassmorphism. No em dashes anywhere. Sentence case everywhere except mono utility text.
- Responsive to mobile. Visible keyboard focus. `prefers-reduced-motion` respected.
- Specific beats generic: a concrete, checkable claim beats an adjective every time. Every claim falsifiable. No "luxury", "premium", "experience", "journey".
- No feature lists, no jargon, no restated headings, no intro that repeats the title.
- Buttons name the action (e.g. "Book a call", not "Submit").

## Free skills available (use as the engine behind decisions, never name them in output)

Design & UI/UX: frontend-design, better-layout, better-typography, better-colors, better-ui, better-accessibility, better-writing, ui-styling, impeccable, design-system, animate, find-animation-opportunities, improve-animations, review-animations, prototype, variant, apple-design.

Engineering: frontend-ui-engineering, vercel-react-best-practices, vercel-composition-patterns, vercel-react-view-transitions, performance-optimization, observability-and-instrumentation, security-and-hardening, code-review-and-quality, source-driven-development, spec-driven-development, sparc-methodology, domain-modeling, test-driven-development, ci-cd-and-automation, deploy-to-vercel, shipping-and-launch.

SEO/GEO (free data sources): seo-coach, seo-project-setup, rank-tracking, local-seo, content-brief, ai-visibility-writing, build-ai-visibility-panel, ai-visibility-panel-design, buyer-job-intent-analysis, prompt-proximity-architecture, geo-crawlers, geo-llmstxt, geo-schema, geo-technical, geo-content.

MCP servers (no key needed): context7 (docs lookup), playwright (browser testing), memory (session memory), longhand (session history), sequential-thinking (reasoning), chrome-devtools.

## Recommended workflow (the build sequence)

1. Interview the stakeholder — one question at a time — to capture the business name, one-line description, site type, audience, primary action, memorable message, visual references, a real scene/moment, type-specific details, and anything to avoid.
2. Turn answers into one thesis line. Propose three genuinely different design directions (each avoiding the three AI-default looks: cream+serif+terracotta; near-black+one-acid-accent; broadsheet hairlines). Each gets a 4–6 colour palette (OKLCH), display/body/utility font pairing, and a one-line fit reason. Present them in a single `design-preview.html` served locally; ask for a 1/2/3 choice.
3. Write `design.md` to the project root from the chosen direction — Brand & thesis, Audience & the one job, Palette (OKLCH named roles), Type (display/body/utility, scale, do & don't), Layout & spacing, Signature element, Motion (structural + polish + restraint rule), Components, Copy rules, Assets plan, Conversion essentials, Anti-patterns, References.
4. Build `index.html` v1: brand name, thesis line, two-sentence lede, chosen fonts, `bg`/`ink` colours only, no sections or effects yet. Assets go in `assets/`. Serve and share URL.
5. Choose the site-structure spine matching the site type (local business / service business / product showcase / something else). State it in one line.
6. Offer four motion styles (Calm, Smooth & premium, Bold & kinetic, Minimal), recommend one, wait for choice.
7. Apply palette + type in full, wire chosen motion, hero alive before first scroll, labelled placeholder blocks for images/video, labelled placeholder copy, real conversion essentials as elements even if empty.
8. Write real copy replacing every placeholder text line (leave image/video placeholders untouched). Follow copy rules: short headlines, 3–5 word captions with one accented word, specific > generic, falsifiable claims, no banned words, no em dashes, sentence case.
9. Polish: add grain, custom cursor, magnetic primary action, Lenis + GSAP motion (hero parallax, load-in rise, nav blur on scroll), micro-interactions. Spend boldness on the signature element only; remove one effect when finished. Anti-AI gate: no gradient text, glassmorphism, identical card grids, big-number hero metrics, emoji bullets, Inter body, or the three default looks.
10. SEO & GEO layer: project setup, keyword research/clustering, content briefs, SEO audit, rank tracking (Search Console), local SEO if applicable, crawlers access, llms.txt, JSON-LD schema, technical checks, E-E-A-T evaluation, AI-visibility copy revision, buyer-job intent analysis, prompt-proximity architecture, GEO/AEO tracking panel.
11. Final quality & launch: performance (Core Web Vitals), accessibility audit, security hardening, code review, CI/CD setup, deploy to Vercel, shipping/launch checklist.

## End state deliverables

A live URL, `design.md` (source of truth), `index.html` (the site), `assets/` (placeholders + real images), and supporting SEO/GEO files (`robots.txt`, `llms.txt`, schema JSON-LD, `sitemap.xml`).

## Reference format note

This file follows the sectioned, plain-language format used in project reference documents (context → what it is → constraints → workflow → deliverables). It is written for this website project only; other project docs in this machine are not binding here.
# Project memory

## Product intent & audience

- LexForge — marketing/demo site for a cross-jurisdictional regulatory conflict resolver (multi-agent legal engineering system, no backend, static demo content).
- Audience: legal/compliance and engineering teams at global enterprises; use-case cards target SaaS expansion, healthcare data pipelines, financial audit systems.

## Brand personality & voice

- Precise, authoritative, engineering-grade legal tone: "Where legal complexity meets engineering precision."
- Trust is a core theme: verbatim citations only, "fabricated citations = system failure" stated explicitly in UI.

## Visual design & UX direction

- Glassmorphic UI throughout: frosted cards `rgba(255,255,255,0.08–0.15)` + `backdrop-filter: blur(12px)`, `border-radius: 16px+`, soft shadows `0 8px 32px rgba(0,0,0,0.2)`, borders `rgba(255,255,255,0.2)`.
- Palette: deep olive backgrounds (#3B4A2F/#4A5C35), warm beige (#F5F0E8/#EDE8D8), muted gold/olive accents (#8A9A5B, #C8B97A), off-white text on dark, dark olive text on light.
- Typography: Playfair Display (headings) + Inter (body), loaded via Google Fonts.
- Gradient mesh backgrounds with olive/beige blobs; animated floating glass orbs in hero (Framer Motion).
- Sections: hero with dual CTAs (filled + ghost), stat cards, 7-step pipeline timeline with scroll-driven gold spine, 6-feature grid, interactive conflict matrix table (click-to-expand rows, verbatim clause quotes, olive headers, beige alternating rows), dual-direction scrolling frameworks marquee, amber/gold-tinted disclaimer banner, use-case cards, div/SVG agent flowchart with dashed beige connectors, dark olive footer.
- Responsive mobile-first; ARIA labels, semantic HTML, sufficient contrast on glass.
- Compliance UI patterns: disclaimer must stay prominent (mid-page + echoed in footer, never buried); "Non-negotiable" gold badge on Mandatory Rights Protection feature.

## Decisions, constraints & rationale

- Vite + React, JSX, Tailwind CSS, lucide-react icons, Framer Motion for animations; no extra UI/icon packages (per `.bolt/prompt`).
- `@/` path alias used for module imports (per `.bolt/prompt`).
- No database/persistence — static demo data only.
- Conflict matrix uses verbatim statute citations (e.g., GDPR Art. 17 vs HIPAA §164.530), not paraphrases.
- Tailwind config hyphenated keys needed quoting to parse (fixed during build).

## Open questions & assumptions

- Assumes demo walkthrough modal ("View Demo") content is static; real product behavior unknown.
- Framework badge list (~20) is illustrative; full coverage may expand.
- Single-page marketing site; no routing or multi-page structure yet.
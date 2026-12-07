# AWS Blueprint

> Category: Knowledge Base/Documentation · style: minimalism and Swiss style, developer mono fonts · identity mode `fonts`.
> `tokens.css` is authoritative for values; this document explains intent.

## 1. Visual Theme & Atmosphere

**World: the drafting sheet.** Each lesson reads like a sheet from a technical manual: an ink frame, a ruled title block, grid references around the drawing, and a calm reading column beside it. Light theme is drafting paper; dark theme is a true blueprint.

**Style:** Minimalism & Swiss Style : functional, high contrast, grid-based, essential. Impeccable surface mode: **Read** (the world owns the frame; the reading column stays calm).

**Signature move (used once per screen, never around every element):** the title block, a ruled `dl` with Module, Lesson, Time, Level and **Sheet** (the current step). It also closes the home page cover.

**Dials:** density 5 (Standard), motion 3 (Subtle), variance 4 (Balanced / Modern).

## 2. Color

| Token | Light (drafting paper) | Dark (blueprint) | Role |
| --- | --- | --- | --- |
| `--bg` | `#F6F4EE` | `#171E29` | Page ground |
| `--surface` | `#FFFFFF` | `#202A38` | Sheets, panels, diagram canvas |
| `--surface-warm` | `#EEEAE0` | `#293547` | Hover wash, code captions |
| `--fg` | `#25291F` | `#F5F0E8` | Ink: text and the sheet frame |
| `--fg-2` | `#2B3A4E` | `#D9DFE7` | Body copy on long notes |
| `--muted` | `#4F5D6D` | `#B5C2D3` | Labels, secondary text, dimmed diagram text |
| `--border` / `--border-soft` | `#C3CBD3` / `#DCE1E5` | `#495A70` / `#354458` | Hairlines |
| `--accent` | `#894019` | `#FFBE87` | Copper and amber: primary action, links, current step |
| `--success` | `#1F6B3B` | `#8BD9A0` | Passed, create (+) |
| `--warn` | `#8F5500` | `#F3C25B` | Running, approval, modify (~) |
| `--danger` | `#B3261E` | `#FF8F85` | Redline: failed, errors, delete (-) |

Brand extensions: `--font-label` (condensed labels), `--rule-strong` (input and control boundaries, ≥3:1), `--grid-line` (drafting grid on drawing surfaces only), `--tone-teal` and `--tone-purple` (diagram node families), `--flow-request` and `--flow-response` (animated traffic dots).

All text pairs ≥4.5:1 and `--rule-strong` ≥3:1 in both themes (run `node tools/check_contrast.js` for the current token pairs). `--border` alone is never an input's only boundary.

Use `--accent` for at most two prominent actions per screen. Never place `--muted` text on `--accent`.

## 3. Typography

- Display and body: **IBM Plex Sans** 400/500/600/700 (+400 italic)
- Labels: **IBM Plex Sans Condensed** 600, uppercase, +0.08em (title block, readouts, tags, group names)
- Code and data: **JetBrains Mono** 400/600: code blocks, YAML editor, resource names, measured values. Never running text or headings.
- Self-hosted from `fonts/` (Latin + Latin Extended, so Spanish renders); licences in `THIRD_PARTY_NOTICES.md`.

Scale: `--text-xs` 12px, `--text-sm` 14px, `--text-base` 16px, `--text-lg` 18px, `--text-xl` 22px, `--text-2xl` 32px, `--text-3xl` 48px, `--text-4xl` 64px. Notes column 15.5px/1.65 at about 45–60ch.

## 4. Spacing & Grid

Spacing: `--space-1` 4px … `--space-12` 48px. Container max 1360px; gutters 32px / 24px / 14px (desktop / tablet / phone). A 24px drafting grid appears only on drawing surfaces (lesson canvas, Playground graph, home cover figure).

## 5. Layout & Composition

- **Masthead:** Contents button, wordmark, "you are here" path, search, theme. One ink rule underneath.
- **Lesson:** title block + framed drawing (grid references A–F, 1–4) + step ruler on the left; notes column (380px) on the right, sticky. Below 1200px the notes follow the drawing.
- **Home:** cover sheet (title, lead, actions, figure, title block), then Contents as a two-column table of contents, then "How a lesson works" as a definition list. No card grids.
- **Playground:** page heading, then editor and job graph side by side (stacked below 1200px).

## 6. Components

Plain HTML/CSS/JS (no shadcn in this project; `shadcn-theme.css` is generated for future React work and is never hand-edited). Buttons: 40px, radius 4px, primary filled with `--accent`. Panels: 1px hairline, radius 4px, no decorative shadows. Tags: condensed label with a small square in the tag colour. Radius: sm 2px, md 4px, lg 6px.

Diagram: nodes radius 4px, 1.4px tone stroke; focus = 2.2px tone stroke + tint; dimmed context fades shapes only and keeps text at `--muted` (AA). Status markers: run (ochre spinner), ok, fail (redline), wait/skip (dashed), what-if create/modify/delete/no change/ignore.

## 7. Motion & Interaction

One authored motion: traffic dots moving along diagram arrows, plus the running-job spinner. Everything else is a short fade or colour change (140–220ms, `cubic-bezier(0.2, 0, 0, 1)`). `prefers-reduced-motion` removes transitions and CSS animation; the R and Space keys replay or pause the drawing.

## 8. Voice & Brand

Audience: engineers and consultants learning AWS architecture, CloudFormation and CI/CD, in English (Spanish interface available; lessons added by phase). Voice: plain, precise, calm, like a good technical manual. One idea per step; name the real file, command or setting; say what can go wrong and how to see it. No hype, no exclamation marks, no gamification. Placeholders only (`rg-demo-dev`, `demoapp`, `MY-ORG`); no real company marks.

## 9. Anti-patterns

- Eyebrow or kicker labels above headings (removed)
- Same-size icon-heading-text card grids (replaced by contents list and definition list)
- Monospace as a "technical" costume (restricted to code and data)
- Placeholder buttons that only show "coming soon" (removed from the Contents panel)
- Decorative grids on reading surfaces (grid kept only on drawing surfaces; see `design/decisions.md`)

### Pre-delivery checklist

- [x] Text contrast 4.5:1 (3:1 for large text and UI), both themes
- [x] Visible focus on every interactive element; skip link; keyboard paths
- [x] `prefers-reduced-motion` respected
- [x] Responsive at 375, 768, 1280, 1440 px (no horizontal overflow)
- [x] Empty (Playground with no file), error (YAML problems), long-text states

## AWS identity

Copper ink on warm drafting paper in light mode; amber on slate in dark mode. The project mark is an original isometric block inside a drafting frame. It is not an AWS logo. All primary colors live in tokens.css. Reuse IBM Plex and JetBrains Mono locally with their license notices. The shadcn bridge is an inherited optional export, not a runtime dependency.

---
name: Veritest
description: Every AI finding is a signed, dated record — never a chat bubble, never confident until a human marks it so.
colors:
  ink: "#1A1A18"
  ivory: "#F7F5F0"
  paper: "#FFFFFF"
  hairline: "#D9D4C7"
  slate: "#6B6558"
  rejection-vermilion: "#B23A2E"
  ledger-green: "#3F6B4A"
  procedural-blue: "#2B4C6F"
typography:
  body:
    fontFamily: "IBM Plex Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
  heading:
    fontFamily: "IBM Plex Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.25
  label:
    fontFamily: "IBM Plex Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    letterSpacing: "0.05em"
  mono:
    fontFamily: "IBM Plex Mono, ui-monospace, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
rounded:
  all: "0px"
spacing:
  sm: "0.5rem"
  md: "1rem"
  lg: "2rem"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ivory}"
    rounded: "{rounded.all}"
    padding: "0.4rem 0.65rem"
  button-outline:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.all}"
    padding: "0.4rem 0.65rem"
  button-destructive:
    backgroundColor: "{colors.rejection-vermilion}"
    textColor: "{colors.ivory}"
    rounded: "{rounded.all}"
    padding: "0.4rem 0.65rem"
---

# Design System: Veritest

## Overview

**Creative North Star: "The Signed Register"**

Veritest coordinates AI agents across the QA lifecycle, and every agent output is a proposal, not a verdict, until a human marks it so. The interface takes that literally: it reads like a regulated batch record or ledger, not a chat product. A requirement, an agent run, a finding — each is a record with its own sign-off column. Review state is never implied by a color alone; it is drawn as a printed mark, the way a reviewer initials a line in a paper record. The system refuses the two defaults every competing AI-QA tool already ships: the rounded, shadowed "AI chat" card, and the generic blue-accent SaaS dashboard.

It is flat, sharp-cornered, and quiet by default. Color is spent on three jobs only — rejection, approval, and "in motion" — never on decoration. Ruled hairlines, not drop shadows, do the work of separating content.

**Key Characteristics:**
- Every status (a Finding's review state, an AgentRun's lifecycle state) renders as a `StatusMark`: a small printed glyph (outline / filled / struck / bracketed / dashed), never a bare color chip.
- Zero border-radius anywhere, on every component, at every scale.
- No shadows. Depth comes from a background-shade shift (ivory page vs. white panel) and 1px hairline borders only.
- Destructive actions (Reject) are always spaced away from their confirming counterpart (Approve) — never adjacent enough to mis-click.
- IDs (requirement, run, finding, agent key) are always shown in full, in monospace, never decorated or truncated.

## Colors

Three neutrals carry the page; three functional accents each do exactly one job and never decorate.

### Primary
- **Ink** (#1A1A18): primary button fill, heading text, the default "unmarked" state of a status glyph.

### Neutral
- **Ivory** (#F7F5F0): the page ground — a reading surface, not a white canvas.
- **Paper** (#FFFFFF): panel/card/table background, one step lighter than the page so content areas read as sheets placed on the ivory ground.
- **Hairline** (#D9D4C7): every border, divider, and ruled line. Warm-tinted, never cool gray.
- **Slate** (#6B6558): secondary/muted text, tinted from the same warm hue as Hairline — never plain gray.

### Named Rules
**The One Job Rule.** Rejection Vermilion, Ledger Green, and Procedural Blue each carry exactly one meaning everywhere they appear. Vermilion is rejected/destructive only. Green is approved/succeeded only. Blue is running/edited/needs-review only. None of the three is ever used as a decorative accent, a brand flourish, or a hover-state filler.

- **Rejection Vermilion** (#B23A2E): the `rejected` status mark, the destructive button variant, nothing else.
- **Ledger Green** (#3F6B4A): the `approved` / `succeeded` status mark only.
- **Procedural Blue** (#2B4C6F): the `running` / `edited` / `needs_review` status mark, and the shared focus ring color (`--ring`) — focus is itself an "in progress" state.

## Typography

**Body/UI Font:** IBM Plex Sans (with ui-sans-serif, system-ui fallback)
**Label/Mono Font:** IBM Plex Mono — every id, run key, and technical token

**Character:** IBM Plex was designed by IBM for its own engineering and enterprise documentation — the same register as a regulated record. It is not a training-data-default typeface choice; it reads as technical and precise without affectation.

### Hierarchy
- **Heading** (600, 1.5rem/24px, 1.25 line-height): page titles only, one per screen.
- **Section label** (500, 0.75rem/12px, 0.05em tracking, uppercase): group headers ("ALL REQUIREMENTS", "NEEDS YOUR SIGN-OFF"), nav group labels, status-mark text.
- **Body** (400, 0.875rem/14px, 1.5 line-height): descriptions, table cells, form labels.
- **Mono** (400, 0.875rem/14px): ids, run keys, agent keys, version strings — anywhere a value must be copyable/exact.

### Named Rules
**The No Decorative Caps Rule.** Uppercase tracked type is reserved for section labels and status marks — never for body prose, button labels, or headings. It marks "this is structural metadata," not "this is emphasized."

## Layout

A standard two-level shell: a 48px top bar (product wordmark in tracked mono caps, left; workspace name, right) above a content area split into a 224px left navigation rail and the page content (max-width 3xl–5xl, centered, generous outer padding).

The nav rail groups its 16 routes into four labeled folders (Workspace / QA Lifecycle / Agents / Insights & Admin) rather than one flat list — the grouping is itself navigational information, not decoration. Below `md` (768px), the rail collapses behind a hamburger toggle in the top bar and opens as a slide-in overlay with a dismiss backdrop; it never persists as a fixed column that would crowd out content on a phone-width screen.

Content lists are ruled (`divide-y` hairlines inside a single bordered container) rather than a grid of individual cards — a record register, not a card wall.

## Elevation & Depth

Flat by design, stated as an invariant rather than a default: this system uses **no shadows anywhere**. Depth and grouping come from exactly two devices — a background-shade step (ivory page → white panel) and a 1px hairline border — never from `box-shadow`, blur, or glow.

### Named Rules
**The Flat-By-Default Rule.** If a component needs visual separation, reach for a hairline border or a shade step first. A shadow is never the answer in this system.

## Shapes

**The Sharp-Corner Rule.** Every corner, on every component, at every size, is 0px. Buttons, inputs, panels, tables, status marks, badges — nothing in this system is rounded, including shadcn/ui defaults, which are explicitly overridden at the token level (`--radius-sm` through `--radius-4xl` all collapse to `0px`). This is a deliberate, legible break from the rounded-SaaS-card convention every AI tool in this category currently ships.

## Components

### Buttons
- **Shape:** sharp, 0px radius, no shadow.
- **Primary:** Ink fill, Ivory text — the one solid-filled control on most screens, reserved for the page's primary action.
- **Outline:** Paper background, Ink text, Hairline border — the default for secondary/row-level actions ("Run requirement review").
- **Destructive:** Vermilion fill, Ivory text — reserved for Reject actions only, always spaced away from its Approve sibling.
- **Hover / Focus:** a flat background-opacity shift on hover; a 3px Procedural Blue focus ring on keyboard focus (`--ring`).

### Status Mark (signature component)
The system's one authored, custom component. Every Finding review state and AgentRun lifecycle state renders through it — never a bare color chip.
- **Shapes:** outline (not yet decided: `draft`, `queued`), filled (resolved positively: `approved`, `succeeded`), struck (resolved negatively: `rejected`, `failed`, `cancelled`), bracketed (in motion / needs attention: `edited`, `running`, `needs_review`), dashed (no longer current: `superseded`).
- **Style:** a 10×10 SVG glyph plus an uppercase tracked label, inside a hairline-bordered pill. Color follows the One Job Rule above.

### Tables / Lists
- **Corner style:** sharp.
- **Background:** Paper panel on the Ivory page.
- **Border:** a single hairline frame around the whole list/table, with hairline row dividers inside — no per-row shadow or hover-lift.
- **Row hover:** a flat Hairline-tinted background shift.

### Cards
- **Corner style:** sharp (the shadcn default radius is overridden to 0).
- **Background:** Paper.
- **Border:** a 1px ring (not a box-shadow) at low opacity — a crisp outline, not a glow.
- **Internal padding:** the `md` spacing step (1rem) by default.

### Inputs / Fields
- **Style:** Hairline border, transparent/Paper background, sharp corners.
- **Focus:** border shifts to Procedural Blue plus a 3px blue focus ring — matches the button focus treatment for one consistent interaction language.
- **Disabled:** reduced opacity, no pointer events (used on the static Auth form, which isn't wired to a backend yet).

### Navigation
- **Style:** grouped folders with uppercase tracked group labels; active item marked by a 2px Ink left border plus bold text and a Hairline-tinted background — never a pill or a rounded highlight.
- **Mobile treatment:** collapses behind a hamburger (lucide `Menu`/`X`) into a slide-in overlay with a dismiss backdrop; closes automatically on navigation.

## Do's and Don'ts

### Do:
- **Do** render every status as a `StatusMark` glyph (outline/filled/struck/bracketed/dashed) — never a bare colored badge with only text.
- **Do** keep Vermilion, Green, and Blue each to their one assigned job (reject / approve / in-motion) everywhere in the product, including future screens.
- **Do** space destructive actions away from their confirming counterpart with real gap, not just a different color.
- **Do** show every id in full, in IBM Plex Mono — ids are load-bearing for QA traceability, never truncate them to "look clean."
- **Do** use the ComingSoonPage pattern (title, wave badge, honest "planned for this screen" list) for any screen whose backend doesn't exist yet, rather than a bare "coming soon" stub.

### Don't:
- **Don't** add `border-radius` anywhere — not even shadcn/ui's own component defaults; override the radius tokens, don't hand-edit every component file.
- **Don't** add `box-shadow` or any glow/blur-based depth effect — hairline borders and shade steps only.
- **Don't** use emoji or Unicode glyphs as icons — `lucide-react` only, one consistent stroke weight.
- **Don't** reach for a card grid of icon+heading+text as page structure — this system uses ruled lists/registers, not dashboard tiles.
- **Don't** use Procedural Blue, Ledger Green, or Rejection Vermilion for anything decorative (hover tints, brand flourishes) — if it's not carrying one of the three assigned meanings, it isn't one of these colors.

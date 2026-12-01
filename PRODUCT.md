# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: **Manual QA engineers** and **QA leads/managers** running day-to-day requirement review, test design, and defect triage inside a pilot workspace. Secondary, equally served by the same screens as the capability catalogue expands: Automation QA/SDET engineers, developers, product managers/BAs, and workspace admins. All six personas are drawn from the BRD's stakeholder table; each maps onto the same shared project workspace rather than separate apps.

## Product Purpose

Veritest (QA Intelligence Hub) replaces fragmented, manually-stitched QA tooling (10+ disconnected AI point-tools) with one evidence-linked workspace that coordinates specialized AI agents across the full QA lifecycle: requirement review, test design, API analysis, automation code review, execution/failure triage, defect drafting, regression planning, and release reporting. Success for the pilot means completing several end-to-end workflows without tool-switching, with full traceability from requirement to test to defect.

## Positioning

A single **Agent Registry** + shared project context, not a chatbot and not one microservice per capability: 44 catalogued agent capabilities (6 MVP, sequenced in waves) all run through the same registry, the same evidence-backed output contract, and the same human-approval gate. A competing point-tool cannot truthfully claim the same cross-capability traceability without rebuilding this shared substrate.

## Operating Context

Workspace → Project → shared knowledge model. Within a project, a user uploads or connects source artifacts (requirements, OpenAPI specs, code, execution results), triggers an agent (standalone or chained into a multi-step Workflow), and reviews the agent's output before it's accepted. Every agent run goes through the same lifecycle: `queued → running → needs_review`, after which a human approves, rejects, or edits each finding. Nothing is auto-merged, auto-closed, or sent to an external system (Jira, Git, CI) without explicit confirmation. An Agent Library catalogues every capability (enabled or not) so a project only activates what it's ready to use.

## Capabilities and Constraints

- MVP (Wave 1, 6 capabilities, currently the only implemented slice): org/workspace setup with RBAC, manual source upload, Requirement Review, Test Case Generation, API Contract Analysis, Automation Code Review, Failure/Flaky Test Analysis, Defect Drafting — plus the shared Agent Library, Workflow builder, and audit trail.
- Phase 2 (12 capabilities) and Phase 3/Specialist (~26 capabilities) are catalogued but not yet built; the UI must stay legible as the catalogue grows from 6 to 44 enabled capabilities over time (an "Agent disabled" state is part of the product, not an error state).
- Every AI-produced artifact must show its evidence (source reference), its confidence, and its review status (`draft / approved / rejected / edited / superseded`) — explainability is a stated non-negotiable requirement, not optional chrome.
- Out of scope for the current build: unsupervised production changes/auto-merge, unrestricted execution, guaranteed defect detection, automatic test execution.
- Internal-tool vs. multi-tenant SaaS is an explicitly open business decision (BRD); the UI should not hard-code assumptions either way.

## Brand Commitments

None established yet. "Veritest (QA Intelligence Hub)" is the working name; no logo, color identity, or visual brand exists beyond the current unstyled Tailwind scaffold. This is a greenfield visual decision, not a constraint.

## Evidence on Hand

None. This is a pre-launch pilot scaffold — no real customer data, testimonials, case studies, or usage metrics exist yet. Future work must not fabricate any of these; UI copy should use realistic placeholder/seed data (the repo's own Prisma seed: a "Demo Workspace" / "Demo Project") rather than invented customer names.

## Product Principles

1. **Workflow-first, not chatbot-first** — every screen represents a step in a QA process, not a conversation.
2. **Evidence before confidence** — never show an AI claim without its source and a visible confidence/review state.
3. **Human-in-the-loop by default** — approval is a first-class, always-visible UI state, not a buried setting.
4. **Progressive, legible catalogue growth** — the interface must stay calm and scannable whether 6 or 44 capabilities are enabled.
5. **Composable over bespoke** — one consistent agent-run/finding/review pattern serves every capability domain, so the UI for capability #45 is a variation, not a new design.

## Accessibility & Inclusion

Target: **WCAG 2.1 AA** (confirmed with the user; not stated in the BRD/PRD/TRD). Enterprise QA buyers commonly require this in procurement; treat contrast, keyboard navigation, and screen-reader support as baseline requirements for every component, not a later pass.

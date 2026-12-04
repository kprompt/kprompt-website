# AGENTS.md — kprompt-website

Public marketing site for [kprompt](https://kprompt.ai) — **the safety gate between AI agents and Kubernetes**. Next.js 15 (App Router, Turbopack) + TypeScript + Tailwind + shadcn/radix. Also hosts product docs under `/docs`.

Product direction and positioning live in the private `kprompt-architecture` repo ([VISION.md], [WEBSITE-SYSTEM-PROMPT.md]) — do not invent conflicting product claims here.

## Product DNA (do not contradict)

- Lead line: **The safety gate between AI agents and Kubernetes** — always paired with "Agents read, investigate, and plan. Only a human applies." (ADR-0026).
- Category underneath: **The AI Runtime for Kubernetes** — never position as a generic AI chatbot or compare against ChatGPT.
- Never claim kprompt blocks an agent's shell. Wherever agent setup is shown, include the side-door note (deny direct kubectl/helm mutations in the agent, prefer a read-only kubeconfig).
- **Ban-list:** never “Cursor for Kubernetes/infra,” never “ChatGPT for kubectl” (private architecture analogy only). Prefer plan-before-apply / PlanResult framing.
- Lead with the loop (Observe -> Reason -> Plan -> Validate -> Approve -> Execute -> Learn) and trust/safety as the product.
- Honesty: only claim shipped surfaces as shipped; label MVP; roadmap uses "Building next" not fake dates; never "AI auto-fixes everything."
- Primary try CTA: `kprompt demo` → `make magic-moment` (not the advanced `walkthrough`). "Use it for real" CTA: connect your agent (`/docs/mcp`).

## Layout

| Path | Role |
|------|------|
| `src/app` | App Router routes (marketing + `/docs` + `/blog` + OG image routes) |
| `src/content/blog` | One TypeScript module per blog post (`<slug>.ts`) + `index.ts` registry |
| `src/components` | UI (layout, seo, shadcn primitives) |
| `src/lib` | `constants.ts`, `docs-content.ts`, `blog-posts.ts` helpers, OG brand helpers |
| `public` | Static assets, `llms.txt` |
| `docs` | Repo docs |

## Build / test

```bash
npm run dev      # next dev --turbopack
npm run build    # next build --turbopack
npm run lint     # eslint
npm run test     # vitest run
```

## Working rules

1. Keep copy aligned with the locked category positioning; when in doubt, mirror `src/lib/constants.ts` and existing pages.
2. Providers table / feature lists must match the product (`kprompt/internal/llm/presets.go`) — no vendors we do not ship.
3. Accessibility + SEO: preserve JSON-LD (`src/components/seo`), OG routes, and sitemap when editing pages.
4. Run `npm run lint` and `npm run test` before handing off; keep the build green.
5. No secrets or analytics keys in the tree.
6. Commit / open PRs only when asked.

## Cursor rules / skills

- Always-on: `.cursor/rules/project.mdc`.
- Skill: `web-page` — add/edit a marketing or docs page consistently (routing, SEO, honesty).

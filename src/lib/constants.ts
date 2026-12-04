const LIVE_ORIGIN = "https://kprompt.ai";

/** Single source of truth for the released CLI version referenced across metadata. */
const CLI_VERSION = "0.12.4";

export const SITE = {
  name: "kprompt",
  domain: "kprompt.ai",
  /** Latest released CLI version — keep in sync with GitHub Releases. */
  version: CLI_VERSION,
  license: "Apache-2.0",
  licenseUrl: "https://github.com/kprompt/kprompt/blob/main/LICENSE",
  releases: "https://github.com/kprompt/kprompt/releases",
  /** Canonical site URL used for metadata, OG, and install CTA. */
  url: LIVE_ORIGIN,
  tagline: "The safety gate between AI agents and Kubernetes",
  description:
    "Let Claude Code, Codex, or Cursor work on your cluster through a read/plan-only MCP server: agents read, investigate, and plan; only a human applies. Typed PlanResult, hard-denied wipes, open-source CLI with an optional Observe agent. Experimental.",
  github: "https://github.com/kprompt/kprompt",
  /** Product account on X. */
  twitter: "https://x.com/kpromptai",
  twitterHandle: "@kpromptai",
  /** Official LinkedIn company page. */
  linkedin: "https://www.linkedin.com/company/kprompt",
  /** Product account on Bluesky. */
  bluesky: "https://bsky.app/profile/kprompt.bsky.social",
  blueskyHandle: "@kprompt.bsky.social",
  /** Product channel on YouTube. */
  youtube: "https://www.youtube.com/@kprompt-ai",
  youtubeHandle: "@kprompt-ai",
  /** Product account on Instagram. */
  instagram: "https://www.instagram.com/kprompt.ai",
  instagramHandle: "@kprompt.ai",
  /** Public contact inbox — forwarded, so it is safe to publish. */
  email: "hello@kprompt.ai",
  /** Runnable kind demos for the Observe agent. */
  examples: "https://github.com/kprompt/kprompt-examples",
  /** Team web surface (authenticated). */
  app: "https://app.kprompt.ai",
  docs: "/docs",
  /**
   * Primary get-started CTA — IC-001 magic-moment ($0) first.
   * LLM BYOK path is a “level up” section on the quickstart page.
   */
  getStarted: "/docs/quickstart",
  /** Secondary CTA — configure a provider key and run NL prompts. */
  levelUp: "/docs/quickstart#with-llm",
  roadmap: "/docs/roadmap",
  /** Short maturity line for hero / banners. */
  maturityLabel: "Experimental",
  maturityNotice:
    "Early software. Always review the plan before apply, prefer non-production clusters first, and treat --approve with care.",
  /** Primary CTA label — avoid “Start Free” (implies Team signup). */
  ctaPrimary: "Try the demo",
  ctaSecondary: "Add your LLM",
  /** GA4 — public client id; override with NEXT_PUBLIC_GA_MEASUREMENT_ID if needed. */
  gaMeasurementId: "G-E4624KGSE9",
  installCommand: `curl -fsSL ${LIVE_ORIGIN}/install | bash`,
  /** Homebrew tap (official release binaries). */
  installCommandBrew: "brew install kprompt/tap/kprompt",
  /** Tag-pinned CDN fallback if the site is unreachable. */
  installCommandGitHub: `curl -fsSL https://cdn.jsdelivr.net/gh/kprompt/kprompt@v${CLI_VERSION}/install/install.sh | bash`,
  /** One-liner shown under hero CTAs (IC-001). */
  walkthroughHint: "No API key · plan → approve → Learn · ~2 min",
  /**
   * Active steward — product development & maintenance (not a cloud SaaS claim).
   * Link out from footer / about surfaces.
   */
  maintainer: {
    name: "Coppergate",
    url: "https://coppergate.ai",
    label: "Actively developed and maintained by Coppergate",
    /** Local copies from coppergate.ai brand assets. */
    logoMark: "/logos/coppergate/logo.svg",
    logoLockupLight: "/logos/coppergate/logo-lockup-black.svg",
    logoLockupDark: "/logos/coppergate/logo-lockup-white.svg",
  },
} as const;

export const NAV_LINKS = [
  { href: "/docs", label: "Docs" },
  { href: "/billing", label: "Pricing" },
  { href: "/blog", label: "Blog" },
  { href: "/team", label: "Team" },
  { href: SITE.app, label: "App", external: true },
] as const;

export const INSTALL_STEPS = [
  "Install the CLI",
  "Clone kprompt-examples",
  "make magic-moment ($0)",
  "Ollama or BYOK for NL (optional)",
] as const;

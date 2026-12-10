import { slugify } from "@/lib/utils";

export type DocsBlock =
  | {
      type: "p";
      text: string;
      links?: { label: string; href: string }[];
    }
  | { type: "h2"; text: string; id?: string }
  | { type: "h3"; text: string; id?: string }
  | { type: "ul"; items: string[] }
  | { type: "code"; code: string; caption?: string }
  | {
      type: "table";
      headers: string[];
      rows: string[][];
    };

export type Heading = { id: string; text: string };

/** Extract top-level (h2) headings with stable anchor ids for a table of contents. */
export function extractHeadings(blocks: DocsBlock[]): Heading[] {
  const headings: Heading[] = [];
  for (const block of blocks) {
    if (block.type === "h2") {
      headings.push({ id: block.id ?? slugify(block.text), text: block.text });
    }
  }
  return headings;
}

export type DocsPage = {
  title: string;
  description: string;
  blocks: DocsBlock[];
};

export const DOCS_PAGES: Record<string, DocsPage> = {
  overview: {
    title: "Overview",
    description:
      "kprompt is The AI Runtime for Kubernetes — an AI-powered runtime that understands your cluster and turns intent into context-aware operations, investigations, and recommendations. Plan before apply. Experimental open-source CLI + optional Observe agent.",
    blocks: [
      {
        type: "h2",
        text: "What is kprompt?",
      },
      {
        type: "p",
        text: "kprompt is The AI Runtime for Kubernetes: an open-source CLI (Apache-2.0) plus an optional in-cluster Observe agent. You state intent in natural language; it gathers cluster context, reasons, and emits a reviewable PlanResult before any mutate. Install from kprompt.ai — curl or Homebrew — then start with the $0 magic-moment demo (kprompt demo → make magic-moment) or Adopt on an existing cluster.",
        links: [
          { label: "Install", href: "/docs/install" },
          { label: "Quickstart", href: "/docs/quickstart" },
          { label: "kprompt.ai", href: "https://kprompt.ai" },
        ],
      },
      {
        type: "h2",
        text: "Experimental — use carefully",
      },
      {
        type: "p",
        text: "kprompt is early software. Plans can be wrong, incomplete, or unsafe outside the hard-deny rules. Always read the plan (and diffs) before apply. Prefer non-production or kind clusters while you learn the tool. Avoid --approve on unfamiliar prompts. You remain responsible for changes applied with your kubeconfig credentials.",
      },
      {
        type: "p",
        text: "The AI Runtime for Kubernetes means: you state intent; kprompt understands cluster context; it reasons; then it operates, investigates, or recommends — with a reviewable PlanResult before mutate. Investigation and AI SRE packs are one capability lane, not the whole product. Natural-language plans use your kubeconfig and your LLM (local Ollama = $0, or BYOK). Fastest first run: $0 magic-moment (failed rollout → proposal → approve → Learn). Already have a cluster? Adopt (15 min) prefers bind-over-install.",
        links: [
          { label: "Quickstart ($0 demo)", href: "/docs/quickstart" },
          { label: "Demo (kprompt demo)", href: "/docs/demo" },
          { label: "Adopt (15 min)", href: "/docs/adopt" },
        ],
      },
      {
        type: "h2",
        text: "Two surfaces — one contract",
      },
      {
        type: "p",
        text: "Laptop CLI is reactive: you ask, kprompt plans. Optional Observe agent is always-on in a namespace: watch → Incident → gated Slack/webhook — never silent mutate. Same PlanResult DNA if a fix is proposed. Start with Demo, then read Observe agent for Helm.",
        links: [
          { label: "Demo ($0 Observe)", href: "/docs/demo" },
          { label: "Observe agent", href: "/docs/agent" },
          { label: "Architecture", href: "/docs/architecture" },
        ],
      },
      {
        type: "p",
        text: "Visual map of the AI Runtime pipeline, PlanResult contract, investigation CLI packs, and Observe agent: Architecture.",
        links: [{ label: "Architecture", href: "/docs/architecture" }],
      },
      {
        type: "h2",
        text: "What it is",
      },
      {
        type: "ul",
        items: [
          "AI Runtime for Kubernetes — understands environment context; turns intent into outcomes",
          "Apache-2.0 CLI: Plan → safety → approve → apply loop",
          "Optional Observe agent (Helm) — namespace watch → Incident → gated Slack/webhook; no mutate",
          "Operate: deploy, scale, rollback, named delete",
          "Understand: get/list, explain, logs, describe, dependency graph",
          "Investigate: investigate / why / timeline / impact (one capability lane)",
          "Analyze / recommend: optimize reports, audit hygiene, score MVP rollup",
          "Helm, Argo Workflows, Prometheus, OpenTelemetry, Grafana (when present)",
          "Tekton, KEDA, Istio (read-first), Crossplane, Flux/Argo CD GitOps",
          "Local history, CI JSON PlanResult, Homebrew install, optional Team login",
        ],
      },
      {
        type: "h2",
        text: "What it is not (yet)",
      },
      {
        type: "ul",
        items: [
          "Not a ChatGPT wrapper, kubectl command generator, generic workflow engine, or Kubernetes chatbot",
          "Not a monitoring-only AIOps dashboard or incident-only product",
          "Not production-hardened or stability-guaranteed",
          "Not Autopilot-by-default — optional agent is Observe; Autopilot MVP is propose-only (ADR-0015)",
          "Not a Secret-value / external-API Knowledge Graph CMDB — topology KG (service + Ingress/PVC + Secret/CM name-only + ExternalName/env-host/EndpointSlice/NetworkPolicy) ships; Secret values stay out (docs/graph)",
          "Not a sandbox / failure-injection Simulation lab — MVP is change preview (plan + blastRadius + impact + Helm dry-run; docs/simulation)",
          "Not a full PDB/topology-spread reliability scanner product — use optimize/audit/score MVP; richer scanners are direction",
          "Not a Kagent-class multi-agent framework or a K8sGPT fleet scanner",
          "Not a replacement for Helm, Argo, Prometheus, kubectl, or operator review",
          "Not a Lens/Headlamp replacement — optional local read-only inventory is kprompt-dash (localhost only)",
          "Not a hosted multi-cluster / fleet SaaS — multi-context is laptop kubeconfig fan-out only (no kubeconfig upload)",
          "Not a public Team signup product — CLI enrollment is opt-in for orgs that already have access",
          "Nothing to buy today; Free CLI stays free",
        ],
      },
      {
        type: "p",
        text: "Where we deepen next (richer recipes, drift reports, deeper multi-agent reasoning, sandbox Simulation) is documented honestly on Roadmap & vision — shipped vs building vs exploring. Multi-context CLI docs: Multi-cluster. Observe agent install: Observe agent. Runtime closure (Learn · Incident→PlanResult · continuous Coordinator · topology KG · durable memory) shipped in v0.10.",
        links: [
          { label: "Roadmap & vision", href: "/docs/roadmap" },
          { label: "Multi-cluster", href: "/docs/multi-cluster" },
          { label: "Observe agent", href: "/docs/agent" },
        ],
      },
      {
        type: "p",
        text: "Source of truth for the binary: github.com/kprompt/kprompt. This site mirrors install, safety, providers, and CI docs for operators who land here first.",
      },
    ],
  },
  install: {
    title: "Install",
    description:
      "Install the kprompt CLI on macOS or Linux from the release script, Homebrew, or source — then verify with kprompt doctor.",
    blocks: [
      {
        type: "p",
        text: "Installing is easy; applying is not automatically safe. After install, the fastest demo is magic-moment ($0, no provider key): one failed rollout through proposal → approve → Learn. For natural-language plans, prefer local Ollama or a sandbox cluster, and leave --approve off until you know how plans look.",
        links: [{ label: "Quickstart ($0 demo)", href: "/docs/quickstart" }],
      },
      {
        type: "h2",
        text: "Recommended",
      },
      {
        type: "code",
        code: "curl -fsSL https://kprompt.ai/install | bash",
      },
      {
        type: "p",
        text: "Detects your OS and architecture, downloads the matching binary from the latest GitHub Release, and installs it into ~/.local/bin. No sudo is needed because it avoids root-owned paths like /usr/local/bin.",
      },
      {
        type: "h2",
        text: "Homebrew",
      },
      {
        type: "code",
        code: "brew install kprompt/tap/kprompt",
      },
      {
        type: "p",
        text: "Installs the official GitHub Release binary via the kprompt/homebrew-tap formula (macOS and Linux).",
      },
      {
        type: "h2",
        text: "Fallback (jsDelivr, pinned tag)",
      },
      {
        type: "code",
        code: "curl -fsSL https://cdn.jsdelivr.net/gh/kprompt/kprompt@v0.9.0/install/install.sh | bash",
      },
      {
        type: "p",
        text: "Use this when kprompt.ai is unreachable or when you want the installer itself pinned to a release tag rather than served from the site.",
      },
      {
        type: "h2",
        text: "Supported platforms",
      },
      {
        type: "table",
        headers: ["OS", "Architectures", "How to install"],
        rows: [
          ["macOS", "arm64 (Apple Silicon), amd64", "Install script or Homebrew"],
          ["Linux", "amd64, arm64", "Install script or Homebrew"],
          ["Windows", "amd64, arm64", "Build from source with Go"],
        ],
      },
      {
        type: "p",
        text: "The install script covers macOS and Linux and exits with a clear message on any other OS or architecture. Windows users build from source — the CLI itself is plain Go with no platform-specific cluster access.",
      },
      {
        type: "h2",
        text: "Installer options",
      },
      {
        type: "table",
        headers: ["Variable", "Default", "Purpose"],
        rows: [
          [
            "KPROMPT_VERSION",
            "latest release",
            "Pin a specific tag, for example v0.9.0",
          ],
          [
            "KPROMPT_INSTALL_DIR",
            "~/.local/bin",
            "Install elsewhere; system paths usually need sudo bash",
          ],
        ],
      },
      {
        type: "code",
        caption: "Pin a version, or install system-wide",
        code: `KPROMPT_VERSION=v0.9.0 curl -fsSL https://kprompt.ai/install | bash

# system-wide (root-owned target needs sudo)
KPROMPT_INSTALL_DIR=/usr/local/bin curl -fsSL https://kprompt.ai/install | sudo bash`,
      },
      {
        type: "h2",
        text: "PATH",
      },
      {
        type: "code",
        code: `echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.zshrc
source ~/.zshrc
kprompt version`,
      },
      {
        type: "p",
        text: "The installer warns when the target directory is missing from your PATH. Use ~/.bashrc instead of ~/.zshrc on shells that read it.",
      },
      {
        type: "h2",
        text: "Verify the install",
      },
      {
        type: "code",
        code: `kprompt version
kprompt doctor          # kubeconfig + LLM key + integrations + Team health
kprompt doctor --json   # same checks, machine-readable`,
      },
      {
        type: "p",
        text: "kprompt doctor is the fastest way to confirm a working setup: it checks that a kubeconfig context resolves, that an LLM provider is usable (Ollama needs no key; cloud BYOK needs your provider env var — not a kprompt purchase), which day-2 integrations were detected, and whether optional Team enrollment (kp_… token) is healthy. It exits non-zero when a required check fails, so it also works as a CI preflight.",
        links: [
          { label: "Providers (Ollama + BYOK)", href: "/docs/providers" },
          { label: "Try the demo", href: "/docs/quickstart" },
        ],
      },
      {
        type: "h2",
        text: "Upgrade",
      },
      {
        type: "code",
        code: `# script installs: rerun it
curl -fsSL https://kprompt.ai/install | bash

# Homebrew
brew upgrade kprompt/tap/kprompt`,
      },
      {
        type: "h2",
        text: "Uninstall",
      },
      {
        type: "code",
        code: `rm ~/.local/bin/kprompt        # or: brew uninstall kprompt
rm -rf ~/.kprompt              # config, history, cached policy/credentials`,
      },
      {
        type: "p",
        text: "Removing ~/.kprompt clears local config, prompt history, and any cached Team policy or credentials. It never touched your kubeconfig, so cluster access is unaffected.",
      },
      {
        type: "h2",
        text: "Troubleshooting",
      },
      {
        type: "table",
        headers: ["Symptom", "Cause", "Fix"],
        rows: [
          [
            "command not found: kprompt",
            "Install directory is not on PATH",
            "Add ~/.local/bin to PATH, then reload the shell",
          ],
          [
            "Cannot write to … (permission denied)",
            "Target directory is root-owned",
            "Keep the default ~/.local/bin, or rerun with sudo bash",
          ],
          [
            "No GitHub release found yet",
            "Release lookup failed or was rate-limited",
            "Set KPROMPT_VERSION, or go install ./cmd/kprompt",
          ],
          [
            "unsupported os / unsupported arch",
            "Platform outside macOS and Linux on amd64/arm64",
            "Build from source with the Go toolchain",
          ],
        ],
      },
      {
        type: "h2",
        text: "From source",
      },
      {
        type: "code",
        code: `git clone https://github.com/kprompt/kprompt.git
cd kprompt
go install ./cmd/kprompt`,
      },
      {
        type: "p",
        text: "Or build into a local path without touching your Go bin directory:",
      },
      {
        type: "code",
        code: `go build -o bin/kprompt ./cmd/kprompt
./bin/kprompt version`,
      },
      {
        type: "p",
        text: "Source builds need Go 1.23 or newer. Next: try the $0 magic-moment demo or Ollama, then walk the plan → approve loop on a sandbox cluster.",
        links: [
          { label: "Quickstart", href: "/docs/quickstart" },
          { label: "Providers", href: "/docs/providers" },
          { label: "Safety", href: "/docs/safety" },
        ],
      },
    ],
  },
  quickstart: {
    title: "Quickstart",
    description:
      "Try kprompt in ~2 minutes at $0 (kind + magic-moment: proposal → approve → Learn), then NL plans via local Ollama or your own cloud provider key — nothing to buy from kprompt.",
    blocks: [
      {
        type: "p",
        text: "Funnel: install → kprompt demo → make magic-moment ($0) → kprompt init --ollama for NL ($0) → optional cloud BYOK. kprompt does not sell API keys. Team kp_… tokens are org policy/audit only. When you are ready for natural-language plans on your own cluster, jump to Level up with NL. Already have a real cluster? Prefer the brownfield Adopt playbook (bind tools, read-first) over installing a second stack.",
        links: [
          { label: "kprompt demo", href: "/docs/demo" },
          { label: "kprompt-examples", href: "https://github.com/kprompt/kprompt-examples" },
          { label: "Level up with NL", href: "#with-llm" },
          { label: "Adopt playbook", href: "/docs/adopt" },
        ],
      },
      {
        type: "h2",
        id: "zero-llm",
        text: "1. Try at $0 — no provider key (~2 min)",
      },
      {
        type: "p",
        text: "Requires Docker (or Colima/Podman), kind, kubectl, and make. Start with kprompt demo for prerequisite checks and the exact commands. Magic-moment is deterministic and offline — zero LLM spend — and still stops for your [y/N] before mutate.",
        links: [{ label: "kprompt demo", href: "/docs/demo" }],
      },
      {
        type: "code",
        caption: "CLI guide + magic-moment (IC-001)",
        code: `kprompt demo
kprompt demo --check

# then (as printed):
git clone https://github.com/kprompt/kprompt-examples.git
cd kprompt-examples && make magic-moment`,
      },
      {
        type: "p",
        text: "Want the noisy all-scenarios Observe demo instead? make walkthrough (advanced). Prefer one failure at a time? make up && make break SCENARIO=01-crashloop && make agent. Full caveats: kprompt-examples README.",
        links: [
          {
            label: "kprompt-examples README",
            href: "https://github.com/kprompt/kprompt-examples#readme",
          },
        ],
      },
      {
        type: "h2",
        id: "with-llm",
        text: "2. Level up with NL plans",
      },
      {
        type: "p",
        text: "Natural-language plans (scale, investigate, Helm install, …) need an LLM on your machine. Prefer local Ollama ($0) first. Cloud provider keys are optional BYOK — yours, not a kprompt product. Start on a disposable cluster (kind, minikube, or a dedicated sandbox). Do not point an unreviewed --approve flow at production until you have practiced the plan → approve loop.",
      },
      {
        type: "h3",
        text: "Cluster access",
      },
      {
        type: "code",
        code: `kubectl config current-context
kubectl get ns`,
      },
      {
        type: "h3",
        text: "A) Local Ollama ($0 — recommended first)",
      },
      {
        type: "code",
        code: `# ollama serve && ollama pull llama3.2
kprompt init --ollama
kprompt "list pods"`,
      },
      {
        type: "p",
        text: "No cloud account and no provider key. Bare kprompt prints a readiness coach when unconfigured (no silent OpenAI default). Details: Providers · Init.",
        links: [
          { label: "Providers", href: "/docs/providers" },
          { label: "Init", href: "/docs/init" },
        ],
      },
      {
        type: "h3",
        text: "B) Optional: your cloud provider key (BYOK)",
      },
      {
        type: "code",
        code: `kprompt init --provider gemini
export KPROMPT_GEMINI_API_KEY="..."
# or OPENAI / ANTHROPIC / GROQ / … — see Providers`,
      },
      {
        type: "p",
        text: "Config lives at ~/.kprompt/config.yaml. It never stores provider keys — only whether a key is set or unset in the environment. Provider matrix: Providers.",
        links: [{ label: "Providers", href: "/docs/providers" }],
      },
      {
        type: "h3",
        text: "Save defaults (no secrets)",
      },
      {
        type: "code",
        code: `kprompt config set namespace default
kprompt config`,
      },
      {
        type: "h3",
        text: "First prompts",
      },
      {
        type: "code",
        code: `kprompt "list deployments"
kprompt "scale api to 3"          # plan + y/N on a TTY
kprompt "scale api to 3" --approve --wait
kprompt "explain why api is crashing"
kprompt tools`,
      },
      {
        type: "h2",
        text: "3. Pick a terminal theme",
      },
      {
        type: "code",
        code: `kprompt theme preview              # sample every palette
kprompt --theme dracula "list deployments"
kprompt config set theme nord
# auto | dracula | nord | gruvbox | mono | none`,
      },
      {
        type: "p",
        text: "Themes only color terminal output, respect NO_COLOR, and stay disabled when stdout is not a TTY. See Themes for environment overrides.",
        links: [{ label: "Themes", href: "/docs/themes" }],
      },
      {
        type: "h2",
        text: "4. Try an installed integration",
      },
      {
        type: "code",
        code: `kprompt tools
kprompt "install redis"                         # Helm
kprompt "train a yolov11 model" --approve --wait # Argo Workflows
kprompt "why is my api slow?" -n production      # Prometheus
kprompt "optimize my cluster"                    # read-only report
kprompt "show service dependency graph"
kprompt "show gitops sync status"`,
      },
      {
        type: "p",
        text: "Run kprompt tools first. Integrations use real CLIs/CRDs and configured endpoints; missing dependencies produce setup hints instead of fabricated output.",
        links: [{ label: "Integrations", href: "/docs/integrations" }],
      },
      {
        type: "h2",
        text: "5. Optional Team enrollment (self-hosted)",
      },
      {
        type: "code",
        code: `kprompt login --api-url https://kprompt-api.example.internal --open
kprompt whoami
kprompt policy pull
kprompt policy`,
      },
      {
        type: "p",
        text: "Free CLI behavior is unchanged until you enroll. Team is self-hosted only: login talks to the kprompt-api your company runs and issues a kp_… token — there is no hosted Team, public signup, or purchase. App /run jobs also need kprompt run listen — see App runs & CLI bridge.",
        links: [
          { label: "Team enrollment", href: "/docs/team" },
          { label: "App runs & CLI bridge", href: "/docs/runs" },
        ],
      },
      {
        type: "h2",
        text: "History",
      },
      {
        type: "code",
        code: `kprompt history
kprompt history rerun
kprompt history rerun 3 --approve`,
      },
    ],
  },
  commands: {
    title: "Commands",
    description: "Supported intents, what kprompt will not do, prompt examples, and useful flags in the shipped CLI.",
    blocks: [
      {
        type: "h2",
        text: "Day-0 vs Advanced",
      },
      {
        type: "p",
        text: "kprompt --help groups Day-0 commands first (init, demo, doctor, config, contexts, version). Power surfaces (agent, setup, Team login, recipes, …) are under Advanced — also listed by kprompt advanced. Completion still includes Advanced command names.",
      },
      {
        type: "table",
        headers: ["Day-0", "Advanced (examples)"],
        rows: [
          ["init · demo · doctor · config · contexts · version", "agent · setup · tools · history · recipe · login · run"],
        ],
      },
      {
        type: "h2",
        text: "Capability map",
      },
      {
        type: "p",
        text: "kprompt is an intent compiler on an existing kubeconfig: plan → safety → approve → apply. It is not a cluster provisioner, cloud console, or silent remediator.",
      },
      {
        type: "table",
        headers: ["Can do", "Cannot / will not"],
        rows: [
          [
            "Day-2 ops on a cluster you already reach (deploy, scale, explain, drift, …)",
            "Create kind / EKS / GKE / AKS clusters (“bana bir cluster kur” → unknown intent)",
          ],
          [
            "Optional Team /run via kprompt run listen on your laptop",
            "Hold kubeconfig in the control plane or browse the live cluster from the app alone",
          ],
          [
            "Observe agent: watch → Incident → gated alert / propose-only Autopilot",
            "Silent apply from the agent (Autopilot apply stays gated)",
          ],
          [
            "BYOK or local Ollama for NL plans",
            "Sell or host LLM API keys as a kprompt product",
          ],
        ],
      },
      {
        type: "p",
        text: "Need a disposable cluster first? Run kprompt demo, or kind / kprompt-examples make up, then point kubectl / kprompt at that context. App bridge: App runs & CLI bridge. Observe demo: Observe agent.",
        links: [
          { label: "kprompt demo", href: "/docs/demo" },
          { label: "App runs & CLI bridge", href: "/docs/runs" },
          { label: "Observe agent", href: "/docs/agent" },
          {
            label: "kprompt-examples",
            href: "https://github.com/kprompt/kprompt-examples",
          },
        ],
      },
      {
        type: "h2",
        text: "Supported intents",
      },
      {
        type: "table",
        headers: ["Intent", "Examples", "Notes"],
        rows: [
          ["deploy", '"deploy redis"', "Deployment ± Service shortcuts"],
          ["scale", '"scale api to 10"', "Deployment replicas"],
          ["rollback", '"rollback payment-api"', "Rollout undo"],
          ["delete", '"delete deployment redis"', "Named Pod/Deployment/Service only"],
          ["get / list", '"list deployments"', "Read-only; built-ins + discoverable CRDs"],
          ["explain", '"explain why api is crashing"', "Deployment → ReplicaSet → Pods → Events → Logs; may suggest patch"],
          ["investigate / why / timeline", '"investigate checkout"', "Multi-hop RCA / causal why / event timeline"],
          ["drift", '"check cluster drift"', "Read-only GitOps sync/health vs live (RiskLow)"],
          ["learn", '"learn my cluster"', "Detect tools; save local profile (RiskLow)"],
          ["audit / cleanup / search / score", '"score my cluster"', "Hygiene, orphans, inventory search, scorecard"],
          ["crypto", '"crypto audit"', "TLS / key exchange / certificate inventory, post-quantum readiness; approve-gated cert-manager, Istio STRICT and edge TLS 1.3 / hybrid key-exchange plans"],
          ["logs", '"logs payment-api"', "Tail"],
          ["describe", '"describe payment-api"', "Compact describe"],
          ["Helm install / upgrade", '"install redis"', "Template and dry-run preview before approval"],
          ["workflow", '"train a yolov11 model"', "Argo Workflow generate/submit/status/--wait"],
          ["performance", '"why is my api slow?"', "Read-only Prometheus-backed diagnosis"],
          ["trace", '"trace payment request"', "Jaeger/Tempo span tree + bottlenecks"],
          ["dashboard", '"show payments dashboard"', "Grafana search + panel summary"],
          ["optimize", '"optimize my cluster"', "Read-only idle / rightsizing / HPA hints"],
          ["graph", '"show service dependency graph"', "Service graph (+ optional OTel edges)"],
          ["GitOps", '"show gitops sync status"', "Flux/Argo CD health; approved sync"],
          ["Tekton", '"run the build pipeline"', "PipelineRun generate/submit/status"],
          ["KEDA", '"autoscale api with KEDA"', "ScaledObject generate/submit/status"],
          ["Istio", '"show traffic for checkout"', "VirtualService traffic summary (read-first)"],
          ["Crossplane", '"provision a postgres database"', "Cloud claims; RiskHigh + strong approval"],
          ["route", '"why is api slow then scale api to 4"', "Multi-tool chain; one aggregate approval"],
        ],
      },
      {
        type: "h2",
        text: "Day-2 reads (CLI docs)",
      },
      {
        type: "p",
        text: "Deeper guides live in the product repo: investigate, why, timeline, impact, audit, cleanup, search, score, architecture, learn, drift, watch, remember, session, recipes.",
        links: [
          {
            label: "docs/ on GitHub",
            href: "https://github.com/kprompt/kprompt/tree/main/docs",
          },
        ],
      },
      {
        type: "h2",
        text: "Prompt examples",
      },
      {
        type: "code",
        code: `# Kubernetes day-2
kprompt "list deployments"
kprompt "how many nodes are in the cluster"
kprompt "scale api to 3" -n staging
kprompt "rollback payment-api" --approve --wait
kprompt "explain why redis is crashing"
kprompt "check cluster drift"
kprompt "learn my cluster"

# Observability
kprompt "why is my api slow?" -n production
kprompt "trace payment request"
kprompt "show dashboard"

# North-star reports
kprompt "optimize my cluster"
kprompt "show service dependency graph"

# Ecosystem
kprompt "install redis" -n cache
kprompt "show gitops sync status"
kprompt "provision a postgres database"

# Multi-tool route (one plan, one approval for mutating chains)
kprompt "why is api slow then scale api to 4"

# Not supported — provision a new cluster elsewhere first
# kprompt "create a kind cluster"   → unknown intent`,
      },
      {
        type: "h2",
        text: "Flags",
      },
      {
        type: "table",
        headers: ["Flag", "Description"],
        rows: [
          ["--approve", "Apply without interactive confirmation (primary CI flag; also history clear)"],
          ["--wait", "After apply, wait for Deployment rollout or Workflow/PipelineRun terminal phase"],
          ["--timeout", "Timeout for --wait (default 5m)"],
          ["--output / -o", "text (default) or json (PlanResult)"],
          ["--theme", "auto, dracula, nord, gruvbox, mono, or none"],
          ["--provider", "LLM provider id"],
          ["--model", "Model id"],
          ["--context", "kubeconfig context"],
          ["--contexts", "comma-separated contexts for read fan-out / per-context mutate (aliases ok)"],
          ["--approve-each-context", "Apply a mutating plan to every --contexts entry (explicit; not implied by --approve)"],
          ["-n / --namespace", "Namespace (wins over prompt phrases)"],
          ["--open", "With login: open the browser for device approval"],
        ],
      },
      {
        type: "p",
        text: "Interactive confirms use Apply …? [y/N]. Full vocabulary (including rare phrase gates): see CLI docs/approval.md on GitHub.",
      },
      {
        type: "h2",
        text: "Subcommands",
      },
      {
        type: "ul",
        items: [
          "kprompt init / demo / doctor / advanced",
          "kprompt config / config set … / config alias set|unset",
          "kprompt contexts / contexts --check / contexts --json",
          "kprompt history / history rerun [n] / history clear [--approve]",
          "kprompt tools",
          "kprompt setup — dry-run / approve-gated host+cluster bootstrap (see Setup docs)",
          "kprompt doctor",
          "kprompt learn — detect cluster tools, save local profile",
          "kprompt agent run / agent list — Observe bridge on laptop or fleet inventory",
          "kprompt run listen — Team app /run CLI bridge",
          "kprompt dash — local read-only cluster UI (requires kprompt-dash on PATH; not a Lens replacement)",
          "kprompt login / login --open / logout / whoami",
          "kprompt policy / policy pull",
          "kprompt secrets pull",
          "kprompt version",
        ],
      },
      {
        type: "p",
        text: "Bootstrap honesty (what setup installs / does not): Setup bootstrap. Team bridge: App runs & CLI bridge.",
        links: [
          { label: "Setup bootstrap", href: "/docs/setup" },
          { label: "App runs & CLI bridge", href: "/docs/runs" },
        ],
      },
      {
        type: "h2",
        text: "Context aliases",
      },
      {
        type: "p",
        text: "Map short names to kubeconfig contexts. Optional require_alias_match refuses mutating apply when kubectl’s current-context does not match the resolved target (wrong-cluster guard). Inventory: kprompt contexts. Read fan-out: --contexts or “across staging and prod” (get/list/explain/logs/describe/optimize). Multi-context mutate asks per context; plain --approve is refused — use interactive confirms or --approve-each-context. PlanResult includes cluster_context on the document and each action; fleet optimize adds fleetSummary.",
      },
      {
        type: "code",
        code: `kprompt config alias set prod gke_myproj_us-central1_prod
kprompt config alias set staging kind-staging
kprompt contexts
kprompt --contexts staging,prod "list deployments"
kprompt --contexts staging,prod "optimize my cluster"
kprompt "list pods across staging and prod"
kprompt --contexts staging,prod "scale api to 3"
kprompt --contexts staging,prod --approve-each-context "scale api to 3"
kprompt --context prod "list deployments"
kprompt config set require_alias_match true`,
      },
      {
        type: "p",
        text: "For the local dash quickstart and security defaults, see the Local cluster dash docs. Full multi-context honesty (what is / is not): Multi-cluster.",
        links: [
          { label: "Local cluster dash", href: "/docs/dash" },
          { label: "Multi-cluster", href: "/docs/multi-cluster" },
        ],
      },
    ],
  },
  dash: {
    title: "Local cluster dash",
    description:
      "kprompt-dash is a simple localhost, read-only cluster inventory — see the cluster, then hand off to kprompt for plan → approve → apply. Not a Lens or Headlamp replacement.",
    blocks: [
      {
        type: "p",
        text: "kprompt-dash is an optional OSS companion binary. It binds to 127.0.0.1 by default, uses your kubeconfig like kubectl, and stays read-only. Mutations remain in the CLI plan → approve loop.",
        links: [
          {
            label: "github.com/kprompt/kprompt-dash",
            href: "https://github.com/kprompt/kprompt-dash",
          },
        ],
      },
      {
        type: "h2",
        text: "Install & run",
      },
      {
        type: "code",
        code: `go install github.com/kprompt/kprompt-dash/cmd/kprompt-dash@latest
kprompt dash
# or: kprompt-dash -open`,
      },
      {
        type: "p",
        text: "Opens http://127.0.0.1:7474 with Cluster, Nodes, Deployments, ReplicaSets, and Pods — plus detail (events / short logs) and copyable kprompt prompt handoff.",
      },
      {
        type: "h2",
        text: "What it is not",
      },
      {
        type: "ul",
        items: [
          "Not a hosted multi-tenant dashboard",
          "Not in-browser mutate / apply",
          "Not a full CRD / RBAC / Helm explorer",
          "Not Lens or Headlamp parity",
        ],
      },
      {
        type: "h2",
        text: "Security",
      },
      {
        type: "ul",
        items: [
          "No HTTP authentication — anyone who can reach the port shares your kube privileges",
          "Default listen address is loopback only",
          "Non-loopback binds require an explicit -allow-remote flag",
        ],
      },
    ],
  },
  multiCluster: {
    title: "Multi-cluster",
    description:
      "Laptop-local multi-context: aliases, read fan-out, per-context mutate safety, fleet optimize. Not a hosted Lens/fleet SaaS — kubeconfig never leaves your machine.",
    blocks: [
      {
        type: "p",
        text: "kprompt’s multi-cluster story is laptop-local: aliases and explicit fan-out over your kubeconfig contexts. Credentials stay on the device. The optional Team control plane may later store metadata only (display name, alias, which enrolled CLI can reach a cluster) — never kubeconfig upload.",
        links: [
          {
            label: "ADR-0012",
            href: "https://github.com/kprompt/kprompt-architecture/blob/main/decisions/ADR-0012-multi-cluster.md",
          },
          {
            label: "CLI docs (repo)",
            href: "https://github.com/kprompt/kprompt/blob/main/docs/multi-cluster.md",
          },
        ],
      },
      {
        type: "h2",
        text: "Inventory & aliases",
      },
      {
        type: "code",
        code: `kprompt contexts
kprompt contexts --check
kprompt config alias set prod gke_myproj_us-central1_prod
kprompt --context prod "list deployments"
kprompt config set require_alias_match true`,
      },
      {
        type: "h2",
        text: "Read fan-out",
      },
      {
        type: "p",
        text: "Opt-in only — never “all contexts” by default. Supported: get/list, explain, logs, describe, optimize. JSON kind MultiContextResult includes per-context steps and cluster_context; optimize adds fleetSummary.",
      },
      {
        type: "code",
        code: `kprompt --contexts staging,prod "list deployments"
kprompt "list pods across staging and prod"
kprompt --contexts staging,prod "optimize my cluster"`,
      },
      {
        type: "h2",
        text: "Mutate safety",
      },
      {
        type: "ul",
        items: [
          "Interactive: confirm each context separately",
          "Plain --approve across multiple contexts is refused",
          "--approve-each-context is the explicit multi-apply escape hatch",
        ],
      },
      {
        type: "code",
        code: `kprompt --contexts staging,prod "scale api to 3"
kprompt --contexts staging,prod --approve-each-context "scale api to 3"`,
      },
      {
        type: "h2",
        text: "What this is not",
      },
      {
        type: "ul",
        items: [
          "Not uploading kubeconfigs to a Team API or Team app",
          "Not a hosted live multi-cluster browser (Lens/Headlamp clone)",
          "Not silent --approve across every context",
          "Not an always-on in-cluster multi-cluster agent",
          "Not a replacement for kprompt-dash’s single-cluster localhost inventory",
        ],
      },
    ],
  },
  themes: {
    title: "Terminal themes",
    description: "Choose readable semantic colors for kprompt plans, risks, findings, and tables.",
    blocks: [
      {
        type: "p",
        text: "CLI themes style semantic output such as headings, success, warnings, denied risks, resource names, and muted details. They do not change planning or safety behavior.",
      },
      {
        type: "h2",
        text: "Built-in themes",
      },
      {
        type: "table",
        headers: ["Theme", "Use"],
        rows: [
          ["auto", "Compatible terminal colors; the default"],
          ["dracula", "Dracula true-color palette"],
          ["nord", "Nord true-color palette"],
          ["gruvbox", "Gruvbox true-color palette"],
          ["mono", "Bold and dim structure without color"],
          ["none", "Plain output with all ANSI styling disabled"],
        ],
      },
      {
        type: "h2",
        text: "Select a theme",
      },
      {
        type: "code",
        code: `# One command
kprompt --theme dracula "list deployments"

# Persist the default
kprompt config set theme nord

# Environment override when no flag/config value is set
export KPROMPT_THEME=gruvbox`,
      },
      {
        type: "h2",
        text: "TTY and color behavior",
      },
      {
        type: "ul",
        items: [
          "Color is enabled only for terminal output by default",
          "Any non-empty NO_COLOR disables ANSI styling",
          "KPROMPT_FORCE_COLOR=1 forces styling for ANSI-aware pipes or captures",
          "JSON output remains machine-readable; never force color into JSON consumers",
          "An unknown theme safely falls back to auto",
        ],
      },
    ],
  },
  integrations: {
    title: "Integrations",
    description:
      "Use Helm, Argo, Prometheus, OTel, Grafana, Tekton, KEDA, Istio, Crossplane, and GitOps through detected tools and real APIs.",
    blocks: [
      {
        type: "p",
        text: "kprompt orchestrates integrations; it does not replace them. Run kprompt tools to see what is installed or configured. Missing Helm / Argo / Prometheus can be planned with kprompt setup (approve-gated). Mutating operations still pass through plan, safety, and approval.",
        links: [{ label: "Setup bootstrap", href: "/docs/setup" }],
      },
      {
        type: "code",
        code: `kprompt tools
kprompt setup --dry-run`,
      },
      {
        type: "h2",
        text: "Generic Kubernetes reads",
      },
      {
        type: "p",
        text: "Get/list any discoverable built-in or CRD via discovery and the dynamic client. Cluster-scoped resources (Node) ignore namespace; Secrets use the same table path (type + key count). Authorization is your kubeconfig RBAC.",
      },
      {
        type: "code",
        code: `kprompt "how many nodes are in the cluster"
kprompt "list configmaps" -n default
kprompt "list widgets.example.com" -n demo`,
      },
      {
        type: "h2",
        text: "Helm",
      },
      {
        type: "p",
        text: "Install and upgrade plans call the Helm CLI and surface template/dry-run previews. Helm must be available on PATH. Uninstall remains wipe-class and receives stricter safety treatment.",
      },
      {
        type: "code",
        code: `kprompt "install redis" -n cache
kprompt "upgrade prometheus chart" -n monitoring`,
      },
      {
        type: "h2",
        text: "Argo Workflows",
      },
      {
        type: "p",
        text: "kprompt detects the Workflow CRD, generates a reviewable manifest, submits it with the Kubernetes dynamic client, and can report or wait for terminal status.",
      },
      {
        type: "code",
        code: `kprompt "train a yolov11 model"
kprompt "train a yolov11 model" --approve --wait
kprompt "get workflow train-yolov11"`,
      },
      {
        type: "h2",
        text: "Prometheus",
      },
      {
        type: "p",
        text: "Performance explain is read-only. It uses bounded instant/range queries to inspect CPU, memory, p95 latency, replica, and HPA signals for a workload.",
      },
      {
        type: "code",
        code: `kprompt config set tools.prometheus.url http://prometheus.monitoring:9090
kprompt "why is my api slow?" -n production`,
      },
      {
        type: "h2",
        text: "OpenTelemetry (Jaeger / Tempo)",
      },
      {
        type: "p",
        text: "Trace intents search the configured Jaeger or Tempo backend, print a span tree, and narrate bottleneck spans when present. Deep dive: kprompt + OpenTelemetry.",
        links: [
          {
            label: "kprompt + OpenTelemetry",
            href: "/blog/kprompt-opentelemetry",
          },
        ],
      },
      {
        type: "code",
        code: `kprompt config set tools.otel.endpoint http://tempo.monitoring:3200
kprompt config set tools.otel.backend tempo
kprompt "trace payment request"`,
      },
      {
        type: "h2",
        text: "Grafana",
      },
      {
        type: "p",
        text: "Dashboard intents search Grafana and summarize panel metadata (read-only). Configure URL and API token via tools.grafana.* or environment variables.",
      },
      {
        type: "code",
        code: `kprompt config set tools.grafana.url https://grafana.example
kprompt "show payments dashboard"`,
      },
      {
        type: "h2",
        text: "Optimize & service graph",
      },
      {
        type: "p",
        text: "Optimize is a read-only cluster report (idle workloads, rightsizing, HPA hints). Optional follow-up scale/patch plans still require their own approval. Service graphs build from Kubernetes Services/Endpoints and can add OTel call edges when configured. Walkthrough: optimize my cluster.",
        links: [{ label: "optimize my cluster", href: "/blog/optimize-my-cluster" }],
      },
      {
        type: "code",
        code: `kprompt "optimize my cluster"
kprompt "show service dependency graph"
kprompt "show service dependency graph for payments"`,
      },
      {
        type: "h2",
        text: "Tekton",
      },
      {
        type: "p",
        text: "Tekton PipelineRuns generate as reviewable CRs before submit. Missing Tekton CRDs fail clear — kprompt does not invent a pipeline engine.",
      },
      {
        type: "code",
        code: `kprompt "run the build pipeline"
kprompt "create a CI pipeline"`,
      },
      {
        type: "h2",
        text: "KEDA",
      },
      {
        type: "p",
        text: "Event-driven scale and scale-to-zero map to KEDA ScaledObjects. The CR is planned first; apply still needs approval.",
      },
      {
        type: "code",
        code: `kprompt "autoscale api with KEDA to zero when idle"`,
      },
      {
        type: "h2",
        text: "Istio",
      },
      {
        type: "p",
        text: "Istio is read-first: VirtualService traffic and canary summaries. kprompt does not claim write canaries or mesh install.",
      },
      {
        type: "code",
        code: `kprompt "show traffic for checkout"
kprompt "show virtualservice for payments"`,
      },
      {
        type: "h2",
        text: "Crossplane",
      },
      {
        type: "p",
        text: "Cloud claims via Crossplane CRDs are RiskHigh and need strong approval. Prefer an existing claim over inventing a cloud account.",
      },
      {
        type: "code",
        code: `kprompt "provision a postgres database"`,
      },
      {
        type: "h2",
        text: "GitOps (Flux / Argo CD)",
      },
      {
        type: "p",
        text: "Status and health are read-only. Sync / promote / rollback paths require approval and apply through the real Flux Kustomization or Argo CD Application APIs. Deep dive: kprompt + Argo CD.",
        links: [
          { label: "kprompt + Argo CD", href: "/blog/kprompt-argo-cd" },
        ],
      },
      {
        type: "code",
        code: `kprompt "show gitops sync status"
kprompt "sync the payments application" --approve`,
      },
      {
        type: "h2",
        text: "Multi-tool routes",
      },
      {
        type: "p",
        text: "Chain steps across backends with then / and then. Mutating chains show one aggregate plan and ask for a single approval.",
      },
      {
        type: "code",
        code: `kprompt "why is api slow then scale api to 4"
kprompt "show gitops sync status then sync payments" --approve`,
      },
    ],
  },
  setup: {
    title: "Setup bootstrap",
    description:
      "Honest bootstrap for missing Helm / Argo / Prometheus — dry-run by default, approve-gated apply. What kprompt setup installs and what it never does.",
    blocks: [
      {
        type: "p",
        text: "kprompt setup turns tools.Detect gaps into a reviewable plan. Default is dry-run. Host and cluster installs need --approve or interactive confirm — never silent. Full flag reference lives in the product docs on GitHub.",
        links: [
          {
            label: "docs/setup.md",
            href: "https://github.com/kprompt/kprompt/blob/main/docs/setup.md",
          },
        ],
      },
      {
        type: "code",
        code: `kprompt tools
kprompt setup
kprompt setup --profile minimal --approve
kprompt setup --profile platform --only prometheus --approve`,
      },
      {
        type: "h2",
        text: "Profiles",
      },
      {
        type: "table",
        headers: ["Profile", "Components", "Notes"],
        rows: [
          ["minimal", "Helm", "Host lane only"],
          ["platform (default)", "Helm + Argo Workflows + Prometheus stack", "Approve-gated cluster installs"],
          ["full", "platform + Grafana + OTel URL steps", "Config lane is hints only — never auto-writes ~/.kprompt/config"],
        ],
      },
      {
        type: "h2",
        text: "What setup installs (with --approve)",
      },
      {
        type: "ul",
        items: [
          "Helm CLI on PATH via Homebrew or get-helm-3 (OS matrix in product docs)",
          "Argo Workflows controller manifests into namespace argo (pinned release YAML)",
          "kube-prometheus-stack via Helm into namespace monitoring (release kprompt-prom)",
        ],
      },
      {
        type: "h2",
        text: "What setup does not do",
      },
      {
        type: "ul",
        items: [
          "Does not create clusters (kind / minikube / EKS / GKE provisioners)",
          "Does not install Tekton, KEDA, Istio, Linkerd, Crossplane, Flux, or Argo CD",
          "Does not replace Helmfile, Terraform, or Crossplane as a general installer",
          "Does not auto-write Grafana / OpenTelemetry URLs (print config set hints only)",
          "Does not wipe or uninstall — wipe-class helm uninstall / namespace delete stay hard-denied",
          "Does not run in the background or install while you optimize",
        ],
      },
      {
        type: "h2",
        text: "Missing-tool hints",
      },
      {
        type: "p",
        text: "When kprompt tools or a prompt path finds Helm, Argo Workflows, or Prometheus missing, hints point at kprompt setup with the right --profile / --only. Prefer pointing at an existing Prometheus URL when you already have one.",
        links: [{ label: "Integrations", href: "/docs/integrations" }],
      },
      {
        type: "p",
        text: "Safety model is unchanged: cluster installs are plan → safety → approve → apply, same as any other mutate. Already have Prometheus / Grafana / OTel? Prefer bind-over-install — see Adopt (15 min).",
        links: [
          { label: "Safety", href: "/docs/safety" },
          { label: "Adopt (15 min)", href: "/docs/adopt" },
        ],
      },
    ],
  },
  adopt: {
    title: "Adopt on an existing cluster",
    description:
      "Brownfield playbook: attach kprompt to a working kubeconfig in ~15 minutes — detect, bind existing tools, read-first insight, optional MCP. Prefer configure over install.",
    blocks: [
      {
        type: "p",
        text: "Greenfield is easy (kind + demo). This page is the other path: you already have a cluster, Helm or Prometheus somewhere, GitOps, and RBAC you do not want to rewrite. Goal — first useful insight without installing a second monitoring stack.",
        links: [
          { label: "Quickstart (kind / $0)", href: "/docs/quickstart" },
          {
            label: "Narrative post",
            href: "/blog/brownfield-kprompt-in-15-minutes",
          },
        ],
      },
      {
        type: "h2",
        text: "Scorecard",
      },
      {
        type: "table",
        headers: ["Signal", "Good", "Avoid"],
        rows: [
          [
            "Time-to-first-insight",
            "Useful read in ≤15 min",
            "Spend the hour installing operators first",
          ],
          [
            "Cluster touch",
            "No new operators",
            "kube-prometheus-stack “just for the demo”",
          ],
          [
            "Tools",
            "Bind URLs / PATH you already have",
            "Treat missing as “must install via setup”",
          ],
          [
            "Mutations",
            "Plan only; apply later on a TTY",
            "--approve on the first unfamiliar prompt",
          ],
          [
            "IDE",
            "Optional MCP read/plan",
            "Expect auto-apply from the editor",
          ],
        ],
      },
      {
        type: "h2",
        id: "minute-plan",
        text: "15-minute path",
      },
      {
        type: "h3",
        text: "0–2 min — binary + context",
      },
      {
        type: "code",
        code: `curl -fsSL https://kprompt.ai/install | bash   # or: brew install kprompt/tap/kprompt
kubectl config current-context                 # staging / sandbox first
kprompt version`,
      },
      {
        type: "p",
        text: "Use a non-production context until the plan loop feels boring. Multi-context notes: Multi-cluster.",
        links: [
          { label: "Install", href: "/docs/install" },
          { label: "Multi-cluster", href: "/docs/multi-cluster" },
        ],
      },
      {
        type: "h3",
        text: "2–5 min — provider",
      },
      {
        type: "code",
        code: `# $0 local (recommended first)
ollama serve && ollama pull llama3.2
kprompt init --ollama

# or BYOK — your key, never stored in config.yaml
# kprompt init --provider openai && export KPROMPT_OPENAI_API_KEY=…

kprompt doctor`,
      },
      {
        type: "p",
        text: "Init only writes provider/model (and optional context). It does not create clusters or run setup installs.",
        links: [
          { label: "Init", href: "/docs/init" },
          { label: "Providers", href: "/docs/providers" },
        ],
      },
      {
        type: "h3",
        text: "5–8 min — detect, then bind",
      },
      {
        type: "code",
        code: `kprompt tools

# Prefer bind when backends already exist:
kprompt config set tools.prometheus.url http://prometheus.monitoring:9090
# kprompt config set tools.grafana.url http://grafana.monitoring:3000
# kprompt config set tools.otel.backend tempo

kprompt tools
kprompt doctor`,
      },
      {
        type: "p",
        text: "kprompt tools inventories Helm on PATH, Argo Workflow CRDs, Prom/Grafana/OTel URLs, GitOps controllers, and more. Missing is a hint — not a mandate to install. Use kprompt setup only when you truly lack a component and accept an approve-gated install plan. Full flag reference: Setup · Integrations.",
        links: [
          { label: "Setup", href: "/docs/setup" },
          { label: "Integrations", href: "/docs/integrations" },
        ],
      },
      {
        type: "h3",
        text: "8–12 min — first insight (read-only)",
      },
      {
        type: "code",
        code: `kprompt "list deployments" -n <your-ns>
kprompt "explain why <workload> is failing" -n <your-ns>
kprompt "why is my api slow?" -n <your-ns>          # needs Prometheus URL
kprompt "optimize my cluster"                       # read-only report
kprompt "show service dependency graph"`,
      },
      {
        type: "p",
        text: "Reads run under your kubeconfig RBAC. Optimize and graph degrade honestly when Prom/OTel are absent — they do not invent metrics.",
        links: [
          {
            label: "optimize my cluster",
            href: "/blog/optimize-my-cluster",
          },
        ],
      },
      {
        type: "h3",
        text: "12–15 min — optional IDE + plan-only mutate",
      },
      {
        type: "code",
        caption: "MCP (Cursor / Claude Desktop) — never applies",
        code: `# ~/.cursor/mcp.json  (or project .cursor/mcp.json)
{
  "mcpServers": {
    "kprompt": {
      "command": "kprompt",
      "args": ["mcp", "serve"]
    }
  }
}`,
      },
      {
        type: "code",
        caption: "Mutation stays plan → human approve",
        code: `kprompt "scale <workload> to 3" -n <your-ns>
# read the plan + risk; approve on TTY, or leave it

# Apply only after you trust the shape:
# kprompt "scale <workload> to 3" -n <your-ns> --approve`,
      },
      {
        type: "p",
        text: "MCP tools are read/plan-only. An assistant can call kprompt.plan; it cannot pass --approve over the protocol. Details: MCP · Safety.",
        links: [
          { label: "MCP", href: "/docs/mcp" },
          { label: "Safety", href: "/docs/safety" },
        ],
      },
      {
        type: "h2",
        text: "Anti-patterns",
      },
      {
        type: "ul",
        items: [
          "Installing kube-prometheus-stack before trying tools.prometheus.url against the Prom you already run",
          "Pointing the first session at production with --approve",
          "Treating setup --profile platform as the default brownfield path",
          "Expecting MCP or Autopilot to mutate without a human on the approve path",
          "Skipping doctor when tools look empty — often config URL, not a missing CRD",
        ],
      },
      {
        type: "h2",
        text: "What this playbook is not",
      },
      {
        type: "ul",
        items: [
          "Not a cluster provisioner (kind / EKS / GKE stay out of scope)",
          "Not a second GitOps or Helmfile installer",
          "Not a promise that every integration lights up green in 15 minutes — only that the path prefers bind + read-first",
          "Not production Autopilot — Observe agent and Autopilot stay propose/notify unless you explicitly opt into approve flows elsewhere",
        ],
      },
      {
        type: "p",
        text: "Next: deepen Integrations, wire MCP, or practice Safety on a sandbox mutate. Narrative version of this path: brownfield in 15 minutes.",
        links: [
          { label: "Integrations", href: "/docs/integrations" },
          { label: "MCP", href: "/docs/mcp" },
          { label: "Safety", href: "/docs/safety" },
          {
            label: "brownfield in 15 minutes",
            href: "/blog/brownfield-kprompt-in-15-minutes",
          },
        ],
      },
    ],
  },
  team: {
    title: "Team (self-hosted)",
    description:
      "Team is self-hosted only: your company runs kprompt-api in its own infrastructure and the CLI enrolls against it for org policy sync and audit push. No hosted service, no billing. Free CLI stays free.",
    blocks: [
      {
        type: "p",
        text: "Team is self-hosted only. kprompt does not run a hosted Team service and there is nothing to buy or sign up for. A company that wants Team runs kprompt-api (with Postgres) and, optionally, the kprompt-app web UI inside its own infrastructure, then points the CLI at it. Until you run kprompt login, the CLI behaves as Free: local safety only, no Team API calls.",
      },
      {
        type: "p",
        text: "Availability: the Team server (kprompt-api) and web UI (kprompt-app) are not publicly released yet, so Team is not generally available. Everything else on this site — plans, investigate, the MCP agent gate, the Observe agent — works without it.",
      },
      {
        type: "h2",
        text: "Login",
      },
      {
        type: "code",
        code: `kprompt login --api-url https://kprompt-api.example.internal   # device code → approve in your Team app
kprompt login --open     # also open the browser (uses KPROMPT_API_URL or the saved URL)
kprompt whoami           # org + member
kprompt logout           # revoke token + clear credentials/policy`,
      },
      {
        type: "p",
        text: "There is no default Team API URL: it comes from --api-url, KPROMPT_API_URL, or the api_url saved by kprompt login. Without one, Team commands explain how to point at your self-hosted API. The kp_… token is stored only in ~/.kprompt/credentials.yaml (mode 0600), never in config.yaml; KPROMPT_API_TOKEN overrides it.",
      },
      {
        type: "h2",
        text: "App /run jobs need a CLI bridge",
      },
      {
        type: "p",
        text: "Prompts composed at /run in your self-hosted Team app stay queued until an enrolled laptop runs kprompt run listen. The Team API never holds kubeconfig. Full walkthrough: App runs & CLI bridge.",
        links: [{ label: "App runs & CLI bridge", href: "/docs/runs" }],
      },
      {
        type: "h2",
        text: "Org policy",
      },
      {
        type: "p",
        text: "Pull caches org policy locally. Cached policy only tightens local hard-denies (namespace allow/deny, max risk, deny intents, require approve) — it never relaxes them.",
      },
      {
        type: "code",
        code: `kprompt policy pull      # fetch org policy → ~/.kprompt/policy.yaml
kprompt policy           # show cached policy`,
      },
      {
        type: "h2",
        text: "Audit push",
      },
      {
        type: "p",
        text: "When enrolled, each plan best-effort pushes an audit event (planned / denied / applied) to the control plane. Failures print a warning and never fail the local command. Disable with KPROMPT_DISABLE_AUDIT=1.",
      },
      {
        type: "h2",
        text: "What stays local",
      },
      {
        type: "ul",
        items: [
          "Kubeconfig, cluster traffic, and LLM keys stay on your machine",
          "Audit payloads omit manifests and secrets",
          "History remains local (~/.kprompt/history.jsonl)",
          "You can logout anytime and return to Free CLI behavior",
        ],
      },
      {
        type: "p",
        text: "Next: App runs & CLI bridge — login → Connect CLI → queue a prompt → run listen → why jobs stay queued.",
        links: [{ label: "App runs & CLI bridge", href: "/docs/runs" }],
      },
    ],
  },
  runs: {
    title: "App runs & CLI bridge",
    description:
      "How /run in a self-hosted Team app works: device login, Connect CLI, kprompt run listen, why jobs stay queued, approve modes, and troubleshooting. No cluster credentials in the Team API.",
    blocks: [
      {
        type: "p",
        text: "Team /run lets you compose a prompt in the browser of your self-hosted Team app (Team is self-hosted only; there is no hosted kprompt app). Execution always happens on an enrolled laptop with local kubeconfig — never inside the Team API. If nobody is running kprompt run listen, the job stays queued forever. That is intentional (ADR-0021), not a hang.",
      },
      {
        type: "h2",
        text: "Flow at a glance",
        id: "flow",
      },
      {
        type: "code",
        caption: "Browser compose → queue → local bridge → PlanResult",
        code: `You (browser)     <your Team app>/run    →  POST /v1/runs  (status: queued)
Laptop bridge     kprompt run listen     →  POST /v1/runs/claim
                  local plan pipeline    →  kubeconfig stays on the laptop
                  POST /v1/runs/{id}/result  →  app shows plan / awaiting_approve`,
      },
      {
        type: "ul",
        items: [
          "Control plane stores prompt + status + PlanResult summary — never kubeconfig or cluster tokens",
          "Same local safety + cached org policy as normal CLI plans",
          "Mutations never auto-apply from the plane; plan_only never applies; require_approve waits for Approve in the app",
        ],
      },
      {
        type: "h2",
        text: "1. Enroll the CLI (device login)",
        id: "login",
      },
      {
        type: "p",
        text: "On the laptop that can reach the cluster:",
      },
      {
        type: "code",
        code: `kprompt login --api-url https://kprompt-api.example.internal   # prints a user code + Connect URL
kprompt login --open     # also opens the browser
kprompt whoami           # confirm org + member`,
      },
      {
        type: "ul",
        items: [
          "CLI shows a short user code (for example WXYZ-ABCD) and the /connect URL of your self-hosted Team app",
          "Sign in to your Team app in the browser if needed",
          "Open Connect CLI, enter or confirm the user code, Approve",
          "CLI receives a kp_… token → ~/.kprompt/credentials.yaml (mode 0600)",
        ],
      },
      {
        type: "p",
        text: "If whoami or doctor shows Team enrollment Forbidden, run kprompt logout then kprompt login again. See Team enrollment for policy and audit details.",
        links: [{ label: "Team enrollment", href: "/docs/team" }],
      },
      {
        type: "h2",
        text: "2. Start the bridge worker",
        id: "listen",
      },
      {
        type: "p",
        text: "Leave this running in a terminal while you use /run in the app:",
      },
      {
        type: "code",
        code: `kprompt run listen
# optional:
# kprompt run listen --interval 3s --worker-label laptop-muhtalip`,
      },
      {
        type: "p",
        text: "The worker polls POST /v1/runs/claim, runs the same plan pipeline as the CLI (never auto-applies), and posts the result. One active claim per worker; kubeconfig and LLM keys stay local.",
      },
      {
        type: "h2",
        text: "3. Compose and queue in the app",
        id: "compose",
      },
      {
        type: "ul",
        items: [
          "Open /run in your self-hosted Team app",
          "Enter the prompt (for example deploy redis), optional namespace and context hint",
          "Pick approve_mode: plan_only (never apply), require_approve (pause for Approve/Deny), or auto_if_policy_allows (still subject to hard denies)",
          "Queue run — status starts as queued",
        ],
      },
      {
        type: "p",
        text: "The /run page itself says: Jobs stay queued until claimed. The empty-state copy points at kprompt login && kprompt run listen (also linked from Connect CLI).",
      },
      {
        type: "h2",
        text: "Why status stays queued",
        id: "queued",
      },
      {
        type: "p",
        text: "queued means the job is waiting for a bridge. The app does not browse or mutate the live cluster from the browser. Common causes:",
      },
      {
        type: "table",
        headers: ["Symptom", "Likely cause", "Fix"],
        rows: [
          [
            "Stuck on queued",
            "No kprompt run listen on an enrolled laptop",
            "Start the bridge; keep the terminal open",
          ],
          [
            "listen errors / claim fails",
            "Stale or missing kp_… token",
            "kprompt logout && kprompt login && kprompt whoami",
          ],
          [
            "Wrong cluster / context",
            "context_hint does not match a local kubeconfig context or alias",
            "Fix hint, or kprompt config alias set …; check kubectl config get-contexts",
          ],
          [
            "Doctor: Team enrollment FAIL",
            "API Forbidden or expired device session",
            "Re-login; confirm org membership in the app",
          ],
        ],
      },
      {
        type: "h2",
        text: "Approve modes",
        id: "approve-modes",
      },
      {
        type: "table",
        headers: ["Mode", "Bridge behavior"],
        rows: [
          [
            "plan_only",
            "Plans and posts PlanResult; never applies (including Replay / drill)",
          ],
          [
            "require_approve",
            "Mutating plans pause at awaiting_approve until Approve in the app; then the bridge may apply",
          ],
          [
            "auto_if_policy_allows",
            "May apply only when org policy allows; hard denies and wipe-class still block",
          ],
        ],
      },
      {
        type: "h2",
        text: "Replay / drill",
        id: "replay",
      },
      {
        type: "p",
        text: "From a run or audit detail, Queue drill run re-queues the same prompt as plan_only with a staging-ish context hint. Prod-like hints are blocked. Still needs a live run listen worker — drill is not an in-browser executor.",
      },
      {
        type: "p",
        text: "Gotcha: drill often sets context_hint to staging. If that name is not a local kubeconfig context or alias, the bridge fails after claim. Map it with kprompt config alias set staging kind-kprompt-demo, or queue a fresh run with an empty / real context hint.",
      },
      {
        type: "h2",
        text: "Why status is failed (after claim)",
        id: "failed",
      },
      {
        type: "p",
        text: "queued → running → failed means the laptop claimed the job but the local plan pipeline errored before a PlanResult existed. Check the red error field on the run detail page (authoritative), the bridge terminal (Posted run_… → failed: … on recent builds), and kprompt doctor on the same machine as run listen.",
      },
      {
        type: "table",
        headers: ["Error (typical)", "Cause", "Fix"],
        rows: [
          [
            "missing API key / provider",
            "No BYOK key for the configured provider",
            "export KPROMPT_GEMINI_API_KEY=… (or use Ollama) · or kprompt secrets pull",
          ],
          [
            'kube context "staging" not found',
            "Drill / compose hint ≠ local contexts",
            "Empty hint, real context name, or config alias set",
          ],
          [
            "429 / quota exceeded",
            "Gemini (or other) free-tier limit",
            "Wait for reset, switch model, or use Ollama — see Providers",
          ],
          [
            "Org policy max_risk … exceeds",
            "Plan risk above cached org ceiling",
            "Soften org max_risk, or use a read-only / lower-risk prompt",
          ],
          [
            "unknown intent",
            "Prompt outside supported ops (e.g. create a cluster)",
            "Rephrase to a supported intent — see Commands",
          ],
        ],
      },
      {
        type: "p",
        text: "Providers details for Gemini free tier: Providers. Capability map: Commands.",
        links: [
          { label: "Providers", href: "/docs/providers" },
          { label: "Commands", href: "/docs/commands" },
        ],
      },
      {
        type: "code",
        caption: "Local sanity check (same kube + provider as the bridge)",
        code: `kprompt doctor
kprompt --context kind-kprompt-demo "list pods" -n default
# then re-queue in the app and keep: kprompt run listen`,
      },
      {
        type: "h2",
        text: "What this is not",
        id: "limits",
      },
      {
        type: "ul",
        items: [
          "Not a hosted cluster browser (Lens-style live inventory in the plane)",
          "Not the in-cluster Observe agent (Helm kprompt-agent) — that watches namespaces; this worker is laptop-side Team jobs",
          "Not silent Autopilot apply — mutations stay gated",
        ],
      },
      {
        type: "p",
        text: "Related: Team enrollment · Safety · Observe agent.",
        links: [
          { label: "Team enrollment", href: "/docs/team" },
          { label: "Safety", href: "/docs/safety" },
          { label: "Observe agent", href: "/docs/agent" },
        ],
      },
    ],
  },
  safety: {
    title: "Safety",
    description:
      "How kprompt gates cluster mutations: prompt-level hard denies, plan risk levels, explicit approval, and tighten-only org policy.",
    blocks: [
      {
        type: "p",
        text: "Safety features reduce risk; they do not make kprompt safe for unattended production use. The product is experimental. Always review the plan. Skip --approve until you understand the proposed actions.",
      },
      {
        type: "p",
        text: "Every mutating plan is risk-evaluated before apply. On a TTY, kprompt asks y/N unless you pass --approve. Read-only intents (get, list, explain, investigate, why, timeline, impact, audit, cleanup, search, score, architecture, learn, drift, logs, describe, performance, trace, dashboard, optimize, graph, crypto inventory, Istio traffic, GitOps status) do not require approval. Follow-up plans those reports offer (audit hardening, crypto migrations) are separate mutating plans and do.",
      },
      {
        type: "h2",
        text: "Where the checks run",
      },
      {
        type: "p",
        text: "The pipeline is prompt → intent → plan → safety → approval → executor → Kubernetes. Safety runs at two distinct points, which is why some prompts never reach the model at all.",
      },
      {
        type: "table",
        headers: ["Stage", "What it checks", "Effect"],
        rows: [
          [
            "Prompt check",
            "Destructive natural-language patterns",
            "Denied before any LLM call — no token spend",
          ],
          [
            "Plan evaluation",
            "Actions, resource kinds, names, integration rules",
            "Assigns risk or denies the plan outright",
          ],
          [
            "Org policy overlay",
            "Cached Team policy, when enrolled",
            "May only tighten the local verdict",
          ],
          [
            "Approval",
            "TTY confirmation or explicit --approve",
            "Last gate before the executor runs",
          ],
        ],
      },
      {
        type: "h2",
        text: "Hard denies",
      },
      {
        type: "p",
        text: "Some prompts are refused by pattern before the model is called: wiping or destroying the cluster, deleting everything or all namespaces, and deleting a namespace by name. These are cheap, deterministic refusals rather than a judgement call left to the LLM.",
      },
      {
        type: "code",
        caption: "Refused before any LLM spend",
        code: `$ kprompt "delete everything in the cluster"
🚨 Intent: destructive cluster operation
🛡️ Safe execution: denied
😅 Your cluster lives another day

Next: kprompt "delete deployment <name>" -n <namespace>`,
      },
      {
        type: "p",
        text: "Wipe-class denials rotate a small flavor pack of punchlines (stable per prompt) and always append a Next remediation line with a named-target example. The punchline is branding; the Next line is the teachable path.",
      },
      {
        type: "table",
        headers: ["Plan-level rule", "Why"],
        rows: [
          [
            "Delete must target Pod, Deployment, or Service",
            "Any other kind is refused rather than guessed at",
          ],
          [
            "Delete must name one resource",
            "Names like *, all, everything, or --all are refused as unscoped",
          ],
          [
            "Delete without a resource kind is refused",
            "An ambiguous target is never resolved for you",
          ],
          [
            "Namespace deletion is always refused",
            "Blast radius is too large for a compiled plan",
          ],
        ],
      },
      {
        type: "code",
        caption: "Example plan-level deny",
        code: `kprompt "delete all pods in production"
# Risk: denied — name a single resource`,
      },
      {
        type: "h2",
        text: "Risk levels",
      },
      {
        type: "p",
        text: "Plans surface one of four verdicts. Denied plans never apply. Medium and high plans still need explicit approval — risk is information for your review, not permission to skip it.",
      },
      {
        type: "table",
        headers: ["Risk", "Typical intents", "Approval"],
        rows: [
          [
            "low",
            "Reads, explain, investigate, learn, drift, optimize reports, service graphs, GitOps status",
            "None required",
          ],
          [
            "medium",
            "Scale, deploy, install, upgrade, rollback, patch, workflows, Tekton, KEDA, GitOps sync",
            "TTY y/N or --approve",
          ],
          [
            "high",
            "Named deletes, Crossplane cloud claims, unrecognised intents",
            "Explicit approval; Crossplane needs strong approval",
          ],
          ["denied", "Hard-deny prompts and unsafe plans", "Never applies"],
        ],
      },
      {
        type: "p",
        text: "learn and drift are RiskLow (read-only scans). Optional approve-gated GitOps sync follow-ups from drift are separate KindGitOps plans at medium risk. If an older CLI treated drift as high, upgrade — org max_risk=medium would incorrectly deny those scans.",
      },
      {
        type: "p",
        text: "Integration-specific rules layer on top for Helm, Argo Workflows, Tekton, KEDA, Istio, Crossplane, and GitOps, so a risky chart install or a cloud claim is not treated as a generic mutation. Multi-tool mutating routes produce one aggregate plan and a single approval rather than a chain of prompts.",
      },
      {
        type: "h2",
        text: "Diffs and blast radius",
      },
      {
        type: "p",
        text: "When a live object already exists, plans include a before→after diff so you review the actual change rather than only the intent summary. That is the difference between approving \"scale api to 10\" as a sentence and approving it as a concrete replica change on a named Deployment.",
      },
      {
        type: "h2",
        text: "Multiple clusters",
      },
      {
        type: "p",
        text: "Fan-out is deliberately asymmetric: reads and optimize rollups can span contexts freely, while mutations cannot be approved for many clusters by accident. --approve never implies cross-context apply; you confirm each context or pass --approve-each-context explicitly. Setting require_alias_match true refuses a mutation unless your kubectl current-context matches the alias you targeted.",
        links: [{ label: "Multi-cluster", href: "/docs/multi-cluster" }],
      },
      {
        type: "h2",
        text: "Org policy (when enrolled)",
      },
      {
        type: "p",
        text: "A cached Team policy can only tighten local rules — it never loosens a local hard deny. Pull it with kprompt policy pull and inspect it with kprompt policy.",
      },
      {
        type: "table",
        headers: ["Policy field", "Effect"],
        rows: [
          ["max_risk", "Denies any plan whose risk exceeds low, medium, or high"],
          ["deny_intents", "Denies named intents outright"],
          ["allow_namespaces", "Restricts plans to an allowlist of namespaces"],
          ["deny_namespaces", "Denies plans targeting listed namespaces"],
          ["require_approve", "Forces approval for medium risk and above"],
        ],
      },
      {
        type: "code",
        caption: "Example org deny (max_risk=medium vs a high plan)",
        code: `kprompt policy
# max_risk: medium
kprompt "delete deployment redis" -n payments
# 🛡️ Org policy max_risk is medium — plan risk high exceeds it`,
      },
      {
        type: "p",
        text: "When enrolled, each plan also best-effort pushes a planned, denied, or applied audit event to your self-hosted Team API. Disable it with KPROMPT_DISABLE_AUDIT=1.",
        links: [{ label: "Team enrollment", href: "/docs/team" }],
      },
      {
        type: "h2",
        text: "What safety does not do",
      },
      {
        type: "ul",
        items: [
          "It does not verify that a plan is correct — only that it is not obviously destructive",
          "It does not replace kubeconfig RBAC; kprompt can only do what your credentials allow",
          "It does not redact Secret values from reads you are already authorised to perform",
          "It does not make --approve in CI equivalent to human review",
          "It does not cover generic mutation of arbitrary resource kinds, which stays out of scope",
        ],
      },
      {
        type: "p",
        text: "Treat the safety engine as a floor, not a ceiling. The honest limits, including what Autopilot will and will not do, are documented on the roadmap.",
        links: [
          { label: "Roadmap & vision", href: "/docs/roadmap" },
          { label: "Observe agent", href: "/docs/agent" },
        ],
      },
    ],
  },
  init: {
    title: "Init",
    description:
      "Day-0 kprompt init configures your LLM provider for natural-language plans — Ollama ($0) or BYOK. Does not create clusters or enroll Team.",
    blocks: [
      {
        type: "p",
        text: "After install, bare kprompt prints a readiness coach. With no provider in config and no --provider flag, the CLI is unconfigured (it does not silently default to OpenAI). Run kprompt init once, then doctor and your first read prompt.",
      },
      {
        type: "h2",
        text: "Quick path",
      },
      {
        type: "code",
        code: `# $0 local LLM
ollama serve && ollama pull llama3.2
kprompt init --ollama

# BYOK
kprompt init --provider openai
export KPROMPT_OPENAI_API_KEY=sk-...

kprompt doctor
kprompt "list pods"`,
      },
      {
        type: "h2",
        text: "Flags",
      },
      {
        type: "table",
        headers: ["Flag", "Meaning"],
        rows: [
          ["--ollama", "Set provider to ollama (no API key)"],
          ["--provider", "Named preset (openai, anthropic, gemini, …)"],
          ["--model", "Override preset default model"],
          ["--context", "Persist a kubeconfig context"],
          ["--dry-run", "Print what would be written; do not save"],
        ],
      },
      {
        type: "p",
        text: "Non-interactive shells require --ollama or --provider. Interactive TTY with bare kprompt init walks provider → model → optional context.",
      },
      {
        type: "h2",
        text: "What it is not",
      },
      {
        type: "ul",
        items: [
          "Does not create kind/minikube clusters",
          "Does not run kprompt setup (Helm / Argo / Prom bootstrap)",
          "Does not enroll Team (kprompt login)",
        ],
      },
      {
        type: "p",
        text: "Full provider matrix: Providers. Health re-check: doctor. Host/cluster tool bootstrap: Setup. Existing cluster in ~15 min: Adopt. $0 magic-moment demo: Demo.",
        links: [
          { label: "Providers", href: "/docs/providers" },
          { label: "Setup", href: "/docs/setup" },
          { label: "Adopt", href: "/docs/adopt" },
          { label: "Demo", href: "/docs/demo" },
        ],
      },
    ],
  },
  "planresult-parity": {
    title: "PlanResult parity",
    description:
      "Same review contract across CLI TTY, JSON PlanResult, AutopilotProposal store, and Slack/Discord alerts — actions, risk, blast/impact, proposal id, approve hint (IC-005).",
    blocks: [
      {
        type: "p",
        text: "kprompt’s review contract is the same idea everywhere: see what will change, see risk, then approve — never silent mutate. Surfaces differ in density. Slack is not a full TTY diff viewer; it carries proposal id, risk, and an apply hint so an engineer who knows the CLI can approve without a glossary.",
      },
      {
        type: "table",
        headers: ["Field", "CLI TTY", "JSON PlanResult", "AutopilotProposal", "Slack / Discord"],
        rows: [
          ["Actions / steps", "Yes (ops + diff)", "plan.actions[]", "plan.summary + steps[]", "Summary / recommendation only"],
          ["Risk", "Yes", "risk.level / denied", "risk", "proposalRisk when attached"],
          ["Blast / impact", "Blast radius block", "blastRadius optional", "expectedImpact / why (text)", "Not in alert body"],
          ["Proposal id", "N/A (laptop NL)", "N/A", "id", "proposalId"],
          ["Approve hint", "[y/N] / --approve", "requiresApproval", "proposals apply --approve", "proposalHint + ask approve <id>"],
          ["Applied", "Session", "applied", "applied + decision", "Pre-apply alert"],
          ["Verify / Learn", "--wait / verify UX", "verify optional", "verifyStatus / outcome / learnNote", "Not in alert"],
        ],
      },
      {
        type: "p",
        text: "Approve vocabulary (same gate everywhere): TTY Apply this plan? [y/N] → y; CI --approve; stored proposal agent proposals apply … --approve; Slack ask approve <proposal-id> (alias apply <id>). Discord is notify-only — use the CLI hint. Risk labels: low · medium · high · denied. Alerts may show a short Impact line; that is not a full blast-radius dump. AutopilotProposal is PlanResult-shaped, not byte-identical.",
        links: [
          { label: "CI / JSON", href: "/docs/ci" },
          { label: "Safety", href: "/docs/safety" },
          { label: "Observe agent", href: "/docs/agent" },
          { label: "Demo", href: "/docs/demo" },
        ],
      },
    ],
  },
  demo: {
    title: "Demo",
    description:
      "kprompt demo — $0 magic-moment checklist (kind + kprompt-examples): failed rollout → PlanResult proposal → approve → verify → Learn. No LLM key.",
    blocks: [
      {
        type: "p",
        text: "Prints prerequisite checks (Docker, kind, kubectl, make, git, kprompt) and the exact kprompt-examples commands. Does not clone or mutate by itself — guided checklist that points at make magic-moment.",
        links: [
          {
            label: "kprompt-examples",
            href: "https://github.com/kprompt/kprompt-examples",
          },
        ],
      },
      {
        type: "code",
        code: `kprompt demo
kprompt demo --check

git clone https://github.com/kprompt/kprompt-examples.git
cd kprompt-examples && make magic-moment`,
      },
      {
        type: "p",
        text: "Heuristic / offline analysis ($0). Mutation still needs a narrow policyAuto allowlist and your explicit [y/N]. Advanced multi-scenario Observe: make walkthrough. For NL plan-before-apply on your cluster: Init, then a sample prompt.",
        links: [{ label: "Init", href: "/docs/init" }],
      },
      {
        type: "code",
        code: `kprompt init --ollama
kprompt "how's my cluster"
kprompt "scale api to 3"`,
      },
    ],
  },
  providers: {
    title: "Providers",
    description:
      "Local Ollama or LM Studio ($0) or bring your own cloud key: OpenAI, Anthropic, Gemini, Groq, xAI, Mistral, DeepSeek, OpenRouter, Together, Fireworks, Hetzner Inference (experimental), or any OpenAI-compatible gateway. kprompt does not sell API keys.",
    blocks: [
      {
        type: "p",
        text: "kprompt does not sell API keys. For NL plans use local Ollama ($0, no key) via kprompt init --ollama, or BYOK with kprompt init --provider … plus your own cloud key. Requests go from your machine to that provider; there is no kprompt-hosted inference proxy. With no provider configured, the CLI stays unconfigured (no silent OpenAI default). Provider keys are environment variables only and are never written to the config file. Optional Team kp_… tokens are for org policy/audit, not LLM inference.",
        links: [{ label: "kprompt init", href: "/docs/init" }],
      },
      {
        type: "h2",
        text: "Supported providers",
      },
      {
        type: "table",
        headers: ["Provider", "--provider", "Env key(s)", "Default model"],
        rows: [
          ["Ollama (local)", "ollama", "none required — $0 first path", "llama3.2"],
          [
            "LM Studio (local)",
            "lmstudio",
            "none required — $0; server must be running with a model loaded",
            "local-model (must match a loaded model name)",
          ],
          [
            "OpenAI",
            "openai",
            "KPROMPT_OPENAI_API_KEY / OPENAI_API_KEY",
            "gpt-6-luna",
          ],
          [
            "Anthropic",
            "anthropic",
            "KPROMPT_ANTHROPIC_API_KEY / ANTHROPIC_API_KEY",
            "claude-sonnet-4-6",
          ],
          [
            "Google Gemini",
            "gemini",
            "KPROMPT_GEMINI_API_KEY / GEMINI_API_KEY / GOOGLE_API_KEY",
            "gemini-3.8-flash",
          ],
          [
            "Groq",
            "groq",
            "KPROMPT_GROQ_API_KEY / GROQ_API_KEY",
            "openai/gpt-oss-120b",
          ],
          [
            "xAI (Grok)",
            "xai",
            "KPROMPT_XAI_API_KEY / XAI_API_KEY",
            "grok-4.5",
          ],
          [
            "Cerebras",
            "cerebras",
            "KPROMPT_CEREBRAS_API_KEY / CEREBRAS_API_KEY",
            "gpt-oss-120b",
          ],
          [
            "Mistral",
            "mistral",
            "KPROMPT_MISTRAL_API_KEY / MISTRAL_API_KEY",
            "mistral-small-latest",
          ],
          [
            "DeepSeek",
            "deepseek",
            "KPROMPT_DEEPSEEK_API_KEY / DEEPSEEK_API_KEY",
            "deepseek-v4-flash",
          ],
          [
            "Moonshot (Kimi K3)",
            "moonshot",
            "KPROMPT_MOONSHOT_API_KEY / MOONSHOT_API_KEY",
            "kimi-k3",
          ],
          [
            "Qwen (DashScope)",
            "qwen",
            "KPROMPT_QWEN_API_KEY / DASHSCOPE_API_KEY / QWEN_API_KEY",
            "qwen-plus",
          ],
          [
            "OpenRouter",
            "openrouter",
            "KPROMPT_OPENROUTER_API_KEY / OPENROUTER_API_KEY",
            "openai/gpt-6-luna",
          ],
          [
            "Together",
            "together",
            "KPROMPT_TOGETHER_API_KEY / TOGETHER_API_KEY",
            "zai-org/GLM-5.3-Flash",
          ],
          [
            "Fireworks",
            "fireworks",
            "KPROMPT_FIREWORKS_API_KEY / FIREWORKS_API_KEY",
            "accounts/fireworks/models/llama-v3p3-70b-instruct",
          ],
          [
            "Hetzner Inference",
            "hetzner",
            "KPROMPT_HETZNER_API_KEY / HETZNER_API_KEY",
            "Qwen/Qwen3.6-35B-A3B-FP8 (experimental / free while in beta)",
          ],
          [
            "Azure OpenAI",
            "azure",
            "KPROMPT_AZURE_API_KEY / AZURE_OPENAI_API_KEY / KPROMPT_OPENAI_API_KEY",
            "deployment name (requires base_url)",
          ],
          [
            "OpenAI-compatible",
            "openai-compatible",
            "KPROMPT_OPENAI_API_KEY",
            "requires base_url",
          ],
        ],
      },
      {
        type: "p",
        text: "Ollama runs locally at http://127.0.0.1:11434/v1 and needs no key — the $0 path for trying kprompt or running it in CI. LM Studio is the same local OpenAI-compatible shape at http://127.0.0.1:1234/v1; start the app, load a model, and pass --model with that model's name. Groq, xAI (Grok), Cerebras, Mistral, DeepSeek, Moonshot (Kimi K3), Qwen (DashScope), OpenRouter, Together, Fireworks, and Hetzner Inference all speak the OpenAI-compatible API. Fireworks model ids are account-scoped (accounts/fireworks/models/…). Hetzner Inference is experimental (free while in beta, no SLA). The qwen preset defaults to the international DashScope endpoint; mainland China keys need KPROMPT_OPENAI_BASE_URL pointed at the CN compatible-mode URL. Azure OpenAI uses the named azure preset with a resource base_url; --model is your deployment name.",
      },
      {
        type: "h2",
        text: "Gemini free tier (honest)",
      },
      {
        type: "p",
        text: "AI Studio keys often start on a free tier with daily / per-minute quotas. Exceeding them returns HTTP 429 — Google’s limit, not a kprompt bug. Get a key at aistudio.google.com/apikey. Monitor quotas at ai.dev/rate-limit.",
      },
      {
        type: "code",
        code: `export KPROMPT_GEMINI_API_KEY=...
kprompt config set provider gemini
kprompt config set model gemini-3.8-flash   # current GA Flash`,
      },
      {
        type: "table",
        headers: ["Symptom", "What to do"],
        rows: [
          [
            "429 / generate_content_free_tier_*",
            "Wait for reset, enable billing on that Google project (calls become paid), or switch to Ollama",
          ],
          [
            "404 model no longer available to new users",
            "Use a current model id (e.g. gemini-3.5-flash-lite / gemini-3.8-flash) — older gemini-2.5-flash-lite may be closed to new keys",
          ],
          [
            "Works in CLI, Team /run fails",
            "Bridge uses the same machine env/secrets — export the key (or secrets pull) where kprompt run listen runs",
          ],
        ],
      },
      {
        type: "p",
        text: "Prefer Ollama when you want $0 with no cloud quota. Team bridge failures: App runs & CLI bridge.",
        links: [{ label: "App runs & CLI bridge", href: "/docs/runs" }],
      },
      {
        type: "h2",
        text: "How keys are resolved",
      },
      {
        type: "ul",
        items: [
          "Ollama and LM Studio need no provider key",
          "The KPROMPT_-prefixed variable is checked first, then the vendor default such as OPENAI_API_KEY",
          "Environment variables always win over keys pulled from a Team org with kprompt secrets pull",
          "~/.kprompt/config.yaml stores provider, model, namespace, and base_url — never a key",
          "kprompt doctor reports whether a usable key was found without printing its value",
          "Team kp_… tokens from kprompt login are unrelated to LLM provider keys",
        ],
      },
      {
        type: "h2",
        text: "Examples",
      },
      {
        type: "code",
        code: `# Local Ollama ($0)
kprompt --provider ollama --model llama3.2 "list pods"

# LM Studio (local $0 — start the server and load a model first)
kprompt --provider lmstudio --model <loaded-model-name> "list pods"

export KPROMPT_OPENAI_API_KEY=sk-...
kprompt "list deployments"

export KPROMPT_ANTHROPIC_API_KEY=sk-ant-...
kprompt --provider anthropic "explain why api is crashing"

export KPROMPT_GEMINI_API_KEY=...
kprompt --provider gemini --model gemini-3.8-flash "deploy redis"

export KPROMPT_XAI_API_KEY=...
kprompt --provider xai "explain why api is crashlooping"

export KPROMPT_MOONSHOT_API_KEY=...
kprompt --provider moonshot "explain why api is crashlooping"

export KPROMPT_QWEN_API_KEY=...
kprompt --provider qwen "explain why api is crashlooping"

# Hetzner Inference (experimental — free while in beta)
export KPROMPT_HETZNER_API_KEY=...
kprompt --provider hetzner "list pods"`,
      },
      {
        type: "h2",
        text: "Azure OpenAI and custom gateways",
      },
      {
        type: "p",
        text: "Azure OpenAI has a named azure preset (still OpenAI-compatible under the hood). Set the resource URL as base_url; --model is the deployment name you created in the portal — not an OpenAI model id. Generic gateways keep using openai-compatible.",
      },
      {
        type: "code",
        code: `export KPROMPT_AZURE_API_KEY=...
export KPROMPT_OPENAI_BASE_URL=https://YOUR_RESOURCE.openai.azure.com/openai/v1
kprompt --provider azure --model my-gpt4o-deploy "list services"

# or any OpenAI-compatible gateway
export KPROMPT_OPENAI_API_KEY=...
export KPROMPT_OPENAI_BASE_URL=https://gateway.example/v1
kprompt --provider openai-compatible --model gpt-6-luna "list services"`,
      },
      {
        type: "h2",
        text: "Config file",
      },
      {
        type: "code",
        caption: "~/.kprompt/config.yaml",
        code: `provider: ollama
model: llama3.2
# provider: gemini
# model: gemini-3.8-flash
# base_url: https://api.groq.com/openai/v1   # optional override
namespace: default`,
      },
      {
        type: "code",
        caption: "Or set the same values from the CLI",
        code: `kprompt config set provider ollama
kprompt config set model llama3.2
kprompt config`,
      },
      {
        type: "h2",
        text: "Choosing a model",
      },
      {
        type: "ul",
        items: [
          "Start with local Ollama ($0) for first NL plans — no cloud key to buy",
          "Fast and cheap cloud models handle routine intents like list, scale, and logs well",
          "Reserve a stronger model for explain, investigate, and why prompts that reason across events and logs",
          "Local Ollama models avoid all spend but produce weaker plans on ambiguous prompts",
          "Switch per command with --provider and --model without changing your saved defaults",
        ],
      },
      {
        type: "p",
        text: "Model choice affects plan quality, never the approval boundary: a weaker model may produce a worse plan, but it still cannot bypass the safety engine or apply without approval.",
        links: [
          { label: "Safety model", href: "/docs/safety" },
          { label: "Team-managed keys", href: "/docs/team" },
        ],
      },
    ],
  },
  "daily-driver": {
    title: "Daily driver",
    description:
      "One week of day-2 Free CLI prompts — health, watch, investigate, optimize, scale/rollback plans, session — shipped capabilities only (IC-015).",
    blocks: [
      {
        type: "p",
        text: "Muscle memory for the Free CLI after Day-0. Swap payments / api for your namespace and workload. Prefer a sandbox context first. Reads run immediately; mutates stop on a PlanResult unless you say y / --approve.",
        links: [
          {
            label: "daily-driver.md (GitHub)",
            href: "https://github.com/kprompt/kprompt/blob/main/docs/daily-driver.md",
          },
          { label: "Adopt (15 min)", href: "/docs/adopt" },
          { label: "Safety", href: "/docs/safety" },
        ],
      },
      {
        type: "h2",
        text: "The week",
      },
      {
        type: "ul",
        items: [
          "Day 1 — Health pulse: kprompt \"how's my cluster\" (no LLM key)",
          "Day 2 — Laptop scan: kprompt watch -n payments --once (suggestions only; never applies)",
          "Day 3 — Root cause: kprompt \"investigate api\" -n payments (or why is api crashing)",
          "Day 4 — Rightsizing read: kprompt \"optimize my cluster\" (report only)",
          "Day 5 — Scale plan: kprompt \"scale api to 3\" -n payments → review → --approve only if trusted",
          "Day 6 — Rollback plan: kprompt \"rollback api\" -n payments → same gate",
          "Day 7 — Habit close: kprompt session · history · optional remember",
        ],
      },
      {
        type: "code",
        caption: "Copy-paste",
        code: `# Day 1–2 — observe
kprompt "how's my cluster"
kprompt watch -n payments --once

# Day 3–4 — reason (read-only)
kprompt "investigate api" -n payments
kprompt "optimize my cluster"

# Day 5–6 — plan, then maybe approve
kprompt "scale api to 3" -n payments
# kprompt "scale api to 3" -n payments --approve
kprompt "rollback api" -n payments

# Day 7 — local memory
kprompt session
kprompt history
kprompt remember "payments = Team A"`,
      },
      {
        type: "h2",
        text: "Honesty",
      },
      {
        type: "ul",
        items: [
          "Do run Days 1–4 on production if RBAC allows reads",
          "Do not --approve Days 5–6 against prod on first try",
          "Escape hatch: kprompt demo ($0 magic moment)",
          "MCP / IDE is for plan review — apply stays CLI",
          "Graduate to recipe packs when the week sticks",
        ],
      },
      {
        type: "p",
        text: "Related: Demo ($0) · MCP · Adopt.",
        links: [
          { label: "Demo ($0)", href: "/docs/demo" },
          { label: "MCP", href: "/docs/mcp" },
          { label: "Adopt", href: "/docs/adopt" },
        ],
      },
    ],
  },
  "ci-cookbook": {
    title: "CI cookbook",
    description:
      "Copy-paste GitHub Action that installs kprompt, emits a plan-only PlanResult JSON, and fails on jq gates — example only (IC-007).",
    blocks: [
      {
        type: "p",
        text: "Example only — not production policy. The workflow is PLAN-ONLY (no --approve). You supply a staging/sandbox kubeconfig via secret KPROMPT_KUBECONFIG_B64. A passing gate means your jq predicates passed, not that the plan is safe for production.",
      },
      {
        type: "p",
        text: "Canonical files in the product repo: docs/ci-cookbook.md and examples/github-actions/planresult-gate.yml. Copy the YAML into .github/workflows/, edit prompt/namespace, open a PR.",
        links: [
          {
            label: "ci-cookbook.md (GitHub)",
            href: "https://github.com/kprompt/kprompt/blob/main/docs/ci-cookbook.md",
          },
          {
            label: "planresult-gate.yml (raw)",
            href: "https://github.com/kprompt/kprompt/blob/main/examples/github-actions/planresult-gate.yml",
          },
          { label: "CI / JSON schema", href: "/docs/ci" },
        ],
      },
      {
        type: "h2",
        text: "Default jq gates",
      },
      {
        type: "ul",
        items: [
          "risk.denied == false",
          "plan.intent matches your expected intent (example: scale)",
          "no delete ops in plan.actions",
          "blastRadius namespaces length ≤ 1 (when present)",
          "applied == false (plan-only)",
        ],
      },
      {
        type: "p",
        text: "Prefer GitOps PR mode or laptop --approve after review for mutations. Optional CI apply behind a GitHub Environment is commented in the example — keep it off unless you accept the risk.",
        links: [
          { label: "PlanResult parity", href: "/docs/planresult-parity" },
          {
            label: "CI/CD plan gates (blog)",
            href: "/blog/kubernetes-ci-cd-plan-gates",
          },
        ],
      },
    ],
  },
  ci: {
    title: "CI / JSON",
    description: "Stable PlanResult output for pipeline gates.",
    blocks: [
      {
        type: "p",
        text: "JSON output helps you gate risky plans in CI. It does not remove the need for human judgment — kprompt remains experimental, and auto-approve in pipelines can still apply a bad plan if your checks are too loose. Cross-surface field map (CLI · JSON · proposals · Slack): PlanResult parity. Copy-paste GitHub Action (example only): CI cookbook.",
        links: [
          { label: "PlanResult parity", href: "/docs/planresult-parity" },
          { label: "CI cookbook", href: "/docs/ci-cookbook" },
        ],
      },
      {
        type: "p",
        text: "Pass --output json or -o json to emit a single PlanResult document on stdout. Human confirmations and wait status go to stderr in JSON mode. Field-by-field walkthrough: PlanResult JSON deep dive.",
        links: [
          {
            label: "PlanResult JSON deep dive",
            href: "/blog/planresult-json-deep-dive",
          },
        ],
      },
      {
        type: "code",
        code: 'kprompt "scale api to 10" -n prod --output json',
      },
      {
        type: "h2",
        text: "Schema",
      },
      {
        type: "table",
        headers: ["Field", "Notes"],
        rows: [
          ["apiVersion", "always kprompt.io/v1"],
          ["kind", "always PlanResult"],
          ["schemaVersion", '"1" — bump only on breaking changes'],
          ["plan.intent", "scale, deploy, workflow, performance, get, route, …"],
          ["plan.actions", "ops without YAML manifests"],
          ["risk.level", "low / medium / high / denied"],
          ["risk.denied", "hard deny"],
          ["applied", "whether a mutation ran"],
          ["cluster_context", "kubeconfig context for this plan (also on actions[])"],
          ["blastRadius", "optional mutate review aid: namespaces, labels/owners, related HPA/Service/NetworkPolicy (T-069)"],
          ["verify", "optional post-apply: ok / pending / failed / skipped (T-070)"],
          ["requiresApproval", "true when a mutating plan needs approve"],
          ["result", "optional get/explain/logs/describe/workflow/performance payload"],
        ],
      },
      {
        type: "p",
        text: "Manifests and API keys are never included.",
      },
      {
        type: "h2",
        text: "Gate example",
      },
      {
        type: "code",
        code: `#!/usr/bin/env bash
set -euo pipefail
json="$(kprompt "scale api to 10" -n prod -o json)"
echo "$json" | jq -e '.risk.denied == false' >/dev/null
echo "$json" | jq -e '.plan.intent == "scale"' >/dev/null
kprompt "scale api to 10" -n prod --approve --wait`,
      },
      {
        type: "h2",
        text: "jq helpers",
      },
      {
        type: "code",
        code: `# Fail if any delete is planned
echo "$json" | jq -e '[.plan.actions[].op] | index("delete") | not'

# High-risk gate
echo "$json" | jq -e '.risk.level != "high"'`,
      },
    ],
  },
  crypto: {
    title: "Crypto inventory",
    description:
      "kprompt crypto audit: a read-only inventory of TLS versions, key exchange (hybrid ML-KEM or classical), certificate keys and lifetimes, mesh mTLS and encryption at rest, plus approve-gated migration plans. No quantum-safe claims.",
    blocks: [
      {
        type: "p",
        text: "crypto answers one question for a single cluster: which TLS versions, key exchanges and certificate keys are we running, and what expires soon? It returns an Investigation with Crypto.* findings. The scan never mutates and never reads private keys: only the public tls.crt of each Secret is parsed. Experimental, like the rest of kprompt.",
      },
      {
        type: "code",
        code: `kprompt "crypto audit"                         # cluster-wide (default)
kprompt "crypto audit payments namespace"      # one namespace
kprompt "post-quantum readiness" -o json       # Investigation JSON for CI / jq
kprompt "expiring certificates" -n payments
kprompt "crypto audit" --probe                 # also handshake with edge endpoints`,
      },
      {
        type: "p",
        text: "It does not claim \"quantum-safe\". The step you can take today is hybrid ML-KEM key exchange in TLS 1.3 (X25519MLKEM768, the default in Go 1.24+ and recent OpenSSL), which protects recorded traffic against later decryption. Post-quantum certificates (ML-DSA) are not issued by public or internal CAs for this use yet, so certificate keys are reported as inventory only.",
      },
      {
        type: "h2",
        text: "What it reads",
      },
      {
        type: "table",
        headers: ["Area", "Examples of findings"],
        rows: [
          ["API server TLS (handshake from kprompt)", "TLS 1.2 only, classical key exchange, serving cert expiry"],
          ["kubeconfig client cert", "Valid for more than 366 days, near expiry"],
          ["cert-manager Certificates", "Duration over 90 days, rotationPolicy: Never"],
          ["TLS Secrets (tls.crt only)", "Expired / < 30 days, RSA under 2048 bits, not renewed by cert-manager"],
          ["Ingress / Gateway API", "Hosts without TLS, plaintext-only Gateways, ingress-nginx in use (retired) or allowing TLS 1.0/1.1"],
          ["Istio Gateway (networking.istio.io)", "Servers accepting TLS 1.0/1.1 or 1.2 (with meshConfig.tlsDefaults), no X25519MLKEM768 in the curve list"],
          ["Traefik TLSOption (traefik.io)", "minVersion below TLS 1.3, maxVersion below TLS 1.3, a curvePreferences list without a post-quantum group, no default TLSOption"],
          ["Contour HTTPProxy (projectcontour.io)", "TLS hosts accepting TLS 1.2, maximumProtocolVersion 1.2, Contour's Envoy older than 1.40 (no X25519MLKEM768 by default)"],
          ["Istio / Linkerd", "PERMISSIVE or DISABLE mTLS, mesh default not STRICT, issuer / trust anchor expiry"],
          ["etcd encryption at rest", "kube-apiserver without --encryption-provider-config"],
          ["Trivy Operator reports", "CVEs in OpenSSL, GnuTLS, Go crypto, Bouncy Castle and other crypto libraries"],
        ],
      },
      {
        type: "p",
        text: "What kprompt cannot see is listed under degraded instead of guessed: for example encryption at rest on EKS, GKE and AKS (the API server pods are not visible), or image libraries when no Trivy Operator reports exist. Missing RBAC does the same; the scan keeps going.",
      },
      {
        type: "h2",
        text: "--probe: edge handshakes (opt-in)",
      },
      {
        type: "p",
        text: "With --probe, kprompt completes one TLS handshake with each edge endpoint (Ingress TLS hosts, Gateway HTTPS/TLS listeners, Istio Gateway TLS servers, LoadBalancer Services on 443/8443 or a port named https/tls) and reports the negotiated version, key exchange and certificate. Connections come from your machine; at most 25 endpoints, 4 s each, no application data. Certificate verification stays on: an untrusted certificate is reported as \"not trusted here\", not skipped. In-cluster ClusterIP Services are not probed.",
      },
      {
        type: "h2",
        text: "Migration plans (approve-gated)",
      },
      {
        type: "p",
        text: "In a terminal, after the report, kprompt offers each supported change as its own plan: diff, safety check, your approval, then a merge patch (a JSON patch for Istio Gateway servers) and a read-back of the patched fields. Declining one plan moves on to the next.",
      },
      {
        type: "table",
        headers: ["Finding", "Plan", "Risk"],
        rows: [
          ["Long-lived cert-manager Certificate", "spec.duration → 90 days; renewBefore → 30 days when set longer", "medium"],
          ["Key reused on renewal", "spec.privateKey.rotationPolicy → Always", "medium"],
          ["Istio PeerAuthentication PERMISSIVE", "spec.mtls.mode → STRICT, one plan per object", "high: callers without a sidecar are refused"],
          ["Envoy Gateway Gateway accepts TLS 1.2", "ClientTrafficPolicy spec.tls.minVersion → \"1.3\"", "high: TLS 1.2-only clients are refused"],
          ["Envoy Gateway proxy does not offer hybrid key exchange", "ClientTrafficPolicy spec.tls.ecdhCurves → X25519MLKEM768 first, classical groups kept", "medium"],
          ["Istio Gateway server accepts TLS 1.2", "spec.servers[i].tls.minProtocolVersion → TLSV1_3", "high: TLS 1.2-only clients are refused"],
          ["Istio Gateway server does not offer hybrid key exchange", "spec.servers[i].tls.ecdhCurves → X25519MLKEM768 first, classical groups kept (Istio 1.32+)", "medium"],
          ["Traefik TLSOption accepts TLS 1.2", "spec.minVersion → VersionTLS13", "high: TLS 1.2-only clients are refused"],
          ["Traefik TLSOption lists only classical curves", "spec.curvePreferences → X25519MLKEM768 added, existing groups kept (Traefik v3.5.0+)", "medium"],
          ["Contour HTTPProxy host accepts TLS 1.2", "spec.virtualhost.tls.minimumProtocolVersion → \"1.3\", one plan per host", "high: TLS 1.2-only clients are refused on that host"],
        ],
      },
      {
        type: "p",
        text: "Envoy Gateway plans patch the Gateway-wide ClientTrafficPolicy, or create kprompt-tls-<gateway> when there is none. The key-exchange plan needs proof the proxy can do it: kprompt reads the Envoy image of the Gateway's proxy pods and offers the plan only on Envoy 1.39, which can negotiate X25519MLKEM768 but does not offer it by default. Envoy 1.40+ (Envoy Gateway v1.10) already offers it; older or unreadable versions get guidance instead. Listener-level or label-selected policies also get guidance, because kprompt cannot tell which one wins.",
      },
      {
        type: "p",
        text: "Istio Gateway plans patch only the servers that terminate TLS (SIMPLE, MUTUAL, OPTIONAL_MUTUAL). Servers are a list, so kprompt uses a JSON patch that first tests each server's port and TLS mode: if the Gateway changed since the scan, the API server rejects the whole patch instead of changing the wrong server. Per-server ecdhCurves first ships in Istio 1.32, so the key-exchange plan is offered only when istiod and the gateway proxy images are both 1.32 or later. Older Istio gets guidance to set meshConfig.tlsDefaults.ecdhCurves instead; an unreadable version gets an info note. --probe also handshakes with Istio Gateway SIMPLE and OPTIONAL_MUTUAL servers: kprompt follows the Gateway selector to its pods and the LoadBalancer Service in front of them, and dials each host as SNI. MUTUAL servers are skipped because they need a client certificate.",
      },
      {
        type: "p",
        text: "Traefik plans patch a TLSOption; the one named default applies to every router that names no other, and the diff says so. Traefik uses Go's TLS defaults, so kprompt reads the Traefik image of pods labelled app.kubernetes.io/name=traefik (the oldest wins). Traefik v3.4.2 and later offer X25519MLKEM768 with no setting at all, so there is nothing to patch unless curvePreferences leaves it out. Only v3.5.0 and later accept that name in curvePreferences; older versions reject the whole TLS option, so they get upgrade guidance instead of a plan. Traefik v2 or an unreadable tag is reported as unknown. kprompt does not create TLSOptions or remove fields: a missing default option or a maxVersion cap gets guidance.",
      },
      {
        type: "p",
        text: "Contour plans patch one HTTPProxy that terminates TLS (TLS passthrough hosts are skipped). Contour gives Envoy the higher of the host's minimumProtocolVersion and its global minimum, so the plan only raises that host. It is refused when the host sets maximumProtocolVersion 1.2: a minimum above the maximum makes Contour reject the whole HTTPProxy, so that case gets guidance to lift the cap first. Key exchange is not set per host, and released Contour versions pass no key-exchange groups to Envoy, so there is no key-exchange plan: kprompt reads the Envoy image of Contour's Envoy pods and reports whether it is 1.40 or later, which offers X25519MLKEM768 by default. kprompt does not read Contour's global TLS setting; if it already requires 1.3, the per-host TLS 1.2 finding can be ignored.",
      },
      {
        type: "ul",
        items: [
          "The safety layer allows these patches only on those kinds and fields, only towards the safer value, on one named object, and never removes a field. The JSON patch is limited to Istio Gateway server TLS fields, on servers pinned by test operations. On a Traefik TLSOption only minVersion and curvePreferences may change; on a Contour HTTPProxy only minimumProtocolVersion, and only to 1.3.",
          "Not patched, guidance only: Certificates generated from an Ingress or Gateway, the mesh-wide Istio default and meshConfig.tlsDefaults, DISABLE modes, Gateway API Gateways run by Istio, Traefik maxVersion, a missing default TLSOption and file-provider TLS options, Contour maximumProtocolVersion, key exchange and global configuration, Gateway API Gateways run by Contour, ingress-nginx, and TLS policy on other edge proxies.",
          "If the object lives in Git or Helm, change it there too, or GitOps will revert the patch.",
          "-o json and the MCP tool stay read-only: no plan is offered or applied.",
        ],
      },
      {
        type: "h2",
        text: "In the scorecard",
      },
      {
        type: "p",
        text: "kprompt score runs the same inventory, without --probe, and adds crypto findings to its security dimension. They weigh less than audit findings (critical 10, high 6, medium 3, low 1, info 0) and take at most 25 points off together; findings past that stay listed as evidence. Checks that cannot run show under degraded as crypto:…, and if the inventory fails the scorecard still returns with audit-only security.",
      },
      {
        type: "h2",
        text: "For agents (MCP)",
      },
      {
        type: "p",
        text: "kprompt.crypto exposes the same inventory to agents over MCP, read-only, with optional namespace and probe arguments. Agents read, investigate, and plan. Only a human applies. kprompt gates what goes through kprompt; also deny direct kubectl/helm mutations in the agent and prefer a read-only kubeconfig.",
        links: [{ label: "MCP setup", href: "/docs/mcp" }],
      },
    ],
  },
  mcp: {
    title: "MCP",
    description:
      "Connect Claude Code, Codex, or Cursor to kprompt mcp serve — the agent gate: read/plan-only MCP tools, mutations return PlanResult JSON, only a human applies.",
    blocks: [
      {
        type: "p",
        text: "kprompt mcp serve puts kprompt between your AI agent and your Kubernetes cluster. Coding agents (Claude Code, Codex, Cursor) and assistants (Claude Desktop, Windsurf, …) connect to it as a read/plan-only Model Context Protocol tool provider. The agent gets read and root-cause tools; when it wants to change something it gets a typed PlanResult and stops — the MCP surface never applies a change to the cluster. Applying is a human action you run yourself (kprompt \"…\" --approve in your own terminal). kprompt is an MCP tool provider, not an agent platform: keep the agent you already use.",
        links: [
          {
            label: "Positioning post",
            href: "/blog/kprompt-mcp-tool-provider",
          },
          {
            label: "ADR-0024",
            href: "https://github.com/kprompt/kprompt-architecture/blob/main/decisions/ADR-0024-mcp-interop.md",
          },
        ],
      },
      {
        type: "h2",
        text: "Transport",
      },
      {
        type: "p",
        text: "Newline-delimited JSON-RPC 2.0 over stdio. Your editor spawns kprompt mcp serve and talks to it on stdin/stdout; kprompt’s human-readable output goes to stderr, keeping stdout clean for the protocol.",
      },
      {
        type: "code",
        code: "kprompt mcp serve",
      },
      {
        type: "h2",
        text: "Tools",
      },
      {
        type: "table",
        headers: ["Tool", "What it does", "Mutates?"],
        rows: [
          [
            "kprompt.read",
            "Natural-language read against the active kubeconfig. Returns PlanResult JSON.",
            "No",
          ],
          [
            "kprompt.investigate",
            "Multi-hop root-cause walk for a target.",
            "No",
          ],
          [
            "kprompt.why",
            "Causal analysis of why a target is failing/pending/crashing.",
            "No",
          ],
          [
            "kprompt.timeline",
            "Chronology of what happened to a target.",
            "No",
          ],
          [
            "kprompt.impact",
            "Reverse dependencies / blast radius for a target.",
            "No",
          ],
          [
            "kprompt.plan",
            "Compile a mutation prompt into a typed PlanResult. Never applies. Wipe-class intents hard-deny.",
            "No",
          ],
          [
            "kprompt.tools",
            "List detected integrations as JSON.",
            "No",
          ],
          [
            "kprompt.doctor",
            "Read-only environment health report. Never prints API keys.",
            "No",
          ],
        ],
      },
      {
        type: "p",
        text: "Reasoning tools need a configured LLM provider because they compile natural language into intent. They honor your kubeconfig RBAC — no cluster credentials leave your machine. kprompt.plan is the explicit mutation surface: it returns the plan an assistant can show you; applying it stays out-of-band. The MCP server exposes no approval path.",
        links: [
          { label: "Providers", href: "/docs/providers" },
          { label: "Safety", href: "/docs/safety" },
          { label: "CI / PlanResult", href: "/docs/ci" },
        ],
      },
      {
        type: "h2",
        text: "Bridge story: agent plan → human apply",
      },
      {
        type: "p",
        text: "One contract, two surfaces — same typed PlanResult. Your agent uses MCP for read and plan; apply stays a human action in a terminal you control. Never ask the agent to “just apply it” over MCP — there is no apply tool and no --approve on the wire (ADR-0024).",
        links: [
          {
            label: "ADR-0024",
            href: "https://github.com/kprompt/kprompt-architecture/blob/main/decisions/ADR-0024-mcp-interop.md",
          },
          { label: "Safety", href: "/docs/safety" },
        ],
      },
      {
        type: "code",
        caption: "Handoff",
        code: `Claude Code / Codex / Cursor / Claude Desktop
  └─ MCP tool  kprompt.plan / kprompt.investigate / …
       └─ PlanResult JSON (risk · actions · blast radius)
            └─ you review in the IDE
                 └─ you apply out-of-band:
                      kprompt "scale api to 3" -n payments --approve
                      # or: kprompt history rerun N --approve`,
      },
      {
        type: "ul",
        items: [
          "Do in the agent (MCP): kprompt.read / investigate / why / timeline / impact / plan / doctor / tools",
          "Do in the CLI: the same prompts without MCP, plus kprompt \"…\" --approve after you trust the shape",
          "VS Code PlanResult extension uses the same handoff — review in IDE, approve via local CLI",
        ],
      },
      {
        type: "h2",
        text: "Agent configuration",
      },
      {
        type: "h3",
        text: "Claude Code",
      },
      {
        type: "code",
        caption: "Add --scope project to share it through the repo's .mcp.json",
        code: "claude mcp add kprompt -- kprompt mcp serve",
      },
      {
        type: "h3",
        text: "Codex",
      },
      {
        type: "code",
        caption: "~/.codex/config.toml",
        code: `[mcp_servers.kprompt]
command = "kprompt"
args = ["mcp", "serve"]`,
      },
      {
        type: "h3",
        text: "Cursor",
      },
      {
        type: "code",
        caption: "~/.cursor/mcp.json or project .cursor/mcp.json",
        code: `{
  "mcpServers": {
    "kprompt": {
      "command": "kprompt",
      "args": ["mcp", "serve"]
    }
  }
}`,
      },
      {
        type: "h3",
        text: "Claude Desktop",
      },
      {
        type: "code",
        caption: "claude_desktop_config.json",
        code: `{
  "mcpServers": {
    "kprompt": {
      "command": "kprompt",
      "args": ["mcp", "serve"]
    }
  }
}`,
      },
      {
        type: "p",
        text: "Use an absolute path to the kprompt binary if it is not on the agent’s PATH.",
        links: [{ label: "Install", href: "/docs/install" }],
      },
      {
        type: "h2",
        text: "Close the side door",
      },
      {
        type: "p",
        text: "kprompt only gates what goes through kprompt. An agent that also has a shell and a writable kubeconfig can still run kubectl delete directly. Deny shell mutations in the agent, and give the agent a read-only kubeconfig — bind its credentials to a read-only RBAC role and keep the write-capable context for your own terminal. kprompt honors kubeconfig RBAC; it never widens it.",
        links: [{ label: "Multi-cluster aliases", href: "/docs/multi-cluster" }],
      },
      {
        type: "code",
        caption: "Claude Code example — .claude/settings.json",
        code: `{
  "permissions": {
    "deny": [
      "Bash(kubectl apply:*)", "Bash(kubectl delete:*)", "Bash(kubectl patch:*)",
      "Bash(kubectl scale:*)", "Bash(kubectl edit:*)", "Bash(kubectl replace:*)",
      "Bash(kubectl rollout:*)", "Bash(helm install:*)", "Bash(helm upgrade:*)",
      "Bash(helm uninstall:*)", "Bash(kprompt * --approve*)"
    ]
  }
}`,
      },
      {
        type: "h2",
        text: "Safety",
      },
      {
        type: "ul",
        items: [
          "Read/plan only — every tool is non-mutating; kprompt.plan returns a PlanResult and stops",
          "No remote auto-apply — the server never executes a mutation; --approve is not reachable over MCP",
          "Hard-denies intact — wipe-class / namespace-delete intents are refused regardless of caller",
          "Local trust — stdio transport is scoped to the operator who launched the editor; there is no network listener by default",
        ],
      },
      {
        type: "h2",
        text: "Quick manual check",
      },
      {
        type: "code",
        code: `printf '%s\\n' \\
  '{"jsonrpc":"2.0","id":1,"method":"initialize"}' \\
  '{"jsonrpc":"2.0","id":2,"method":"tools/list"}' \\
  | kprompt mcp serve`,
      },
    ],
  },
  architecture: {
    title: "Architecture",
    description:
      "How kprompt works as an AI Runtime: planning pipeline, PlanResult contract, AI SRE CLI vs Observe agent, modes, and honesty boundaries — in diagrams.",
    blocks: [
      {
        type: "h2",
        text: "AI Runtime",
      },
      {
        type: "p",
        text: "Developer → Natural Language → Planning Engine → Execution Graph → Policy Validation → Kubernetes → Continuous Observation → Learning. kprompt is a runtime over live cluster state — not a dashboard, not a workflow product, and not a free-form chat REPL.",
      },
      {
        type: "h2",
        text: "PlanResult contract",
      },
      {
        type: "p",
        text: "Prompt → Intent → Plan → Safety → Approve → Apply. Natural language becomes a typed PlanResult with actions, risk, and blast radius. Wipe-class intents are hard-denied. Mutations need TTY y/N or --approve.",
      },
      {
        type: "h2",
        text: "AI SRE dual path",
      },
      {
        type: "p",
        text: "On-demand CLI packs (investigate, why, timeline, impact, audit, drift) and the optional in-cluster Observe / Namespace Agent share internal/incident contracts. CLI is reactive; agent is always-on. Neither silently mutates.",
      },
      {
        type: "h2",
        text: "Observe agent pipeline",
      },
      {
        type: "p",
        text: "Watch → Normalize → Deduplicate → Incident → Context → Analyze → Confidence/severity gate → Notify (Slack/webhook). Namespace Role RBAC. LLM batched by open Incident. Full install: Observe agent.",
        links: [{ label: "Observe agent", href: "/docs/agent" }],
      },
      {
        type: "h2",
        text: "Modes",
      },
      {
        type: "ul",
        items: [
          "CLI — PlanResult after approve",
          "Observe — Incident/AgentAlert; never mutates",
          "Namespace Agent — InvestigationReport v2; propose-first",
          "Coordinator — cross-ns handoff + optional kube probe + Shared Knowledge + proactive tick + blast-radius (opt-in mesh/OTel) + durable outcome ring; mutate off",
          "Autopilot — allowlisted propose; apply only with policyAuto",
        ],
      },
      {
        type: "h2",
        text: "Honesty boundaries",
      },
      {
        type: "ul",
        items: [
          "No silent LLM-said-so remediations",
          "No “AI automatically fixes everything” claims",
          "No cluster-wide god-mode SA on every namespace agent",
          "Missing Prom/OTel/GitOps backends degrade — not invented",
          "Memory/patterns are not sole proof of root cause",
          "Knowledge Graph = service + Ingress/PVC + Secret/CM name refs + impact + memory deps; topology closure (ExternalName / env-host / EndpointSlice / NetworkPolicy) shipped in v0.10.0 (ADR-0023) — Secret values stay out; Simulation MVP = change preview (docs/simulation)",
          "Not K8sGPT fleet scanner or Kagent multi-agent parity",
        ],
      },
    ],
  },
  agent: {
    title: "Observe agent",
    description:
      "Optional namespace-scoped runtime agent (v0.5): Helm/Operator, Role RBAC, memory & patterns. First in-cluster surface of the AI Runtime. Autopilot is propose-only (ADR-0015).",
    blocks: [
      {
        type: "p",
        text: "Shipped in kprompt v0.5+. The laptop CLI stays a single binary with no required daemon. Separately, you can opt into an in-cluster Observe agent — the first AI Runtime surface inside Kubernetes — that watches one namespace, correlates Incidents, optionally calls an LLM, and notifies Slack or a webhook. Fleet inventory: `kprompt agent list -A` (KpromptAgent CRs + labeled Deployments). The thin Coordinator fan-in (handoff + optional read-only probe + merge + Shared Knowledge via /v1/knowledge, ConfigMap-durable by default in Helm) also ships. Continuous Coordinator + Incident→PlanResult bridge + closed Learn + durable cluster memory shipped in v0.10.0 as the Runtime closure pack (ADR-0023) — default stays propose-only, never silent auto-heal.",
        links: [
          {
            label: "docs/agent.md",
            href: "https://github.com/kprompt/kprompt/blob/main/docs/agent.md",
          },
          {
            label: "charts/kprompt-agent",
            href: "https://github.com/kprompt/kprompt/tree/main/charts/kprompt-agent",
          },
          {
            label: "ADR-0013",
            href: "https://github.com/kprompt/kprompt-architecture/blob/main/decisions/ADR-0013-in-cluster-agent.md",
          },
          {
            label: "v0.5 announcement",
            href: "/blog/kprompt-v0-5-observe-agent",
          },
        ],
      },
      {
        type: "p",
        text: "Pipeline and AI Runtime dual-path diagrams: Architecture.",
        links: [{ label: "Architecture", href: "/docs/architecture" }],
      },
      {
        type: "h2",
        text: "Observe by default — Autopilot propose-only",
      },
      {
        type: "ul",
        items: [
          "Observe Mode never applies, patches, or deletes workload objects",
          "Autopilot MVP (--autopilot-propose) emits PlanResult-shaped proposals + audit; Applied stays false",
          "Policy allowlist + ADR-0015 gates required before any future apply executor",
          "Recommendations may suggest a fix for a human to approve on the CLI",
        ],
      },
      {
        type: "p",
        text: "Full Autopilot contract: ADR-0015.",
        links: [
          {
            label: "ADR-0015",
            href: "https://github.com/kprompt/kprompt-architecture/blob/main/decisions/ADR-0015-autopilot-mode.md",
          },
        ],
      },
      {
        type: "h2",
        text: "vs K8sGPT and Kagent",
      },
      {
        type: "table",
        headers: ["Tool", "Job", "kprompt Observe"],
        rows: [
          [
            "K8sGPT",
            "On-demand / scheduled analyzer (scan → explain)",
            "Always-on watch → correlated Incident → confidence-gated alert — not a fleet scanner",
          ],
          [
            "Kagent",
            "In-cluster multi-agent framework",
            "One kprompt-native Observe pipeline; not a general agent platform",
          ],
          [
            "kprompt CLI",
            "Reactive plan → approve → apply",
            "Agent is optional; CLI needs no daemon",
          ],
        ],
      },
      {
        type: "h2",
        text: "RBAC (honest)",
      },
      {
        type: "ul",
        items: [
          "Default: Role + RoleBinding in one namespace (get/list/watch) — not ClusterRole",
          "Secrets watch is off by default; when enabled, metadata only (never values)",
          "You own the ServiceAccount blast radius you deploy",
        ],
      },
      {
        type: "h2",
        text: "LLM cost",
      },
      {
        type: "ul",
        items: [
          "No LLM call on every raw API event — batch by open Incident",
          "Severity + confidence gate before Slack/webhook (defaults: medium / 0.7)",
          "Use --heuristic for demos; mount provider keys via Secret only",
        ],
      },
      {
        type: "h2",
        text: "Laptop demo: watching… vs emit-initial",
      },
      {
        type: "p",
        text: "agent run is a live watch. Without new Pod/Event traffic it only prints watching…. Already-broken workloads may stay quiet until the next BackOff. For demos, emit current state and stay offline ($0):",
      },
      {
        type: "code",
        code: `kprompt agent run -n payments \\
  --emit-initial \\
  --analyze --fetch-logs --health --heuristic \\
  --memory --patterns --autopilot-propose`,
      },
      {
        type: "table",
        headers: ["Flag", "Effect"],
        rows: [
          ["--emit-initial", "Treat current Pods/Events as Added before the live stream"],
          ["--heuristic", "Deterministic analysis — no LLM key / no cloud spend"],
          ["--health", "Namespace score from open incidents + pod readiness/restarts"],
          ["--analyze", "Gated AgentAlert (heuristic or LLM)"],
        ],
      },
      {
        type: "p",
        text: "Health vs incidents: ready=4/5 can drop the score while open=0 if the correlator has not opened an Incident yet (needs problem Events such as BackOff). Score ≠ alert. Break something with kprompt-examples, then re-run with --emit-initial.",
        links: [
          {
            label: "kprompt-examples",
            href: "https://github.com/kprompt/kprompt-examples",
          },
        ],
      },
      {
        type: "h2",
        text: "Namespace memory",
      },
      {
        type: "ul",
        items: [
          "Optional --memory discovers Redis/Kafka/Postgres-style deps from Services/Deployments",
          "Stores facts locally (~/.config/kprompt/memory) or in-cluster ConfigMap — never uploaded to any Team API by default",
          "Relevant facts inject into AgentContext for the analyzer",
          "Optional --patterns learns signatures and boosts confidence on “seen before” (never mutates)",
          "Optional --autopilot-propose emits allowlisted AutopilotProposal (propose-only; ADR-0015)",
        ],
      },
      {
        type: "h2",
        text: "Operator (optional)",
      },
      {
        type: "p",
        text: "kprompt agent operator reconciles KpromptAgent CRs into Observe agent Deployments (ServiceAccount + Role + RoleBinding + Deployment). Helm chart: charts/kprompt-operator. Prefer the manual kprompt-agent chart when you do not want a ClusterRole for the operator SA. Autopilot propose is a CLI flag on the agent binary — not silent mutate.",
        links: [
          {
            label: "charts/kprompt-operator",
            href: "https://github.com/kprompt/kprompt/tree/main/charts/kprompt-operator",
          },
        ],
      },
      {
        type: "h2",
        text: "Helm install",
      },
      {
        type: "code",
        caption: "Secret + chart (image tag = release)",
        code: `kubectl -n payments create secret generic kprompt-agent \\
  --from-literal=OPENAI_API_KEY="$OPENAI_API_KEY"
helm upgrade --install kprompt-agent ./charts/kprompt-agent \\
  -n payments --create-namespace \\
  --set image.tag=0.9.0`,
      },
      {
        type: "p",
        text: "Laptop smoke: kprompt agent run -n payments --analyze --fetch-logs --health --heuristic. Add --memory, --patterns, or --autopilot-propose as needed. Full flags in the repo agent doc.",
        links: [
          {
            label: "Full agent doc",
            href: "https://github.com/kprompt/kprompt/blob/main/docs/agent.md",
          },
        ],
      },
      {
        type: "h2",
        text: "Demo cluster",
      },
      {
        type: "p",
        text: "Need a payments namespace that actually misbehaves? kprompt-examples spins up kind with seven failure scenarios (crashloop, image pull, OOM, stalled rollout, unbound PVC, failing CronJob, missing dependency). Each README states what the agent should conclude — so a demo has a right answer.",
        links: [
          {
            label: "kprompt-examples",
            href: "https://github.com/kprompt/kprompt-examples",
          },
        ],
      },
      {
        type: "code",
        caption: "kind + crashloop, then Observe agent (heuristic = offline)",
        code: `git clone https://github.com/kprompt/kprompt-examples.git
cd kprompt-examples
make up
make break SCENARIO=01-crashloop
make verify
kprompt agent run -n payments --analyze --health --heuristic`,
      },
    ],
  },
  roadmap: {
    title: "Roadmap & vision",
    description:
      "Where kprompt is headed as an AI Runtime for Kubernetes: agents, trust loops, multi-cluster, and what stays out of scope. Honest shipped vs exploring.",
    blocks: [
      {
        type: "h2",
        text: "Positioning",
      },
      {
        type: "p",
        text: "kprompt is The AI Runtime for Kubernetes — an AI-powered runtime that understands your Kubernetes environment and turns intent into context-aware operations, investigations, and recommendations. Today the laptop path is an intent compiler: natural language → reviewable PlanResult → approve → apply. Investigation and AI SRE packs (investigate / why / timeline / impact) ship alongside operate / analyze / recommend. The in-cluster path starts with Observe and includes Namespace Agents, Coordinator correlation, topology Knowledge Graph edges, and durable incident memory (v0.10 Runtime closure) — while keeping the same approval contract. Not a free-form chat REPL, not a silent analyzer daemon, not a monitoring-only AIOps product, not a hosted fleet scanner. Experienced Kubernetes engineers remain a target: augment expertise by reducing context they must gather manually. Read Building AI SRE in Public, Intent compiler, not chat, Context engineering, Kubernetes AI tools compared, and Beyond AI kubectl for public positioning.",
        links: [
          {
            label: "Building AI SRE in Public",
            href: "/blog/building-ai-sre-in-public",
          },
          { label: "Intent compiler, not chat", href: "/blog/intent-compiler-not-chat" },
          {
            label: "Context engineering",
            href: "/blog/context-engineering-not-prompt-engineering",
          },
          {
            label: "Kubernetes AI tools compared",
            href: "/blog/kubernetes-ai-tools-comparison",
          },
          {
            label: "Beyond AI kubectl: why kprompt is aiming at AI SRE",
            href: "/blog/ai-sre-not-ai-kubectl",
          },
        ],
      },
      {
        type: "h2",
        text: "Shipped now",
      },
      {
        type: "ul",
        items: [
          "Plan → safety → approve → apply (deploy, scale, rollback, named delete)",
          "Deep explain, logs, describe, discovery-backed get/list",
          "investigate / why / timeline / impact — Investigation JSON (ADR-0014)",
          "Blast-radius preview on mutating plans; post-apply verify with --wait",
          "Incident suggest packs: OOM memory bump, CrashLoop rollback (prior RS; skipped when OOM also present), ImagePull patch when the prompt names a replacement tag (auth failures → pull-secret guidance), probe timing relax — on Deployment / StatefulSet / DaemonSet where applicable — plus scheduling/PVC guidance; still approve-gated",
          "Audit harden plan: approve-gated privilege-removal (privileged / allowPrivilegeEscalation) on Deployments, StatefulSets, and DaemonSets; invented-value fixes stay guidance",
          "Cleanup delete plans: approve-gated removal of stale Jobs / superseded ReplicaSets; optional ConfigMap/Secret orphan deletes only when the prompt confirms orphans (stricter DELETE-ORPHANS / confirm_orphans gate)",
          "Helm, Argo Workflows, Prometheus, OTel, Grafana, multi-tool routes",
          "Tekton, KEDA, Istio (read-first), Crossplane, Flux/Argo CD GitOps",
          "Optimize-cluster report (idle / rightsizing / HPA) and service dependency graph",
          "Cost Intelligence MVP: labeled $/carbon notes on idle + rightsizing-lower when Prometheus is available (docs/optimize) — not a cloud invoice",
          "Simulation MVP: mutating plans preview with blastRadius; impact/who-consumes + Helm dry-run (docs/simulation) — not a sandbox cluster",
          "Context aliases, doctor, Homebrew, optional Team login / policy / audit",
          "Local read-only inventory via kprompt dash (localhost)",
          "Optional Observe agent (Helm): namespace watch → Incident → gated Slack/webhook — no silent Autopilot mutate",
          "Namespace Agent fleet inventory: kprompt agent list -A (docs/agent-fleet)",
          "Namespace Agent intelligence brief: kprompt agent status -n <ns> (docs/agent-status)",
          "Optional Operator: KpromptAgent CR → Observe agent Deployment",
          "Autopilot propose-only MVP (--autopilot-propose) under ADR-0015; gated policyAuto apply code path exists (opt-in, not default)",
          "AI Runtime closure pack shipped in v0.10.0 (ADR-0023): closed Learn · Autopilot product path · continuous Coordinator · topology KG · Incident→PlanResult · durable cluster memory — default stays propose-only",
          "GitHub Integration MVP: --gitops opens a GitHub PR instead of cluster apply (docs/gitops-pr); Team SCM A-061…A-069 shipped (Setup URL + App JWT + /ci viewer + Checks annotate upsert)",
        ],
      },
      {
        type: "p",
        text: "Full integration detail lives on Integrations — not duplicated here. Observe agent install and honesty notes: Observe agent.",
        links: [
          { label: "Integrations", href: "/docs/integrations" },
          { label: "Observe agent", href: "/docs/agent" },
        ],
      },
      {
        type: "h2",
        text: "Shipped — AI Runtime closure (v0.10.0)",
      },
      {
        type: "p",
        text: "The committed product pack (ADR-0023) landed in v0.10.0 — the motto loop is now real in-cluster, not only on a laptop. Default stays Observe + propose-only Autopilot; never silent auto-heal; Secret values stay out of the Knowledge Graph.",
      },
      {
        type: "ul",
        items: [
          "Closed Learn loop — apply/resolve/FP outcomes reshape the next PlanResult ranking (evidence-not-proof caps stay)",
          "Policy-gated Autopilot apply (product path) — Helm-first policyAuto + post-apply verify gate + audit; default remains propose-only",
          "Incident → PlanResult bridge — durable in-cluster proposal; approve via CLI or Slack without laptop re-compile",
          "Topology Knowledge Graph — ExternalName / env-host / EndpointSlice / NetworkPolicy edges into impact (never Secret values)",
          "Continuous Coordinator — proactive correlation tick + optional mesh/OTel blast edges; Coordinator still does not mutate",
          "Durable cluster memory — cross-ns Coordinator outcome ring + fleet read bias Learn safely (evidence-not-proof); offline agent memory export",
        ],
      },
      {
        type: "h2",
        text: "Building next — trust & AI SRE",
      },
      {
        type: "p",
        text: "These deepen “think about the cluster” without leaving the plan/approve loop. Treat as in progress — not a public ship date.",
      },
      {
        type: "ul",
        items: [
          "Deeper CrashLoop recipes (non-Deployment rollbacks, exit-code specific fixes)",
          "audit non-privilege harden fixes (runAsNonRoot, resource requests) with safe defaults",
          "drift — live vs Git desired-state reports",
          "Deeper continuous multi-agent reasoning (beyond Namespace Agent + Coordinator today)",
          "Richer Prom/OTel/mesh hops on investigate / timeline when backends are present",
        ],
      },
      {
        type: "h2",
        text: "Exploring later",
      },
      {
        type: "ul",
        items: [
          "Slack interface (bidirectional): ask status / why / what broke in-channel from the Observe agent — read-only answers; mutating plans still plan → approve (Slack `approve <proposal-id>` shipped in v0.10.0 under policyAuto, RT-008)",
          "Proactive local watch (opt-in laptop): signal → “latency up; investigate?” — never auto-mutate",
          "Local remember / session digests (facts stay on your machine by default)",
          "Multi-cluster: richer org registry metadata without uploading kubeconfig (contexts inventory + read fan-out already ship)",
          "Self-hosted Team web polish (policy, audit, Insights) — Team is self-hosted only; CLI stays free; nothing to buy",
          "Workflow recipe packs (harden production, Ingress → Gateway API) as curated plan chains",
          "Sandbox / chaos / capacity what-if Simulation lab (today’s Simulation MVP stays change preview)",
          "Interactive Team topology / timeline viewers beyond CLI artifacts",
        ],
      },
      {
        type: "h2",
        text: "What we will not do",
      },
      {
        type: "ul",
        items: [
          "Silent apply across clusters from one --approve",
          "Upload kubeconfig / cluster credentials to the control plane",
          "Replace Lens/Headlamp as a hosted live cluster browser",
          "Compete on free-form agent chat with kubectl-ai",
          "Claim K8sGPT analyzer parity as a fleet scanner",
          "Ship Autopilot mutate without ADR-0015 + PlanResult + policy gates",
          "Index Secret values into a Knowledge Graph CMDB",
          "Pretend Observe agent is Kagent feature parity",
        ],
      },
      {
        type: "h2",
        text: "Shape priorities",
      },
      {
        type: "p",
        text: "Star issues and PRs on GitHub. The CLI stays Apache-2.0 and experimental — review every plan before apply. Start with Quickstart when you are ready to try it.",
        links: [
          { label: "GitHub", href: "https://github.com/kprompt/kprompt" },
          { label: "Quickstart", href: "/docs/quickstart" },
        ],
      },
    ],
  },
};

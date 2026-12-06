import type { BlogPost } from "@/lib/blog-types";
import { MUHTALIP_DEDE } from "@/lib/team";

const post: BlogPost = {
  slug: "crypto-agility-kubernetes-gated",
  title: "Crypto agility for Kubernetes, gated",
  description:
    "A read-only inventory of the TLS versions, key exchanges and certificates a cluster runs, what you can change today (hybrid ML-KEM key exchange, short-lived certificates, strict mTLS), and how kprompt turns the safe changes into plans a human approves.",
  publishedAt: "2026-12-06",
  author: MUHTALIP_DEDE,
  tags: ["kubernetes", "security", "tls", "cert-manager", "istio", "sre", "platform engineering"],
  keywords: [
    "kubernetes crypto inventory",
    "kubernetes post-quantum readiness",
    "kubernetes tls audit",
    "x25519mlkem768 kubernetes",
    "hybrid ml-kem tls kubernetes",
    "cert-manager certificate duration rotation policy",
    "istio peerauthentication strict audit",
    "kubernetes certificate expiry audit",
    "crypto agility kubernetes",
    "kprompt crypto audit",
  ],
  blocks: [
    {
      type: "p",
      text: "Questions about post-quantum cryptography are reaching platform teams through security reviews and advisories. The useful version of the question is not \"are we quantum-safe?\" — no Kubernetes cluster can honestly answer yes today. It is: what cryptography are we running, and how quickly could we change it? That second part is crypto agility, and it is mostly an operations problem.",
    },
    {
      type: "p",
      text: "kprompt now has a read-only answer to the first part and approve-gated plans for some of the second. This post covers what is worth doing today, what is not, and how the feature stays inside kprompt's contract: the safety gate between AI agents and your Kubernetes cluster. Agents read, investigate, and plan. Only a human applies.",
      links: [{ label: "Crypto inventory docs", href: "/docs/crypto" }],
    },
    {
      type: "h2",
      text: "What you can change today, and what you cannot",
    },
    {
      type: "table",
      headers: ["Change", "Available now?", "Why it matters"],
      rows: [
        [
          "Hybrid ML-KEM key exchange in TLS 1.3 (X25519MLKEM768)",
          "Yes, where both sides support it. It is the default in Go 1.24+ and in recent OpenSSL.",
          "Traffic recorded today cannot be decrypted later with a quantum computer (\"harvest now, decrypt later\")",
        ],
        [
          "TLS 1.3 everywhere, TLS 1.0/1.1 gone",
          "Yes, if your proxies and clients allow it",
          "Hybrid key exchange only exists in TLS 1.3",
        ],
        [
          "Short-lived, automatically renewed certificates with a new key on each renewal",
          "Yes, with cert-manager",
          "When post-quantum certificates arrive, swapping algorithms becomes a routine renewal instead of a project",
        ],
        [
          "Post-quantum certificates (ML-DSA)",
          "Not for this use yet: public and internal CAs do not issue them",
          "Track it; do not claim it",
        ],
      ],
    },
    {
      type: "p",
      text: "Much of the first row may already be in place. On our kind v1.36 test cluster, the API server negotiated X25519MLKEM768 with no configuration at all, because both kprompt and the API server are built with a recent Go. Edge proxies, older client libraries and service meshes are where classical-only key exchange usually remains — which is why an inventory comes first.",
    },
    {
      type: "h2",
      text: "Step one: a read-only inventory",
    },
    {
      type: "code",
      code: `kprompt "crypto audit"                      # cluster-wide
kprompt "crypto audit payments namespace"   # one namespace
kprompt "post-quantum readiness" -o json    # Investigation JSON for CI`,
    },
    {
      type: "p",
      text: "The scan returns an Investigation with Crypto.* findings. It reads the API server's TLS (from kprompt's own handshake), the kubeconfig client certificate, cert-manager Certificates, the public tls.crt of every TLS Secret (never the key), Ingress and Gateway API TLS, ingress-nginx, Istio and Linkerd mTLS, etcd encryption at rest, and Trivy Operator reports for CVEs in crypto libraries.",
    },
    {
      type: "ul",
      items: [
        "Severity follows what you can act on: expired certificates and TLS 1.0/1.1 are high; long-lived or manually rotated certificates are medium; classical-only key exchange is low, with the reason; inventory facts are info.",
        "ingress-nginx is flagged high on its own: the project is retired and no longer receives security fixes.",
        "What kprompt cannot see is listed as degraded, not guessed. Encryption at rest on EKS, GKE and AKS is the usual example: the API server pods are not visible, so the finding tells you where to check instead.",
        "No score. A \"quantum-safe percentage\" would be precise and misleading at the same time.",
      ],
    },
    {
      type: "p",
      text: "Add --probe to also complete one TLS handshake with each edge endpoint (Ingress hosts, Gateway HTTPS/TLS listeners, LoadBalancer Services) and record what was actually negotiated. It is opt-in because it opens connections from your machine. Certificate verification stays on; a private CA shows up as \"not trusted here\" with the reason, instead of being silently skipped.",
    },
    {
      type: "h2",
      text: "Step two: plans a human approves",
    },
    {
      type: "p",
      text: "Some findings have a change that kprompt can express safely as a small, reviewable patch. In a terminal, after the report, each one is offered as its own plan: diff, safety check, your approval, merge patch, and a read-back of the patched fields.",
    },
    {
      type: "code",
      code: `Suggested migration (requires approval):
Plan:   Shorten lifetimes / rotate keys on 1 cert-manager Certificate(s)
Risk:   medium
  1. merge-patch Certificate/api -n payments
     ~ spec.duration: 8760h → 2160h0m0s (90 days)
     ~ spec.privateKey.rotationPolicy: Never → Always
Apply this plan? [y/N]:`,
      caption: "Trimmed terminal output",
    },
    {
      type: "table",
      headers: ["Finding", "Plan", "Risk"],
      rows: [
        ["Long-lived cert-manager Certificate", "duration 90 days; renewBefore 30 days when it was set longer", "medium"],
        ["Private key reused on renewal", "rotationPolicy: Always", "medium"],
        ["Istio PeerAuthentication PERMISSIVE", "mode STRICT, one plan per object", "high: callers without a sidecar are refused"],
        ["Envoy Gateway accepts TLS 1.2", "ClientTrafficPolicy tls.minVersion \"1.3\"", "high: TLS 1.2-only clients are refused"],
        ["Envoy proxy can do hybrid but does not offer it", "tls.ecdhCurves with X25519MLKEM768 first, classical groups kept", "medium"],
      ],
    },
    {
      type: "p",
      text: "The safety layer only allows this patch on those kinds and fields, only towards the safer value, on one named object, and never removes a field. Everything else is guidance: Certificates generated from an Ingress or Gateway (cert-manager would overwrite the patch, so kprompt names the annotations to set instead), the mesh-wide Istio default, DISABLE modes, and ingress-nginx. If the object lives in Git or Helm, change it there too, or your GitOps tool will revert it.",
    },
    {
      type: "p",
      text: "For the edge, the first target is Envoy Gateway. The key-exchange plan has a precondition: kprompt reads the Envoy version from the Gateway's proxy pods. Envoy 1.40 and later already offer X25519MLKEM768 by default, so there is nothing to change; on Envoy 1.39, which can negotiate it but does not offer it, kprompt proposes putting it first and keeping the classical groups as fallbacks. Older or unreadable versions get guidance, not a plan. TLS policy on other edge proxies is guidance only for now.",
    },
    {
      type: "h2",
      text: "In CI and for agents",
    },
    {
      type: "p",
      text: "-o json returns the same Investigation inside a PlanResult and never offers or applies a plan, so it fits a pipeline gate:",
    },
    {
      type: "code",
      code: `kprompt "crypto audit" -o json \\
  | jq -e '[.result.findings[] | select(.severity == "high")] | length == 0'`,
    },
    {
      type: "p",
      text: "Agents get the same inventory through the read-only MCP tool kprompt.crypto. They can find the expired certificate or the PERMISSIVE namespace and explain it; applying a change stays with a human at the terminal. kprompt gates what goes through kprompt, so also deny direct kubectl and helm mutations in the agent and give it a read-only kubeconfig.",
      links: [{ label: "Connect your agent (MCP)", href: "/docs/mcp" }],
    },
    {
      type: "h2",
      text: "Try it",
    },
    {
      type: "p",
      text: "kprompt is experimental: review every plan and prefer a non-production cluster first. The crypto inventory is read-only, so it is a low-risk place to start on a real cluster.",
      links: [
        { label: "Install", href: "/docs/install" },
        { label: "Quickstart", href: "/docs/quickstart" },
        { label: "Crypto inventory docs", href: "/docs/crypto" },
      ],
    },
  ],
};

export default post;

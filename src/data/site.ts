/**
 * Centralized content for Lumen landing page.
 * All copy lives here — components import from this file.
 */

export const brand = {
  name: "Lumen",
  domain: "lumen.risesitelab.com",
  tagline: "The operating system for AI-native teams.",
  description:
    "Orchestrate agents, knowledge, and workflows in one beautifully simple interface. Built for teams that ship at the speed of thought.",
};

export const nav = {
  links: [
    { label: "Features", href: "/#features" },
    { label: "How it works", href: "/#how-it-works" },
    { label: "Pricing", href: "/#pricing" },
    { label: "Customers", href: "/#customers" },
  ],
  cta: { label: "Start free", href: "/sign-up" },
  signin: { label: "Sign in", href: "/sign-in" },
};

export const hero = {
  eyebrow: "New: multi-model routing",
  headline: ["Your team's", "AI command center."],
  subheadline:
    "Orchestrate agents, knowledge, and workflows in one beautifully simple interface. Built for teams that ship at the speed of thought.",
  primaryCta: { label: "Start free", href: "/sign-up" },
  secondaryCta: { label: "See it in action", href: "#features" },
  // \u00a0 keeps "2 minutes" on one line.
  trustLine: "Free 14-day trial · No credit card · Setup in 2\u00a0minutes",
};

export const trustLogos = [
  { name: "Kestrel Data", path: "M2 18 L10 4 L18 18 L26 4 L34 18" },
  { name: "Ashgrove Labs", path: "M4 18 a8 8 0 1 1 16 0 M12 4 v14" },
  { name: "Vertex Labs", path: "M2 16 L10 4 L18 16 H2 Z" },
  { name: "Quanta", path: "M3 10 a7 7 0 1 1 14 0 a7 7 0 1 1 -14 0 M14 14 L19 19" },
  { name: "Forge", path: "M3 4 H17 V8 H7 V14 H15 V18 H3 Z" },
  { name: "Stratus", path: "M3 14 a5 5 0 1 1 10 0 H17 a3 3 0 0 1 0 6 H6 a3 3 0 0 1 -3 -6 z" },
];

export const features = [
  {
    key: "orchestration",
    title: "Multi-agent orchestration",
    description:
      "Compose specialized agents into pipelines. Watch them collaborate, hand off context, and resolve in real time.",
  },
  {
    key: "knowledge",
    title: "Team knowledge graph",
    description:
      "Every doc, conversation, and decision — instantly retrievable by any agent on your team.",
  },
  {
    key: "workflow",
    title: "Workflow automation",
    description:
      "From trigger to delivery in seconds. Branching, retries, observability — all built in.",
  },
  {
    key: "routing",
    title: "Multi-model routing",
    description:
      "Claude, GPT, Llama, your private models. Lumen picks the right one for the task.",
  },
  {
    key: "audit",
    title: "Audit & guardrails",
    description:
      "Every action traced. Every output policy-checked. SOC 2 Type II controls from day one.",
  },
  {
    key: "collaboration",
    title: "Live collaboration",
    description:
      "Cursors, comments, and shared sessions across every agent and workflow.",
  },
];

/** Order of the walkthrough tabs ("Follow one request through Lumen"). */
export const walkthroughOrder = ["orchestration", "knowledge", "routing", "workflow", "audit", "collaboration"] as const;

/** Hero product mock. All numbers are illustrative values of the demo interface. */
export const mock = {
  url: "lumen.app/workspace/agents",
  agent: "Triage Agent",
  model: "claude-opus",
  kpis: [
    { label: "Today", value: "2,418", note: "+12.4%", tone: "text-emerald-300" },
    { label: "Avg latency", value: "412ms", note: "-8.1%", tone: "text-cyan-300" },
    { label: "Success", value: "99.2%", note: "SLA met", tone: "text-slate-400" },
  ],
  pipeline: ["Trigger", "Triage", "Researcher", "Reviewer", "Deliver"],
  feed: [
    { verb: "Routed", ticket: 7421, rest: "→ Researcher", dot: "bg-cyan-300", age: "12s" },
    { verb: "Resolved", ticket: 7415, rest: "with summary", dot: "bg-indigo-300", age: "38s" },
    { verb: "Escalated", ticket: 7408, rest: "→ human review", dot: "bg-violet-300", age: "1m" },
    { verb: "Indexed 142 new docs from Notion", ticket: 0, rest: "", dot: "bg-emerald-300", age: "2m" },
    { verb: "Approved", ticket: 7402, rest: "by Reviewer", dot: "bg-indigo-300", age: "3m" },
  ],
  activeAgents: 14,
  actionsPerMinute: 1402,
  summary: "Product preview: a Triage agent routes ticket 7421 to the Researcher agent, then a Reviewer approves; 14 agents active.",
};

/** "About this build" block on the home page. Stack names must match package.json. */
export const about = {
  title: "About this build — Architecture & Stack",
  intro:
    "Lumen is a concept for an AI command center where teams orchestrate agents, knowledge and workflows from one interface. The site is built around showing the product instead of describing it: a live orchestration mockup on the first screen, an interactive walkthrough that follows one request through routing, review and audit, and pricing that shows the monthly actions each plan includes next to a working monthly and yearly switch. It answers one question for a SaaS buyer: what will I actually see after I sign up?",
  stack: ["Astro 7", "Tailwind CSS v4", "Small client-side scripts for the product mockup, the walkthrough and the pricing controls"],
  outro:
    "Astro ships HTML first and loads JavaScript only where the page is interactive, which keeps the marketing pages light. The design is dark, with a glow-and-beam motif, a skip link and visible focus states. Motion is limited to scroll reveals, the activity feed, the pipeline and the walkthrough visuals, and all of it stops under prefers-reduced-motion.",
  cta: "Need a fast, product-led SaaS website?",
};

export const howItWorks = [
  {
    step: "01",
    title: "Connect",
    description:
      "Plug in your data sources, tools, and models. Lumen indexes everything in minutes.",
  },
  {
    step: "02",
    title: "Orchestrate",
    description:
      "Drag-and-drop agents into pipelines. Configure routing, fallbacks, and policies.",
  },
  {
    step: "03",
    title: "Ship",
    description:
      "One-click deploy to production. Observe, iterate, and scale with full confidence.",
  },
];

export const testimonials = [
  {
    quote:
      "We replaced four separate tools with one Lumen workspace. Our agents now hand off context instead of losing it.",
    name: "Mira Adeyemi",
    role: "Head of AI Ops",
    company: "Kestrel Data",
    initials: "MA",
  },
  {
    quote:
      "Lumen turned our 'should we build internal AI infrastructure?' debate into a one-day setup.",
    name: "Lukas Chen",
    role: "CTO",
    company: "Vertex Labs",
    initials: "LC",
  },
  {
    quote:
      "The audit trail alone is worth the price. Compliance signed off in a week — not a quarter.",
    name: "Priya Shah",
    role: "VP Engineering",
    company: "Stratus",
    initials: "PS",
  },
];

/** Billing config (USD per user per month). Components read prices only from here. */
export const prices = {
  starter: { monthly: 19, yearly: 15 },
  team: { monthly: 79, yearly: 63 },
} as const;

export const billingCaption = { monthly: "billed monthly", yearly: "billed annually" } as const;

/** Monthly actions included per plan; null = unlimited. */
export const allowance = { starter: 10000, team: 250000, enterprise: null } as const;
/** Estimator default, server-rendered. */
export const estimatorDefault = 40000;

export type Tier = {
  key: keyof typeof allowance;
  name: string;
  monthly: number | "custom";
  yearly: number | "custom";
  description: string;
  features: string[];
  highlight: boolean;
  cta: string;
  ctaHref: string;
};

export const pricing: Tier[] = [
  {
    key: "starter",
    name: "Starter",
    ...prices.starter,
    description: "For solo operators and small teams getting started.",
    features: [
      "Up to 3 agents",
      "10,000 actions / month",
      "Community support",
      "Standard models",
      "Basic audit log",
    ],
    highlight: false,
    cta: "Start free trial",
    ctaHref: "/sign-up?plan=starter",
  },
  {
    key: "team",
    name: "Team",
    ...prices.team,
    description: "For growing teams shipping AI workflows in production.",
    features: [
      "Unlimited agents",
      "250,000 actions / month",
      "Priority support",
      "All models including private",
      "Advanced audit + RBAC",
      "Workflow templates",
      "Custom integrations",
      "SLA-backed uptime",
    ],
    highlight: true,
    cta: "Start free trial",
    ctaHref: "/sign-up?plan=team",
  },
  {
    key: "enterprise",
    name: "Enterprise",
    monthly: "custom",
    yearly: "custom",
    description: "For organizations that need security, scale, and bespoke workflows.",
    features: [
      "Everything in Team",
      "Unlimited actions",
      "Dedicated success engineer",
      "SSO / SAML / SCIM",
      "SOC 2 Type II + DPA",
      "Self-hosted deployment option",
      "Custom contracts",
    ],
    highlight: false,
    cta: "Talk to sales",
    ctaHref: "https://risesitelab.com/#contact",
  },
];

export const finalCta = {
  headline: "Ready to ship at the speed of thought?",
  sub: "Set up your first agent in two minutes. No credit card. No commitment.",
  primary: { label: "Start your free 14-day trial", href: "/sign-up" },
  secondary: { label: "Talk to sales", href: "https://risesitelab.com/#contact" },
};

export const footer = {
  columns: [
    {
      title: "Product",
      links: [
        { label: "Features", href: "/#features" },
        { label: "Pricing", href: "/#pricing" },
        { label: "Changelog", href: "/changelog" },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "Docs", href: "/docs" },
        { label: "API", href: "/api" },
        { label: "Blog", href: "/blog" },
        { label: "Status", href: "/status" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About", href: "/about" },
        { label: "Customers", href: "/#customers" },
        { label: "Contact", href: "https://risesitelab.com/#contact" },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy", href: "/privacy" },
        { label: "Terms", href: "/terms" },
        { label: "Security", href: "/security" },
      ],
    },
  ],
  copyright: `© ${new Date().getFullYear()} Lumen Labs · All rights reserved.`,
};

/** Dated product updates, newest first. */
export const changelog: { date: string; label: string; tag: "New" | "Improved" | "Fixed"; title: string; text: string }[] = [
  { date: "2026-12-08", label: "8 December 2026", tag: "New", title: "Multi-model routing, private models included", text: "Route each task across Claude, GPT, Llama and your private models from one place. Set a fallback so a pipeline keeps running when a model is unavailable." },
  { date: "2026-11-19", label: "19 November 2026", tag: "Improved", title: "Policy checks in the audit trail", text: "Each traced action now sits next to the policy check applied to its output, so reviewers see what happened and why it was allowed." },
  { date: "2026-11-03", label: "3 November 2026", tag: "New", title: "Workflow retries and branching", text: "Branch a workflow on an agent's result and retry a failed step without running the whole pipeline again." },
  { date: "2026-10-14", label: "14 October 2026", tag: "New", title: "Knowledge indexing from Notion", text: "Connect Notion and new documents are indexed into the team knowledge graph, where any agent on your team can retrieve them." },
  { date: "2026-09-23", label: "23 September 2026", tag: "New", title: "Live collaboration cursors", text: "See who is working on an agent or a workflow with shared cursors and comments." },
  { date: "2026-09-02", label: "2 September 2026", tag: "Improved", title: "Latency and success metrics on the agent view", text: "The agent dashboard shows runs, average latency and success rate beside recent activity." },
  { date: "2026-08-12", label: "12 August 2026", tag: "New", title: "Agent pipelines", text: "Compose specialized agents into pipelines that hand off context, and arrange the steps by drag and drop." },
];

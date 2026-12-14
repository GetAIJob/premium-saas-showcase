/**
 * Per-page SEO, the single source for <Seo>, the sitemap and JSON-LD.
 * Home title/description/OG come from the GrowthSite kit (gs.config.json → src/gs/gs.generated.ts).
 * `updated` is the sitemap lastmod: bump it when a page's content changes.
 */
import { GS_HOME } from "../gs/gs.generated";

export const SITE_URL = "https://lumen.risesitelab.com";
export const HOME_OG = { image: GS_HOME.ogImage, alt: GS_HOME.ogImageAlt };

export interface PageSeo {
  path: string;
  title: string;
  description: string;
  ogImage?: string;
  ogAlt?: string;
  noindex?: boolean;
  /** Present = indexable and listed in the sitemap. */
  updated?: string;
  schema?: "AboutPage" | "WebPage";
  crumb?: string;
  /** Middle breadcrumb, e.g. Blog for an article. */
  parent?: { name: string; path: string };
}

export const seo = {
  home: { path: "/", title: GS_HOME.title, description: GS_HOME.description, updated: "2026-12-14" },
  about: {
    path: "/about",
    title: "About Lumen — The Operating System for AI Teams | GrowthSite",
    description: "Why Lumen exists: one workspace where teams orchestrate AI agents, share knowledge and keep every action auditable. SaaS about page built by GrowthSite studio.",
    ogImage: `${SITE_URL}/og/og-lumen-about.png`,
    ogAlt: "About Lumen — why the AI workspace exists",
    updated: "2026-12-14",
    schema: "AboutPage",
    crumb: "About",
  },
  changelog: {
    path: "/changelog",
    title: "Lumen Changelog — Product Updates for AI Teams | GrowthSite",
    description: "A dated changelog for an AI agent workspace: multi-model routing, audit trail and workflow updates. SaaS product updates page designed and built by GrowthSite.",
    ogImage: `${SITE_URL}/og/og-lumen-changelog.png`,
    ogAlt: "Lumen changelog — dated product updates",
    updated: "2026-12-14",
    schema: "WebPage",
    crumb: "Changelog",
  },
  docs: {
    path: "/docs",
    title: "Lumen Docs — Quickstart for AI Agent Workflows | GrowthSite",
    description: "Connect your tools, orchestrate agents into pipelines and ship to production. A quickstart and concepts guide for an AI agent workspace, built by GrowthSite.",
    ogImage: `${SITE_URL}/og/og-lumen-docs.png`,
    ogAlt: "Lumen documentation — quickstart and core concepts",
    updated: "2026-12-14",
    schema: "WebPage",
    crumb: "Docs",
  },
  api: {
    path: "/api",
    title: "Lumen API Reference — Agents, Runs, Pipelines | GrowthSite",
    description: "REST API reference for an AI agent workspace: authentication, agents, runs, pipelines, models and the audit log. Illustrative docs designed by GrowthSite.",
    ogImage: `${SITE_URL}/og/og-lumen-api.png`,
    ogAlt: "Lumen API reference — agents, runs and pipelines",
    updated: "2026-12-14",
    schema: "WebPage",
    crumb: "API",
  },
  blog: {
    path: "/blog",
    title: "Lumen Blog — Notes on AI Agents and Governance | GrowthSite",
    description: "Articles on running AI agents in production: audit trails, model routing and guardrails. A SaaS blog section designed and built by GrowthSite web studio.",
    ogImage: `${SITE_URL}/og/og-lumen-blog.png`,
    ogAlt: "Lumen blog — notes on AI agents and governance",
    updated: "2026-11-19",
    schema: "WebPage",
    crumb: "Blog",
  },
  blogAuditTrail: {
    path: "/blog/audit-trail",
    title: "Why Every Agent Action Needs an Audit Trail | GrowthSite",
    description: "How a per-action audit trail turns AI agents from a black box into something compliance can sign off on. A SaaS blog article built by GrowthSite studio.",
    ogImage: `${SITE_URL}/og/og-lumen-blog-audit-trail.png`,
    ogAlt: "Lumen article — why every agent action needs an audit trail",
    updated: "2026-11-19",
    schema: "WebPage",
    crumb: "Audit trail",
    parent: { name: "Blog", path: "/blog" },
  },
  blogModelRouting: {
    path: "/blog/model-routing",
    title: "Choosing the Right Model for Each Task | GrowthSite",
    description: "Why one model rarely fits every agent task, and how routing between hosted and private models keeps quality, latency and cost in balance. By GrowthSite.",
    ogImage: `${SITE_URL}/og/og-lumen-blog-model-routing.png`,
    ogAlt: "Lumen article — choosing the right model for each task",
    updated: "2026-10-08",
    schema: "WebPage",
    crumb: "Model routing",
    parent: { name: "Blog", path: "/blog" },
  },
  status: {
    path: "/status",
    title: "Lumen Status — System Health and Uptime | GrowthSite",
    description: "Current system status for an AI agent workspace: web app, API, agent runtime, knowledge indexing and audit log. A SaaS status page designed by GrowthSite.",
    ogImage: `${SITE_URL}/og/og-lumen-status.png`,
    ogAlt: "Lumen system status page",
    updated: "2026-12-14",
    schema: "WebPage",
    crumb: "Status",
  },
  security: {
    path: "/security",
    title: "Lumen Security — Audit, RBAC and SOC 2 Controls | GrowthSite",
    description: "How an AI agent workspace handles governance: traced actions, policy checks, role-based access, SSO and SOC 2 Type II controls. Designed by GrowthSite.",
    ogImage: `${SITE_URL}/og/og-lumen-security.png`,
    ogAlt: "Lumen security — audit, access control and compliance",
    updated: "2026-12-14",
    schema: "WebPage",
    crumb: "Security",
  },
  privacy: {
    path: "/privacy",
    title: "Lumen Privacy Policy — AI Workspace Demo | GrowthSite",
    description: "How the fictional Lumen Labs would collect, use and protect data in its AI agent workspace: categories, legal bases, retention, transfers and your rights.",
    updated: "2026-12-14",
  },
  terms: {
    path: "/terms",
    title: "Lumen Terms of Service — AI Workspace Demo | GrowthSite",
    description: "Terms for the Lumen AI agent workspace demo: accounts, subscriptions and billing, acceptable use, customer content, liability, termination and changes.",
    updated: "2026-12-14",
  },
  signIn: {
    path: "/sign-in",
    title: "Sign In to Lumen — AI Command Center Demo | GrowthSite",
    description: "Sign-in screen of the Lumen AI command center demo. A portfolio interface by GrowthSite: no account exists and nothing you type is sent or stored.",
    noindex: true,
  },
  signUp: {
    path: "/sign-up",
    title: "Start Free with Lumen — AI Workspace Demo | GrowthSite",
    description: "Sign-up screen of the Lumen AI workspace demo with Starter and Team plans. A portfolio interface by GrowthSite: nothing you type is sent or stored.",
    noindex: true,
  },
  notFound: {
    path: "",
    title: "Page Not Found — Lumen AI Command Center | GrowthSite",
    description: "This Lumen page does not exist or has moved. Go back to the home page, read the changelog or learn why the product exists and what it brings together.",
  },
} satisfies Record<string, PageSeo>;

export type SeoKey = keyof typeof seo;

/** Blog entry id → SEO key. */
export const postSeoKeys: Record<string, SeoKey> = { "audit-trail": "blogAuditTrail", "model-routing": "blogModelRouting" };

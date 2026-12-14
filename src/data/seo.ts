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

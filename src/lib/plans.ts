export type PlanSlug = "starter-growth" | "growth-pro" | "growth-elite";
export type BillingInterval = "monthly" | "annual";

export interface Plan {
  slug: PlanSlug;
  name: string;
  tagline: string;
  monthly: number;      // USD/month billed monthly
  annualTotal: number;  // USD charged once per year (20% off the yearly total)
  features: string[];
  popular?: boolean;
  inheritsFrom?: string; // "Everything in <name>, plus:"
  contactOnly?: boolean; // no public price; CTA goes to contact instead
}

export const PLANS: Plan[] = [
  {
    slug: "starter-growth",
    name: "Starter Growth",
    tagline: "For getting found, trusted, and chosen on Google.",
    monthly: 257,
    annualTotal: 2467,
    features: [
      "GrowthOS dashboard & Growth Score",
      "AI-driven Google Business Profile",
      "Google Business Profile optimization + monthly posts",
      "Review requests",
      "Basic citation cleanup",
      "3 premium audit reports a month",
      "Monthly strategy update",
    ],
  },
  {
    slug: "growth-pro",
    name: "Growth Pro",
    tagline: "For businesses ready to outrank the competition and convert more visitors into calls.",
    monthly: 425,
    annualTotal: 4080,
    popular: true,
    features: [
      "Full on-page & technical SEO",
      "AI-driven Google Business Profile",
      "Review requests",
      "Social media management",
      "AI search visibility (GEO/AEO) work",
      "Keyword & competitor tracking",
      "Multi-location SEO",
      "10 premium audit reports a month",
      "Conversion rate improvements",
    ],
  },
  {
    slug: "growth-elite",
    name: "Growth Elite",
    tagline: "For businesses going all-in on aggressive, market-leading growth.",
    monthly: 675,
    annualTotal: 6480,
    contactOnly: true,
    features: [
      "AI-driven Google Business Profile",
      "Review requests",
      "AI Voice Agent & AI Conversion Agent",
      "CRM automation & lead pipelines",
      "Call tracking",
      "New landing pages + unlimited SEO improvements",
      "Monthly strategy meeting with your account manager",
    ],
  },
];

export function getPlan(slug: string): Plan | undefined {
  return PLANS.find((p) => p.slug === slug);
}

export function isBillingInterval(v: unknown): v is BillingInterval {
  return v === "monthly" || v === "annual";
}

export type MenuService = { name: string; href: string };
export type MenuGroup = { title: string; all: MenuService; items: MenuService[] };

const seo = (slug: string) => `/services/${slug}`;
const it = (slug: string) => `/it-services/${slug}`;

/** Everything under "Services" in the menu, in two groups. */
export const MENU_GROUPS: MenuGroup[] = [
  {
    title: "SEO and AI visibility",
    all: { name: "All SEO services", href: "/services" },
    items: [
      { name: "AI Visibility Optimization", href: seo("ai-visibility-optimization") },
      { name: "Organic SEO Services", href: seo("organic-seo-services") },
      { name: "Local SEO", href: seo("local-seo") },
      { name: "Technical SEO", href: seo("technical-seo") },
      { name: "Google Maps SEO", href: seo("google-business-profile-optimization") },
      { name: "Answer Engine Optimization", href: seo("answer-engine-optimization") },
      { name: "Link Building and Digital PR", href: seo("link-building-digital-pr") },
      { name: "Website SEO Audit", href: seo("website-seo-audit") },
      { name: "SEO Content Services", href: seo("seo-content-services") },
    ],
  },
  {
    title: "IT and development",
    all: { name: "All IT services", href: "/it-services" },
    items: [
      { name: "API Development", href: it("api-development") },
      { name: "WordPress Development", href: it("wordpress-development") },
      { name: "Web Application Development", href: it("custom-web-application-development") },
      { name: "Cloud Development", href: it("cloud-application-development") },
      { name: "Full-Stack Development", href: it("full-stack-development") },
      { name: "Node.js Development", href: it("nodejs-development") },
      { name: "React Development", href: it("react-development") },
      { name: "Database Development", href: it("database-development") },
      { name: "Next.js Development", href: it("nextjs-development") },
      { name: "AI Integration", href: it("ai-integration") },
      { name: "E-Commerce Development", href: it("ecommerce-development") },
      { name: "Shopify Development", href: it("shopify-development") },
      { name: "AWS Development", href: it("aws-development") },
    ],
  },
];

import type { IconName } from "./line-icons";
import type { Service } from "./services-data";

export type Photo = { src: string; alt: string; icon: IconName };

/** For tight crops: which part of the photo to keep (0% left, 100% right), and where the subject then sits, from 0 to 1. */
export type ServicePhoto = Photo & { frame: string; face: [x: number, y: number] };

/** Photography from Pexels (free licence), one picture and one line icon per topic. */
export const pagePhotos = {
  services: { src: "/images/services.jpg", alt: "Shop owner in an apron taking a phone call outside the store", icon: "search" },
  about: { src: "/images/about.jpg", alt: "Three colleagues working through a plan around a laptop", icon: "conversation" },
  pricing: { src: "/images/pricing.jpg", alt: "Roofer fitting shingles on a new roof", icon: "climb" },
} satisfies Record<string, Photo>;

export const servicePhotos: Record<string, ServicePhoto> = {
  "ai-visibility-optimization": { src: "/images/ai-visibility.jpg", alt: "Man asking his phone a question out loud", icon: "spark", frame: "35%", face: [0.42, 0.34] },
  "organic-seo-services": { src: "/images/organic-seo.jpg", alt: "Woman searching on her phone in the city", icon: "search", frame: "30%", face: [0.41, 0.3] },
  "local-seo": { src: "/images/local-seo.jpg", alt: "Shop owner standing in the doorway of his store", icon: "pin", frame: "45%", face: [0.5, 0.34] },
  "technical-seo": { src: "/images/technical-seo.jpg", alt: "Technician testing an air conditioning unit", icon: "wrench", frame: "20%", face: [0.37, 0.44] },
  "google-business-profile-optimization": { src: "/images/google-maps.jpg", alt: "Owner turning the window sign to open", icon: "storefront", frame: "60%", face: [0.22, 0.3] },
  "answer-engine-optimization": { src: "/images/answer-engines.jpg", alt: "Man speaking a question into his phone", icon: "conversation", frame: "40%", face: [0.46, 0.4] },
  "link-building-digital-pr": { src: "/images/digital-pr.jpg", alt: "Two people recording an interview at microphones", icon: "link", frame: "35%", face: [0.4, 0.36] },
  "website-seo-audit": { src: "/images/seo-audit.jpg", alt: "Inspector checking a house against a clipboard", icon: "checklist", frame: "45%", face: [0.49, 0.22] },
  "seo-content-services": { src: "/images/seo-content.jpg", alt: "Hands planning content with notes on a laptop", icon: "pencil", frame: "70%", face: [0.6, 0.42] },
};

const itIcons: Record<string, IconName> = {
  "api-development": "link",
  "wordpress-development": "pencil",
  "custom-web-application-development": "checklist",
  "cloud-application-development": "climb",
  "full-stack-development": "wrench",
  "nodejs-development": "wrench",
  "react-development": "spark",
  "database-development": "checklist",
  "nextjs-development": "search",
  "ai-integration": "spark",
  "ecommerce-development": "storefront",
  "shopify-development": "storefront",
  "aws-development": "climb",
};

/** The picture an IT service page opens with. */
export const itPhoto = (service: Service): Photo => ({ src: service.image, alt: service.titlePlain, icon: itIcons[service.slug] ?? "wrench" });

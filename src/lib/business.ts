// Single source of truth for the business identity (NAP), service area, and
// social profiles used across every schema block, the footer, and metadata.
//
// WHY THIS FILE EXISTS
// Local pack ranking is anchored to a consistent Name / Address / Phone across
// the site, the Google Business Profile, and every directory listing. Having
// those values in one place is what stops them drifting apart.
//
// ─────────────────────────────────────────────────────────────────────────────
// ACTION REQUIRED: fill in `address` and `telephone` below.
//
// They are intentionally `null` rather than placeholder text. A fabricated
// address is far worse than a missing one: it poisons the NAP consistency that
// local ranking depends on, and it would ship a false claim about a real
// business. Every consumer of this file omits the field while it is null, so
// the schema stays valid — just without local signals — until real values land.
// The moment they are filled in, LocalBusiness schema and the footer NAP block
// activate everywhere at once.
// ─────────────────────────────────────────────────────────────────────────────

export const SITE_URL = "https://www.rizingmetrics.com";

/** Opens a WhatsApp chat with the business, with an optional prefilled message. */
export function whatsappUrl(message?: string): string {
  const digits = business.whatsapp.replace(/\D/g, "");
  return `https://wa.me/${digits}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
}

export interface PostalAddress {
  /**
   * Optional. A service-area business legitimately hides its street address —
   * Google supports this — so schema stays valid without it. It is still
   * required during Google Business Profile verification.
   */
  streetAddress?: string;
  addressLocality: string;   // City/town, NOT the county. e.g. "Lexington Park"
  addressRegion: string;     // "MD"
  postalCode: string;
  addressCountry: string;    // "US"
}

export const business = {
  name: "Rizing Metrics",
  legalName: "Rizing Metrics",
  alternateName: ["Rizing Metrics SEO", "Rizing Metrics SEO Agency"],
  url: SITE_URL,
  logo: `${SITE_URL}/logo-dark.svg`,
  image: `${SITE_URL}/images/home-hero.png`,
  email: "support@rizingmetrics.com",
  slogan: "Get found on Google and in AI answers.",

  /**
   * Deliberately null. The site published "2019", but the only public record,
   * the Maryland SDAT filing, puts the LLC at 2026, and nobody could confirm
   * what 2019 referred to. A formation year in schema is a checkable claim:
   * Clutch and the BBB verify it against formation records. The field is
   * optional, so it is omitted rather than guessed. Decision: no founding date
   * anywhere on the site.
   */
  foundingDate: null as string | null,
  priceRange: "$$",

  /**
   * ZIP 20653 is Lexington Park, in St. Mary's County, Maryland.
   *
   * `addressLocality` must be the town, not the county — "St. Mary's County"
   * in this field is a NAP inconsistency, because Google matches locality
   * against the city on the Google Business Profile and in directory listings.
   *
   * `streetAddress` is deliberately absent: none was supplied, and inventing
   * one would poison the NAP consistency that local ranking depends on. Add it
   * here once the GBP is verified, or leave it off if operating as a
   * service-area business.
   */
  address: {
    addressLocality: "Lexington Park",
    addressRegion: "MD",
    postalCode: "20653",
    addressCountry: "US",
  } as PostalAddress | null,

  telephone: "+1-240-332-1637" as string | null,

  /**
   * WhatsApp contact line. Deliberately separate from `telephone`: it is not
   * the number on the Google Business Profile, so it stays out of the NAP
   * block and LocalBusiness `telephone`. It is declared in the Organization
   * schema as a separate ContactPoint named "WhatsApp", so the different area
   * code is explained rather than reading as an inconsistency.
   */
  whatsapp: "+1-818-278-2822",

  /**
   * Pin coordinates read from the live Google Business Profile.
   *
   * NOTE: this pin sits near Hughesville / Charles County, roughly 30 miles
   * north-west of ZIP 20653 (Lexington Park). For a service-area business
   * Google often places an approximate pin, so this may be intentional — but
   * `addressLocality` in schema should match whatever the GBP actually says.
   * Worth confirming which is authoritative.
   */
  geo: { latitude: 38.630337, longitude: -76.762243 } as { latitude: number; longitude: number } | null,

  hasMap:
    "https://www.google.com/maps/place/?q=place_id:ChIJ8QpqFad9I2sRn8Uxc12F0PQ" as string | null,

  /**
   * Sourced from the live Google Business Profile: Monday to Saturday
   * 08:00 to 19:00, closed Sunday. Schema that disagrees with the GBP damages
   * the consistency local ranking depends on, so change both together.
   */
  openingHours: [
    {
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "08:00",
      closes: "19:00",
    },
  ] as { days: string[]; opens: string; closes: string }[],

  /**
   * `sameAs` is how a crawler confirms this website and this company are the
   * same entity, so every URL here must actually resolve to a live, publicly
   * viewable profile. A dead entry is worse than an omission: it asserts an
   * identity claim that fails verification.
   *
   * Each of these was checked in a browser, not just for a 200 — social
   * platforms return 200 for dead handles.
   *
   * The Facebook page did not load from this machine (HTTP 400, "This content
   * isn't available at the moment"), which turned out to be a country
   * restriction on the checking location rather than an unpublished page — the
   * owner confirmed it is live. Included on that basis.
   */
  sameAs: [
    "https://www.facebook.com/rizingmetrics/",
    "https://www.linkedin.com/company/rizingmetrics/",
    "https://www.instagram.com/rizingmetrics/",
  ],

  // The eight approved service names, exactly as on the service pages and the
  // Google Business Profile.
  serviceType: [
    "AI Visibility Optimization",
    "Answer Engine Optimization",
    "Organic SEO Services",
    "Local SEO",
    "Technical SEO",
    "Google Business Profile Optimization",
    "Link Building & Digital PR",
    "Website SEO Audit",
  ],
} as const;

/**
 * The service area, in one place.
 *
 * The three counties match the Google Business Profile service area exactly;
 * the United States is the national market the agency serves. Asserted
 * consistently on every schema block so Google receives one coherent claim
 * about where this business operates.
 */
export const areaServed = [
  { "@type": "AdministrativeArea", name: "St. Mary's County, MD" },
  { "@type": "AdministrativeArea", name: "Calvert County, MD" },
  { "@type": "AdministrativeArea", name: "Charles County, MD" },
  { "@type": "Country", name: "United States" },
];

/**
 * Local-pack target areas, anchored to the business address in Lexington Park.
 *
 * These replace the previous list (Baltimore, Bethesda, Silver Spring,
 * Rockville, Annapolis, Frederick), which came from the service-page spec and
 * is not reachable from here: those are DC-metro and Baltimore markets 60–90
 * miles north. Google's local pack is distance-weighted, so a Lexington Park
 * business cannot rank in Bethesda no matter how good the on-page work is.
 *
 * Southern Maryland's tri-county area is genuinely winnable and far less
 * competitive. Ordered by proximity to the address.
 */
export const marylandAreas = [
  "Lexington Park",
  "California",
  "Great Mills",
  "Hollywood",
  "Leonardtown",
  "Mechanicsville",
  "Charlotte Hall",
  "Prince Frederick",
  "Solomons",
  "La Plata",
  "Waldorf",
];

/** The counties the above sit in — useful for broader geo copy. */
export const marylandCounties = [
  "St. Mary's County",
  "Calvert County",
  "Charles County",
];

/**
 * Builds the shared identity fields for a schema node, omitting anything not
 * yet supplied rather than emitting placeholder values.
 */
export function identitySchema() {
  const node: Record<string, unknown> = {
    name: business.name,
    url: business.url,
    logo: business.logo,
    image: business.image,
    email: business.email,
    areaServed,
    sameAs: [...business.sameAs],
  };

  if (business.address) {
    node.address = { "@type": "PostalAddress", ...business.address };
  }
  if (business.telephone) node.telephone = business.telephone;
  if (business.geo) node.geo = { "@type": "GeoCoordinates", ...business.geo };
  if (business.hasMap) node.hasMap = business.hasMap;

  return node;
}

/** True once the business has enough NAP data to claim local-business status. */
export const hasLocalIdentity = Boolean(business.address && business.telephone);

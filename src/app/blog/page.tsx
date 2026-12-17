import type { Metadata } from "next";
import BlogIndex from "@/components/BlogIndex";
import Close from "@/components/Close";
import Nav from "@/components/Nav";
import PageHero from "@/components/PageHero";
import { blogPosts, toCard } from "@/lib/blog";
import { SITE } from "@/lib/content";
import { breadcrumbSchema } from "@/lib/schema";

const title = "SEO and AI Search Blog | Rizing Metrics";
const description = "Plain-language guides on SEO, local search, AI visibility and web development, written for business owners by the Rizing Metrics team.";
const featured = blogPosts[0];

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/blog" },
  robots: { index: true, follow: true },
  openGraph: { title, description, url: "/blog", type: "website", siteName: "Rizing Metrics", images: [featured.cover] },
  twitter: { card: "summary_large_image", title, description, images: [featured.cover] },
};

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${SITE}/blog#blog`,
    name: "Rizing Metrics Blog",
    url: `${SITE}/blog`,
    publisher: { "@id": `${SITE}/#organization` },
    blogPost: blogPosts.slice(0, 20).map((post) => ({ "@type": "BlogPosting", headline: post.title, url: `${SITE}/blog/${post.slug}` })),
  },
  breadcrumbSchema([{ name: "Home", url: SITE }, { name: "Blog", url: `${SITE}/blog` }]),
];

export default function BlogPage() {
  return (
    <>
      {schema.map((node, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(node) }} />
      ))}
      <Nav />
      <main id="top">
        <PageHero
          trail={[{ name: "Home", href: "/" }]}
          title="Guides to getting found"
          photo={{ src: featured.cover, alt: featured.title, icon: "pencil" }}
          tagline={`${blogPosts.length} articles on SEO, local search, AI answers and building websites that get found.`}
        >
          <a className="btn" href={`/blog/${featured.slug}`}><span>Read the latest</span></a>
          <a className="btn btn-quiet" href="#contact"><span>Ask us directly</span></a>
        </PageHero>
        <BlogIndex posts={blogPosts.map(toCard)} />
        <Close />
      </main>
    </>
  );
}

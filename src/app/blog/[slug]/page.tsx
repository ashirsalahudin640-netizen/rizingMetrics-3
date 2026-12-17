import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArticleBody, { contentsOf } from "@/components/ArticleBody";
import Close from "@/components/Close";
import Faq from "@/components/Faq";
import Nav from "@/components/Nav";
import { blogPosts, bodyOf, getPost } from "@/lib/blog";
import { postFaqs } from "@/lib/blog-faq";
import { relatedServiceFor } from "@/lib/blog-service-map";
import { SITE } from "@/lib/content";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => blogPosts.map((post) => ({ slug: post.slug }));

/** Trim to `max` characters on a word boundary. */
const clamp = (text: string, max: number, end = "") => (text.length <= max ? text : text.slice(0, text.lastIndexOf(" ", max - end.length)).replace(/[,;:\s-]+$/, "") + end);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  const url = `/blog/${post.slug}`;
  const description = post.metaDescription ?? clamp(post.excerpt, 158, ".");
  const published = new Date(post.date).toISOString();
  return {
    title: post.metaTitle ? { absolute: post.metaTitle } : clamp(post.title, 43),
    description,
    authors: [{ name: post.author }],
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: { title: post.title, description, url, type: "article", publishedTime: published, authors: [post.author], tags: [post.category], images: [{ url: post.cover, alt: post.title }], siteName: "Rizing Metrics" },
    twitter: { card: "summary_large_image", title: post.title, description, images: [post.cover] },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const sections = bodyOf(post.slug)!;
  const contents = contentsOf(sections);
  const faqs = postFaqs[post.slug] ?? [];
  const service = relatedServiceFor(post.slug);
  const related = blogPosts.filter((other) => other.slug !== post.slug && other.category === post.category).slice(0, 3);
  const url = `${SITE}/blog/${post.slug}`;
  const published = new Date(post.date).toISOString();

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      image: [SITE + post.cover],
      author: post.author === "Rizing Metrics Team"
        ? { "@type": "Organization", "@id": `${SITE}/#organization`, name: "Rizing Metrics", url: SITE }
        : { "@type": "Person", name: post.author, jobTitle: post.authorRole, worksFor: { "@id": `${SITE}/#organization` } },
      publisher: { "@id": `${SITE}/#organization` },
      datePublished: published,
      dateModified: published,
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      articleSection: post.category,
      inLanguage: "en",
      url,
    },
    breadcrumbSchema([{ name: "Home", url: SITE }, { name: "Blog", url: `${SITE}/blog` }, { name: post.title, url }]),
    ...(faqs.length ? [faqSchema(faqs)] : []),
  ];

  return (
    <>
      {schema.map((node, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(node) }} />
      ))}
      <Nav />
      <main id="top">
        <header className="article-hero">
          <div className="wrap">
            <nav className="article-trail" aria-label="Breadcrumb">
              <Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/blog">Blog</Link>
            </nav>
            <p className="article-category">{post.category}</p>
            <h1 className="article-title">{post.title}</h1>
            <p className="article-meta">
              <span>{post.author}</span>
              <time dateTime={published}>{post.date}</time>
              <span>{post.readTime}</span>
            </p>
          </div>
          <div className="wrap article-cover">
            <Image src={post.cover} alt="" fill priority sizes="(max-width: 1360px) 100vw, 1360px" />
          </div>
        </header>

        <div className="wrap article-layout">
          {contents.length > 2 && (
            <nav className="article-contents" aria-label="In this article">
              <p>In this article</p>
              <ol>
                {contents.map((item) => <li key={item.id}><a href={`#${item.id}`}>{item.label}</a></li>)}
              </ol>
            </nav>
          )}
          <article className="article-main">
            <p className="article-lede">{post.excerpt}</p>
            <ArticleBody sections={sections} />
            {service && (
              <aside className="article-service">
                <p>Need help with this?</p>
                <Link className="line-button" href={service.href}>
                  <span>Explore our {service.name}</span>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M9 5h10v10" /></svg>
                </Link>
                <Link className="link" href={service.href}>{service.cta}</Link>
              </aside>
            )}
          </article>
        </div>

        {faqs.length > 0 && <Faq title="Questions about this article" items={faqs} />}

        {related.length > 0 && (
          <section className="article-related wrap" aria-labelledby="related-title">
            <h2 id="related-title" className="title-md">More on {post.category.toLowerCase()}</h2>
            <ul>
              {related.map((other) => (
                <li key={other.slug}>
                  <Link href={`/blog/${other.slug}`} className="blog-card">
                    <span className="blog-card-cover"><Image src={other.cover} alt="" fill sizes="(max-width: 700px) 100vw, 33vw" /></span>
                    <span className="blog-card-meta">{other.category}<span aria-hidden="true">/</span>{other.readTime}</span>
                    <span className="blog-card-title">{other.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <Close />
      </main>
    </>
  );
}

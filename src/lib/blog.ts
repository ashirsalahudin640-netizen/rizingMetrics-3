import { bodies } from "./blog-bodies";
import { featuredPost, posts, type ArticleSection, type BlogPost } from "./blog-data";

/** Posts with an article to show, newest first as the blog lists them. */
export const blogPosts = posts.filter((post) => bodyOf(post.slug));

export function bodyOf(slug: string): ArticleSection[] | undefined {
  return bodies[slug] ?? (slug === featuredPost.slug ? featuredPost.body : undefined);
}

export const getPost = (slug: string): BlogPost | undefined => blogPosts.find((post) => post.slug === slug);

/** Card fields only, so article bodies stay out of the page that lists them. */
export type PostCard = Pick<BlogPost, "slug" | "title" | "excerpt" | "category" | "date" | "readTime" | "cover">;
export const toCard = ({ slug, title, excerpt, category, date, readTime, cover }: BlogPost): PostCard => ({ slug, title, excerpt, category, date, readTime, cover });

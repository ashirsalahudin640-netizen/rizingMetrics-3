"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { PostCard } from "@/lib/blog";

/** Every article as a card, with one row of topics to narrow the list. */
export default function BlogIndex({ posts }: { posts: PostCard[] }) {
  const topics = ["All", ...new Set(posts.map((post) => post.category))];
  const [topic, setTopic] = useState("All");
  const shown = topic === "All" ? posts : posts.filter((post) => post.category === topic);

  return (
    <section className="blog-index wrap" aria-labelledby="blog-list-title">
      <h2 id="blog-list-title" className="sr-only">All articles</h2>
      <div className="blog-topics" role="group" aria-label="Filter by topic">
        {topics.map((name) => (
          <button key={name} type="button" aria-pressed={topic === name} onClick={() => setTopic(name)}>
            {name}
            <span>{name === "All" ? posts.length : posts.filter((post) => post.category === name).length}</span>
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{shown.length} articles shown</p>
      <ul className="blog-grid">
        {shown.map((post) => (
          <li key={post.slug}>
            <Link href={`/blog/${post.slug}`} className="blog-card">
              <span className="blog-card-cover">
                <Image src={post.cover} alt="" fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" />
              </span>
              <span className="blog-card-meta">{post.category}<span aria-hidden="true">/</span>{post.readTime}</span>
              <span className="blog-card-title">{post.title}</span>
              <span className="blog-card-excerpt">{post.excerpt}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

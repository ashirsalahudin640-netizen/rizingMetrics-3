import Link from "next/link";
import type { ReactNode } from "react";
import type { Photo } from "@/lib/photos";
import Headline from "./Headline";
import SpatialPhoto from "./SpatialPhoto";

type Props = {
  trail: { name: string; href: string }[];
  title: string;
  tagline: string;
  photo: Photo;
  children: ReactNode;
};

export default function PageHero({ trail, title, tagline, photo, children }: Props) {
  return (
    <section className="page-hero wrap">
      <div className="page-hero-copy">
        <nav className="crumbs hero-follow" aria-label="Breadcrumb">
          <ol>
            {trail.map((step) => (
              <li key={step.href}><Link href={step.href}>{step.name}</Link></li>
            ))}
          </ol>
        </nav>
        <Headline as="h1" onLoad text={title} className="title-page" />
        <p className="lead hero-follow">{tagline}</p>
        <div className="actions hero-follow">{children}</div>
      </div>
      <SpatialPhoto photo={photo} />
    </section>
  );
}

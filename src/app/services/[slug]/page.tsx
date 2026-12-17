import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceDetail from "@/components/ServiceDetail";
import { servicePhotos } from "@/lib/photos";
import { getService, services } from "@/lib/services-data";
import { hubCopy } from "@/lib/services-hub";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) return {};
  const { metaTitle: title, metaDescription: description, image, titlePlain } = service;
  const url = `/services/${service.slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: { title, description, url, type: "website", siteName: "Rizing Metrics", images: [{ url: image, alt: titlePlain }] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default async function ServicePage({ params }: Props) {
  const service = getService((await params).slug);
  if (!service) notFound();
  return (
    <ServiceDetail
      service={service}
      section={{ name: "Services", path: "/services", list: services }}
      photo={servicePhotos[service.slug]}
      tagline={hubCopy[service.slug].tagline}
    />
  );
}

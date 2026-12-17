import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceDetail from "@/components/ServiceDetail";
import { getItService, itHubCopy, itServices } from "@/lib/it-services-data";
import { itPhoto } from "@/lib/photos";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => itServices.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getItService((await params).slug);
  if (!service) return {};
  const { metaTitle: title, metaDescription: description, image, titlePlain } = service;
  const url = `/it-services/${service.slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: { title, description, url, type: "website", siteName: "Rizing Metrics", images: [{ url: image, alt: titlePlain }] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default async function ItServicePage({ params }: Props) {
  const service = getItService((await params).slug);
  if (!service) notFound();
  return (
    <ServiceDetail
      service={service}
      section={{ name: "IT services", path: "/it-services", list: itServices }}
      photo={itPhoto(service)}
      tagline={itHubCopy[service.slug]?.tagline ?? service.lede}
    />
  );
}

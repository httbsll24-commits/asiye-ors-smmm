import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InteriorPage } from "@/components/content/interior-page";
import { ServiceDetailContent } from "@/components/content/service-content";
import { getPublishedServiceBySlug, getServiceStaticParams } from "@/lib/content/catalog";

type ServicePageProps = Readonly<{ params: Promise<{ slug: string }> }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return getServiceStaticParams();
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getPublishedServiceBySlug(slug);
  if (!service) notFound();
  return { title: service.seo.title, description: service.seo.description, alternates: { canonical: `/hizmetler/${service.slug}` } };
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getPublishedServiceBySlug(slug);
  if (!service) notFound();
  return (
    <InteriorPage pathname={`/hizmetler/${service.slug}`} eyebrow="HİZMETİN KAPSAMI" title={service.title} description={service.summary} breadcrumbs={[{ label: "Ana Sayfa", href: "/" }, { label: "Hizmetler", href: "/hizmetler" }, { label: service.title }]}>
      <ServiceDetailContent service={service} />
    </InteriorPage>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SERVICE_KEYS } from "@/config/content";
import { SERVICE_DETAILS, type ServiceKey } from "@/config/services";
import ServiceDetail from "@/components/ServiceDetail";

function isServiceKey(value: string): value is ServiceKey {
  return (SERVICE_KEYS as readonly string[]).includes(value);
}

export function generateStaticParams() {
  return SERVICE_KEYS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  if (!isServiceKey(slug)) return {};
  const service = SERVICE_DETAILS[slug];
  return {
    title: service.seoTitle,
    description: service.seoDescription,
    alternates: { canonical: `/services/${slug}` },
    openGraph: {
      title: service.seoTitle,
      description: service.seoDescription,
      url: `/services/${slug}`,
      images: service.images[0]?.src ? [service.images[0].src] : undefined,
    },
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!isServiceKey(slug)) notFound();
  return <ServiceDetail serviceKey={slug} />;
}

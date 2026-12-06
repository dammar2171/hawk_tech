import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";
import ServiceCard from "@/components/services/ServiceCard";
import ServiceIcon from "@/components/services/ServiceIcon";
import { CONTACT_ROUTE } from "@/constants/routes";
import { getAllServices, getServiceBySlug } from "@/data/services";
import OtherServices from "@/components/serviceDetails/OtherServices";
import Faq from "@/components/serviceDetails/Faq";
import Technologies from "@/components/serviceDetails/Technologies";
import Process from "@/components/serviceDetails/Process";
import Hero from "@/components/serviceDetails/Hero";
import Features from "@/components/serviceDetails/Features";
import { features } from "process";

interface ServiceDetailPageProps {
  params: Promise<{ slug: string }>;
}

export const instant = false;

// Builds one static page per service at build time
export function generateStaticParams() {
  return getAllServices().map((service) => ({ slug: service.slug }));
}

// Unique title and description per page (SEO)
export async function generateMetadata({
  params,
}: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return {
    title: `${service.title} | HawakTech`,
    description: service.shortDescription,
    openGraph: {
      title: `${service.title} | HawakTech`,
      description: service.shortDescription,
      images: [service.image],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) notFound();

  const relatedServices = getAllServices()
    .filter((item) => item.slug !== service.slug)
    .slice(0, 3);

  return (
    <>
      {/* Hero */}
      <Hero service={service} />
      {/* Features */}
      <Features features={service.features} icon={service.icon} />
      {/* Process */}
      <Process process={service.process} />
      {/* techbologies */}
      <Technologies technologies={service.technologies} />
      {/* faq */}
      <Faq faqs={service.faqs} />
      {/* other services */}
      <OtherServices relatedServices={relatedServices} />
    </>
  );
}

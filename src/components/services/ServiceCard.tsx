import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getServiceHref } from "@/data/services";
import type { Service } from "@/types/service";

type ServiceCardProps = {
  service: Service;
};

export default function ServiceCard({ service }: ServiceCardProps) {
  const { title, category, shortDescription, image } = service;
  const href = getServiceHref(service);

  return (
    <Link
      href={href}
      aria-label={`View ${title} service`}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-[var(--brand-border)] bg-[var(--brand-surface)] transition-all duration-300 hover:border-[var(--brand-blue)] hover:shadow-lg"
    >
      <div className="relative aspect-[5/3] overflow-hidden bg-[var(--brand-ice)]">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        <div
          aria-hidden="true"
          className="absolute bottom-4 right-4 flex h-11 w-11 translate-y-3 items-center justify-center rounded-full bg-[var(--brand-surface)] text-[var(--brand-navy)] opacity-0 shadow-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
        >
          <ArrowUpRight size={20} />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <span className="mb-2 text-xs font-medium uppercase tracking-[0.14em] text-[var(--brand-blue)]">
          {category}
        </span>

        <h3 className="text-2xl font-bold tracking-tight text-[var(--brand-navy)] transition-colors duration-200 group-hover:text-[var(--brand-blue)]">
          {title}
        </h3>

        <p className="mt-3 text-sm font-semibold leading-7 text-[var(--brand-text-secondary)] sm:text-base">
          {shortDescription}
        </p>

        <span className="mt-6 inline-flex w-fit items-center gap-2 rounded-lg bg-[var(--brand-blue-light)] px-4 py-2 text-sm font-semibold text-white transition-colors duration-200 group-hover:bg-[var(--brand-blue-hover)]">
          View Service
          <ArrowUpRight size={17} aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}

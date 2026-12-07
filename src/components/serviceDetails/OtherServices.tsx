import ServiceCard from "@/components/services/ServiceCard";
import type { Service } from "@/types/service";

interface OtherServicesProps {
  relatedServices: Service[];
}

export default function OtherServices({ relatedServices }: OtherServicesProps) {
  if (relatedServices.length === 0) return null;

  return (
    <section className="section-padding bg-[var(--brand-white)]">
      <div className="container-main">
        <h2 className="text-3xl font-bold text-[var(--brand-navy)]">
          Explore Other Services
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {relatedServices.map((item) => (
            <ServiceCard key={item.slug} service={item} />
          ))}
        </div>
      </div>
    </section>
  );
}

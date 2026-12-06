import ServiceIcon from "@/components/services/ServiceIcon";
import type { ServiceFeature } from "@/types/service";

interface FeaturesProps {
  features: ServiceFeature[];
  icon: string;
}

export default function Features({ features, icon }: FeaturesProps) {
  if (features.length === 0) return null;

  return (
    <section className="section-padding bg-[var(--brand-white)]">
      <div className="container-main">
        <h2 className="text-3xl font-bold text-[var(--brand-navy)]">
          What You Get
        </h2>
        <ul className="mt-8 grid gap-6 sm:grid-cols-2">
          {features.map((feature) => (
            <li
              key={feature.title}
              className="rounded-xl border border-[var(--brand-border)] p-6"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[var(--brand-ice)] text-[var(--brand-blue)]">
                <ServiceIcon name={icon} size={24} />
              </div>
              <h3 className="mt-4 text-xl font-bold text-[var(--brand-navy)]">
                {feature.title}
              </h3>
              <p className="mt-2 text-[var(--brand-text-secondary)]">
                {feature.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
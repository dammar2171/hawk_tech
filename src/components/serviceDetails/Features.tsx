import ServiceIcon from "@/components/services/ServiceIcon";
import type { ServiceFeature } from "@/types/service";

interface FeaturesProps {
  features: ServiceFeature[];
  icon: string;
}

export default function Features({ features, icon }: FeaturesProps) {
  if (features.length === 0) return null;

  return (
    <section className="section-padding relative overflow-hidden bg-[linear-gradient(180deg,var(--brand-white)_0%,var(--brand-off-white)_100%)]">
      <div className="pointer-events-none absolute -top-24 left-[10%] h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(53,122,202,0.14)_0%,transparent_70%)]" />
      <div className="pointer-events-none absolute -bottom-20 right-[8%] h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(75,111,208,0.12)_0%,transparent_70%)]" />

      <div className="container-main relative z-10">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-3 text-[13px] font-semibold uppercase tracking-[0.18em] text-[var(--brand-blue)]">
            <span className="h-px w-7 bg-[linear-gradient(90deg,transparent,var(--brand-blue))]" />
            What you get
            <span className="h-px w-7 bg-[linear-gradient(90deg,var(--brand-blue),transparent)]" />
          </span>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-[var(--brand-navy)] sm:text-4xl">
            Built to deliver <span className="text-[var(--brand-blue)]">real value</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-base leading-7 text-[var(--brand-text-secondary)] sm:text-lg">
            Everything included in this service, designed with care and clarity.
          </p>
        </div>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:mt-14 lg:gap-8">
          {features.map((feature, index) => (
            <li
              key={feature.title}
              className="group relative rounded-2xl border border-[var(--brand-border)] bg-white/85 p-7 shadow-[0_1px_2px_rgba(0,13,61,0.03)] backdrop-blur-[6px] transition-all duration-300 before:absolute before:inset-x-8 before:top-0 before:h-1 before:origin-left before:scale-x-[0.4] before:rounded-full before:bg-[linear-gradient(90deg,var(--brand-blue),var(--brand-blue-light))] before:opacity-0 before:transition-all before:duration-300 hover:-translate-y-1.5 hover:border-[rgba(53,122,202,0.22)] hover:bg-white hover:shadow-[0_12px_32px_rgba(0,13,61,0.08)] hover:before:scale-x-100 hover:before:opacity-100 sm:p-8"
            >
              <div className="mb-6 flex items-start justify-between gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[rgba(53,122,202,0.12)] bg-[linear-gradient(135deg,#eef5ff_0%,#e6effb_100%)] text-[var(--brand-blue)] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] transition-all duration-300 group-hover:scale-105 group-hover:-rotate-3 group-hover:border-transparent group-hover:bg-[linear-gradient(135deg,var(--brand-blue)_0%,var(--brand-blue-light)_100%)] group-hover:text-white">
                  <ServiceIcon name={icon} size={24} />
                </div>
                <span className="pt-1 text-[13px] font-semibold tracking-[0.08em] text-[var(--brand-text-light)] tabular-nums transition-colors duration-200 group-hover:text-[var(--brand-blue)]">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="text-xl font-semibold tracking-tight text-[var(--brand-navy)]">
                {feature.title}
              </h3>
              <p className="mt-3 text-[15px] leading-7 text-[var(--brand-text-secondary)]">
                {feature.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
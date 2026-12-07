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
            Built to deliver{" "}
            <span className="text-[var(--brand-blue)]">real value</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-base leading-7 text-[var(--brand-text-secondary)] sm:text-lg">
            Everything included in this service, designed with care and clarity.
          </p>
        </div>
        <div className="grid sm:grid-cols-1 md:grid-cols-2 mt-12">
          {features.map((feature, index) => (
            <article
              key={`${feature.title}-${index}`}
              className={`group relative flex min-h-[220px] flex-col overflow-hidden border border-[var(--brand-blue)]/10 p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-9 ${
                index % 4 === 0 || index % 4 === 3
                  ? "bg-white"
                  : "bg-brand-blue-light/20"
              }`}
            >
              <h3 className="text-xl font-semibold tracking-tight text-[var(--brand-navy)] transition-colors group-hover:text-[var(--brand-blue)]">
                {feature.title}
              </h3>
              <p className="mt-3 leading-7 text-[var(--brand-text-secondary)]">
                {feature.description}
              </p>
              <span className="pointer-events-none absolute -bottom-10 -right-8 h-28 w-28 rounded-full bg-[var(--brand-blue)]/5 transition-transform duration-300 group-hover:scale-150" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

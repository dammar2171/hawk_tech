import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CONTACT_ROUTE } from "@/constants/routes";
import type { ServiceProcessStep } from "@/types/service";

interface ProcessProps {
  process: ServiceProcessStep[];
}

export default function Process({ process }: ProcessProps) {
  if (process.length === 0) return null;

  return (
    <section className="section-padding overflow-hidden bg-[var(--brand-ice)]">
      <div className="container-main">
        {/* Section Heading */}
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="mb-4 inline-block text-lg font-semibold uppercase tracking-[0.16em] text-[var(--brand-blue)]">
              Our Process
            </span>

            <h2 className="text-h2 max-w-xl text-[var(--brand-navy)]">
              A clear process.{" "}
              <span className="text-[var(--brand-blue)]">Meaningful results.</span>
            </h2>
          </div>

          <p className="max-w-md text-lg font-semibold leading-7 text-[var(--brand-text-secondary)]">
            We work closely with you at every stage, turning ideas into solutions that make a
            difference.
          </p>
        </div>

        {/* Process Steps */}
        <ol className="border-t border-[var(--brand-border)]">
          {process.map((step, index) => (
            <li
              key={step.title}
              className="group grid grid-cols-1 gap-6 border-b border-[var(--brand-border)] py-8 transition-colors duration-300 hover:bg-white/70 md:grid-cols-[100px_1fr_1.2fr] md:items-center md:gap-8 md:px-6"
            >
              <span className="text-3xl font-medium tracking-tight text-[var(--brand-blue)]/50 transition-colors duration-300 group-hover:text-[var(--brand-blue)]">
                {String(index + 1).padStart(2, "0")}
              </span>

              <h3 className="text-lg font-semibold tracking-tight text-[var(--brand-navy)] transition-transform duration-300 group-hover:translate-x-1">
                {step.title}
              </h3>

              <p className="max-w-lg text-lg font-semibold leading-7 text-[var(--brand-text-secondary)]">
                {step.description}
              </p>
            </li>
          ))}
        </ol>

        {/* Bottom CTA */}
        <div className="mt-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <p className="text-lg font-semibold text-[var(--brand-text-secondary)]">
            Have a project in mind? Let&apos;s make it happen.
          </p>

          <Link
            href={CONTACT_ROUTE}
            className="group inline-flex items-center gap-2 rounded-full bg-[var(--brand-blue)] px-6 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[var(--brand-navy)]"
          >
            Start a Project
            <ArrowUpRight
              size={19}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
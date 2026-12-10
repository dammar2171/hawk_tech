
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CONTACT_ROUTE } from "@/constants/routes";

const steps = [
  {
    number: "01",
    title: "Discover",
    description:
      "We start by understanding your business, goals, challenges, and the people you're trying to reach.",
  },
  {
    number: "02",
    title: "Plan & Strategize",
    description:
      "We turn your ideas into a clear roadmap, defining the right approach, features, and direction for your project.",
  },
  {
    number: "03",
    title: "Design & Develop",
    description:
      "Our team brings the plan to life through thoughtful design, quality development, and continuous collaboration.",
  },
  {
    number: "04",
    title: "Launch & Grow",
    description:
      "We deliver your solution, help you get started, and remain available to support your next steps.",
  },
];

export default function HowWeWork() {
  return (
    <section className="section-padding overflow-hidden bg-[var(--brand-off-white)]">
      <div className="container-main">
        {/* Section Heading */}
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="mb-4 inline-block text-lg font-semibold uppercase tracking-[0.16em] text-[var(--brand-blue)]">
              HOW WE WORK
            </span>

            <h2 className="text-h2 max-w-xl text-[var(--brand-navy)]">
              A clear process.{" "}
              <span className="text-[var(--brand-blue)]">
                Meaningful results.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-lg font-semibold leading-7 text-[var(--brand-text-secondary)]">
            Great results come from a thoughtful process. We work closely with
            you at every stage, turning ideas into solutions that make a
            difference.
          </p>
        </div>

        {/* Process Steps */}
        <div className="border-t border-[var(--brand-border)]">
          {steps.map((step) => {
            return (
              <div
                key={step.number}
                className="group grid grid-cols-1 gap-6 border-b border-[var(--brand-border)] py-8 transition-colors duration-300 hover:bg-white/70 md:grid-cols-[100px_1fr_1.2fr] md:items-center md:gap-8 md:px-6"
              >
                {/* Number */}
                <span className="text-3xl font-medium tracking-tight text-[var(--brand-blue)]/50 transition-colors duration-300 group-hover:text-[var(--brand-blue)]">
                  {step.number}
                </span>

                {/* Title */}
                <h3 className="text-lg font-semibold tracking-tight text-[var(--brand-navy)] transition-transform duration-300 group-hover:translate-x-1">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="max-w-lg text-lg font-semibold leading-7 text-[var(--brand-text-secondary)]">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <p className="text-lg font-semibold text-[var(--brand-text-secondary)]">
            Have a project in mind? Let&apos;s make it happen.
          </p>

          <Link
            href={CONTACT_ROUTE}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--brand-blue)] px-6 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[var(--brand-navy)]"
          >
            Start a Project
            <ArrowUpRight
              size={19}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}

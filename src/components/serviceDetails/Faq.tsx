import type { ServiceFaq } from "@/types/service";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import styles from "../../styles/Faq.module.css";

interface FaqProps {
  faqs: ServiceFaq[];
}

export default function Faq({ faqs }: FaqProps) {
  if (faqs.length === 0) return null;

  return (
    <section className="section-padding bg-[var(--brand-ice)]">
      <div className="container-main">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="flex min-w-0 flex-col gap-4">
            <h2 className="text-balance text-3xl font-extrabold sm:text-4xl lg:text-5xl">
              Frequently <span className="text-brand-blue">Asked</span>{" "}
              Questions
            </h2>
            <p className="max-w-xl">
              Welcome to our FAQ section! Here you&apos;ll find quick answers to
              the most common questions about our services.
            </p>
            <div className="relative mt-2 aspect-[16/10] w-full overflow-hidden rounded-xl">
              <Image
                src="/services/faq.png"
                alt="FAQ illustration"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="flex min-w-0 flex-col gap-3">
            {faqs.map((faq, index) => (
              <details
                key={faq.question}
                className={`${styles.faqItem} group rounded-xl border border-[var(--brand-border)] bg-white p-4 shadow-sm transition-[border-color,box-shadow] duration-300 open:border-[var(--brand-blue)]/40 open:shadow-md sm:p-5`}
                style={{ animationDelay: `${index * 70}ms` }}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-[var(--brand-navy)] transition-colors duration-300 group-open:text-[var(--brand-blue)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--brand-blue)] [&::-webkit-details-marker]:hidden">
                  <span>{faq.question}</span>
                  <ChevronDown
                    size={20}
                    aria-hidden="true"
                    className="shrink-0 text-[var(--brand-blue)] transition-transform duration-300 group-open:rotate-180"
                  />
                </summary>
                <p
                  className={`${styles.faqAnswer} mt-3 text-[var(--brand-text-secondary)]`}
                >
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

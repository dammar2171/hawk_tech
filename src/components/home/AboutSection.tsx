
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ABOUT_ROUTE } from "@/constants/routes";

export default function AboutSection() {
  return (
    <section className="section-padding overflow-hidden bg-[var(--brand-off-white)]">
      <div className="container-main">

        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">

          {/* Left: Content */}
          <div>
            <p className="mb-6 text-xl font-semibold uppercase tracking-[0.15em] text-[var(--brand-blue)]">
              Who We Are
            </p>

            <h2 className="max-w-xl text-h2 font-semibold leading-tight tracking-tight text-[var(--brand-navy)]">
              A team bringing technology and{" "}
              <span className="text-[var(--brand-blue)]">
                creativity
              </span>{" "}
              together.
            </h2>

            <p className="mt-7 max-w-xl text-lg font-semibold leading-8 text-[var(--brand-text-secondary)]">
              <span className="text-lg font-bold text-[var(--brand-blue)]">HawkTech </span>  is a technology and creative solutions company
              focused on helping businesses build their digital presence.
              We combine development, design and digital expertise to turn
              ideas into practical solutions.
            </p>

            <p className="mt-4 max-w-xl text-base font-semibold leading-8 text-[var(--brand-text-secondary)]">
              From developing websites and mobile applications to creating
              visual content and digital marketing strategies, we work
              across different areas of the digital world to help
              businesses move forward.
            </p>

            <Link
              href={ABOUT_ROUTE}
              className="group inline-flex items-center gap-2 rounded-full border border-[var(--brand-border-strong)] px-6 py-3 text-sm font-semibold text-[var(--brand-navy)] transition-all duration-300 hover:bg-[var(--brand-blue)] hover:text-white"
            >
              More About Us
              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>

          {/* Right: Image */}
          <div className="relative">
            <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-2xl bg-[var(--brand-ice)]">
              <Image
                src="/about.jpg"
                alt="HawkTech team collaborating on digital solutions"
                fill
                priority={false}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}


import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { ABOUT_ROUTE, CONTACT_ROUTE } from "@/constants/routes";

export default function HeroSection() {
  return (
    <section className="w-full overflow-hidden bg-[var(--brand-off-white)]">
      <div className="mx-auto grid min-h-[620px] max-w-[1440px] items-center gap-10 px-6 py-16 sm:px-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10 lg:px-16 lg:py-20">

        {/* Left Content */}
        <div className="relative z-10">


          <h1 className="max-w-[850px] text-[clamp(2.8rem,5.5vw,5.5rem)] font-medium leading-[1.08] tracking-[-0.055em] text-[var(--brand-navy)]">
            We design and build durable and effective digital{" "}
            <span className="text-[var(--brand-blue)]">
              experiences.
            </span>
          </h1>

          <p className="mt-7 max-w-[540px] text-xl leading-8 text-[var(--brand-text-secondary)] sm:text-lg font-black">
            From websites and mobile apps to creative design and digital
            marketing, we bring your ideas together through technology
            and creativity.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-7">
            <Link
              href={ABOUT_ROUTE}
              className="inline-flex items-center gap-2 rounded-full bg-sky-300 px-7 py-3.5 text-lg font-bold text-white transition-colors hover:bg-[var(--brand-blue)]"
            >
              About Us
              <ArrowUpRight size={18} />
            </Link>

            <Link
              href={CONTACT_ROUTE}
              className="group inline-flex items-center gap-2 text-lg font-bold text-[var(--brand-navy)] transition-colors hover:text-[var(--brand-blue)]"
            >
              Let&apos;s Talk
              <ArrowUpRight
                size={24}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative flex min-h-[350px] items-center justify-center lg:min-h-[520px]">
          <div className="relative aspect-square w-full max-w-[570px]">
            <Image
              src="/illustration.jpg"
              alt="HawkTech digital services and creative development"
              fill
              priority
              unoptimized
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="object-contain"
            />
          </div>
        </div>

      </div>
    </section>
  );
}

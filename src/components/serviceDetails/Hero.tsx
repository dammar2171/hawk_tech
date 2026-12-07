import Image from "next/image";
import Link from "next/link";
import { CONTACT_ROUTE } from "@/constants/routes";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  CalendarDays,
  Users,
  UserRoundCog,
} from "lucide-react";
import type { Service } from "@/types/service";

interface HeroProps {
  service: Pick<Service, "title" | "category" | "description">;
}

export default function Hero({ service }: HeroProps) {
  const { title, category, description } = service;

  return (
    <section className="section-padding bg-[var(--brand-ice)]">
      <div className="container-main grid items-center gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-12">
        <div className="min-w-0">
          <span className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--brand-blue)]">
            {category}
          </span>
          <h1 className="mt-3 text-balance text-3xl font-bold leading-tight tracking-tight text-[var(--brand-navy)] sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          <p className="mt-4 text-base leading-7 text-[var(--brand-text-secondary)] sm:mt-5 sm:text-lg sm:leading-8">
            {description}
          </p>
          <Link
            href={CONTACT_ROUTE}
            className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-lg bg-[var(--brand-blue-light)] px-5 py-3 font-semibold text-white transition-colors hover:bg-[var(--brand-blue-hover)] sm:mt-8 sm:px-6"
          >
            Lets start conversation
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <div className="relative mt-2 aspect-[4/3] w-full overflow-hidden rounded-xl sm:aspect-[16/10]">
          <Image
            src={"/services/friendly-person.png"}
            alt={title}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-contain"
          />
          <div className="absolute left-2 top-2 flex h-24 w-[42%] max-w-32 flex-col items-center justify-center rounded-lg bg-[var(--brand-off-white)] p-2 shadow-lg sm:left-6 sm:top-4 sm:h-32 sm:w-32 sm:p-3 sm:animate-bounce">
            <CalendarDays className="h-5 w-5 text-[var(--brand-blue)] sm:h-[30px] sm:w-[30px]" />
            <h4 className="mt-1 text-base font-bold sm:text-lg">1 Year</h4>
            <p className="text-center text-[10px] leading-tight sm:text-xs">
              Years of Experience
            </p>
          </div>
          <div className="absolute right-2 top-2 flex h-24 w-[42%] max-w-32 flex-col items-center justify-center rounded-lg bg-[var(--brand-off-white)] p-2 shadow-lg sm:right-6 sm:top-4 sm:h-32 sm:w-32 sm:p-3 sm:animate-bounce [animation-delay:150ms]">
            <Users className="h-5 w-5 text-[var(--brand-blue)] sm:h-[30px] sm:w-[30px]" />
            <h4 className="mt-1 text-base font-bold sm:text-lg">10 +</h4>
            <p className="text-center text-[10px] leading-tight sm:text-xs">
              Happy Clients
            </p>
          </div>
          <div className="absolute bottom-2 left-2 flex h-24 w-[42%] max-w-32 flex-col items-center justify-center rounded-lg bg-[var(--brand-off-white)] p-2 shadow-lg sm:bottom-4 sm:left-6 sm:h-32 sm:w-32 sm:p-3 sm:animate-bounce [animation-delay:300ms]">
            <BriefcaseBusiness className="h-5 w-5 text-[var(--brand-blue)] sm:h-[30px] sm:w-[30px]" />
            <h4 className="mt-1 text-base font-bold sm:text-lg">15 +</h4>
            <p className="text-center text-[10px] leading-tight sm:text-xs">
              Successful Projects
            </p>
          </div>
          <div className="absolute bottom-2 right-2 flex h-24 w-[42%] max-w-32 flex-col items-center justify-center rounded-lg bg-[var(--brand-off-white)] p-2 shadow-lg sm:bottom-4 sm:right-6 sm:h-32 sm:w-32 sm:p-3 sm:animate-bounce [animation-delay:450ms]">
            <UserRoundCog className="h-5 w-5 text-[var(--brand-blue)] sm:h-[30px] sm:w-[30px]" />
            <h4 className="mt-1 text-base font-bold sm:text-lg">7 +</h4>
            <p className="text-center text-[10px] leading-tight sm:text-xs">
              Team Members &amp; Growing
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Compass } from "lucide-react";
import { HOME_ROUTE, SERVICES_ROUTE } from "@/constants/routes";

export default function NotFound() {
  return (
    <main className="relative flex min-h-[calc(100vh-var(--navbar-height))] items-center overflow-hidden bg-[var(--brand-off-white)] py-16">
      {/* Decorative background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[var(--brand-blue)]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -right-24 h-80 w-80 rounded-full bg-[var(--brand-blue-dark)]/20 blur-3xl"
      />

      <div className="container-main relative">
        <div className="mx-auto grid max-w-5xl items-center gap-12 rounded-3xl border border-[var(--brand-border)] bg-[var(--brand-surface)] p-8 shadow-xl shadow-slate-900/10 md:grid-cols-2 md:gap-16 md:p-14">
          <div className="order-2 flex flex-col items-center text-center md:order-1 md:items-start md:text-left">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--brand-border)] bg-[var(--brand-ice)] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.22em] text-[var(--brand-blue)]">
              <Compass className="size-3.5" aria-hidden="true" />
              Error 404
            </span>

            <p className="mt-6 bg-gradient-to-br from-[var(--brand-blue)] to-[var(--brand-blue-dark)] bg-clip-text text-7xl font-extrabold leading-none text-transparent sm:text-8xl">
              404
            </p>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[var(--brand-navy)] sm:text-4xl">
              Oops! Page not found
            </h1>

            <p className="mt-4 max-w-md text-pretty leading-7 text-[var(--brand-text-secondary)]">
              You must have taken a wrong turn. The page you&apos;re looking for
              doesn&apos;t exist or has been moved.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href={HOME_ROUTE}
                className="group inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[var(--brand-blue)] px-7 text-sm font-semibold text-white transition-colors hover:bg-[var(--brand-blue-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-blue)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--brand-surface)]"
              >
                <ArrowLeft
                  className="size-4 transition-transform group-hover:-translate-x-0.5"
                  aria-hidden="true"
                />
                Back to home
              </Link>
              <Link
                href={SERVICES_ROUTE}
                className="group inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[var(--brand-border-strong)] bg-transparent px-7 text-sm font-semibold text-[var(--brand-navy)] transition-colors hover:border-[var(--brand-blue)] hover:text-[var(--brand-blue)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-blue)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--brand-surface)]"
              >
                Browse services
                <ArrowRight
                  className="size-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          <div className="order-1 md:order-2">
            <div className="relative mx-auto max-w-sm overflow-hidden rounded-2xl ring-1 ring-[var(--brand-border)]">
              <Image
                src="/404.jpeg"
                alt="Page not found illustration"
                width={640}
                height={480}
                priority
                sizes="(max-width: 768px) 100vw, 40vw"
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

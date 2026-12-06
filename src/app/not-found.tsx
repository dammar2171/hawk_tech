import Image from "next/image";
import Link from "next/link";
import { CONTACT_ROUTE, HOME_ROUTE } from "@/constants/routes";

export default function NotFound() {
  return (
    <main className="flex min-h-[calc(100vh-var(--navbar-height))] items-center bg-[var(--brand-off-white)]">
      <div className="container-main section-padding">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.15em] text-[var(--brand-blue)]">
            404 Error
          </p>
          <div className="relative mx-auto mb-8 aspect-[4/3] w-full max-w-md">
            <Image
              src="/404image.png"
              alt="Page not found illustration"
              fill
              priority
              className="object-contain"
              sizes="(max-width: 640px) 90vw, 448px"
            />
          </div>
          <h1 className="mb-6 text-[var(--brand-navy)]">Page not found</h1>
          <p className="mx-auto mb-10 max-w-[var(--narrow-width)] text-body-lg text-pretty text-[var(--brand-text-secondary)]">
            The page you&apos;re looking for doesn&apos;t exist or may have been
            moved. Let&apos;s get you back on track.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href={HOME_ROUTE}
              className="inline-flex items-center justify-center rounded-md bg-[var(--brand-blue)] px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-[var(--brand-blue-hover)]"
            >
              Go to home
            </Link>
            <Link
              href={CONTACT_ROUTE}
              className="inline-flex items-center justify-center rounded-md border border-[var(--brand-blue)] px-6 py-3 text-base font-semibold text-[var(--brand-blue)] transition-colors hover:bg-[var(--brand-blue)] hover:text-white"
            >
              Contact us
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

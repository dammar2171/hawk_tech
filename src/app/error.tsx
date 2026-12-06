"use client";

import Link from "next/link";
import { useEffect } from "react";
import { HOME_ROUTE } from "@/constants/routes";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex min-h-[calc(100vh-var(--navbar-height))] items-center bg-[var(--brand-off-white)]">
      <div className="container-main section-padding">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.15em] text-[var(--brand-blue)]">
            Something went wrong
          </p>
          <h1 className="mb-6 text-[var(--brand-navy)]">
            We hit an unexpected error
          </h1>
          <p className="mx-auto mb-10 max-w-[var(--narrow-width)] text-body-lg text-pretty text-[var(--brand-text-secondary)]">
            An error occurred while loading this page. Please try again, or
            return to the home page.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center justify-center rounded-md bg-[var(--brand-blue)] px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-[var(--brand-blue-hover)]"
            >
              Try again
            </button>
            <Link
              href={HOME_ROUTE}
              className="inline-flex items-center justify-center rounded-md border border-[var(--brand-blue)] px-6 py-3 text-base font-semibold text-[var(--brand-blue)] transition-colors hover:bg-[var(--brand-blue)] hover:text-white"
            >
              Go to home
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

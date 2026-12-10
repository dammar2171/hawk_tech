"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import {
  ABOUT_ROUTE,
  CONTACT_ROUTE,
  HOME_ROUTE,
  SERVICES_ROUTE,
} from "@/constants/routes";
import ThemeToggle from "./ThemeToggle";

const navLinks = [
  { name: "Home", href: HOME_ROUTE },
  { name: "About Us", href: ABOUT_ROUTE },
  { name: "Services", href: SERVICES_ROUTE },
  { name: "Contact Us", href: CONTACT_ROUTE },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 m-0 py-2 w-full border-b border-[var(--brand-border)] bg-[var(--brand-surface)]/95 shadow-sm backdrop-blur">
      <div className="mx-auto grid h-20 max-w-[1440px] grid-cols-[auto_1fr_auto] items-center sm:px-10 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] ">
        {/* Logo - Left */}
        <Link
          href={HOME_ROUTE}
          aria-label="HawkTech home"
          className="justify-self-start"
        >
          <span className="relative block aspect-[16/5] w-36 shrink-0 sm:w-48 lg:w-56 xl:w-64">
            <Image
              src="/hawkTech.png"
              alt="HawkTech IT Solutions"
              fill
              priority
              sizes="(max-width: 639px) 144px, (max-width: 1023px) 192px, (max-width: 1279px) 224px, 256px"
              className="rounded object-cover object-[center_41%] dark:hidden"
            />
            <Image
              src="/hawk-dark-logo.png"
              alt="HawkTech IT Solutions"
              fill
              priority
              sizes="(max-width: 639px) 144px, (max-width: 1023px) 192px, (max-width: 1279px) 224px, 256px"
              className="hidden rounded object-cover object-[center_41%] dark:block"
            />
          </span>
        </Link>

        {/* Navigation - Center */}
        <nav className="hidden h-full items-center justify-self-center gap-8 lg:flex xl:gap-12">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="group whitespace-nowrap text-lg font-semibold text-[var(--brand-navy)] xl:text-xl"
            >
              <span className="relative inline-block transition-colors pb-2 duration-200 group-hover:text-[var(--brand-blue)]">
                {link.name}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-1 left-0 h-0.5 w-full origin-left scale-x-0 bg-[var(--brand-blue)] transition-transform duration-200 ease-out group-hover:scale-x-100"
                />
              </span>
            </Link>
          ))}
        </nav>

        {/* call / Mobile Menu - Right */}
        <div className="flex items-center justify-self-end gap-2 sm:gap-3">
          <ThemeToggle />
          <Link
            href="tel:+9779747968501"
            className="hidden items-center gap-2 rounded-md border border-[var(--brand-blue)] px-5 py-2 text-lg font-bold text-[var(--brand-blue)] transition-colors hover:bg-[var(--brand-blue)] hover:text-white lg:inline-flex"
          >
            <Phone className="h-6 w-6" aria-hidden="true" />
            Call Now
          </Link>

          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            className="inline-flex items-center justify-center rounded-md p-2 text-[var(--brand-navy)] hover:bg-[var(--brand-ice)] lg:hidden"
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <nav
        id="mobile-navigation"
        aria-hidden={!isMenuOpen}
        inert={!isMenuOpen}
        className={`grid overflow-hidden bg-[var(--brand-surface)] transition-[grid-template-rows,opacity] duration-300 ease-in-out lg:hidden ${
          isMenuOpen
            ? "grid-rows-[1fr] opacity-100"
            : "pointer-events-none grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0 overflow-hidden border-t border-[var(--brand-border)]">
          <div className="mx-auto flex max-w-[1440px] flex-col px-6 py-3 sm:px-10 lg:px-16">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="group rounded-md px-3 py-3 text-lg font-semibold text-[var(--brand-navy)] transition-colors duration-200 hover:bg-[var(--brand-ice)]"
              >
                <span className="relative inline-block transition-colors duration-200 group-hover:text-[var(--brand-blue)]">
                  {link.name}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-1 left-0 h-0.5 w-full origin-left scale-x-0 bg-[var(--brand-blue)] transition-transform duration-200 ease-out group-hover:scale-x-100"
                  />
                </span>
              </Link>
            ))}

            <Link
              href="tel:+9779747968501"
              className="mt-2 rounded-lg border border-[var(--brand-blue)] bg-[var(--brand-blue)] px-3 py-3 text-center text-base font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-navy)]"
            >
              Call Now
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}

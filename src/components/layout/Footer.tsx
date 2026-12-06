import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import {
  ABOUT_ROUTE,
  CONTACT_ROUTE,
  HOME_ROUTE,
  SERVICES_ROUTE,
  serviceRoute,
} from "@/constants/routes";

const quickLinks = [
  { name: "Home", href: HOME_ROUTE },
  { name: "About Us", href: ABOUT_ROUTE },
  { name: "Services", href: SERVICES_ROUTE },
  { name: "Contact Us", href: CONTACT_ROUTE },
];

const serviceLinks = [
  { name: "Web Development", href: serviceRoute("web-development") },
  { name: "Mobile App Development", href: serviceRoute("mobile-development") },
  { name: "Graphic Design", href: serviceRoute("graphic-design") },
  { name: "Video Editing", href: serviceRoute("video-editing") },
  { name: "Digital Marketing", href: serviceRoute("digital-marketing") },
];

function FooterLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="group inline-flex w-fit text-[15px] text-white/75 transition-colors duration-200 hover:text-white"
    >
      <span className="relative inline-block">
        {children}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-1 left-0 h-0.5 w-full origin-left scale-x-0 bg-brand-navy transition-transform duration-200 ease-out group-hover:scale-x-100"
        />
      </span>
    </Link>
  );
}

export default function Footer() {
  return (
    <footer className="bg-brand-blue-light text-white">
      <div className="mx-auto max-w-[1440px] px-6 py-14 sm:px-10 lg:px-16 lg:py-16">
        <div className="grid gap-12 border-white/10 pb-6 md:grid-cols-2 xl:grid-cols-[1.2fr_0.7fr_0.9fr_1fr]">
          <div className="max-w-sm">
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
                  className="object-cover object-[center_36%] rounded"
                />
              </span>
            </Link>

            <p className="mt-6 text-[15px] leading-7 text-white/70">
              HawkTech is a creative IT solutions partner helping businesses
              grow with modern websites, mobile apps, and digital experiences
              that make a lasting impact.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-white">
              Quick Links
            </h3>
            <ul className="mt-6 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <FooterLink href={link.href}>{link.name}</FooterLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-white">
              Our Services
            </h3>
            <ul className="mt-6 space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.name}>
                  <FooterLink href={link.href}>{link.name}</FooterLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-white">
              Contact Us
            </h3>
            <ul className="mt-6 space-y-4">
              <li className="flex items-start gap-3 text-[15px] text-white/75">
                <Mail
                  className="mt-0.5 h-5 w-5 shrink-0 text-[var(--brand-white)]"
                  aria-hidden="true"
                />
                <a
                  href="mailto:info@hawktech.com"
                  className="group inline-flex transition-colors duration-200 hover:text-white"
                >
                  <span className="relative inline-block">
                    info@hawktech.com
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-1 left-0 h-0.5 w-full origin-left scale-x-0 bg-[var(--brand-blue)] transition-transform duration-200 ease-out group-hover:scale-x-100"
                    />
                  </span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-[15px] text-white/75">
                <Phone
                  className="mt-0.5 h-5 w-5 shrink-0 text-[var(--brand-white)]"
                  aria-hidden="true"
                />
                <a
                  href="tel:+9779800000000"
                  className="group inline-flex transition-colors duration-200 hover:text-white"
                >
                  <span className="relative inline-block">
                    +977 980-0000000
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-1 left-0 h-0.5 w-full origin-left scale-x-0 bg-[var(--brand-blue)] transition-transform duration-200 ease-out group-hover:scale-x-100"
                    />
                  </span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-[15px] text-white/75">
                <MapPin
                  className="mt-0.5 h-5 w-5 shrink-0 text-[var(--brand-white)]"
                  aria-hidden="true"
                />
                <span>Kathmandu, Nepal</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="w-full overflow-hidden">
        <Image
          src="/half-tech.png"
          alt="HawkTech"
          width={2172}
          height={200}
          className="h-20 w-full object-cover object-bottom sm:h-24 lg:h-28"
        />
      </div>
    </footer>
  );
}

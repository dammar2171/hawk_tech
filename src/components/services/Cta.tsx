import React from "react";
import { CONTACT_ROUTE } from "@/constants/routes";
import Link from "next/link";
import { ArrowRight, MessageSquareText } from "lucide-react";

function Cta() {
  return (
    <section className="bg-brand-off-white">
      <div className="container-main pb-12 sm:pb-16 lg:pb-20">
        <div
          className="relative overflow-hidden rounded-3xl bg-cover bg-center bg-no-repeat px-6 py-10 text-white shadow-xl sm:px-10 sm:py-12 lg:flex lg:items-center lg:justify-between lg:px-14"
          style={{ backgroundImage: "url('/services/map-banner.png')" }}
        >
          <div className="absolute -right-16 -top-24 h-64 w-64 rounded-full border-[48px] border-white/[0.04]" />
          <div className="relative max-w-2xl">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-brand-blue-light">
              Let us work together
            </p>
            <h2 className="text-brand-navy">Have a project in mind?</h2>
            <p className="mt-3 leading-7 text-brand-text-secondary">
              Tell us what you want to achieve and our team will help define the
              right next step.
            </p>
          </div>
          <Link
            href={CONTACT_ROUTE}
            className="relative mt-7 inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-white text-brand-blue hover:text-white  px-6 text-sm font-semibold transition-colors hover:bg-brand-blue-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:mt-8 lg:mt-0"
          >
            <MessageSquareText className="h-4 w-4" aria-hidden="true" />
            Talk to our team
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Cta;
